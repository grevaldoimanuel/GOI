/* Terjemah otomatis data Orthodox Atlas (EN -> ID) saat build.
   Provider: DeepL bila secret DEEPL_API_KEY ada; jika tidak, endpoint Google tanpa kunci.
   Menulis berkas kecil per tanggal ke data/tr/ supaya situs memuatnya ringan. */
import { writeFileSync, mkdirSync } from 'node:fs';

const OA = 'https://api.orthodoxatlas.org/api/v1';
const SYS = 'julian', JUR = 'greek';
const DL = process.env.DEEPL_API_KEY || '';
const DLHOST = DL.endsWith(':fx') ? 'https://api-free.deepl.com/v2/translate' : 'https://api.deepl.com/v2/translate';
const tidur = ms => new Promise(r => setTimeout(r, ms));
const iso = d => d.toISOString().slice(0, 10);

async function oa(path, params = {}) {
  for (let i = 0; i < 5; i++) {
    const u = new URL(OA + path);
    for (const [k, v] of Object.entries(params)) if (v != null) u.searchParams.set(k, v);
    const r = await fetch(u);
    if (r.status === 429) { await tidur(3000 * (i + 1)); continue; }
    if (!r.ok) throw new Error(path + ' -> ' + r.status);
    const j = await r.json();
    await tidur(550);
    return j;
  }
  throw new Error('429 berulang: ' + path);
}

/* ---- kamus perlindungan istilah ---- */
const PROTECT = ['Theotokos','theotokos','Troparion','troparion','Kontakion','kontakion','Apolitikion','apolitikion',
 'Theotokion','theotokion','Irmos','irmos','Prokimenon','prokimenon','Koinonikon','Sticheron','sticheron',
 'Presbiter','Diakon','Episkop','Metropolitan','Tipika','Paraklisis','Akathist','Oktoechos','Menaion','Sinaksarion',
 'Antimension','antimension','Ikonostasis','ikonostasis','Solea','solea','Pantokrator','Janasuci','Mukhalis'];
function protect(s) {
  const map = []; let out = String(s == null ? '' : s);
  for (const t of PROTECT) {
    out = out.replace(new RegExp('\\b' + t + '\\b', 'g'), m => { map.push(m); return '\u0000' + (map.length - 1) + '\u0000'; });
  }
  return { out, map };
}
const restore = (s, map) => String(s).replace(/\u0000(\d+)\u0000/g, (x, i) => map[+i]);

