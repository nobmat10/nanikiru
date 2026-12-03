-- タイムアタックの全国ランキング。1端末につき1日1件（その日最初の記録）だけ残す
CREATE TABLE IF NOT EXISTS ta (
  date TEXT NOT NULL,
  device TEXT NOT NULL,
  name TEXT NOT NULL,
  ok INTEGER NOT NULL,
  ms INTEGER NOT NULL,
  at INTEGER NOT NULL,
  PRIMARY KEY (date, device)
);
CREATE INDEX IF NOT EXISTS ta_rank ON ta (date, ok DESC, ms ASC);
