/* ===== ऑनलाइन: दो से चार फ़ोन, एक कोड =====
   यहाँ सिर्फ़ जुड़ना, टूटने पर फिर जुड़ना और संदेश भेजना है। खेल में उनका इस्तेमाल game.js करता है। सर्वर server/ में है।
   कोड भी इसी रास्ते (WebSocket) से मिलता है: ऐप के अंदर बाहर की दूसरी कोई माँग नहीं जाती। */
const Net = (() => {
  const WS = window.LUDO_SERVER || 'wss://ludo-room.cricketmania.workers.dev', N = { WS, on: false, up: false, code: '', me: 0, names: [], cols: [], col: 0, live: [], gone: [], game: '', hear: () => { } };
  let ws = null, tries = 0, timer = 0, beat = 0, pong = 0, key = '', name = '', fresh = null;
  const store = v => { try { if (v === undefined) return JSON.parse(localStorage.getItem('ludo-room')); v ? localStorage.setItem('ludo-room', JSON.stringify(v)) : localStorage.removeItem('ludo-room'); } catch (e) { return null; } };
  const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(15)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 30);
  function drop() { clearInterval(beat); clearTimeout(timer); if (ws) { const w = ws; ws = null; w.onopen = w.onclose = w.onmessage = w.onerror = null; try { w.close(); } catch (e) { } } N.up = false; }
  function link() { drop(); if (!N.on) return; let w; const q = N.code ? 'code=' + N.code : `new=1&game=${fresh.game}`; try { w = ws = new WebSocket(`${WS}/ws?${q}&col=${N.col}&key=${key}&name=${encodeURIComponent(name)}`); } catch (e) { return again(); }
    timer = setTimeout(() => { if (ws === w && w.readyState !== 1) again(); }, 9000);
    w.onopen = () => { clearTimeout(timer); pong = Date.now(); beat = setInterval(() => { if (Date.now() - pong > 26e3) return again(); try { w.send('ping'); } catch (e) { } }, 9000); };
    w.onmessage = e => { pong = Date.now(); if (e.data === 'pong') return; let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'code') { N.code = m.code; return; }
      if (m.t === 'hi' || m.t === 'start') { tries = 0; N.up = true; N.me = m.you; N.names = m.names; N.cols = m.cols || []; N.live = m.on; N.gone = m.gone; N.game = m.game; store({ code: N.code, key, name, t: Date.now() }); }
      else if (m.t === 'off') N.live[m.who] = false; else if (m.t === 'gone') { N.live[m.who] = false; N.gone[m.who] = true; } else if (m.t === 'no') N.stop(true);
      N.hear(m); };
    w.onclose = () => { if (ws === w) again(); }; }
  function again() { drop(); if (!N.on) return; N.hear({ t: 'down', n: ++tries }); timer = setTimeout(link, Math.min(6000, 500 * tries)); }
  const open = (code, who, old) => { key = old && old.key || newKey(); name = who; N.code = code; N.on = true; N.live = []; N.gone = []; N.names = []; tries = 0; link(); };
  N.join = open; N.make = (who, set) => { fresh = set; open('', who); };
  N.send = m => { if (ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; } return false; };
  N.stop = quiet => { if (N.on && !quiet) N.send({ t: 'bye' }); N.on = false; store(null); const w = ws; if (w && !quiet) { ws = null; w.onclose = w.onmessage = null; clearInterval(beat); clearTimeout(timer); setTimeout(() => { try { w.close(); } catch (e) { } }, 400); N.up = false; } else drop(); };
  N.touch = () => { const o = store(); if (o) store({ ...o, t: Date.now() }); };
  N.old = () => { const o = store(); return o && Date.now() - o.t < 20 * 60e3 && /^\d{4}$/.test(o.code) ? o : null; };
  N.kick = () => { if (N.on && (!ws || ws.readyState > 1)) link(); }; addEventListener('online', N.kick); document.addEventListener('visibilitychange', () => { if (!document.hidden) N.kick(); });
  return N;
})();
