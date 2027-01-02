/* ===== एक यूज़रनेम, उसके दोस्त और बुलावे =====
   हर यूज़रनेम की अपनी एक डिब्बी (Durable Object) है, उसी नाम से; इसलिए एक नाम दो लोगों को मिल ही नहीं सकता।
   खाता या पासवर्ड नहीं: फ़ोन एक 12 अक्षर का वापसी कोड बनाता है, यहाँ सिर्फ़ उसका हैश रहता है।
   r से शुरू होने वाले काम दूसरे की डिब्बी से आते हैं, और वे आगे किसी को नहीं पुकारते (ताकि दो डिब्बियाँ एक-दूसरे में न फँसें)। */
import { DurableObject } from 'cloudflare:workers';
const DAY = 864e5, PALS = 40, WAITING = 30, ASKS = 30, REPORTS = 5, OWN = ['admin', 'ludo', 'ludomania', 'mania', 'system', 'support', 'google', 'computer', 'you', 'player', 'moderator', 'official'];
// गंदे शब्द (पढ़ने लायक नहीं रखे): BAD नाम में कहीं भी, WORD सिर्फ़ पूरा शब्द हो तब, क्योंकि ये कई असली नामों के अंदर आते हैं
const BAD = atob('Y2h1ZGFpIGNodXRpeSBjaHV0eWEgZ2FuZHUgZ2FhbmQgYmhvc2QgbWFkYXJjIGJlaGVuY2ggYmhlbmNoIGpoYXZhZCB6YXZhZCB6aGF2bCBiaGFkdiBmdWNrIHNoaXQgYml0Y2ggY3VudCBuaWdnIHJhcGlzdCBoaXRsZXIgc2x1dCB3aG9yZSBwZW5pcyB2YWdpbmE=').split(' '), WORD = atob('Y2h1dCBjaG9kIGNodWRhIGx1bmQgbGF1ZGEgbG9kYSBsYXVkZSByYW5kaSBoYXJhbWkga3V0dGEga3V0dGkga2FtaW5hIG5hemkgcmFwZSBzZXggc2V4eSBwb3JuIGdhYW5k').split(' ');
export const okName = n => /^[a-z][a-z0-9_]{2,11}$/.test(n);
const rude = n => { const p = n.replace(/_/g, '').replace(/0/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's'); const q = n.replace(/[_0-9]/g, ''); return OWN.includes(n) || BAD.some(b => p.includes(b) || q.includes(b)) || WORD.includes(p) || n.split(/[_0-9]+/).some(w => WORD.includes(w)); };
const hash = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), b => b.toString(16).padStart(2, '0')).join('');
const add = (a, v) => { if (!a.includes(v)) a.push(v); }, cut = (a, v) => { const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); return i >= 0; };

