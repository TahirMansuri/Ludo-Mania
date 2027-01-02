/* ===== Ludo Mania का ऑनलाइन कमरा =====
   दो से चार फ़ोन एक कोड से जुड़ते हैं। नियम फ़ोन में चलते हैं; यहाँ सिर्फ़ तीन काम हैं:
   चालों को एक ही क्रम में रखना (एक नंबर की दो चालें आएँ तो पहली मानी जाती है), आख़िरी स्थिति याद रखना, और सबको बताना।
   WS /ws?new=1&game=ludo&col=0&key=<फ़ोन की अपनी चाबी>&name=<नाम>   नया कमरा
   WS /me?name=tahir_07                                               यूज़रनेम और दोस्त (user.js)
   WS /ws?code=1234&key=..&name=..                                    कमरे में आना या लौटना */
import { DurableObject } from 'cloudflare:workers';
import { User, okName } from './user.js';
export { User };
const WAIT = 15 * 60e3, IDLE = 20 * 60e3, MAX = 4000, SEATS = 4, GAMES = ['ludo', 'chaupat', 'sidi'];
const json = (o, status = 200) => Response.json(o, { status, headers: { 'access-control-allow-origin': '*', 'cache-control': 'no-store' } });
const clean = s => String(s || '').replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 12);

export default {
  async fetch(req, env) {
    const u = new URL(req.url), q = u.searchParams;
    if (u.pathname === '/me') { const n = q.get('name') || ''; if (req.headers.get('upgrade') !== 'websocket') return json({ error: 'ws' }, 426); if (!okName(n)) return json({ error: 'name' }, 400); return env.USER.getByName(n).fetch(req); }
    if (u.pathname !== '/ws') return json({ ok: 'Ludo Mania' }, u.pathname === '/' ? 200 : 404);
    if (req.headers.get('upgrade') !== 'websocket') return json({ error: 'ws' }, 426);
    if (q.get('new')) {
      const b = new Uint32Array(12); crypto.getRandomValues(b); q.delete('code');
      for (const n of b) { const c = String(1000 + n % 9000); if (await env.ROOM.getByName(c).claim(q.get('game'))) { q.set('code', c); break; } }
      if (!q.get('code')) return json({ error: 'busy' }, 503);
    }
    const code = q.get('code') || ''; if (!/^\d{4}$/.test(code)) return json({ error: 'code' }, 400);
    return env.ROOM.getByName(code).fetch(new Request(u, req));
  }
};

