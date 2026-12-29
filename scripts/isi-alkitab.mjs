/* Isi data/alkitab-cache.json dari YouVersion (default AGS 3384).
   Mengambil per pasal, menyusun ayat sendiri, tanpa teks pengganti. */
import { writeFileSync, mkdirSync } from 'node:fs';
const KEY = process.env.YVP_APP_KEY;
if (!KEY) { console.error('Secret YVP_APP_KEY belum diisi.'); process.exit(1); }
const BIBLE = Number(process.env.BIBLE_ID) || 3384;
const YV = 'https://api.youversion.com/v1', OA = 'https://api.orthodoxatlas.org/api/v1';
const H = { 'X-YVP-App-Key': KEY, 'Accept': 'application/json' };
const tidur = ms => new Promise(r => setTimeout(r, ms));
async function ambil(url, headers) {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, { headers });
    if (r.status === 429) { const w = Number(r.headers.get('retry-after')) || 15; console.warn('429, tunggu', w, 'dtk'); await tidur(w * 1000); continue; }
    if (!r.ok) throw new Error(url + ' -> ' + r.status);
    return r.json();
  }
  throw new Error('429 berulang: ' + url);
}
function parseHTML(html) {
  const out = {};
  const marks = [...html.matchAll(/data-usfm="([A-Z0-9]{3})\.(\d+)\.(\d+)"/g)];
  for (let i = 0; i < marks.length; i++) {
    let chunk = html.slice(marks[i].index, i + 1 < marks.length ? marks[i + 1].index : html.length);
    chunk = chunk.replace(/<span class="label">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, (s, d) => String.fromCharCode(+d)).replace(/\s+/g, ' ').trim();
    const n = +marks[i][3];
    if (chunk) out[n] = chunk;
  }
  return out;
}
const tahun = Number(process.env.TAHUN) || new Date().getFullYear();
const runs = new Set(['LUK 1:39-1:56','GAL 4:4-4:7','MAT 2:1-2:12','HEB 1:1-1:12','GAL 3:23-3:29','HEB 1:10-1:12|HEB 2:1-2:3','HEB 2:11-2:18','MAT 1:18-1:25','LUK 2:1-2:20','MAT 2:13-2:23']);
for (const y of [tahun, tahun + 1]) {
  const akhir = new Date(y, 1, 29).getDate() === 29 ? 366 : 365;
  for (let d = 0; d < akhir; d++) {
    const t = new Date(Date.UTC(y, 0, 1 + d));
    try {
      const j = await ambil(`${OA}/readings?year=${t.getUTCFullYear()}&month=${t.getUTCMonth() + 1}&day=${t.getUTCDate()}&system=julian&jurisdiction=greek&lang=en`);
      for (const r of (j.data || [])) if (r.service === 'liturgy' && ['epistle', 'gospel'].includes(r.type) && r.canonical_range) runs.add(r.canonical_range);
    } catch (e) { console.warn('Leksionari lewati', t.toISOString().slice(0, 10), e.message); }
    await tidur(550);
  }
}
console.log('Versi dipakai:', BIBLE, '| Perikop unik:', runs.size);
const babCache = new Map();
async function bab(book, c) {
  const k = book + ' ' + c;
  if (babCache.has(k)) return babCache.get(k);
  const j = await ambil(`${YV}/bibles/${BIBLE}/passages/${book}.${c}?format=html`, H);
  const v = parseHTML(j.content || '');
  babCache.set(k, v);
  await tidur(400);
  return v;
}
const ayat = {}, perikop = {};
let gagal = 0, i = 0;
for (const run of runs) {
  i++;
  try {
    const teks = [];
    for (const part of run.split('|')) {
      const m = part.trim().match(/^([A-Z0-9]+) (\d+):(\d+)-(\d+):(\d+)$/);
      if (!m) throw new Error('bentuk tak dikenal: ' + part);
      const [, B, c1, v1, c2, v2] = m;
      for (let c = +c1; c <= +c2; c++) {
        const verses = await bab(B, c);
        const lo = c === +c1 ? +v1 : 1, hi = c === +c2 ? +v2 : Infinity;
        const nums = Object.keys(verses).map(Number).sort((a, b) => a - b).filter(n => n >= lo && n <= hi);
        if (!nums.length) throw new Error(`kosong ${B} ${c}`);
        for (const n of nums) { ayat[`${B} ${c}:${n}`] = verses[n]; teks.push(`${n} ${verses[n]}`); }
      }
    }
    perikop[run] = teks.join(' ');
    console.log(`[${i}/${runs.size}] OK ${run}`);
  } catch (e) { gagal++; console.warn(`[${i}/${runs.size}] GAGAL ${run}: ${e.message}`); }
}
let meta = { nama: 'Alkitab Indonesia (via YouVersion)', hakcipta: '', id: BIBLE };
try {
  const b = await ambil(`${YV}/bibles/${BIBLE}`, H);
  meta = { nama: (b.localized_title || b.title || meta.nama) + (b.localized_abbreviation ? ` (${b.localized_abbreviation})` : ''), hakcipta: b.copyright || b.promotional_content || '', penerbit: b.publisher_name || '', id: BIBLE };
} catch (e) {}
const nAyat = Object.keys(ayat).length;
console.log(`Selesai. Ayat: ${nAyat}, Perikop: ${Object.keys(perikop).length}, Gagal: ${gagal}`);
if (nAyat === 0) { console.error('Tidak ada ayat terambil — cache TIDAK ditulis. Periksa ID versi/lisensi.'); process.exit(1); }
mkdirSync('data', { recursive: true });
writeFileSync('data/alkitab-cache.json', JSON.stringify({ meta, dibuat: new Date().toISOString(), ayat, perikop }));
