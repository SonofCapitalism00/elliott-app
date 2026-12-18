/* Rechnet den Verlauf (60 Tage, Mehrheit der 8 Zählungen) und frühere Zielzonen im Hintergrund, damit die Seite nicht stockt.
   1. Nachricht: rows (Verlauf). 2. Nachricht: zones (Zielzonen-Abschnitte), Suche bis 365 Tage zurück,
   Abbruch sobald 5 abgeschlossene Abschnitte gefunden sind. */
importScripts('elliott.js?v=22');
self.onmessage = e => {
  const { id, candles, days } = e.data;
  try {
    const EW = self.EW, rows = EW.backfill(candles, days), n = candles.length, lastP = candles[n - 1].c;
    self.postMessage({ id, rows });
    const hits = rows.map(r => ({ t: r.t, p: r.p, zone: r.zone }));
    let k = rows.length;
    const MAX = Math.min(365, n - 30);
    for (; k < MAX; k++) {
      if (k % 10 === 0) { const ep = EW.zoneEpisodes(hits, lastP); if (ep.length > 5 || (ep.length === 5 && !hits[hits.length - 1].zone)) break; }
      const c = candles.slice(0, n - k), mj = EW.majority(c);
      hits.push({ t: c[c.length - 1].t, p: c[c.length - 1].c, zone: EW.zoneHit(c, mj) });
    }
    self.postMessage({ id, zones: EW.zoneEpisodes(hits, lastP).slice(0, 5), scanned: hits.length });
  } catch (err) { self.postMessage({ id, error: String(err && err.message || err) }); }
};