export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); }
  get db() { return this.ctx.storage; }
  async claim(game) {
    if (await this.db.get('room')) return false;
    await this.db.put('room', { keys: [], names: [], cols: [], gone: [], want: [], play: false, first: -1, game: GAMES.includes(game) ? game : 'ludo' });
    await this.db.setAlarm(Date.now() + WAIT); return true;
  }
  live(not) { return this.ctx.getWebSockets().filter(w => w !== not && w.readyState === 1); }
  key(w) { return w.deserializeAttachment()?.key; }
  send(w, o) { try { w.send(JSON.stringify(o)); } catch { } }
  tell(o, not) { for (const w of this.live(not)) this.send(w, o); }
  // कौन-कौन जुड़ा है; हर फ़ोन को उसका अपना नंबर
  who(room, not) { const up = new Set(this.live(not).filter(w => !w.deserializeAttachment()?.away).map(w => this.key(w))); return { names: room.names, cols: room.cols, on: room.keys.map(k => up.has(k)), gone: room.keys.map((k, i) => !!room.gone[i]), play: room.play, game: room.game }; }
  async roll(room, t, not, fresh, snap) { const a = this.who(room, not); for (const w of this.live(not)) { const you = room.keys.indexOf(this.key(w)); if (you >= 0) this.send(w, { t, you, ...a, snap: fresh === true || this.key(w) === fresh ? snap : null }); } }

  async fetch(req) {
    const q = new URL(req.url).searchParams, key = (q.get('key') || '').slice(0, 40), name = clean(q.get('name')), room = await this.db.get('room'), [a, b] = Object.values(new WebSocketPair());
    const no = why => { b.accept(); b.send(JSON.stringify({ t: 'no', why })); b.close(4000, why); return new Response(null, { status: 101, webSocket: a }); };
    if (!room) return no('gone'); if (key.length < 8) return no('key');
    let me = room.keys.indexOf(key);
    if (me < 0) { if (room.play) return no('busy'); if (room.keys.length >= SEATS) return no('full'); me = room.keys.push(key) - 1; const c = +q.get('col'), free = [0, 1, 2, 3].filter(x => !room.cols.includes(x)); room.cols[me] = free.includes(c) ? c : free[0]; }
    room.names[me] = name; room.gone[me] = 0; await this.db.put('room', room);
    await this.db.deleteAlarm(); if (!room.play) await this.db.setAlarm(Date.now() + WAIT);
    for (const w of this.ctx.getWebSockets(key)) try { w.close(4001, 'again'); } catch { }
    this.ctx.acceptWebSocket(b, [key]); b.serializeAttachment({ key, n: 0, t: 0 });
    b.send(JSON.stringify({ t: 'code', code: q.get('code') }));
    await this.roll(room, 'hi', null, key, await this.db.get('snap') || null);
    return new Response(null, { status: 101, webSocket: a });
  }

  // जो जुड़े हैं उन्हीं के साथ खेल शुरू; पहली बारी पहली बार चिट से, फिर अगले खिलाड़ी की
  async start(room, not) {
    const up = new Set(this.live(not).map(w => this.key(w))), keep = room.keys.map((k, i) => i).filter(i => up.has(room.keys[i])); if (keep.length < 2) return;
    room.keys = keep.map(i => room.keys[i]); room.names = keep.map(i => room.names[i]); room.cols = keep.map(i => room.cols[i]); room.gone = keep.map(() => 0); room.want = []; room.play = true;
    room.first = room.first < 0 ? crypto.getRandomValues(new Uint8Array(1))[0] % keep.length : (room.first + 1) % keep.length;
    const snap = { n: 0, r: '', g: null, game: room.game, cols: room.cols, first: room.first };
    await this.db.put({ room, snap }); await this.db.deleteAlarm(); await this.roll(room, 'start', not, true, snap);
  }
  async ready(room, not) { const L = this.live(not); if (room.play && room.want.length && L.length > 1 && L.every(w => room.want.includes(this.key(w)))) { await this.start(room, not); return true; } return false; }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > MAX) return; const at = ws.deserializeAttachment(), now = Date.now();
    if (now - at.t > 10e3) { at.t = now; at.n = 0; } if (++at.n > 90) return ws.close(4002, 'fast'); ws.serializeAttachment(at);
    let m; try { m = JSON.parse(raw); } catch { return; } const room = await this.db.get('room'); if (!m || !room) return;
    const me = room.keys.indexOf(at.key); if (me < 0) return;
    if (m.t === 'act' && room.play) {
      const snap = await this.db.get('snap'); if (!snap || m.n !== snap.n + 1 || !m.g || (m.k !== 'roll' && m.k !== 'move')) return this.send(ws, { t: 'sync', snap });
      snap.n = m.n; snap.r = String(m.r || '').slice(0, 5); snap.g = m.g; await this.db.put('snap', snap);
      this.send(ws, { t: 'ok', n: m.n }); this.tell({ t: 'act', n: m.n, k: m.k, v: m.v | 0, r: snap.r, g: m.g, from: me }, ws);
    } else if (m.t === 'away') {   // फ़ोन पर कॉल आई या ऐप पीछे गई: जुड़ा है, पर खेल नहीं रहा
      const v = !!m.v && room.play; if (!!at.away === v && v) return; at.away = v; ws.serializeAttachment(at); if (v) this.tell({ t: 'off', who: me }, ws); else await this.roll(room, 'hi', null, at.key, await this.db.get('snap') || null);
    } else if (m.t === 'say') this.tell({ t: 'say', i: m.i | 0, from: me }, ws);
    else if (m.t === 'start' && !room.play) { if (this.who(room).on.indexOf(true) === me) await this.start(room); }
    else if (m.t === 'col' && !room.play) { if ([0, 1, 2, 3].includes(m.v) && !room.cols.includes(m.v)) { room.cols[me] = m.v; await this.db.put('room', room); } await this.roll(room, 'hi'); }   // रंग: जो पहले ले उसका
    else if (m.t === 'again' && room.play) { if (!room.want.includes(at.key)) room.want.push(at.key); await this.db.put('room', room); if (!await this.ready(room)) this.tell({ t: 'again', from: me }, ws); }
    else if (m.t === 'bye') {
      if (room.play) { room.gone[me] = 1; await this.db.put('room', room); this.tell({ t: 'gone', who: me }, ws); } else { room.keys.splice(me, 1); room.names.splice(me, 1); room.cols.splice(me, 1); room.gone.splice(me, 1); await this.db.put('room', room); await this.roll(room, 'hi', ws); }
      try { ws.close(4003, 'bye'); } catch { }
      if (!this.live(ws).length && room.keys.every((k, i) => room.gone[i])) { await this.db.deleteAlarm(); await this.db.deleteAll(); }
    }
  }
  async gone(ws) {
    const key = this.key(ws), room = await this.db.get('room'); if (!room || this.ctx.getWebSockets(key).some(w => w !== ws && w.readyState === 1)) return;
    const me = room.keys.indexOf(key); if (me >= 0 && !room.gone[me]) this.tell({ t: 'off', who: me }, ws);
    if (!this.live(ws).length) await this.db.setAlarm(Date.now() + IDLE); else await this.ready(room, ws);
  }
  async webSocketClose(ws, code) { await this.gone(ws); try { ws.close(code === 1006 || code === 1005 ? 1000 : code); } catch { } }
  async webSocketError(ws) { await this.gone(ws); }
  async alarm() {
    const room = await this.db.get('room'), L = this.live(); if (room && (room.play ? L.length : L.length > 1)) { if (!room.play) await this.db.setAlarm(Date.now() + WAIT); return; }
    this.tell({ t: 'no', why: 'gone' }); for (const w of L) try { w.close(4000, 'gone'); } catch { } await this.db.deleteAll();
  }
}
