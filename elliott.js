/* Elliott-Wellen-Rechenlogik ohne DOM. Kerzen: {t,o,h,l,c}. */
(function (g) {
  'use strict';

  function zigzag(c, pct) {
    if (!c || c.length < 3) return [];
    const f = pct / 100, out = [];
    let dir = 0, hi = 0, lo = 0, hiP = c[0].h, loP = c[0].l, skip = -1;
    /* skip: Kerze, deren Extrem schon Wendepunkt ist. Ihr Gegen-Extrem lag zeitlich wohl davor
       (z. B. Absturzkerze: erst Hoch, dann Tief) und zählt nicht als nächster Wendepunkt. */
    const push = (i, type, p, prov) => out.push({ i, t: c[i].t, p, type, prov: !!prov });
    for (let i = 1; i < c.length; i++) {
      const x = c[i];
      if (dir === 0) {
        if (x.h > hiP) { hi = i; hiP = x.h; }
        if (x.l < loP) { lo = i; loP = x.l; }
        if (hi > lo && hiP >= loP * (1 + f)) { push(lo, 'L', loP); dir = 1; }
        else if (lo > hi && loP <= hiP * (1 - f)) { push(hi, 'H', hiP); dir = -1; }
      } else if (dir === 1) {
        /* Das bisherige Hoch liegt sicher vor dieser Kerze: Reißt ihr Tief die Schwelle, ist es bestätigt –
           auch wenn dasselbe Tief unter dem letzten Tief liegt. Nur wenn die Kerze selbst ein neues Hoch macht,
           ist die Reihenfolge unklar; dann gilt das neue Hoch. */
        const pL = out[out.length - 1], newHigh = x.h > hiP;
        const canH = hi !== skip && hiP >= pL.p * (1 + f) && x.l <= hiP * (1 - f);
        /* Ein verlegtes Extrem bleibt vorläufig, bis der Gegenpunkt bestätigt ist. */
        if (canH && (!newHigh || x.l < pL.p)) { pL.prov = false; push(hi, 'H', hiP); dir = -1; lo = i; loP = x.l; }
        else if (x.l < pL.p) { out[out.length - 1] = { i, t: x.t, p: x.l, type: 'L', prov: true }; hi = i; hiP = x.c; skip = i; }
        else if (newHigh) { hi = i; hiP = x.h; }
      } else {
        const pH = out[out.length - 1], newLow = x.l < loP;
        const canL = lo !== skip && loP <= pH.p * (1 - f) && x.h >= loP * (1 + f);
        if (canL && (!newLow || x.h > pH.p)) { pH.prov = false; push(lo, 'L', loP); dir = 1; hi = i; hiP = x.h; }
        else if (x.h > pH.p) { out[out.length - 1] = { i, t: x.t, p: x.h, type: 'H', prov: true }; lo = i; loP = x.c; skip = i; }
        else if (newLow) { lo = i; loP = x.l; }
      }
    }
    if (dir === 1 && hi !== skip) push(hi, 'H', hiP, true);
    else if (dir === -1 && lo !== skip) push(lo, 'L', loP, true);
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
    /* Zeitprüfung: keine Welle darf im Vergleich zur ganzen Zählung nur ein Wimpernschlag sein. */
    const D = [1, 2, 3, 4, 5].map(k => P[k].t - P[k - 1].t), tot = Math.max(1, w5.t - s.t);
    const minShare = Math.min(...D) / tot;
    const timeBal = Math.min(D[0], D[2], D[4]) / Math.max(1, D[0], D[2], D[4]);
    return { dir: d, idx, w: { s, 1: w1, 2: w2, 3: w3, 4: w4, 5: w5 }, rules, size, fib: fib + balance, tight, r2, r4, minShare, timeBal,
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
      const time = 0.5 * c.timeBal + (c.minShare < 0.01 ? -3 : 0);
      c.score = 3 * c.size / maxSize + c.fib + rec + hard + time;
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
    if (!m) { if (last != null) genericSignals(res, null, pct); return res; }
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
      genericSignals(res, m, pct);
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
    const up = d === 1 ? 'über' : 'unter', dn = d === 1 ? 'unter' : 'über', ext = d === 1 ? 'Tief' : 'Hoch';
    const sig = (text, p, side, effect, kind) => res.signals.push({ text, p, side, effect, kind, dist: (p - last) / last });
    sig('Tagesschluss ' + up + ' ' + fmt(swingHi), swingHi, up, 'stützt das Hauptszenario (Korrektur beendet)', 'pro-main');
    if (lastLow && Math.abs(lastLow.p - C.p) > 1e-9) sig('Kurs ' + dn + ' ' + fmt(lastLow.p), lastLow.p, dn, 'Warnzeichen gegen das Hauptszenario', 'warn');
    sig('Neues ' + ext + ' ' + dn + ' ' + fmt(C.p), C.p, dn, 'Alternative wird aktiv (Welle C läuft weiter)', 'pro-alt');
    sig('Kurs ' + up + ' ' + fmt(res.invalid.alt), res.invalid.alt, up, 'macht die Alternative unwahrscheinlich', 'contra-alt');
  }

  /* Phasen Impuls, A, B: Bestätigungsmarke des letzten Zählpunkts und Auslöser der Alternative. */
  function genericSignals(res, m, pct) {
    const last = res.last, P = res.piv.filter(x => !x.prov);
    const sig = (text, p, side, effect, kind) => res.signals.push({ text, p, side, effect, kind, dist: (p - last) / last });
    if (m) {
      const key = keyOf(m), pt = m.w[key], cur = WAVE[key], f = pct / 100;
      const beyond = pt.type === 'H' ? 'über' : 'unter', back = pt.type === 'H' ? 'unter' : 'über', ext = pt.type === 'H' ? 'Hoch' : 'Tief';
      if (pt.prov) { const conf = pt.type === 'H' ? pt.p * (1 - f) : pt.p * (1 + f);
        sig('Tagesschluss ' + back + ' ' + fmt(conf), conf, back, 'bestätigt das Ende von ' + cur.cur + ' (stützt das Hauptszenario)', 'pro-main'); }
      sig('Neues ' + ext + ' ' + beyond + ' ' + fmt(pt.p), pt.p, beyond, 'Alternative wird aktiv (' + cur.cur + ' läuft weiter)', 'pro-alt');
      res.invalid.main = pt.p;
      const near = x => Math.abs(x.p - pt.p) / pt.p < 1e-6;
      const hi = [...P].reverse().find(x => x.type === 'H' && !near(x)), lo = [...P].reverse().find(x => x.type === 'L' && !near(x));
      if (hi && hi.p > last) sig('Tagesschluss über ' + fmt(hi.p), hi.p, 'über', 'letztes bestätigtes Hoch überwunden', 'mark');
      if (lo && lo.p < last) sig('Tagesschluss unter ' + fmt(lo.p), lo.p, 'unter', 'letztes bestätigtes Tief unterschritten', 'mark');
      return;
    }
    const hi = [...P].reverse().find(x => x.type === 'H'), lo = [...P].reverse().find(x => x.type === 'L');
    if (hi) sig('Tagesschluss über ' + fmt(hi.p), hi.p, 'über', 'letztes Hoch überwunden', 'mark');
    if (lo) sig('Tagesschluss unter ' + fmt(lo.p), lo.p, 'unter', 'letztes Tief unterschritten', 'mark');
  }

  /* Letzter Zählpunkt und Wellennamen je Phase. cur = Welle, die an diesem Punkt endet; nxt = Welle danach. */
  const keyOf = m => (m.w.C ? 'C' : m.w.B ? 'B' : m.w.A ? 'A' : 5);

  /* Zielzonen je Szenario – nur aus üblichen Fibonacci-Verhältnissen der aktuellen Zählung.
     Hauptszenario: die nächste Welle. Alternative: die Welle am letzten Zählpunkt läuft weiter
     (Zone = die nächsten beiden Verhältnisse jenseits des bisherigen Extrems). */
  function targetZones(a) {
    const m = a && a.main;
    if (!m) return null;
    const d = m.dir, w = m.w, key = keyOf(m), P = x => pctTxt(x).replace(' %', '');
    const Z = (p1, p2, label, extra) => {
      const lo = Math.min(p1, p2), hi = Math.max(p1, p2);
      return lo > 0 && hi > lo ? Object.assign({ lo, hi, label, dashed: false }, extra || {}) : null;
    };
    /* base + sign*r*unit für Verhältnisse r jenseits des aktuellen Anteils cur */
    const ahead = (base, sign, unit, cur, levels, name, fmtR, suf, pre) => {
      pre = pre || '';
      const next = levels.filter(r => r > cur + 0.01);
      if (!next.length || !(unit > 0)) return null;
      const r1 = next.length >= 2 ? next[0] : cur, r2 = next.length >= 2 ? next[1] : next[0];
      return Z(base + sign * r1 * unit, base + sign * r2 * unit, name + (next.length >= 2 ? ' ' + pre + fmtR(r1) + '–' + fmtR(r2) : ' bis ' + pre + fmtR(r2)) + suf, { r: [r1, r2] });
    };
    const X = r => String(r).replace('.', ','), R = Math.abs(w[5].p - w.s.p);
    let main = null, alt = null;
    if (key === 'C') {
      const len = Math.abs(w.B.p - w.C.p);
      main = Z(w.C.p + d * 0.382 * len, w.C.p + d * 0.618 * len, 'Erholung 38,2–61,8 % von C (' + fmt(w.B.p) + ' → ' + fmt(w.C.p) + ')');
      const v = a.sub && a.sub.vTargets;
      if (v && v.length === 2 && v.every(x => d * (x.p - w.C.p) < 0)) alt = Z(v[0].p, v[1].p, 'C läuft weiter: Teilschritt v = 0,382–0,618 × i', { floor: a.sub.floor || null });
      else {
        const lenA = Math.abs(w[5].p - w.A.p);
        alt = ahead(w.B.p, -d, lenA, Math.abs(w.B.p - w.C.p) / lenA, [0.618, 1, 1.618], 'C läuft weiter:', X, ' × A', 'C = ');
      }
    } else if (key === 'B') {
      const lenA = Math.abs(w[5].p - w.A.p);
      main = Z(w.B.p - d * 0.618 * lenA, w.B.p - d * 1 * lenA, 'Welle C = 0,618–1,0 × A (ab B ' + fmt(w.B.p) + ')');
      alt = ahead(w.A.p, d, lenA, Math.abs(w.B.p - w.A.p) / lenA, [0.5, 0.618, 0.786, 1], 'B läuft weiter: Rücklauf', P, ' % von A');
    } else if (key === 'A') {
      const lenA = Math.abs(w[5].p - w.A.p);
      main = Z(w.A.p + d * 0.382 * lenA, w.A.p + d * 0.618 * lenA, 'Gegenbewegung B: 38,2–61,8 % von A zurück');
      alt = ahead(w[5].p, -d, R, lenA / R, [0.382, 0.5, 0.618, 0.786, 1], 'A läuft weiter: Rücklauf', P, ' % des Impulses');
      if (alt) alt.dashed = true;
    } else {
      main = Z(w[5].p - d * 0.382 * R, w[5].p - d * 0.618 * R, 'Korrektur: 38,2–61,8 % des Impulses');
      const len1 = Math.abs(w[1].p - w.s.p);
      alt = ahead(w[4].p, d, len1, Math.abs(w[5].p - w[4].p) / len1, [0.618, 1, 1.618], 'Welle 5 läuft weiter:', X, ' × Welle 1', '5 = ');
    }
    return { key: String(key), main, alt };
  }
  const WAVE = {
    5: { cur: 'der Impuls', curN: 'Impuls', nxt: 'Korrektur' },
    A: { cur: 'Welle A', curN: 'Welle A', nxt: 'Gegenbewegung B' },
    B: { cur: 'Gegenbewegung B', curN: 'Gegenbewegung B', nxt: 'Welle C' },
    C: { cur: 'Welle C', curN: 'Korrektur', nxt: null }
  };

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
        : wn + ' bei ' + fmt(pt.p) + ' beendet (bestätigt) – ' + n.name + ' ' + ri(n.next) + ' läuft';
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

  /* Großes Bild: übergeordnete Zählung über die gesamte Historie und Rücklaufzonen des ganzen Impulses. */
  function bigPicture(candles) {
    if (!candles || candles.length < 400) return null;
    let best = null;
    for (const pct of [30, 25, 20]) {
      const cs = findCounts(zigzag(candles, pct), { window: 400, max: 400 })
        .filter(k => k.rules.every(r => r.ok) && k.minShare >= 0.01 && k.w[5].t - k.w.s.t >= 365 * 864e5);
      for (const k of cs) if (!best || k.size > best.k.size * 1.05 || (k.size >= best.k.size * 0.95 && k.score > best.k.score)) best = { k, pct };
      if (best) break;
    }
    if (!best) return null;
    const k = best.k, d = k.dir, s = k.w.s.p, p5 = k.w[5].p, R = Math.abs(p5 - s);
    const after = candles.filter(x => x.t > k.w[5].t);
    const last = candles[candles.length - 1].c;
    const deep = after.length ? (d === 1 ? Math.min(...after.map(x => x.l)) : Math.max(...after.map(x => x.h))) : last;
    const zones = [0.382, 0.5, 0.618, 0.786].map(r => ({ r, label: pctTxt(r), p: p5 - d * r * R })).filter(z => z.p > 0);
    const retr = Math.abs(p5 - deep) / R, retrNow = Math.abs(p5 - last) / R;
    const md = t => { const x = new Date(t); return String(x.getUTCMonth() + 1).padStart(2, '0') + '/' + x.getUTCFullYear(); };
    const word = d === 1 ? 'Aufwärtsimpuls' : 'Abwärtsimpuls';
    const z618 = zones.find(z => z.r === 0.618), z786 = zones.find(z => z.r === 0.786);
    const where = retr < 0.382 ? 'noch flacher als üblich – die große Korrektur hat womöglich noch Raum'
      : retr <= 0.786 ? 'in der typischen Zone für das Ende einer großen Korrektur'
      : retr < 1 ? 'tiefer als üblich, aber noch kein Regelbruch' : 'über den Start hinaus – diese große Zählung ist hinfällig';
    const text = 'Großer ' + word + ' von ' + fmt(s) + ' (' + md(k.w.s.t) + ') bis ' + fmt(p5) + ' (' + md(k.w[5].t) + '). '
      + 'Danach erwartet die Theorie eine Korrektur des ganzen Impulses, typisch bis ' + (z618 ? fmt(z618.p) : '–') + ' (61,8 %) oder ' + (z786 ? fmt(z786.p) : '–') + ' (78,6 %). '
      + 'Bisher weitester Rücklauf: ' + pctTxt(retr) + ' (' + fmt(deep) + ') – ' + where + '. Aktuell: ' + pctTxt(retrNow) + '.';
    return { count: k, pct: best.pct, dir: d, zones, retr, retrNow, deep, text,
      waves: ['s', 1, 2, 3, 4, 5].map(j => ({ n: j === 's' ? 'Start' : String(j), p: k.w[j].p, t: k.w[j].t })) };
  }

  /* Welches Szenario ist aktiv? Eine Regel für alle Phasen:
     Hauptszenario = die Welle NACH dem letzten Zählpunkt. Alternative = die Welle am letzten Zählpunkt läuft weiter.
     Die Alternative ist aktiv, solange der letzte Zählpunkt ein frisches, unbestätigtes Extrem ist (höchstens 2 Tage alt). */
  function scenarioState(a, candles, pct, now) {
    const m = a && a.main;
    if (!m) return null;
    const DAY = 864e5, d = m.dir, f = pct / 100, ar = x => (x === 1 ? '▲ ' : '▼ ');
    const key = keyOf(m), pt = m.w[key], W = WAVE[key], nx = nextOf(String(key), d).next;
    const isH = pt.type === 'H', ext = isH ? 'Hoch' : 'Tief', beyond = isH ? 'über' : 'unter', back = isH ? 'unter' : 'über';
    const n = candles.length, lastT = candles[n - 1].t;
    const st = k => { const s = a.signals.find(x => x.kind === k); return s ? sigState(s, candles, now) : null; };
    const ds = t => { const x = new Date(t); return String(x.getUTCDate()).padStart(2, '0') + '.' + String(x.getUTCMonth() + 1).padStart(2, '0') + '.'; };
    const conf = pt.prov ? (isH ? pt.p * (1 - f) : pt.p * (1 + f)) : null;
    const fresh = pt.prov && (lastT - pt.t) <= 2 * DAY;
    const nxName = W.nxt ? W.nxt + ' ' + (nx === 1 ? 'aufwärts' : 'abwärts') : (nx === 1 ? 'Anstieg' : 'Rückgang');
    const res = { active: 'main', key: String(key), main: { dir: nx }, alt: { dir: -nx } };
    res.main.text = ar(nx) + nxName + ': ' + W.curN + ' bei ' + fmt(pt.p) + ' beendet';
    res.main.cond = 'gilt, solange kein neues ' + ext + ' ' + beyond + ' ' + fmt(pt.p) + ' entsteht';
    res.alt.text = ar(-nx) + W.cur.replace(/^der /, '') + ' läuft weiter (neues ' + ext + ' ' + beyond + ' ' + fmt(pt.p) + ')';
    res.alt.cond = 'wird aktiv bei neuem ' + ext + ' ' + beyond + ' ' + fmt(pt.p);
    const sup = st('pro-main'), warn = st('warn'), unl = st('contra-alt');
    if (fresh) {
      res.active = 'alt';
      res.alt.text = ar(-nx) + W.cur.replace(/^der /, '') + ' läuft weiter – neues ' + ext + ' bei ' + fmt(pt.p) + ' am ' + ds(pt.t);
      res.alt.badge = 'aktiv – neues ' + ext + ' am ' + ds(pt.t);
      res.alt.cond = 'bleibt aktiv, solange neue ' + (isH ? 'Hochs' : 'Tiefs') + ' entstehen';
      res.main.badge = 'noch nicht begonnen';
      res.main.cond = 'beginnt, wenn das ' + ext + ' von ' + fmt(pt.p) + ' 2 Tage hält (bestätigt ' + back + ' ' + fmt(conf) + ')';
    } else {
      res.main.badge = sup && sup.closed ? 'aktiv · bestätigt'
        : pt.prov ? 'aktiv · Wende noch unbestätigt (bestätigt ' + back + ' ' + fmt(conf) + ')'
        : warn && (warn.now || warn.closed) ? 'aktiv · Warnzeichen' : 'aktiv';
      res.alt.badge = unl && (unl.now || unl.closed) ? 'unwahrscheinlich' : warn && (warn.now || warn.closed) ? 'möglich · Warnzeichen' : 'möglich';
    }
    res.validCount = a.mainValid;
    return res;
  }

  /* Übergeordnete Richtung (Woche) aus dem Großen Bild: Wie weit ist die Korrektur des großen Impulses?
     Nur Kerzen bis zum jeweiligen Tag (kein Vorgriff). */
  function weekState(candles, b) {
    if (!b) return null;
    const d = b.dir, q = p => d * p, P5 = b.count.w[5], S = b.count.w.s, R = Math.abs(P5.p - S.p);
    const imp = fmt(S.p) + ' → ' + fmt(P5.p), f = b.pct / 100, r = b.retr;
    const zone = pctTxt(r) + (r < 0.382 ? ' – flacher als üblich' : r <= 0.786 ? ' – übliche Zone' : ' – tiefer als üblich');
    const up = d === 1 ? 'über' : 'unter', dn = d === 1 ? 'unter' : 'über', lowN = d === 1 ? 'Tief' : 'Hoch';
    const T = (to, how, p) => ({ to, dir: to === 'long' ? d : to === 'short' ? -d : null, how, p });
    const out = (dir, state, sub, head, trig) => ({ dir, state, sub, imp, head: head || '', trig: trig || [] });
    if (r >= 1) return out(null, 'void', 'Große Zählung ' + imp + ' hinfällig (Kurs unter dem Start)', 'Große Zählung hinfällig');
    const seg = candles.filter(x => x.t >= P5.t);
    const pv = zigzag(seg, b.pct).filter(x => x.t > P5.t);
    const topT = d === 1 ? 'H' : 'L', tops = pv.filter(x => x.type === topT), bots = pv.filter(x => x.type !== topT);
    if (!bots.length) return out(-d, 'short', 'Korrektur des großen Impulses ' + imp + ' beginnt (' + zone + ')', 'Große Korrektur beginnt');
    const Cp = bots.reduce((m, x) => (q(x.p) < q(m.p) ? x : m));
    /* Ist der ganze Rückgang seit dem Hoch selbst fünfteilig, ist er erst Welle A der großen Korrektur. */
    const deepP = d === 1 ? Math.min(...seg.map(x => x.l)) : Math.max(...seg.map(x => x.h));
    for (const p of [15, 20, 25, 30]) {
      const m = analyze(candles, p).main;
      if (m && m.dir === -d && m.rules.every(x => x.ok) && Math.abs(m.w.s.p - P5.p) <= 0.1 * R && m.w[1].t > P5.t
          && Math.abs(m.w[5].p - deepP) / deepP < 0.01)
        return out(-d, 'short', 'Rückgang ' + fmt(P5.p) + ' → ' + fmt(m.w[5].p) + ' ist fünfteilig = erst Welle A der großen Korrektur (' + zone + ') – erwartet: B, danach C', 'Große Korrektur läuft – bisher erst Welle A');
    }
    const B = tops.filter(x => x.t < Cp.t).reduce((m, x) => (!m || q(x.p) > q(m.p) ? x : m), null);
    const A = B ? bots.filter(x => x.t < B.t).reduce((m, x) => (!m || q(x.p) < q(m.p) ? x : m), null) : null;
    if (!A || !B) return out(-d, 'short', 'Korrektur des großen Impulses ' + imp + ' läuft (' + zone + ')', 'Große Korrektur läuft');
    if (r < 0.382) return out(-d, 'short', 'Korrektur des großen Impulses ' + imp + ' läuft (' + zone + ')', 'Große Korrektur läuft');
    const last = candles[candles.length - 1].c;
    const abc = 'A ' + fmt(A.p) + ' · B ' + fmt(B.p) + ' · C ' + fmt(Cp.p);
    if (q(last) > q(B.p)) return out(d, 'long', 'Große Korrektur beendet (' + abc + '), Kurs ' + up + ' B ' + fmt(B.p), 'Große Korrektur beendet', [T('open', 'ab Tagesschluss ' + dn, B.p)]);
    const after = seg.filter(x => x.t > Cp.t), cf = 0.15;
    const reb = after.length ? (d === 1 ? Math.max(...after.map(x => x.h)) : Math.min(...after.map(x => x.l))) : Cp.p;
    const confP = d === 1 ? Cp.p * (1 + cf) : Cp.p * (1 - cf);
    if (q(reb) < q(confP)) return out(-d, 'short', 'C der großen Korrektur evtl. bei ' + fmt(Cp.p) + ' beendet (' + abc + ', ' + zone + ') – bestätigt ' + up + ' ' + fmt(confP), 'Große Korrektur evtl. bald beendet – noch unbestätigt', [T('open', 'ab Kurs ' + up, confP)]);
    void f;
    return out(null, 'open', 'Große Korrektur evtl. beendet (' + abc + ', ' + zone + ') – Long erst ' + up + ' ' + fmt(B.p), 'Große Korrektur vielleicht vorbei', [T('long', 'ab Tagesschluss ' + up, B.p), T('short', 'bei neuem ' + lowN + ' ' + dn, Cp.p)]);
  }

  /* Richtung je Zeiteinheit: Tag = aktives Szenario der aktuellen Zählung, Woche = Großes Bild (weekState). */
  function tfDirs(sc, w) {
    let day = null;
    if (sc) day = sc.active === 'main'
      ? { dir: sc.main.dir, alt: false, sub: sc.main.text.slice(2) }
      : { dir: sc.alt.dir, alt: true, sub: 'Alternative aktiv: ' + sc.alt.text.slice(2) };
    return { day, week: w || null };
  }

  /* Verlauf nachrechnen: je vergangenem Tag nur mit den bis dahin bekannten Tageskerzen. Neueste zuerst. */
  function backfill(candles, pct, days) {
    const n = candles ? candles.length : 0, out = [];
    if (!n) return out;
    const lastP = candles[n - 1].c, DAY = 864e5;
    for (let k = 0; k < Math.min(days || 60, n); k++) {
      const c = candles.slice(0, n - k), x = c[c.length - 1];
      const a = analyze(c, pct), s = scenarioState(a, c, pct, k ? x.t + DAY : undefined);
      const w = weekState(c, bigPicture(c));
      const st = !s ? 'none' : s.active === 'alt' ? 'alt' : s.main.dir === 1 ? 'long' : 'short';
      out.push({ t: x.t, p: x.c, today: k === 0, state: st, dayDir: s ? (s.active === 'alt' ? s.alt.dir : s.main.dir) : null,
        week: w ? w.dir : null, weekState: w ? w.state : 'none', weekText: w ? w.sub : '',
        text: !s ? 'keine Zählung' : (s.active === 'alt' ? 'Alternative aktiv: ' + s.alt.text.slice(2) : s.main.text.slice(2)),
        since: (lastP - x.c) / x.c, change: false, weekChange: false });
    }
    for (let i = 0; i < out.length - 1; i++) { out[i].change = out[i].state !== out[i + 1].state; out[i].weekChange = out[i].weekState !== out[i + 1].weekState; }
    return out;
  }

  g.EW = { version: 14, targetZones, backfill, tfDirs, weekState, bigPicture, scenarioState, zigzag, findCounts, analyze, overview, sigState, histAdd, _nextOf: nextOf, fmt, pctTxt };
})(typeof window !== 'undefined' ? window : globalThis);
