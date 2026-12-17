/* Kursabruf: Binance (Haupt), Coinbase (Ersatz). Beide frei, ohne Schlüssel.
   Die Historie wird auf dem Gerät gespeichert; danach werden nur neue Tage nachgeladen. */
(function (g) {
  'use strict';
  const DAY = 86400000;
  const START = Date.UTC(2017, 0, 1);
  const FULL_EVERY = 7 * DAY;     // spätestens nach 7 Tagen komplett neu laden
  const MAX_COINS = 6;            // so viele Coins bleiben gespeichert

  async function getJson(url) {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(url, { signal: ctl.signal, cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(to); }
  }

  async function binance(sym, from, minLen) {
    const pair = sym + 'USDT';
    let start = from == null ? START : from, out = [];
    for (let n = 0; n < 12; n++) {
      const k = await getJson('https://data-api.binance.vision/api/v3/klines?symbol=' + encodeURIComponent(pair) + '&interval=1d&limit=1000&startTime=' + start);
      if (!Array.isArray(k) || !k.length) break;
      out = out.concat(k.map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4] })));
      start = k[k.length - 1][0] + DAY;
      if (k.length < 1000) break;
    }
    if (out.length < (minLen == null ? 30 : minLen)) throw new Error('zu wenige Daten');
    return { candles: out, source: 'Binance', pair: sym + '/USDT' };
  }

  async function coinbase(sym, from, minLen) {
    const pair = sym + '-USD', stop = from == null ? START : from;
    let end = Date.now(), out = [];
    for (let n = 0; n < 14; n++) {
      const st = end - 299 * DAY;
      const k = await getJson('https://api.exchange.coinbase.com/products/' + encodeURIComponent(pair) + '/candles?granularity=86400&start=' + new Date(st).toISOString() + '&end=' + new Date(end).toISOString());
      if (!Array.isArray(k) || !k.length) break;
      out = k.map(x => ({ t: x[0] * 1000, o: +x[3], h: +x[2], l: +x[1], c: +x[4] })).concat(out);
      end = st;                    // Blöcke überlappen um einen Tag, damit keiner fehlt
      if (end <= stop) break;
    }
    const seen = new Set();
    out = out.filter(x => x.t >= stop - DAY && !seen.has(x.t) && seen.add(x.t)).sort((a, b) => a.t - b.t);
    if (out.length < (minLen == null ? 30 : minLen)) throw new Error('zu wenige Daten');
    return { candles: out, source: 'Coinbase', pair: sym + '/USD' };
  }

  /* Alte Kerzen behalten, ab dem ersten neuen Tag die frischen verwenden. */
  function merge(old, fresh) {
    if (!fresh.length) return old.slice();
    const t0 = fresh[0].t;
    return old.filter(x => x.t < t0).concat(fresh);
  }

  const key = s => 'ew-c-' + s;
  function readCache(sym) {
    try {
      const o = JSON.parse(localStorage.getItem(key(sym)));
      if (!o || !Array.isArray(o.c) || o.c.length < 30) return null;
      return { source: o.s, pair: o.p, full: o.f || 0, candles: o.c.map(a => ({ t: a[0], o: a[1], h: a[2], l: a[3], c: a[4] })) };
    } catch { return null; }
  }
  function writeCache(sym, d) {
    const val = JSON.stringify({ s: d.source, p: d.pair, f: d.full, u: Date.now(), c: d.candles.map(x => [x.t, x.o, x.h, x.l, x.c]) });
    const others = () => Object.keys(localStorage).filter(k => k.startsWith('ew-c-') && k !== key(sym))
      .map(k => { let u = 0; try { u = JSON.parse(localStorage.getItem(k)).u || 0; } catch {} return { k, u }; }).sort((a, b) => a.u - b.u);
    try {
      others().slice(0, Math.max(0, others().length - (MAX_COINS - 1))).forEach(o => localStorage.removeItem(o.k));
      localStorage.setItem(key(sym), val);
    } catch {
      try { others().forEach(o => localStorage.removeItem(o.k)); localStorage.setItem(key(sym), val); } catch {}
    }
  }

  async function fresh(sym) {
    try { return await binance(sym); }
    catch (e1) {
      try { return await coinbase(sym); }
      catch (e2) { const e = new Error('x'); e.detail = 'Binance: ' + e1.message + ' · Coinbase: ' + e2.message; throw e; }
    }
  }

  async function load(sym) {
    sym = String(sym || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!sym) throw new Error('Bitte ein Kürzel eingeben, z. B. BTC.');
    const c = readCache(sym), now = Date.now();
    if (c && now - c.full < FULL_EVERY) {
      try {
        const from = c.candles[c.candles.length - 1].t;
        const f = c.source === 'Coinbase' ? await coinbase(sym, from, 1) : await binance(sym, from, 1);
        const d = { candles: merge(c.candles, f.candles), source: c.source, pair: c.pair, full: c.full, incremental: true };
        writeCache(sym, d);
        return d;
      } catch { /* weiter mit vollem Abruf */ }
    }
    try {
      const d = await fresh(sym);
      d.full = now;
      writeCache(sym, d);
      return d;
    } catch (e) {
      if (c) return Object.assign(c, { stale: true });
      const err = new Error('Keine Kurse für „' + sym + '“ gefunden. Ist das Kürzel richtig und besteht eine Internetverbindung?');
      err.detail = e.detail || e.message;
      throw err;
    }
  }

  g.DATA = { version: 14, load, _coinbase: coinbase, _binance: binance, _merge: merge, _readCache: readCache };
})(window);
