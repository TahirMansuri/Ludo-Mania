/* ===== लूडो के नियम =====
   यहाँ सिर्फ़ खेल का हिसाब है, चित्र या आवाज़ नहीं; इसलिए अलग से जाँचा जा सकता है।
   seat: 0 नीचे-बाएँ, 1 ऊपर-बाएँ, 2 ऊपर-दाएँ, 3 नीचे-दाएँ (घड़ी की दिशा)।
   गोटी की जगह pos: -1 घर में बंद, 0 से 50 बाहर का रास्ता, 51 से 55 अपनी रंगीन गली, 56 मंज़िल। */
const Ludo = (() => {
  const HOME = 56, LANE = 51, SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
  const RING = []; { const go = (c, r, dc, dr, n) => { for (let i = 0; i < n; i++) RING.push([c + dc * i, r + dr * i]); };
    go(6, 13, 0, -1, 5); go(5, 8, -1, 0, 6); go(0, 7, 0, -1, 1); go(0, 6, 1, 0, 6); go(6, 5, 0, -1, 6); go(7, 0, 0, 0, 1); go(8, 0, 0, 1, 6); go(9, 6, 1, 0, 6); go(14, 7, 0, 0, 1); go(14, 8, -1, 0, 6); go(8, 9, 0, 1, 6); go(7, 14, 0, 0, 1); go(6, 14, 0, 0, 1); }
  const turn = ([c, r], k) => { for (; k > 0; k--) [c, r] = [14 - r, c]; return [c, r]; };   // घड़ी की दिशा में चौथाई चक्कर
  const YARD = [[1.5, 10.5], [3.5, 10.5], [1.5, 12.5], [3.5, 12.5]].map(([a, b]) => [a, b]);
  const ring = (seat, pos) => pos >= 0 && pos < LANE ? (pos + 13 * seat) % 52 : -1;
  // बोर्ड के ख़ाने में बीच का बिंदु (कॉलम, पंक्ति), 0 से 14
  const cell = (seat, i, pos) => pos < 0 ? turn(YARD[i], seat) : pos < LANE ? RING[ring(seat, pos)] : pos < HOME ? turn([7, 13 - (pos - LANE)], seat) : turn([7 + [-.62, 0, .62, 0][i], 8.05 - (i === 3 ? .5 : 0) + (i === 1 ? .12 : 0)], seat);
  const fresh = seats => ({ seats: [...seats].sort((a, b) => a - b), t: Object.fromEntries(seats.map(s => [s, [-1, -1, -1, -1]])), turn: Math.min(...seats), six: 0, die: 0, rank: [], rolls: 0 });
  const done = (g, s) => g.t[s].every(p => p === HOME);
  // इस ख़ाने पर किस-किसकी गोटियाँ हैं
  const at = (g, r) => { const o = []; for (const s of g.seats) g.t[s].forEach((p, i) => { if (r >= 0 && ring(s, p) === r) o.push([s, i]); }); return o; };
  const target = (p, d) => p === HOME ? null : p < 0 ? (d === 6 ? 0 : null) : p + d <= HOME ? p + d : null;
  const moves = (g, s = g.turn, d = g.die) => g.t[s].map((p, i) => [i, target(p, d)]).filter(m => m[1] !== null).map(m => m[0]);
  // उतरने पर कौन कटेगा: सुरक्षित ख़ाने पर कोई नहीं, और एक ही रंग की जोड़ी भी नहीं कटती
  const hits = (g, s, to) => { const r = ring(s, to); if (r < 0 || SAFE.has(r)) return []; const q = at(g, r).filter(x => x[0] !== s), n = {}; q.forEach(x => n[x[0]] = (n[x[0]] || 0) + 1); return q.filter(x => n[x[0]] === 1); };
  const pass = g => { g.six = 0; g.die = 0; const L = g.seats, k = L.indexOf(g.turn); for (let j = 1; j <= L.length; j++) { const s = L[(k + j) % L.length]; if (!done(g, s)) { g.turn = s; return; } } };
  /* पासे का अंक। आम तौर पर छहों बराबर। पर जिसकी सारी गोटियाँ अंदर फँसी हों, उसे छक्का 10 में से 3 बार आता है,
     और लगातार 7 बार न आए तो आठवीं बार पक्का। यह सबके लिए एक जैसा है, इंसान हो या कंप्यूटर। */
  const LUCK = .3, WAIT = 7, stuck = (g, s = g.turn) => g.t[s].every(p => p < 0 || p === HOME) && g.t[s].some(p => p < 0);
  const dice = (g, rnd = Math.random) => { const s = g.turn, dry = g.dry = g.dry || {}; if (!stuck(g)) { dry[s] = 0; return 1 + Math.floor(rnd() * 6); } if ((dry[s] || 0) >= WAIT || rnd() < LUCK) { dry[s] = 0; return 6; } dry[s] = (dry[s] || 0) + 1; return 1 + Math.floor(rnd() * 5); };
  // पासा: लौटाता है 'three' (लगातार तीसरा छक्का, बारी गई), 'none' (कोई चाल नहीं) या 'move'
  const roll = (g, d) => { g.die = d; g.rolls++; g.six = d === 6 ? g.six + 1 : 0; if (g.six === 3) return 'three'; return moves(g).length ? 'move' : 'none'; };
  // चाल: छक्का, गोटी काटना या मंज़िल पर पहुँचना, तीनों पर एक और बारी
  const move = (g, i) => { const s = g.turn, from = g.t[s][i], to = target(from, g.die); if (to === null) throw Error('चाल ग़लत'); const cut = hits(g, s, to), d = g.die; g.t[s][i] = to; cut.forEach(([a, b]) => g.t[a][b] = -1); const home = to === HOME, fin = home && done(g, s); if (fin) g.rank.push(s); const again = !fin && (d === 6 || cut.length > 0 || home); g.die = 0; if (!again) pass(g); else if (d !== 6) g.six = 0; return { s, i, from, to, cut, home, fin, again, rank: g.rank.length }; };
  const left = g => g.seats.filter(s => !done(g, s));
  const score = (g, s) => g.t[s].reduce((a, p) => a + p + 1, 0);
  // किसी ख़ाने पर कितना ख़तरा: पीछे 1 से 6 क़दम पर दूसरों की गोटियाँ (12 तक हल्का)
  const danger = (g, s, pos) => { const r = ring(s, pos); if (r < 0 || SAFE.has(r)) return 0; let k = 0; for (const o of g.seats) if (o !== s && !done(g, o)) g.t[o].forEach(p => { if (p >= LANE) return; for (let d = 1; d <= 12; d++) if (p >= 0 ? p + d < LANE && ring(o, p + d) === r : 0) k += d <= 6 ? 1 : .25; if (p < 0 && r === ring(o, 0)) k += .3; }); return k; };
  // कंप्यूटर की चाल: सबके लिए एक ही पासा और एक ही नियम, सिर्फ़ सोच
  const think = (g, rnd = Math.random) => { const s = g.turn, M = moves(g); let best = M[0], bv = -1e9; for (const i of M) { const p = g.t[s][i], to = target(p, g.die), c = hits(g, s, to); let v = 0; v += c.reduce((a, [o, j]) => a + 34 + g.t[o][j] * .9, 0); if (to === HOME) v += 42; else if (to >= LANE && p < LANE) v += 26; if (p < 0) v += 30 + (g.t[s].every(q => q < 0 || q === HOME) ? 20 : 0); const w = q => 6 + q * .62; v += danger(g, s, p) * w(p) * .8 - danger(g, s, to) * w(to) * .75; const r = ring(s, to); if (r >= 0 && SAFE.has(r)) v += 9; if (r >= 0 && g.t[s].some((q, j) => j !== i && q === to)) v += 8; if (p >= 0 && SAFE.has(ring(s, p))) v -= 5; v += to * .12 + rnd() * 7; if (v > bv) { bv = v; best = i; } } return best; };
  return { HOME, MAX: 57, MID: 7, big: d => d === 6, LANE, SAFE, RING, ring, cell, fresh, done, at, target, moves, hits, stuck, dice, roll, move, pass, left, score, danger, think };
})();
if (typeof module !== 'undefined') module.exports = Ludo;