export class User extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.d = await ctx.storage.get('d') || null; });   // d: { name, hash, pals, inn, out, no, st, by, asks }
  }
  save() { return this.ctx.storage.put('d', this.d); }
  live(not) { return this.ctx.getWebSockets().filter(w => w !== not && w.readyState === 1 && w.deserializeAttachment()?.ok); }
  state(not) { return Math.max(0, ...this.live(not).map(w => w.deserializeAttachment().st)); }   // 0 बंद, 1 खुला, 2 किसी ऑनलाइन खेल में
  send(w, o) { try { w.send(JSON.stringify(o)); } catch { } }
  tell(o) { for (const w of this.live()) this.send(w, o); }
  push() { const d = this.d; if (d) this.tell({ t: 'me', name: d.name, pals: d.pals.map(n => [n, d.st[n] || 0]), inn: d.inn, out: d.out, no: d.no }); }
  pal(n) { return this.env.USER.getByName(n); }
  lose(n) { const d = this.d; cut(d.pals, n); cut(d.inn, n); cut(d.out, n); delete d.st[n]; }

  /* ---------- दूसरे की डिब्बी से ---------- */
  async rAsk(n) { const d = this.d; if (!d) return 'none'; if (d.no.includes(n)) return 'ok'; if (d.pals.includes(n)) return 'pal'; if (cut(d.out, n)) { cut(d.inn, n); add(d.pals, n); d.st[n] = 1; await this.save(); this.push(); this.tell({ t: 'new', name: n }); return 'pal'; } if (d.inn.length >= WAITING || d.pals.length >= PALS) return 'full'; if (!d.inn.includes(n)) { d.inn.push(n); await this.save(); this.push(); this.tell({ t: 'ask', name: n }); } return 'ok'; }
  async rYes(n) { const d = this.d; if (!d || !cut(d.out, n)) return -1; add(d.pals, n); d.st[n] = 1; await this.save(); this.push(); this.tell({ t: 'new', name: n }); return this.state(); }
  async rDrop(n) { if (!this.d) return; this.lose(n); await this.save(); this.push(); }
  async rOn(n, v) { const d = this.d; if (!d || !d.pals.includes(n)) return -1; if ((d.st[n] || 0) !== v) { d.st[n] = v; if (this.live().length) { await this.save(); this.push(); } } return this.state(); }
  async rCall(n, code, game) { const d = this.d; if (!d || !d.pals.includes(n)) return -1; const s = this.state(); if (s === 1) this.tell({ t: 'call', name: n, code, game }); return s; }
  async rNay(n) { if (this.d && this.d.pals.includes(n)) this.tell({ t: 'nay', name: n }); }
  async rReport(n) { const d = this.d; if (!d) return; if (!d.by.includes(n) && d.by.length < 50) { d.by.push(n); await this.save(); } }

  /* ---------- अपने फ़ोन से ---------- */
  async fetch(req) {
    const name = new URL(req.url).searchParams.get('name'), [a, b] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(b); b.serializeAttachment({ name, ok: false, st: 0, n: 0, t: 0 }); return new Response(null, { status: 101, webSocket: a });
  }
  async enter(ws, at, m) {
    const no = e => { this.send(ws, { t: 'err', e }); ws.close(4000, e); }, key = String(m.key || ''); if (!/^[A-Z2-9]{12}$/.test(key)) return no('key');
    const h = await hash(at.name + ':' + key);
    if (!this.d) { if (!m.make) return no('gone'); if (rude(at.name)) return no('bad'); this.d = { name: at.name, hash: h, pals: [], inn: [], out: [], no: [], st: {}, by: [], asks: [0, 0] }; await this.save(); }
    else if (this.d.hash !== h) return no(m.make ? 'taken' : 'key');
    at.ok = true; at.st = m.st === 2 ? 2 : 1; ws.serializeAttachment(at); await this.ctx.storage.setAlarm(Date.now() + 365 * DAY); this.push(); await this.around();
  }
  // सब दोस्तों को मेरा हाल बताना, और उनका हाल जानना। जिसके यहाँ मैं दोस्त नहीं रहा वह यहाँ से भी हटे
  async around(not) { const d = this.d, v = this.state(not); if (!d) return; const L = [...d.pals], R = await Promise.all(L.map(n => this.pal(n).rOn(d.name, v).catch(() => 0))); if (this.d !== d) return; L.forEach((n, i) => { if (R[i] < 0) this.lose(n); else if (d.pals.includes(n)) d.st[n] = R[i]; }); await this.save(); this.push(); }
  async wipe() { const d = this.d; if (!d) return; this.d = null; await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); await Promise.all([...new Set([...d.pals, ...d.inn, ...d.out])].map(n => this.pal(n).rDrop(d.name).catch(() => { }))); }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 400) return; const at = ws.deserializeAttachment(), now = Date.now();
    if (now - at.t > 10e3) { at.t = now; at.n = 0; } if (++at.n > 40) return ws.close(4002, 'fast'); ws.serializeAttachment(at);
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m) return; if (m.t === 'in') return at.ok ? undefined : this.enter(ws, at, m); if (!at.ok || !this.d) return ws.close(4000, 'in');
    const d = this.d, n = String(m.name || ''), me = d.name;
    if (m.t === 'st') { at.st = m.v === 2 ? 2 : 1; ws.serializeAttachment(at); return this.around(); }
    if (m.t === 'wipe') { this.send(ws, { t: 'wiped' }); await this.wipe(); for (const w of this.ctx.getWebSockets()) try { w.close(4003, 'wiped'); } catch { } return; }
    if (!okName(n) || n === me) { if (m.t === 'ask') this.send(ws, { t: 'asked', name: n, r: n === me ? 'self' : 'none' }); return; }
    if (m.t === 'ask') { const day = Math.floor(now / DAY), r = r => this.send(ws, { t: 'asked', name: n, r }); if (d.asks[0] !== day) d.asks = [day, 0]; if (d.pals.includes(n)) return r('pal'); if (d.pals.length >= PALS) return r('mine'); if (d.by.length >= REPORTS || ++d.asks[1] > ASKS) return r('many');
      cut(d.no, n); add(d.out, n); const a = await this.pal(n).rAsk(me); if (a === 'pal') { cut(d.out, n); cut(d.inn, n); add(d.pals, n); d.st[n] = 1; } else if (a !== 'ok') cut(d.out, n); await this.save(); r(a === 'pal' ? 'now' : a); return a === 'pal' ? this.around() : this.push(); }
    if (m.t === 'yes') { if (!d.inn.includes(n)) return; if (d.pals.length >= PALS) return this.send(ws, { t: 'asked', name: n, r: 'mine' }); cut(d.inn, n); const s = await this.pal(n).rYes(me); if (s >= 0) { add(d.pals, n); d.st[n] = s; } await this.save(); this.push(); return s > 0 || s === 0 ? this.around() : undefined; }
    if (m.t === 'no' || m.t === 'drop') { this.lose(n); await this.save(); this.push(); return this.pal(n).rDrop(me); }
    if (m.t === 'block' || m.t === 'report') { const met = d.pals.includes(n) || d.inn.includes(n); this.lose(n); add(d.no, n); if (d.no.length > 200) d.no.shift(); await this.save(); this.push(); const p = this.pal(n); if (m.t === 'report' && met) await p.rReport(me); return p.rDrop(me); }
    if (m.t === 'free') { cut(d.no, n); await this.save(); return this.push(); }
    if (m.t === 'call') { if (!d.pals.includes(n) || !/^\d{4}$/.test(m.code)) return; const s = await this.pal(n).rCall(me, String(m.code), String(m.game || '').slice(0, 8)); if (s < 0) { this.lose(n); await this.save(); } else d.st[n] = s; this.send(ws, { t: 'called', name: n, s }); return this.push(); }
    if (m.t === 'nay' && d.pals.includes(n)) return this.pal(n).rNay(me);
  }
  async webSocketClose(ws, code) { const ok = ws.deserializeAttachment()?.ok; try { ws.close(code === 1006 || code === 1005 ? 1000 : code); } catch { } if (ok && this.d) await this.around(ws); }
  async webSocketError(ws) { if (ws.deserializeAttachment()?.ok && this.d) await this.around(ws); }
  // साल भर जो नाम इस्तेमाल न हो वह मिटकर फिर सबके लिए खुल जाता है
  async alarm() { if (this.live().length) return this.ctx.storage.setAlarm(Date.now() + 365 * DAY); await this.wipe(); }
}
