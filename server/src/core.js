// 自動生成：../src/app.html の出題・判定部分（sync-core.sh で更新。直接編集しない）
  // ---------- 向聴数 ----------
  const suitCache = new Map(), honorCache = new Map();
  function dfs(a, i, m, t, honor, out) {
    while (i < a.length && a[i] === 0) i++;
    if (i >= a.length) { out.add(m * 10 + t); return; }
    if (a[i] >= 3) { a[i] -= 3; dfs(a, i, m + 1, t, honor, out); a[i] += 3; }
    if (!honor && i + 2 < 9 && a[i + 1] && a[i + 2]) { a[i]--; a[i + 1]--; a[i + 2]--; dfs(a, i, m + 1, t, honor, out); a[i]++; a[i + 1]++; a[i + 2]++; }
    if (a[i] >= 2) { a[i] -= 2; dfs(a, i, m, t + 1, honor, out); a[i] += 2; }
    if (!honor && i + 1 < 9 && a[i + 1]) { a[i]--; a[i + 1]--; dfs(a, i, m, t + 1, honor, out); a[i]++; a[i + 1]++; }
    if (!honor && i + 2 < 9 && a[i + 2]) { a[i]--; a[i + 2]--; dfs(a, i, m, t + 1, honor, out); a[i]++; a[i + 2]++; }
    dfs(a, i + 1, m, t, honor, out);
  }
  const pareto = l => l.filter(([m, t]) => !l.some(([m2, t2]) => m2 >= m && t2 >= t && (m2 > m || t2 > t)));
  function opts(c, off, honor) {
    const n = honor ? 7 : 9;
    let k = 0;
    for (let i = 0; i < n; i++) k = k * 5 + c[off + i];
    const cache = honor ? honorCache : suitCache;
    let r = cache.get(k);
    if (r) return r;
    const out = new Set();
    dfs(c.slice(off, off + n), 0, 0, 0, honor, out);
    r = pareto([...out].map(v => [Math.floor(v / 10), v % 10]));
    cache.set(k, r);
    return r;
  }
  function merge(A, B) {
    const out = [], seen = new Set();
    for (const [m1, t1] of A) for (const [m2, t2] of B) {
      const k = (m1 + m2) * 100 + t1 + t2;
      if (!seen.has(k)) { seen.add(k); out.push([m1 + m2, t1 + t2]); }
    }
    return pareto(out);
  }
  function combine(c, head) {
    const all = merge(merge(opts(c, 0, false), opts(c, 9, false)), merge(opts(c, 18, false), opts(c, 27, true)));
    let best = 99;
    for (let [m, t] of all) {
      m = Math.min(m, 4);
      t = Math.min(t, 4 - m);
      best = Math.min(best, 8 - 2 * m - t - (head ? 1 : 0));
    }
    return best;
  }
  const YAO = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  const shCache = new Map();
  function shanten(c) {
    const key = c.join("");
    let v = shCache.get(key);
    if (v !== undefined) return v;
    let best = combine(c, false);
    for (let i = 0; i < 34; i++) if (c[i] >= 2) { c[i] -= 2; best = Math.min(best, combine(c, true)); c[i] += 2; }
    let pairs = 0, kinds = 0;
    for (let i = 0; i < 34; i++) { if (c[i] >= 2) pairs++; if (c[i] >= 1) kinds++; }
    best = Math.min(best, 6 - pairs + Math.max(0, 7 - kinds));
    let yk = 0, yp = 0;
    for (const i of YAO) { if (c[i]) yk++; if (c[i] >= 2) yp = 1; }
    best = Math.min(best, 13 - yk - yp);
    if (shCache.size > 300000) shCache.clear();
    shCache.set(key, best);
    return best;
  }

  // ---------- 受け入れ ----------
  function ukeire(c13, seen, s) {
    const list = [];
    let total = 0;
    for (let t = 0; t < 34; t++) {
      const rest = 4 - seen[t];
      if (rest <= 0 || c13[t] >= 4) continue;
      c13[t]++;
      if (shanten(c13) < s) { list.push([t, rest]); total += rest; }
      c13[t]--;
    }
    return { list, total };
  }
  function evaluate(c14, seen, deep) {
    const res = [];
    for (let d = 0; d < 34; d++) {
      if (!c14[d]) continue;
      c14[d]--;
      const s = shanten(c14);
      const u = ukeire(c14, seen, s);
      res.push({ d, s, uk: u.total, list: u.list, c13: c14.slice() });
      c14[d]++;
    }
    const minS = Math.min(...res.map(r => r.s));
    if (deep) {
      for (const r of res) {
        if (r.s !== minS) { r.two = null; continue; }
        if (r.s === 0) { r.two = r.uk; r.avg = null; continue; }
        let sum = 0;
        for (const [t, n] of r.list) {
          const c = r.c13; c[t]++; seen[t]++;
          let best = 0;
          for (let d2 = 0; d2 < 34; d2++) {
            if (!c[d2]) continue;
            c[d2]--;
            if (shanten(c) === r.s - 1) best = Math.max(best, ukeire(c, seen, r.s - 1).total);
            c[d2]++;
          }
          c[t]--; seen[t]--;
          sum += n * best;
        }
        r.two = sum;
        r.avg = r.uk ? sum / r.uk : 0;
      }
    }
    return { res, minS };
  }

  // ---------- 出題 ----------
  // 乱数は差し替えられるようにしておく（デイリーは日付から決まる乱数で同じ問題を作る）
  let RNG = Math.random;
  const rnd = n => Math.floor(RNG() * n);
  function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function isolated(c, t) {
    if (c[t] !== 1) return false;
    if (t >= 27) return true;
    const base = t - (t % 9);
    for (let x = Math.max(base, t - 2); x <= Math.min(base + 8, t + 2); x++) if (x !== t && c[x]) return false;
    return true;
  }
  // 同じ牌4枚が「カンするのが自然な形」か（字牌、または前後2つ以内に同じ種類の数牌がない）
  function kanLike(c) {
    for (let t = 0; t < 34; t++) {
      if (c[t] !== 4) continue;
      if (t >= 27) return true;
      const base = t - (t % 9);
      let linked = false;
      for (let x = Math.max(base, t - 2); x <= Math.min(base + 8, t + 2); x++) if (x !== t && c[x]) linked = true;
      if (!linked) return true;
    }
    return false;
  }
  function generate(mode) {
    for (let tries = 0; tries < 5000; tries++) {
      const target = mode === "mix" ? (RNG() < .6 ? 1 : 2) : mode === "s1" ? 1 : 2;
      const wall = Array(34).fill(4), c = Array(34).fill(0);
      let n = 0;
      const take = i => { if (n < 14 && wall[i] > 0) { wall[i]--; c[i]++; n++; } };
      const ns = RNG() < .45 ? 2 : 3;
      const suits = shuffle([0, 1, 2]).slice(0, ns);
      const pool = [];
      suits.forEach(s => { for (let i = 0; i < 9; i++) pool.push(s * 9 + i); });
      if (RNG() < .5) for (let i = 27; i < 34; i++) pool.push(i);
      const suit = () => suits[rnd(ns)] * 9;
      const mc = target === 1 ? 1 + rnd(3) : rnd(3);
      for (let k = 0; k < mc; k++) {
        const b = suit();
        if (RNG() < .8) { const s = rnd(7); take(b + s); take(b + s + 1); take(b + s + 2); }
        else { const i = b + rnd(9); take(i); take(i); take(i); }
      }
      const tk = 1 + rnd(3);
      for (let k = 0; k < tk; k++) {
        const b = suit(), a = rnd(8), r = RNG();
        if (r < .5) { take(b + a); take(b + a + 1); }
        else if (r < .75 && a < 7) { take(b + a); take(b + a + 2); }
        else { take(b + a); take(b + a); }
      }
      let g = 0;
      while (n < 14 && g++ < 200) take(pool[rnd(pool.length)]);
      if (n < 14 || kanLike(c) || shanten(c) !== target) continue;

      const ind = (() => { for (;;) { const i = rnd(34); if (wall[i] > 0) { wall[i]--; return i; } } })();
      const seen = c.slice(); seen[ind]++;
      const { res, minS } = evaluate(c, seen, false);
      const cand = res.filter(r => r.s === minS).sort((a, b) => b.uk - a.uk);
      if (cand.length < 3 || cand[0].uk < 8) continue;
      if (cand[0].uk - cand[1].uk > 4) continue;
      const bests = cand.filter(r => r.uk === cand[0].uk);
      if (bests.every(r => isolated(c, r.d)) && RNG() < .9) continue;

      const tiles = [];
      c.forEach((v, i) => { for (let k = 0; k < v; k++) tiles.push(i); });
      const drawn = tiles[rnd(14)];
      // 難易度：候補が多く、上位の差が小さく、向聴数が深いほど高い
      const gap = cand[0].uk - cand[1].uk;
      const diff = Math.round(1000 + 140 * (target - 1) + (4 - gap) * 55 + Math.min(cand.length, 8) * 14 - (bests.length > 1 ? 40 : 0));
      return { c, seen, ind, drawn, target, diff, ev: null };
    }
    return null;
  }


export { shanten, evaluate, generate, seeded };
export const setRNG = f => { RNG = f; };