/* ---- provider terjemahan ---- */
async function deepL(srcs) {
  const body = new URLSearchParams();
  srcs.forEach(s => body.append('text', s));
  body.set('target_lang', 'ID'); body.set('source_lang', 'EN');
  for (let i = 0; i < 4; i++) {
    const r = await fetch(DLHOST, { method: 'POST', headers: { 'Authorization': 'DeepL-Auth-Key ' + DL, 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (r.status === 429) { await tidur(4000); continue; }
    if (!r.ok) throw new Error('deepl ' + r.status);
    const j = await r.json();
    await tidur(200);
    return j.translations.map(t => t.text);
  }
  throw new Error('deepl gagal');
}
async function gtx(srcs) {
  const join = srcs.length > 1;
  const q = join ? srcs.map((s, i) => (i + 1) + '|' + s).join('\n') : srcs[0];
  const u = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=' + encodeURIComponent(q);
  for (let i = 0; i < 5; i++) {
    const r = await fetch(u);
    if (r.status === 429) { await tidur(5000 * (i + 1)); continue; }
    if (!r.ok) return join ? null : [''];
    const j = await r.json();
    await tidur(300);
    const teks = (j[0] || []).map(x => x[0] || '').join('');
    if (!join) return [teks];
    const parts = {}; let cur = null;
    for (const line of teks.split('\n')) {
      const m = line.match(/^(\d+)\|\s?(.*)$/);
      if (m) { cur = +m[1]; parts[cur] = (parts[cur] ? parts[cur] + '\n' : '') + m[2]; }
      else if (cur) parts[cur] += '\n' + line;
    }
    const arr = srcs.map((s, idx) => (parts[idx + 1] != null ? parts[idx + 1].trim() : null));
    if (arr.every(x => x != null)) return arr;
    return null;
  }
  return null;
}
async function terjemahkan(list) {
  if (!list.length) return [];
  const prep = list.map(s => protect(s));
  let outs = null;
  try { outs = DL ? await deepL(prep.map(p => p.out)) : await gtx(prep.map(p => p.out)); }
  catch (e) { console.warn('provider utama gagal, coba cadangan:', e.message); outs = null; }
  if (!outs || outs.length !== list.length) {
    outs = [];
    for (const p of prep) {
      let satu = null;
      try { satu = DL ? await deepL([p.out]) : await gtx([p.out]); } catch (e) {}
      outs.push(satu && satu[0] ? satu[0] : '');
      await tidur(250);
    }
  }
  return outs.map((t, i) => restore(t, prep[i].map));
}

/* ---- kumpulkan data ---- */
const units = new Map(); const need = [];
function add(s) {
  const k = String(s == null ? '' : s).trim();
  if (!k) return -1;
  if (!units.has(k)) { units.set(k, need.length); need.push(k); }
  return units.get(k);
}
const mulai = new Date(Date.now() - 864e5);
const akhir = new Date(Date.now() + 366 * 864e5);
const days = [];
for (let cur = new Date(mulai); cur <= akhir; cur = new Date(cur.getTime() + 360 * 864e5)) {
  const s = iso(cur);
  const e = iso(new Date(Math.min(cur.getTime() + 359 * 864e5, akhir.getTime())));
  const part = await oa('/calendar/range', { start: s, end: e, system: SYS, jurisdiction: JUR, lang: 'en', text_relevance: 'false' });
  days.push(...part);
}
console.log('Hari diproses:', days.length);

const perDay = {}; const saintSlugs = new Set();
for (const d of days) {
  perDay[d.date] = { t: add(d.title), h: {}, dm: {}, slugs: d.saints || [] };
  (d.saints || []).forEach(s => saintSlugs.add(s));
}
for (const d of days) {
  const [rd, hy] = await Promise.all([
    oa('/readings', { year: +d.date.slice(0, 4), month: +d.date.slice(5, 7), day: +d.date.slice(8, 10), system: SYS, jurisdiction: JUR, lang: 'en' }),
    oa('/hymns/day', { date: d.date, system: SYS, jurisdiction: JUR, lang: 'en' })
  ]);
  const rec = perDay[d.date];
  for (const r of (rd.data || [])) {
    if (r.service === 'liturgy' && r.description) rec.dm[r.canonical_range || r.reference] = add(r.description);
  }
  (hy.hymns || []).forEach(h => {
    const key = h.kind + '|' + (h.slug || (h.origin + '|' + (h.title || '')));
    rec.h[key] = { t: add(h.title || ''), b: add(h.body || '') };
  });
}
const saints = {};
for (const slug of saintSlugs) {
  try {
    const st = await oa('/saints/' + slug, { lang: 'en' });
    saints[slug] = { n: add(st.name), r: add(st.rank_label || st.rank || ''), l: add(st.life || '') };
  } catch (e) { console.warn('saint dilewati:', slug); }
}
const fcat = await oa('/feasts', { lang: 'en', limit: 100 });
const feasts = {};
for (const f of fcat.data) feasts[f.slug] = { t: add(f.title), d: add(f.description || '') };
const docs = {};
for (const t of ['service', 'prayer']) {
  const c = await oa('/documents', { type: t, lang: 'en', limit: 500 });
  for (const doc of c.data) docs[doc.slug] = { t: add(doc.title), d: add(doc.description || '') };
}

/* ---- terjemahkan ---- */
console.log('Unit unik untuk diterjemahkan:', need.length);
const hasil = new Array(need.length).fill(null);
const CHUNK = DL ? 25 : 8;
for (let i = 0; i < need.length; i += CHUNK) {
  const part = need.slice(i, i + CHUNK);
  const out = await terjemahkan(part);
  for (let k = 0; k < part.length; k++) hasil[i + k] = out[k] || part[k];
  console.log('terjemah', Math.min(i + CHUNK, need.length), '/', need.length);
}
const T = i => (i == null || i < 0 || hasil[i] == null) ? null : hasil[i];

/* ---- tulis berkas ---- */
mkdirSync('data/tr', { recursive: true });
const bulan = {};
for (const d of days) {
  const rec = perDay[d.date];
  const obj = { t: T(rec.t), h: {}, dm: {}, s: {} };
  for (const [key, v] of Object.entries(rec.h)) obj.h[key] = { t: T(v.t), b: T(v.b) };
  for (const [key, v] of Object.entries(rec.dm)) obj.dm[key] = T(v);
  for (const slug of rec.slugs) if (saints[slug]) obj.s[slug] = { n: T(saints[slug].n), r: T(saints[slug].r), l: T(saints[slug].l) };
  writeFileSync('data/tr/' + d.date + '.json', JSON.stringify(obj));
  const ym = d.date.slice(0, 7);
  (bulan[ym] = bulan[ym] || {})[d.date] = obj.t;
}
for (const ym of Object.keys(bulan)) writeFileSync('data/tr/bulan-' + ym + '.json', JSON.stringify(bulan[ym]));
const pf = {}; for (const [s, v] of Object.entries(feasts)) pf[s] = { t: T(v.t), d: T(v.d) };
writeFileSync('data/tr/perayaan.json', JSON.stringify(pf));
const pd = {}; for (const [s, v] of Object.entries(docs)) pd[s] = { t: T(v.t), d: T(v.d) };
writeFileSync('data/tr/pustaka.json', JSON.stringify(pd));
writeFileSync('data/tr/meta.json', JSON.stringify({ provider: DL ? 'DeepL' : 'Google (tanpa kunci)', dibuat: new Date().toISOString(), unit: need.length }));
console.log('Selesai. Berkas harian:', days.length);
