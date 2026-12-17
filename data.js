/* Kursabruf: Binance (Haupt), Coinbase (Ersatz). Beide frei, ohne Schlüssel. */
(function (g) {
  'use strict';
  const DAY = 86400000;
  const START = Date.UTC(2017, 0, 1);

  async function getJson(url) {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(url, { signal: ctl.signal, cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(to); }
  }

  async function binance(sym) {
    const pair = sym + 'USDT';
    let start = START, out = [];
    for (let n = 0; n < 12; n++) {
      const k = await getJson('https://data-api.binance.vision/api/v3/klines?symbol=' + encodeURIComponent(pair) + '&interval=1d&limit=1000&startTime=' + start);
      if (!Array.isArray(k) || !k.length) break;
      out = out.concat(k.map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4] })));
      start = k[k.length - 1][0] + DAY;
      if (k.length < 1000) break;
    }
    if (out.length < 30) throw new Error('zu wenige Daten');
    return { candles: out, source: 'Binance', pair: sym + '/USDT' };
  }

  async function coinbase(sym) {
    const pair = sym + '-USD';
    let end = Date.now(), out = [];
    for (let n = 0; n < 12; n++) {
      const st = end - 299 * DAY;
      const k = await getJson('https://api.exchange.coinbase.com/products/' + encodeURIComponent(pair) + '/candles?granularity=86400&start=' + new Date(st).toISOString() + '&end=' + new Date(end).toISOString());
      if (!Array.isArray(k) || !k.length) break;
      out = k.map(x => ({ t: x[0] * 1000, o: +x[3], h: +x[2], l: +x[1], c: +x[4] })).concat(out);
      end = st - DAY;
      if (end < START) break;
    }
    const seen = new Set();
    out = out.filter(x => !seen.has(x.t) && seen.add(x.t)).sort((a, b) => a.t - b.t);
    if (out.length < 30) throw new Error('zu wenige Daten');
    return { candles: out, source: 'Coinbase', pair: sym + '/USD' };
  }

  async function load(sym) {
    sym = String(sym || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!sym) throw new Error('Bitte ein Kürzel eingeben, z. B. BTC.');
    try { return await binance(sym); }
    catch (e1) {
      try { return await coinbase(sym); }
      catch (e2) {
        const err = new Error('Keine Kurse für „' + sym + '“ gefunden. Ist das Kürzel richtig und besteht eine Internetverbindung?');
        err.detail = 'Binance: ' + e1.message + ' · Coinbase: ' + e2.message;
        throw err;
      }
    }
  }

  g.DATA = { load, _coinbase: coinbase };
})(window);
