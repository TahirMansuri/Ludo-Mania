/* ===== मोक्षपट का बोर्ड =====
   लकड़ी की जड़ाई वाला बोर्ड, उस पर छपे साँप और सीढ़ियाँ: अच्छे काम की सीढ़ी, बुरे काम का साँप।
   साँप-सीढ़ियों का चित्र sidi.webp में है, जो tools/sidi_art.py बनाता है। JUMP बदले तो वह फिर चलाना है।
   लौटाता है: cv, tex (बोर्ड का चित्र), paint (ख़ाने), ways (गोटी का रास्ता, चित्र के साँप पर ही), g और pop (डसते समय साँप का सिर उछलना) */
const DEED = { 24: '🌳', 29: '🐦', 35: '📚', 61: '🧹', 65: '🍲', 78: '💗', 23: '😴', 28: '🗑️', 30: '🚰', 36: '😡', 41: '🗣️', 64: '🤑', 74: '🃏', 91: '🤥', 93: '📱', 99: '😤' };
const buildMoksha = (T, CELL, low) => {
  const V = T.Vector3, g = new T.Group(), ways = {}, cv = document.createElement('canvas'); cv.width = cv.height = low ? 1440 : 2048; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const mid = n => { const [c, r] = Sidi.cell(0, 0, n); return [c + .5, r + .5]; }, W3 = (x, y, o) => o.set((x - 5) * CELL, 0, (y - 5) * CELL);
  for (const [a, b] of Object.entries(Sidi.JUMP).map(([a, b]) => [+a, b])) { const up = b > a, A = mid(a), B = mid(b); if (up) { A[0] += .08; A[1] += .2; B[0] += .08; B[1] += .02; } else for (const p of [A, B]) { p[0] += .1; p[1] += .1; }
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); // L ख़ानों में
    if (up) { const n = Math.max(3, Math.round(L / .29)), st = (L + .02) / n; ways[a] = { up, L, n, at: (k, o) => { const p = (.07 + k * (n - 1) * st) / L; return W3(A[0] + dx * p, A[1] + dy * p, o); } }; }
    else { const wv = Math.max(2, Math.round(L / 1.55)), amp = Math.min(.3, L * .105); ways[a] = { up, L, at: (k, o) => { const e = Math.sin(k * Math.PI * wv) * amp * Math.min(1, Math.sin(Math.min(k, .5) * Math.PI) * 1.6, (1 - k) * 2.6) / L; return W3(A[0] + dx * k + dy * e, A[1] + dy * k - dx * e, o); } }; } }
  /* चित्र */
  const art = new Image(); let again = null; const at = new T.Texture(art); at.colorSpace = T.SRGBColorSpace; at.anisotropy = 4; art.onload = () => { at.needsUpdate = true; if (again) again(); }; art.src = 'sidi.webp';
  /* डसते समय उसी साँप का सिर, चित्र से काटकर बोर्ड से ज़रा ऊपर; किनारे धुँधले */
  const R = .36, hg = new T.BufferGeometry(), hp = [0, 0, 0], hc = [1, 1, 1, 1], hi = [], SEG = 32; for (const [q, al] of [[.72, 1], [1, 0]]) for (let i = 0; i < SEG; i++) { const f = i / SEG * Math.PI * 2; hp.push(Math.cos(f) * R * q * CELL, 0, Math.sin(f) * R * q * CELL); hc.push(1, 1, 1, al); } for (let i = 0; i < SEG; i++) { const j = (i + 1) % SEG; hi.push(0, 1 + j, 1 + i, 1 + i, 1 + j, 1 + SEG + i, 1 + j, 1 + SEG + j, 1 + SEG + i); }
  hg.setIndex(hi); hg.setAttribute('normal', new T.Float32BufferAttribute(hp.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); hg.setAttribute('position', new T.Float32BufferAttribute(hp, 3)); hg.setAttribute('color', new T.Float32BufferAttribute(hc, 4)); hg.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(hp.length / 3 * 2), 2));
  const head = new T.Mesh(hg, new T.MeshStandardMaterial({ map: at, vertexColors: true, transparent: true, depthWrite: false, roughness: .5 })); head.visible = false; head.renderOrder = 2; g.add(head); let on = -1;
  const pop = (a, k) => { head.visible = a !== null && k > 1.01; if (a === null) { on = -1; return; } if (on !== a) { on = a; const p = mid(a), u = hg.attributes.uv; p[0] += .1; p[1] += .1; W3(p[0], p[1], head.position); for (let i = 0; i < u.count; i++) u.setXY(i, (p[0] + hp[i * 3] / CELL) / 10, 1 - (p[1] + hp[i * 3 + 2] / CELL) / 10); u.needsUpdate = true; } head.position.y = .004 + (k - 1) * .03; head.scale.setScalar(k); };
  /* ख़ानों का चित्र। x: canvas, M: किनारा, W: अंदर की चौड़ाई, tx: [जन्म, मोक्ष], redo: चित्र उतर आए तो फिर से */
  const paint = (x, M, W, tx, redo) => { again = redo; const c = W / 10, F = 'px "Baloo 2",sans-serif'; let sd = 11; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647; x.textBaseline = 'middle';
    for (let n = 1; n <= 100; n++) { const [q, r] = Sidi.cell(0, 0, n), X = M + q * c, Y = M + r * c, dk = (q + r) % 2; x.save(); x.beginPath(); x.rect(X, Y, c, c); x.clip(); x.fillStyle = n === 100 ? '#ffc62e' : n === 1 ? '#ffd873' : dk ? '#8c4a24' : '#dca65e'; x.fillRect(X, Y, c, c);
      // लकड़ी के रेशे
      for (let i = 0; i < 15; i++) { const y = Y + rn() * c; x.strokeStyle = rn() < .6 ? dk ? 'rgba(45,16,4,.16)' : 'rgba(120,62,18,.13)' : 'rgba(255,226,170,.10)'; x.lineWidth = c * (.008 + rn() * .02); x.beginPath(); x.moveTo(X, y); x.bezierCurveTo(X + c * .3, y + (rn() - .5) * c * .12, X + c * .7, y + (rn() - .5) * c * .12, X + c, y + (rn() - .5) * c * .08); x.stroke(); }
      x.strokeStyle = 'rgba(255,236,190,.28)'; x.lineWidth = c * .03; x.beginPath(); x.moveTo(X, Y + c); x.lineTo(X, Y); x.lineTo(X + c, Y); x.stroke(); x.restore(); x.strokeStyle = '#4a2210'; x.lineWidth = c * .02; x.strokeRect(X, Y, c, c);
      x.textAlign = 'left'; x.font = '800 ' + (c * .27 | 0) + F; x.fillStyle = dk ? '#ffeccb' : '#4a1f0c'; if (n < 100 && n > 1) x.fillText(n, X + c * .075, Y + c * .19); }
    // जन्म: उगता सूरज; मोक्ष: कमल
    const [a, b] = Sidi.cell(0, 0, 1), X = M + (a + .5) * c, Y = M + (b + .6) * c; x.strokeStyle = '#d2362a'; x.lineWidth = c * .045; for (let i = 0; i < 9; i++) { const t = Math.PI + (i + .5) / 9 * Math.PI; x.beginPath(); x.moveTo(X + Math.cos(t) * c * .3, Y + Math.sin(t) * c * .3); x.lineTo(X + Math.cos(t) * c * .42, Y + Math.sin(t) * c * .42); x.stroke(); } x.fillStyle = '#e8601c'; x.beginPath(); x.arc(X, Y, c * .23, Math.PI, 0); x.fill();
    const [e, f] = Sidi.cell(0, 0, 100), U = M + (e + .5) * c, Q = M + (f + .56) * c; for (const [rot, k, col] of [[-1.05, .36, '#ff8fb0'], [1.05, .36, '#ff8fb0'], [-.55, .42, '#ff6d98'], [.55, .42, '#ff6d98'], [0, .46, '#f0447c']]) { x.save(); x.translate(U, Q); x.rotate(rot); x.fillStyle = col; x.strokeStyle = '#8a1a40'; x.lineWidth = c * .02; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(c * .17, -c * k * .55, 0, -c * k); x.quadraticCurveTo(-c * .17, -c * k * .55, 0, 0); x.fill(); x.stroke(); x.restore(); }
    x.textAlign = 'center'; x.fillStyle = '#4a1f0c'; for (const [t, X1, Y1] of [[tx[0], X, M + (b + .81) * c], [tx[1], U, M + (f + .79) * c]]) { let z = c * .29; do x.font = '800 ' + z + F; while (x.measureText(t).width > c * .9 && (z -= 1) > 8); x.fillText(t, X1, Y1); }
    if (art.complete && art.naturalWidth) x.drawImage(art, M, M, W, W); };
  return { g, cv, tex, paint, ways, pop };
};
