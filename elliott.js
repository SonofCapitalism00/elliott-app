/* Elliott-Wellen-Rechenlogik ohne DOM. Kerzen: {t,o,h,l,c}. */
(function (g) {
  'use strict';

  function zigzag(c, pct) {
    if (!c || c.length < 3) return [];
    const f = pct / 100, out = [];
    let dir = 0, hi = 0, lo = 0;
    const push = (i, type, prov) => out.push({ i, t: c[i].t, p: type === 'H' ? c[i].h : c[i].l, type, prov: !!prov });
    for (let i = 1; i < c.length; i++) {
      const x = c[i];
      if (dir === 0) {
        if (x.h > c[hi].h) hi = i;
        if (x.l < c[lo].l) lo = i;
        if (hi > lo && c[hi].h >= c[lo].l * (1 + f)) { push(lo, 'L'); dir = 1; }
        else if (lo > hi && c[lo].l <= c[hi].h * (1 - f)) { push(hi, 'H'); dir = -1; }
      } else if (dir === 1) {
        const pL = out[out.length - 1];
        if (x.l < pL.p) { out[out.length - 1] = { i, t: x.t, p: x.l, type: 'L', prov: false }; hi = i; }
        else if (x.h > c[hi].h) hi = i;
        else if (x.l <= c[hi].h * (1 - f)) { push(hi, 'H'); dir = -1; lo = i; }
      } else {
        const pH = out[out.length - 1];
        if (x.h > pH.p) { out[out.length - 1] = { i, t: x.t, p: x.h, type: 'H', prov: false }; lo = i; }
        else if (x.l < c[lo].l) lo = i;
        else if (x.h >= c[lo].l * (1 + f)) { push(lo, 'L'); dir = 1; hi = i; }
      }
    }
    if (dir === 1) push(hi, 'H', true);
    else if (dir === -1) push(lo, 'L', true);
    return out;
  }

  const fmt = v => {
    if (v == null || !isFinite(v)) return '–';
    const a = Math.abs(v);
    if (a >= 100) return Math.round(v).toLocaleString('de-DE');
    const sig = a >= 10 ? 2 : a >= 1 ? 3 : Math.max(4, 1 - Math.floor(Math.log10(a || 1)) + 2);
    return v.toLocaleString('de-DE', { maximumFractionDigits: sig, minimumFractionDigits: 0 });
  };
  const pctTxt = r => (Math.round(r * 1000) / 10).toLocaleString('de-DE') + ' %';
  const between = (r, a, b) => r >= a && r <= b;

  /* Sucht Aufwärtsimpulse auf normalisierten Pivots (q = d*p, Typ U = Hoch in Impulsrichtung). */
  function upCounts(pv, d) {
    const n = pv.length, res = [];
    const q = i => d * pv[i].p;
    const isTop = i => pv[i].type === (d === 1 ? 'H' : 'L');
    const maxQ = (a, b, top) => { let m = -Infinity; for (let k = a; k <= b; k++) if (isTop(k) === top) m = Math.max(m, top ? q(k) : -q(k)); return m; };
    const isMax = (i, a, b) => { for (let k = a; k <= b; k++) if (isTop(k) && q(k) > q(i)) return false; return true; };
    const isMin = (i, a, b) => { for (let k = a; k <= b; k++) if (!isTop(k) && q(k) < q(i)) return false; return true; };
    for (let s = 0; s < n; s++) {
      if (isTop(s)) continue;
      for (let a = s + 1; a < n; a++) {
        if (!isTop(a) || !isMin(s, s, a)) continue;
        for (let b = a + 1; b < n; b++) {
          if (isTop(b) || q(b) <= q(s) || !isMax(a, s, b)) continue;
          for (let c = b + 1; c < n; c++) {
            if (!isTop(c) || q(c) <= q(a) || !isMin(b, a, c)) continue;
            for (let e = c + 1; e < n; e++) {
              if (isTop(e) || !isMax(c, b, e)) continue;
              for (let f = e + 1; f < n; f++) {
                if (!isTop(f) || q(f) <= q(c) || !isMin(e, c, f)) continue;
                if (!isMax(f, s, n - 1)) continue;   /* Welle 5 = Extrem bis heute */
                res.push([s, a, b, c, e, f]);
              }
            }
          }
        }
      }
    }
    void maxQ;
    return res;
  }

  function buildCount(pv, idx, d) {
    const P = idx.map(i => pv[i]);
    const [s, w1, w2, w3, w4, w5] = P;
    const L1 = Math.abs(w1.p - s.p), L3 = Math.abs(w3.p - w2.p), L5 = Math.abs(w5.p - w4.p);
    const r2 = Math.abs(w1.p - w2.p) / L1, r4 = Math.abs(w3.p - w4.p) / L3;
    const m2 = d * (w2.p - s.p), m4 = d * (w4.p - w1.p);
    const shortest3 = L3 < L1 && L3 < L5;
    const rules = [
      { name: 'w2', ok: m2 > 0, margin: m2, text: 'Welle 2 bleibt ' + (d === 1 ? 'über' : 'unter') + ' dem Start (' + fmt(s.p) + ')' },
      { name: 'w3', ok: !shortest3, margin: Math.max(L3 - L1, L3 - L5), text: 'Welle 3 ist nicht die kürzeste (W1 ' + fmt(L1) + ', W3 ' + fmt(L3) + ', W5 ' + fmt(L5) + ')' },
      { name: 'w4', ok: m4 > 0, margin: m4, text: 'Welle 4 überlappt Welle 1 nicht (Abstand ' + fmt(m4) + ')' }
    ];
    const size = Math.abs(Math.log(w5.p / s.p));
    const lg = [Math.abs(Math.log(w1.p / s.p)), Math.abs(Math.log(w3.p / w2.p)), Math.abs(Math.log(w5.p / w4.p))];
    const balance = Math.min(...lg) / Math.max(...lg);
    let fib = 0;
    if (between(r2, 0.382, 0.786)) fib += 1;
    if (between(r4, 0.236, 0.618)) fib += 1;
    if (L3 >= L1) fib += 0.5;
    const tight = rules.some(r => r.ok && r.margin < Math.abs(w5.p - s.p) * 0.02);
    return { dir: d, idx, w: { s, 1: w1, 2: w2, 3: w3, 4: w4, 5: w5 }, rules, size, fib: fib + balance, tight, r2, r4,
      score: 0, phase: 'impulse' };
  }

  function addCorrection(cnt, pv) {
    const d = cnt.dir, i5 = cnt.idx[5], q = p => d * p;
    const after = pv.slice(i5 + 1).map((x, k) => Object.assign({ k: i5 + 1 + k }, x));
    const tops = after.filter(x => x.type === (d === 1 ? 'H' : 'L'));
    const bots = after.filter(x => x.type !== (d === 1 ? 'H' : 'L'));
    if (!bots.length) return;
    let best = null;
    for (const B of tops) {
      const lowsBefore = bots.filter(x => x.k < B.k);
      if (!lowsBefore.length) continue;
      const A = lowsBefore.reduce((m, x) => (q(x.p) < q(m.p) ? x : m));
      const retr = Math.abs(B.p - A.p) / Math.abs(cnt.w[5].p - A.p);
      if (retr >= 1) continue;
      const sw = Math.abs(B.p - A.p);
      if (!best || sw > best.sw) best = { A, B, sw, retr };
    }
    if (!best) {
      cnt.w.A = bots.reduce((m, x) => (q(x.p) < q(m.p) ? x : m));
      cnt.phase = 'A';
      return;
    }
    cnt.w.A = best.A; cnt.w.B = best.B; cnt.rB = best.retr;
    const lowsAfter = bots.filter(x => x.k > best.B.k);
    if (lowsAfter.length) {
      cnt.w.C = lowsAfter.reduce((m, x) => (q(x.p) < q(m.p) ? x : m));
      cnt.phase = 'C';
    } else cnt.phase = 'B';
  }

  function findCounts(piv, opts) {
    const o = Object.assign({ window: 40, max: 12 }, opts || {});
    if (!piv || piv.length < 6) return [];
    const off = Math.max(0, piv.length - o.window), pv = piv.slice(off);
    let all = [];
    for (const d of [1, -1]) for (const idx of upCounts(pv, d)) all.push(buildCount(pv, idx, d));
    if (!all.length) return [];
    const maxSize = Math.max(...all.map(c => c.size));
    const lastT = pv[pv.length - 1].t, firstT = pv[0].t;
    for (const c of all) {
      const rec = (c.w[5].t - firstT) / Math.max(1, lastT - firstT);
      const hard = c.rules.every(r => r.ok) ? 0 : -10;
      c.score = 3 * c.size / maxSize + c.fib + rec + hard;
      addCorrection(c, pv);
      c.idx = c.idx.map(i => i + off);
    }
    all.sort((a, b) => b.score - a.score);
    return all.slice(0, o.max);
  }

  function analyze(candles, pct) {
    const piv = zigzag(candles, pct);
    const counts = findCounts(piv);
    const last = candles.length ? candles[candles.length - 1].c : null;
    const res = { piv, counts, main: counts[0] || null, alt: counts[1] || null, fibs: [], sub: { labels: [], floor: null, rule: null },
      scenarios: null, invalid: { main: null, alt: null }, signals: [], last };
    const m = res.main;
    res.validCount = counts.filter(c => c.rules.every(r => r.ok)).length;
    res.mainValid = !!m && m.rules.every(r => r.ok);
    if (!m) { if (last != null) genericSignals(res, null); return res; }
    const d = m.dir, s = m.w.s.p, p5 = m.w[5].p, R = Math.abs(p5 - s);
    [0.382, 0.5, 0.618, 0.786].forEach(r => res.fibs.push({ label: pctTxt(r) + ' Impuls', p: p5 - d * r * R, kind: 'imp' }));
    const A = m.w.A, B = m.w.B, C = m.w.C;
    if (A && B) {
      const lenA = Math.abs(p5 - A.p);
      [[0.618, '0,618'], [1, '1,0'], [1.618, '1,618']].forEach(([k, t]) => res.fibs.push({ label: 'C = ' + t + ' × A', p: B.p - d * k * lenA, kind: 'c' }));
    }
    if (C) {
      const lenC = Math.abs(B.p - C.p);
      [0.382, 0.5].forEach(r => res.fibs.push({ label: pctTxt(r) + ' von C', p: C.p + d * r * lenC, kind: 'retC' }));
      res.fibs = res.fibs.filter(f => f.p > 0);
      subCount(res, candles, pct, m);
      scenariosC(res, m);
    } else {
      res.fibs = res.fibs.filter(f => f.p > 0);
      genericSignals(res, m);
    }
    return res;
  }

  function subCount(res, candles, pct, m) {
    const d = m.dir, B = m.w.B;
    const sp = zigzag(candles, Math.max(5, pct * 0.6)).filter(x => x.t > B.t);
    const names = ['i', 'ii', 'iii', 'iv', 'v'];
    const pts = sp.slice(0, 5);
    if (pts.length && pts[0].type === B.type) pts.shift();
    res.sub.labels = pts.map((x, k) => ({ t: x.t, p: x.p, text: names[k] + (x.prov ? '?' : ''), prov: x.prov, type: x.type }));
    if (pts.length >= 4) {
      const [i1, i2, i3, i4] = pts;
      const lenI = Math.abs(i1.p - B.p), lenIII = Math.abs(i3.p - i2.p);
      const noOverlap = d * (i1.p - i4.p) > 0;
      res.sub.rule = { ok: noOverlap, text: 'Welle iv (' + fmt(i4.p) + ') überlappt Welle i (' + fmt(i1.p) + ') ' + (noOverlap ? 'nicht' : '– Feinzählung verletzt') };
      if (noOverlap && lenIII > 0) {
        const fl = i4.p - d * lenIII;
        res.sub.floor = fl > 0 ? fl : null;
        res.sub.lenI = lenI;
        res.sub.vTargets = [[0.382, '0,382'], [0.618, '0,618']].map(([k, t]) => ({ label: 'v = ' + t + ' × i', p: i4.p - d * k * lenI })).filter(v => v.p > 0);
      }
    }
  }

  function scenariosC(res, m) {
    const d = m.dir, C = m.w.C, B = m.w.B, last = res.last;
    const lenC = Math.abs(B.p - C.p);
    const L = res.sub.labels;
    const ups = L.filter(x => x.type === B.type && !x.prov);
    const swingHi = ups.length ? ups[ups.length - 1].p : B.p;
    const lastLow = L.length && L[L.length - 1].type !== B.type ? L[L.length - 1] : null;
    const ret382 = C.p + d * 0.382 * lenC;
    const p1 = swingHi + d * 0.01 * lenC;
    const mainPath = [{ p: last, label: 'jetzt' }, { p: p1, label: 'über ' + fmt(swingHi) }, { p: p1 - d * 0.382 * Math.abs(p1 - C.p), label: 'Rücksetzer' }, { p: ret382, label: fmt(ret382) }];
    const cands = res.fibs.filter(f => d * (f.p - C.p) < 0).map(f => f.p).concat((res.sub.vTargets || []).map(v => v.p)).filter(p => d * (p - C.p) < 0);
    const pos = cands.filter(p => p > 0);
    const altT = pos.length ? pos.reduce((a, b) => (Math.abs(b - C.p) < Math.abs(a - C.p) ? b : a)) : Math.max(C.p * 0.5, C.p - d * 0.1 * lenC);
    const altPath = [{ p: last, label: 'jetzt' }, { p: last + d * 0.25 * Math.abs(swingHi - last), label: 'kleine Erholung' }, { p: altT, label: fmt(altT) }, { p: altT + d * 0.25 * lenC, label: 'Wende' }];
    res.scenarios = { main: mainPath, alt: altPath, altTarget: altT };
    const i1 = L.find(x => x.text.startsWith('i') && x.text.replace('?', '') === 'i');
    res.invalid.main = C.p;
    res.invalid.alt = i1 && L.length >= 4 ? i1.p : ret382;
    const up = d === 1 ? 'über' : 'unter', dn = d === 1 ? 'unter' : 'über';
    const sig = (text, p, side, effect) => res.signals.push({ text, p, side, effect, dist: (p - last) / last });
    sig('Tagesschluss ' + up + ' ' + fmt(swingHi), swingHi, up, 'stützt das Hauptszenario (Korrektur beendet)');
    if (lastLow && Math.abs(lastLow.p - C.p) > 1e-9) sig('Bruch ' + dn + ' ' + fmt(lastLow.p), lastLow.p, dn, 'frühes Warnzeichen für die Alternative');
    sig('Tagesschluss ' + dn + ' ' + fmt(C.p), C.p, dn, 'aktiviert die Alternative (Welle C läuft weiter)');
    sig((d === 1 ? 'Anstieg' : 'Rückgang') + ' ' + up + ' ' + fmt(res.invalid.alt), res.invalid.alt, up, 'macht die Alternative unwahrscheinlich');
  }

  function genericSignals(res, m) {
    const last = res.last, P = res.piv.filter(x => !x.prov);
    const hi = [...P].reverse().find(x => x.type === 'H'), lo = [...P].reverse().find(x => x.type === 'L');
    const sig = (text, p, side, effect) => res.signals.push({ text, p, side, effect, dist: (p - last) / last });
    if (hi) sig('Tagesschluss über ' + fmt(hi.p), hi.p, 'über', 'letztes Hoch überwunden');
    if (lo) sig('Tagesschluss unter ' + fmt(lo.p), lo.p, 'unter', 'letztes Tief unterschritten');
    if (m) res.invalid.main = m.phase === 'impulse' ? m.w[4].p : (m.w.A ? m.w[5].p : null);
  }

  /* Welche Welle folgt auf den letzten Zählpunkt, und wohin geht es danach (+1 auf, -1 ab)? */
  function nextOf(key, d) {
    if (key === 'C') return { next: d, mid: d, name: 'neuer Impuls' };
    if (key === 'B') return { next: -d, mid: d, name: 'Welle C' };
    if (key === 'A') return { next: d, mid: -d, name: 'Welle B' };
    return { next: -d, mid: -d, name: 'Korrektur A' };
  }

  /* Gesamtbild über mehrere Mindestbewegungen. */
  function overview(candles, pcts) {
    pcts = pcts || [5, 8, 10, 12, 15, 20, 25, 30];
    const rows = [], cnt = {}, ri = d => (d === 1 ? 'aufwärts' : 'abwärts');
    const last = candles && candles.length ? candles[candles.length - 1].c : null;
    for (const pct of pcts) {
      const a = analyze(candles, pct), m = a.main;
      if (!m) { rows.push({ pct, ok: false, text: 'keine Zählung' }); continue; }
      const key = m.w.C ? 'C' : m.w.B ? 'B' : m.w.A ? 'A' : '5', pt = m.w[key], f = pct / 100;
      const n = nextOf(key, m.dir), prov = !!pt.prov;
      const confirm = prov ? (pt.type === 'H' ? pt.p * (1 - f) : pt.p * (1 + f)) : null;
      const wn = key === '5' ? 'Welle 5' : 'Welle ' + key;
      const text = prov
        ? wn + ' evtl. bei ' + fmt(pt.p) + ' beendet (bestätigt ' + (pt.type === 'H' ? 'unter ' : 'über ') + fmt(confirm) + ') – dann ' + n.name + ' ' + ri(n.next)
        : wn + ' bei ' + fmt(pt.p) + ' abgeschlossen – ' + n.name + ' ' + ri(n.next) + ' läuft';
      rows.push({ pct, ok: true, valid: a.mainValid, dir: m.dir, phase: m.phase, last: key, lastP: pt.p, prov, confirm, next: n.next, mid: n.mid, text });
      const seen = new Set();
      a.signals.map(s => s.p).concat(a.invalid.main != null ? [a.invalid.main] : []).forEach(p => {
        const k = (+p).toPrecision(10); if (seen.has(k)) return; seen.add(k); cnt[k] = (cnt[k] || 0) + 1; });
    }
    const ok = rows.filter(r => r.ok), need = Math.ceil(pcts.length / 2);
    const near = { up: ok.filter(r => r.next === 1).length, down: ok.filter(r => r.next === -1).length, none: rows.length - ok.length,
      upUnconf: ok.filter(r => r.next === 1 && r.prov).length, downUnconf: ok.filter(r => r.next === -1 && r.prov).length };
    const mid = { up: ok.filter(r => r.mid === 1).length, down: ok.filter(r => r.mid === -1).length };
    const levels = Object.keys(cnt).map(k => ({ p: +k, n: cnt[k] })).filter(l => l.n >= need && l.p > 0).sort((x, y) => y.p - x.p);
    return { rows, near, mid, levels, total: pcts.length, last };
  }

  /* Stand eines Signals: aktuell erreicht? Am letzten abgeschlossenen Tag bestätigt? */
  function sigState(s, candles, now) {
    const DAY = 864e5, n = candles.length, L = candles[n - 1];
    const open = L.t + DAY > (now == null ? Date.now() : now);
    const C = open ? candles[n - 2] : L;
    const beyond = v => (s.side === 'über' ? v > s.p : v < s.p);
    return { open, now: beyond(L.c), closed: !!C && beyond(C.c), closedT: C ? C.t : null, closeAt: L.t + DAY };
  }

  /* Tagesverlauf: ein Eintrag pro Tag (der heutige wird überschrieben), höchstens max Einträge. */
  function histAdd(list, e, max) {
    const out = (list || []).filter(x => x && x.d !== e.d).concat([e]).sort((a, b) => (a.d < b.d ? -1 : 1));
    return out.slice(-(max || 180));
  }

  /* Welches Szenario ist aktiv? Liefert Haupt- und Alternativszenario mit Richtung, Text, Bedingung und Status. */
  function scenarioState(a, candles, pct, now) {
    const m = a && a.main;
    if (!m) return null;
    const DAY = 864e5, d = m.dir, f = pct / 100, ar = x => (x === 1 ? '▲ ' : '▼ ');
    const ab = d === 1 ? 'über' : 'unter', be = d === 1 ? 'unter' : 'über', ext = d === 1 ? 'Tief' : 'Hoch';
    const n = candles.length, lastT = candles[n - 1].t;
    const st = re => { const s = a.signals.find(x => re.test(x.effect)); return s ? sigState(s, candles, now) : null; };
    const ds = t => { const x = new Date(t); return String(x.getUTCDate()).padStart(2, '0') + '.' + String(x.getUTCMonth() + 1).padStart(2, '0') + '.'; };
    const res = { active: 'main', main: { dir: d }, alt: { dir: -d } };
    if (m.phase === 'C') {
      const C = m.w.C, conf = C.prov ? (C.type === 'H' ? C.p * (1 - f) : C.p * (1 + f)) : null;
      const fresh = C.prov && (lastT - C.t) <= 2 * DAY;
      const sup = st(/stützt/), warn = st(/Warnzeichen/), unl = st(/unwahrscheinlich/);
      res.main.text = ar(d) + (d === 1 ? 'Anstieg' : 'Rückgang') + ': Korrektur bei ' + fmt(C.p) + ' beendet';
      res.main.cond = 'gilt, solange der Tagesschluss ' + ab + ' ' + fmt(C.p) + ' bleibt';
      res.alt.text = ar(-d) + 'Welle C läuft weiter (neues ' + ext + ' ' + be + ' ' + fmt(C.p) + ')';
      res.alt.cond = 'aktiv, sobald ein neues ' + ext + ' ' + be + ' dem bisherigen entsteht';
      if (fresh) {
        res.active = 'alt';
        res.alt.badge = 'aktiv – neues ' + ext + ' am ' + ds(C.t);
        res.main.badge = 'noch nicht begonnen';
        res.main.cond = 'beginnt erst, wenn das ' + ext + ' von ' + fmt(C.p) + ' hält';
      } else {
        res.main.badge = sup && sup.closed ? 'aktiv · bestätigt'
          : C.prov ? 'aktiv · Wende noch unbestätigt (bestätigt ' + (C.type === 'H' ? 'unter ' : 'über ') + fmt(conf) + ')'
          : warn && (warn.now || warn.closed) ? 'aktiv · Warnzeichen' : 'aktiv';
        res.alt.badge = unl && (unl.now || unl.closed) ? 'unwahrscheinlich' : warn && (warn.now || warn.closed) ? 'möglich · Warnzeichen' : 'möglich';
      }
    } else {
      const w = m.w;
      if (m.phase === 'impulse') {
        res.main.text = ar(d) + 'Impuls ' + (d === 1 ? 'aufwärts' : 'abwärts') + ' läuft weiter';
        res.main.cond = 'gilt, solange ' + ab + ' ' + fmt(w[4].p);
        res.alt.text = ar(-d) + 'Impuls beendet, Korrektur beginnt';
        res.alt.cond = 'wahrscheinlicher bei Tagesschluss ' + be + ' ' + fmt(w[4].p);
      } else {
        res.main.dir = -d; res.alt.dir = d;
        res.main.text = ar(-d) + 'Korrektur läuft (Welle ' + m.phase + ')';
        res.main.cond = 'gilt, solange ' + be + ' ' + fmt(w[5].p);
        res.alt.text = ar(d) + 'Korrektur vorbei, Trend geht weiter';
        res.alt.cond = 'bei neuem ' + (d === 1 ? 'Hoch über ' : 'Tief unter ') + fmt(w[5].p);
      }
      res.main.badge = 'aktiv'; res.alt.badge = 'möglich';
    }
    res.validCount = a.mainValid;
    return res;
  }

  g.EW = { version: 7, scenarioState, zigzag, findCounts, analyze, overview, sigState, histAdd, _nextOf: nextOf, fmt, pctTxt };
})(typeof window !== 'undefined' ? window : globalThis);
