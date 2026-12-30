// चलाएँ: node sidi.test.js
const S = require('./sidi.js'), ok = (c, m) => { if (!c) { console.error('ग़लत:', m); process.exit(1); } };
{ const all = Array.from({ length: 100 }, (_, i) => S.cell(0, 0, i + 1)); ok(new Set(all.map(String)).size === 100, '100 अलग ख़ाने'); for (let i = 1; i < 100; i++) ok(Math.abs(all[i][0] - all[i - 1][0]) + Math.abs(all[i][1] - all[i - 1][1]) === 1, 'हर क़दम पड़ोस में'); }
{ const J = Object.entries(S.JUMP).flatMap(([a, b]) => [+a, b]); ok(new Set(J).size === J.length, 'कोई ख़ाना दो बार नहीं'); ok(!J.includes(1) && !J.includes(100), 'शुरू और मंज़िल खाली'); }
{ const g = S.fresh([0, 2]); g.t[0] = [96]; g.die = 3; const m = S.move(g); ok(m.jump === 'down' && m.to === 99 && g.t[0][0] === 22 && g.turn === 2, 'साँप'); g.t[2] = [18]; g.die = 6; const n = S.move(g); ok(n.jump === 'up' && g.t[2][0] === 44 && n.again && g.turn === 2, 'सीढ़ी और छक्का'); }
{ const g = S.fresh([0, 1]); g.t[0] = [98]; ok(S.roll(g, 3) === 'none', 'पूरा अंक चाहिए'); ok(S.roll(g, 2) === 'move' && S.move(g).fin, 'मंज़िल'); }
{ const g = S.fresh([0, 1]); S.roll(g, 6); S.move(g); S.roll(g, 6); S.move(g); ok(S.roll(g, 6) === 'three', 'तीन छक्के'); }
for (const L of [[0, 2], [0, 1, 2], [0, 1, 2, 3]]) { const w = {}, N = 4000; let n = 0; for (let i = 0; i < N; i++) { const g = S.fresh(L); while (!g.rank.length) { n++; const r = S.roll(g, S.dice(g)); if (r === 'move') S.move(g); else S.pass(g); } w[g.rank[0]] = (w[g.rank[0]] || 0) + 1; } console.log(L.length, 'खिलाड़ी | जीत', L.map(s => (w[s] / N * 100).toFixed(1) + '%').join(' '), '| औसत पासे', (n / N).toFixed(0)); }
console.log('सब ठीक');
