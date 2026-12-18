/* Rechnet den Verlauf (60 Tage, alle Wellengrößen) im Hintergrund, damit die Seite nicht stockt. */
importScripts('elliott.js?v=16');
self.onmessage = e => {
  const { id, candles, pct, days } = e.data;
  try { self.postMessage({ id, rows: self.EW.backfill(candles, pct, days, true) }); }
  catch (err) { self.postMessage({ id, error: String(err && err.message || err) }); }
};
