// معاينة الإعلان في واتساب وفيسبوك: /ad?id=رقم الإعلان
// المفتاح ده عام (نفس الموجود في index.html)، وما بيقرا إلا الإعلانات المعتمدة
const API = 'https://cvtruiabfczaeuowwbkr.supabase.co';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2dHJ1aWFiZmN6YWV1b3d3YmtyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyODY2MzQsImV4cCI6MjExMzg2MjYzNH0.O1hnTvpXS-PiT3Hjtw_y2g0HcWSuYCfsjsz8oo0wdao';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

export async function onRequestGet({ request }) {
  const { origin, searchParams } = new URL(request.url);
  const id = searchParams.get('id') || '';
  if (!/^[0-9]{1,12}$/.test(id)) return Response.redirect(origin + '/', 302);
  const target = origin + '/?ad=' + id;
  try {
    const res = await fetch(API + '/rest/v1/listings?select=title,type,purpose,city,price,photos,details,archived,deleted&approved=eq.true&id=eq.' + id,
      { headers: { apikey: KEY, authorization: 'Bearer ' + KEY }, signal: AbortSignal.timeout(4000) });
    const ad = res.ok ? (await res.json())[0] : null;
    if (!ad || ad.archived || ad.deleted) return Response.redirect(target, 302);
    const kind = ad.type === 'خدمة' ? 'خدمة: ' + (ad.details?.['نوع الخدمة'] || '') : ad.type + ' لل' + ad.purpose;
    const photo = ad.photos?.[0];
    const image = photo ? API + '/storage/v1/object/public/photos/' + photo.split('/').map(encodeURIComponent).join('/') : origin + '/icon-512.png';
    const title = esc(ad.title + ' | ' + Number(ad.price).toLocaleString('en') + ' ج.س');
    const text = esc(kind + '، ' + ad.city + '. شوف التفاصيل في سودان دار');
    return new Response(`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${text}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="سودان دار">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${text}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:url" content="${origin}/ad?id=${id}">
<meta name="twitter:card" content="${photo ? 'summary_large_image' : 'summary'}">
<script>location.replace('/?ad=${id}')</script>
</head><body><p><a href="/?ad=${id}">افتح الإعلان في سودان دار</a></p></body></html>`,
      { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
  } catch {
    return Response.redirect(target, 302);
  }
}
