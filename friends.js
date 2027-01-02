/* ===== यूज़रनेम और दोस्त =====
   यहाँ सिर्फ़ सर्वर से बात है; स्क्रीन game.js में। नाम और वापसी कोड इसी फ़ोन में रहते हैं ('ludo-me')।
   ऐप पीछे जाए तो लाइन कट जाती है (दोस्तों को "बंद" दिखता है), लौटने पर ख़ुद जुड़ती है। */
const Pals = (() => {
  const P = { name: '', key: '', up: false, list: [], inn: [], out: [], no: [], hear: () => { } }, ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ws = null, tries = 0, timer = 0, beat = 0, pong = 0, make = false, fresh = false, st = 1;
  Object.defineProperty(P, 'ok', { get: () => !!P.name && !fresh });
  try { const o = JSON.parse(localStorage.getItem('ludo-me')); if (o && o.name && o.key) { P.name = o.name; P.key = o.key; } } catch (e) { }
  const store = () => { try { P.name ? localStorage.setItem('ludo-me', JSON.stringify({ name: P.name, key: P.key })) : localStorage.removeItem('ludo-me'); } catch (e) { } };
  function drop() { clearInterval(beat); clearTimeout(timer); if (ws) { const w = ws; ws = null; w.onopen = w.onclose = w.onmessage = w.onerror = null; try { w.close(); } catch (e) { } } P.up = false; }
  function forget() { drop(); P.name = P.key = ''; P.list = []; P.inn = []; P.out = []; P.no = []; fresh = make = false; store(); }
  function link() { drop(); if (!P.name || document.hidden) return; let w; try { w = ws = new WebSocket(`${Net.WS}/me?name=${P.name}`); } catch (e) { return again(); }
    timer = setTimeout(() => { if (ws === w && !P.up) again(); }, 9000);
    w.onopen = () => { pong = Date.now(); w.send(JSON.stringify({ t: 'in', key: P.key, make, st })); beat = setInterval(() => { if (Date.now() - pong > 40e3) return again(); try { w.send('ping'); } catch (e) { } }, 15e3); };
    w.onmessage = e => { pong = Date.now(); if (e.data === 'pong') return; let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'me') { clearTimeout(timer); tries = 0; P.up = true; P.list = m.pals; P.inn = m.inn; P.out = m.out; P.no = m.no; m.first = fresh; if (fresh) { fresh = make = false; store(); } }
      else if (m.t === 'err' || m.t === 'wiped') { m.name = P.name; m.fresh = fresh; forget(); }
      P.hear(m); };
    w.onclose = () => { if (ws === w) again(); }; }
  function again() { drop(); if (!P.name) return; if (fresh && ++tries > 3) { forget(); return P.hear({ t: 'nonet' }); } if (!fresh) tries++; P.hear({ t: 'down' }); timer = setTimeout(link, Math.min(15e3, 700 * tries)); }
  const go = (name, key, mk) => { P.name = name; P.key = key; make = mk; fresh = true; tries = 0; link(); };
  P.take = name => go(name, Array.from(crypto.getRandomValues(new Uint8Array(12)), b => ABC[b % 32]).join(''), true);
  P.back = (name, key) => go(name, key, false);
  P.send = m => { if (P.up && ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; } return false; };
  P.busy = v => { v = v ? 2 : 1; if (v !== st) { st = v; P.send({ t: 'st', v }); } };
  P.start = link; P.kick = () => { if (P.name && (!ws || ws.readyState > 1)) { tries = 0; link(); } };
  P.code = () => P.key.replace(/(.{4})(?=.)/g, '$1-');
  addEventListener('online', P.kick); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!fresh) drop(); } else P.kick(); });
  return P;
})();
