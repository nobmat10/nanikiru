// HAI LAB タイムアタックの全国ランキング
//   GET  /ta?date=YYYY-MM-DD&device=xxx  → その日の上位20件と、その端末の順位
//   POST /ta {date, device, name, picks[10], ms} → 問題を作り直して採点し、その日最初の記録だけ保存
import { evaluate, generate, seeded, setRNG } from "./core.js";

const ORIGINS = ["https://nobmat10.github.io", "http://localhost:8771"];
const N = 10;
const MIN_MS = 4000; // 10問をこれより速く解くのは不自然なので受け付けない
const MAX_MS = 60 * 60 * 1000;

const cors = req => {
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
};
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(req) } });

// 日付はサーバーの UTC 日付の前後1日まで（時差のある利用者のため）
function dateOk(d) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = Date.parse(d + "T00:00:00Z");
  return Number.isFinite(t) && Math.abs(t - Date.now()) < 2.1 * 86400000;
}
const cleanName = s => String(s || "").replace(/[\u0000-\u001f\u007f<>&"'`]/g, "").trim().slice(0, 12) || "名無し";
const cleanDevice = s => /^[a-z0-9]{8,40}$/.test(String(s || "")) ? s : null;

// アプリと同じ乱数・同じ出題コードで問題を作り直し、受け入れ枚数で採点する
const cache = new Map();
function problem(date, i) {
  const k = `${date}-${i}`;
  if (!cache.has(k)) {
    setRNG(seeded(`hailab-ta-${k}`));
    try { cache.set(k, generate("mix")); } finally { setRNG(Math.random); }
    if (cache.size > 200) cache.delete(cache.keys().next().value);
  }
  return cache.get(k);
}
function score(date, picks) {
  let ok = 0;
  for (let i = 0; i < N; i++) {
    const p = problem(date, i);
    const d = picks[i];
    if (!p || !Number.isInteger(d) || d < 0 || d > 33 || !p.c[d]) return null; // 手牌にない牌は不正
    const { res, minS } = evaluate(p.c.slice(), p.seen.slice(), false);
    const cand = res.filter(r => r.s === minS);
    const top = Math.max(...cand.map(r => r.uk));
    if (cand.some(r => r.uk === top && r.d === d)) ok++;
  }
  return ok;
}

async function board(env, date, device) {
  const top = await env.DB.prepare("SELECT name, ok, ms FROM ta WHERE date = ? ORDER BY ok DESC, ms ASC, at ASC LIMIT 20").bind(date).all();
  const total = await env.DB.prepare("SELECT COUNT(*) AS n FROM ta WHERE date = ?").bind(date).first();
  let me = null;
  if (device) {
    const row = await env.DB.prepare("SELECT name, ok, ms, at FROM ta WHERE date = ? AND device = ?").bind(date, device).first();
    if (row) {
      const ahead = await env.DB.prepare("SELECT COUNT(*) AS n FROM ta WHERE date = ? AND (ok > ? OR (ok = ? AND (ms < ? OR (ms = ? AND at < ?))))")
        .bind(date, row.ok, row.ok, row.ms, row.ms, row.at).first();
      me = { name: row.name, ok: row.ok, ms: row.ms, rank: ahead.n + 1 };
    }
  }
  return { date, total: total.n, top: top.results, me };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    if (url.pathname !== "/ta") return json(req, { error: "not found" }, 404);
    try {
      if (req.method === "GET") {
        const date = url.searchParams.get("date") || "";
        if (!dateOk(date)) return json(req, { error: "bad date" }, 400);
        return json(req, await board(env, date, cleanDevice(url.searchParams.get("device"))));
      }
      if (req.method === "POST") {
        const b = await req.json().catch(() => null);
        if (!b) return json(req, { error: "bad body" }, 400);
        const date = String(b.date || ""), device = cleanDevice(b.device), ms = Math.round(Number(b.ms));
        if (!dateOk(date) || !device || !Array.isArray(b.picks) || b.picks.length !== N) return json(req, { error: "bad request" }, 400);
        if (!(ms >= MIN_MS && ms <= MAX_MS)) return json(req, { error: "bad time" }, 400);
        const ok = score(date, b.picks);
        if (ok == null) return json(req, { error: "bad picks" }, 400);
        // その日最初の記録だけ残す（同じ問題を何度も解き直して順位を上げられないように）
        const r = await env.DB.prepare("INSERT OR IGNORE INTO ta (date, device, name, ok, ms, at) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(date, device, cleanName(b.name), ok, ms, Date.now()).run();
        const out = await board(env, date, device);
        out.saved = r.meta.changes > 0;
        out.ok = ok;
        return json(req, out);
      }
      return json(req, { error: "method" }, 405);
    } catch (e) {
      return json(req, { error: "server" }, 500);
    }
  },
};
