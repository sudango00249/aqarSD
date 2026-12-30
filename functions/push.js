// إرسال إشعارات التلفون. قاعدة البيانات بترسل ليهو المفتاح والأجهزة والرسالة، وما بيحفظ أي شي
const API = 'https://cvtruiabfczaeuowwbkr.supabase.co';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2dHJ1aWFiZmN6YWV1b3d3YmtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyODY2MzQsImV4cCI6MjExMzg2MjYzNH0.O1hnTvpXS-PiT3Hjtw_y2g0HcWSuYCfsjsz8oo0wdao';
const HOSTS = /^(fcm\.googleapis\.com|web\.push\.apple\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
const enc = new TextEncoder();
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const join = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
};
async function hkdf(salt, secret, info, bytes) {
  const key = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, bytes * 8));
}

// تشفير الرسالة لجهاز واحد (RFC 8291)
export async function encrypt(sub, text) {
  const theirs = un64(sub.p256dh), curve = { name: 'ECDH', namedCurve: 'P-256' };
  const pair = await crypto.subtle.generateKey(curve, true, ['deriveBits']);
  const ours = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'ECDH', public: await crypto.subtle.importKey('raw', theirs, curve, false, []) }, pair.privateKey, 256));
  const secret = await hkdf(un64(sub.auth), shared, join(enc.encode('WebPush: info\0'), theirs, ours), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', await hkdf(salt, secret, enc.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(salt, secret, enc.encode('Content-Encoding: nonce\0'), 12);
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, join(enc.encode(text), new Uint8Array([2]))));
  return join(salt, new Uint8Array([0, 0, 16, 0, ours.length]), ours, sealed);
}

// توقيع يثبت إن الإشعار من سودان دار (VAPID)
export async function sign(pub, priv, origin) {
  const p = un64(pub);
  const key = await crypto.subtle.importKey('jwk',
    { kty: 'EC', crv: 'P-256', x: b64(p.slice(1, 33)), y: b64(p.slice(33)), d: priv }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const part = o => b64(enc.encode(JSON.stringify(o)));
  const data = part({ typ: 'JWT', alg: 'ES256' }) + '.' +
    part({ aud: origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: 'https://sudandar.pages.dev' });
  return data + '.' + b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(data)));
}

async function send(d) {
  const text = JSON.stringify({ title: String(d.title || 'سودان دار').slice(0, 80), body: String(d.body || '').slice(0, 160), url: String(d.url || '/').slice(0, 100) });
  await Promise.allSettled(d.subs.slice(0, 10).map(async sub => {
    const to = new URL(sub.endpoint);
    if (to.protocol !== 'https:' || to.port || !HOSTS.test(to.hostname)) return;
    const res = await fetch(to, {
      method: 'POST', redirect: 'manual', body: await encrypt(sub, text),
      headers: {
        authorization: `vapid t=${await sign(d.pub, d.priv, to.origin)}, k=${d.pub}`,
        'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: '86400', urgency: 'high'
      }
    });
    // الجهاز لغى الإشعارات، فبنمسحه
    if (res.status === 404 || res.status === 410) await fetch(API + '/rest/v1/rpc/drop_push', {
      method: 'POST', body: JSON.stringify({ p_endpoint: sub.endpoint }),
      headers: { apikey: KEY, authorization: 'Bearer ' + KEY, 'content-type': 'application/json' }
    });
    else if (!res.ok) console.log('push failed', to.hostname, res.status);
  }));
}

export async function onRequestPost({ request, waitUntil }) {
  let d;
  try { d = await request.json(); } catch { return new Response('bad', { status: 400 }); }
  if (!d || typeof d.pub !== 'string' || typeof d.priv !== 'string' || !Array.isArray(d.subs)) return new Response('bad', { status: 400 });
  waitUntil(send(d));
  return new Response('ok', { status: 202 });
}
