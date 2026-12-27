/* ===== चौपाट के नियम =====
   गाँव वाला 5×5 चौपाट (चल्लस आठ, चंपुल, चौका-बारा)। यहाँ सिर्फ़ हिसाब है; काम करने का ढंग rules.js जैसा ही रखा है।
   seat: 0 नीचे, 1 बाएँ, 2 ऊपर, 3 दाएँ। pos: 0 अपना ×, 1 से 15 बाहर का घेरा, 16 से 23 अंदर का घेरा, 24 बीच का ×। */
const Chaupat = (() => {
  const HOME = 24, MAX = 25, MID = 2, IN = 16, PATH = [[2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [3, 0], [2, 0], [1, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3], [2, 3]];
  const turn = ([c, r], k) => { for (; k > 0; k--) [c, r] = [4 - r, c]; return [c, r]; };
  // बीच में पहुँची गोटियाँ अपनी-अपनी तरफ़ के किनारे पर सजती हैं
  const cell = (seat, i, pos) => pos >= HOME ? turn([2 + [-.27, -.09, .09, .27][i], 2 + [.3, .36, .36, .3][i]], seat) : turn(PATH[Math.max(0, pos)], seat);
  const ring = (seat, pos) => { if (pos < 0 || pos >= HOME) return -1; const [c, r] = turn(PATH[pos], seat); return c + 5 * r; }, SAFE = new Set([0, 1, 2, 3].map(s => ring(s, 0)));
  const fresh = seats => ({ k: 'chaupat', seats: [...seats].sort((a, b) => a - b), t: Object.fromEntries(seats.map(s => [s, [0, 0, 0, 0]])), turn: Math.min(...seats), die: 0, rank: [], rolls: 0 });
  const done = (g, s) => g.t[s].every(p => p === HOME), big = d => d === 4 || d === 8;
  const at = (g, r) => { const o = []; for (const s of g.seats) g.t[s].forEach((p, i) => { if (r >= 0 && ring(s, p) === r) o.push([s, i]); }); return o; };
  const target = (p, d) => p + d <= HOME ? p + d : null, moves = (g, s = g.turn, d = g.die) => g.t[s].map((p, i) => [i, p === HOME ? null : target(p, d)]).filter(m => m[1] !== null).map(m => m[0]);
  // × पर कोई नहीं कटता, और एक ही खिलाड़ी की जोड़ी भी नहीं। अंदर के घेरे में सब आमने-सामने आते हैं, वहाँ भी काट सकते हैं
  const hits = (g, s, to) => { const r = ring(s, to); if (r < 0 || SAFE.has(r)) return []; const q = at(g, r).filter(x => x[0] !== s), n = {}; q.forEach(x => n[x[0]] = (n[x[0]] || 0) + 1); return q.filter(x => n[x[0]] === 1); };
  const pass = g => { const keep = g.keep; g.keep = false; g.die = 0; if (keep) return; const L = g.seats, k = L.indexOf(g.turn); for (let j = 1; j <= L.length; j++) { const s = L[(k + j) % L.length]; if (!done(g, s)) { g.turn = s; return; } } };
  // चार कौड़ियाँ, हर एक खुली या उलटी; जितनी खुली उतना अंक, सब उलटी तो 8
  const dice = (g, rnd = Math.random) => { let n = 0; for (let i = 0; i < 4; i++) if (rnd() < .5) n++; return n || 8; };
  // 4 या 8 पर चाल न भी बने, तब भी फिर से फेंकने को मिलता है
  const roll = (g, d) => { g.die = d; g.rolls++; g.keep = false; if (moves(g).length) return 'move'; g.keep = big(d); return 'none'; };
  const move = (g, i) => { const s = g.turn, d = g.die, from = g.t[s][i], to = from === HOME ? null : target(from, d); if (to === null) throw Error('चाल ग़लत'); const cut = hits(g, s, to); g.t[s][i] = to; cut.forEach(([a, b]) => g.t[a][b] = 0); const home = to === HOME, fin = home && done(g, s); if (fin) g.rank.push(s); const again = !fin && (big(d) || cut.length > 0 || home); g.die = 0; g.keep = false; if (!again) pass(g); return { s, i, from, to, cut, home, fin, again, rank: g.rank.length }; };
  const left = g => g.seats.filter(s => !done(g, s)), score = (g, s) => g.t[s].reduce((a, p) => a + p + 1, 0);
  const ODDS = { 1: 4, 2: 6, 3: 4, 4: 1, 8: 1 }, danger = (g, s, pos) => { const r = ring(s, pos); if (r < 0 || SAFE.has(r)) return 0; let k = 0; for (const o of g.seats) if (o !== s && !done(g, o)) for (const p of g.t[o]) for (const d in ODDS) if (p + +d < HOME && ring(o, p + +d) === r) k += ODDS[d] / 16; return k; };
  const think = (g, rnd = Math.random) => { const s = g.turn; let best = -1, bv = -1e9; for (const i of moves(g)) { const p = g.t[s][i], to = target(p, g.die), pair = g.t[s].some((q, j) => j !== i && q === to), w = q => 5 + q * 1.5; let v = hits(g, s, to).reduce((a, [o, j]) => a + 22 + g.t[o][j] * 1.7, 0); if (to === HOME) v += 30; if (to >= IN && p < IN) v += 8; v += danger(g, s, p) * w(p) * 1.1 - (pair ? .2 : 1) * danger(g, s, to) * w(to); if (SAFE.has(ring(s, to))) v += 6; if (pair) v += 5; if (p > 0 && SAFE.has(ring(s, p))) v -= 3; v += to * .22 + rnd() * 5; if (v > bv) { bv = v; best = i; } } return best; };
  return { HOME, MAX, MID, SAFE, PATH, big, ring, cell, fresh, done, at, target, moves, hits, dice, roll, move, pass, left, score, danger, think };
})();
if (typeof module !== 'undefined') module.exports = Chaupat;
