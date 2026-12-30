/* ===== साँप-सीढ़ी (मोक्षपट) के नियम =====
   100 ख़ाने, हर खिलाड़ी की एक गोटी। यहाँ सिर्फ़ हिसाब है; काम करने का ढंग rules.js जैसा ही रखा है।
   pos: 1 (जन्म) से 100 (मोक्ष)। नीचे-बाएँ से शुरू, हर पंक्ति में दिशा बदलती है।
   JUMP: सीढ़ी का निचला ख़ाना या साँप का मुँह -> कहाँ पहुँचे। कौन-सा काम, यह lines.js के deeds में है। */
const Sidi = (() => {
  const HOME = 100, MAX = 25.25, MID = 4.5, SAFE = new Set(), JUMP = { 24: 44, 29: 51, 35: 75, 61: 81, 65: 85, 78: 84, 23: 4, 28: 9, 30: 10, 36: 5, 41: 20, 64: 45, 74: 47, 91: 52, 93: 48, 99: 22 };
  const cell = (seat, i, pos) => { const k = cl100(pos) - 1, r = k / 10 | 0, c = k % 10; return [r % 2 ? 9 - c : c, 9 - r]; }, cl100 = p => Math.min(HOME, Math.max(1, p));
  const ring = () => -1, big = d => d === 6, target = (p, d) => p + d <= HOME ? p + d : null;
  const fresh = seats => ({ k: 'sidi', seats: [...seats].sort((a, b) => a - b), t: Object.fromEntries(seats.map(s => [s, [1]])), turn: Math.min(...seats), six: 0, die: 0, rank: [], rolls: 0 });
  const done = (g, s) => g.t[s][0] === HOME, left = g => g.seats.filter(s => !done(g, s)), score = (g, s) => g.t[s][0], moves = (g, s = g.turn, d = g.die) => target(g.t[s][0], d) === null ? [] : [0];
  const pass = g => { g.six = 0; g.die = 0; const L = g.seats, k = L.indexOf(g.turn); for (let j = 1; j <= L.length; j++) { const s = L[(k + j) % L.length]; if (!done(g, s)) { g.turn = s; return; } } };
  const dice = (g, rnd = Math.random) => 1 + Math.floor(rnd() * 6);
  const roll = (g, d) => { g.die = d; g.rolls++; g.six = d === 6 ? g.six + 1 : 0; if (g.six === 3) return 'three'; return moves(g).length ? 'move' : 'none'; };
  // to: पासे से जहाँ पहुँचे; end: साँप या सीढ़ी के बाद जहाँ रुके
  const move = g => { const s = g.turn, d = g.die, from = g.t[s][0], to = target(from, d); if (to === null) throw Error('चाल ग़लत'); const end = JUMP[to] || to, jump = end > to ? 'up' : end < to ? 'down' : null; g.t[s][0] = end; const fin = end === HOME; if (fin) g.rank.push(s); const again = !fin && d === 6; g.die = 0; if (!again) pass(g); return { s, i: 0, from, to, end, jump, cut: [], home: fin, fin, again, rank: g.rank.length }; };
  return { HOME, MAX, MID, SAFE, JUMP, big, ring, cell, fresh, done, target, moves, dice, roll, move, pass, left, score, think: () => 0 };
})();
if (typeof module !== 'undefined') module.exports = Sidi;
