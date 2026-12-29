/* Mengisi data/alkitab-cache.json dengan PBTB2 (YouVersion 2863)
   untuk seluruh perikop Liturgi setahun kalender Julian + perikop tetap ibadah GOI. */
import { writeFileSync, mkdirSync } from 'node:fs';
const KEY = process.env.YVP_APP_KEY;
if (!KEY) { console.error('Secret YVP_APP_KEY belum diisi.'); process.exit(1); }
const BIBLE = 2863, YV = 'https://api.youversion.com/v1', OA = 'https://api.orthodoxatlas.org/api/v1';
const tidur = ms => new Promise(r => setTimeout(r, ms));
async function ambil(url, headers) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers });
    if (r.status === 429) { await tidur(6000); continue; }
    if (!r.ok) throw new Error(url + ' -> ' + r.status);
    return r.json();
  }
  throw new Error('429 berulang: ' + url);
}
const H = { 'X-YVP-App-Key': KEY, 'Accept': 'application/json' };
const tahun = Number(process.env.TAHUN) || new Date().getFullYear();
const runs = new Set(['LUK 1:39-1:56','GAL 4:4-4:7','MAT 2:1-2:12','HEB 1:1-1:12','GAL 3:23-3:29','HEB 1:10-1:12|HEB 2:1-2:3','HEB 2:11-2:18','MAT 1:18-1:25','LUK 2:1-2:20','MAT 2:13-2:23']);
for (const y of [tahun, tahun + 1]) {
  const akhir = new Date(y, 1, 29).getDate() === 29 ? 366 : 365;
  for (let d = 0; d < akhir; d++) {
    const t = new Date(Date.UTC(y, 0, 1 + d));
    try {
      const j = await ambil(`${OA}/readings?year=${t.getUTCFullYear()}&month=${t.getUTCMonth()+1}&day=${t.getUTCDate()}&system=julian&jurisdiction=greek&lang=en`);
      for (const r of (j.data || [])) if (r.service === 'liturgy' && ['epistle','gospel'].includes(r.type) && r.canonical_range) runs.add(r.canonical_range);
    } catch (e) { console.warn('Leksionari lewati', t.toISOString().slice(0,10), e.message); }
    await tidur(550);
  }
}
function parseHTML(html) {
  const out = {};
  const marks = [...html.matchAll(/data-usfm="([A-Z0-9]{3}\.\d+\.\d+)"/g)];
  for (let i = 0; i < marks.length; i++) {
    let chunk = html.slice(marks[i].index, i + 1 < marks.length ? marks[i+1].index : html.length);
    chunk = chunk.replace(/<span class="label">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
      .replace(/&#(\d+);/g, (s, d) => String.fromCharCode(+d)).replace(/\s+/g,' ').trim();
    const [b, c, v] = marks[i][1].split('.');
    if (chunk) out[`${b} ${c}:${v}`] = chunk; /* ditimpa per kemunculan terakhir agar tidak ganda */
  }
  return out;
}
const ayat = {}, perikop = {};
let i = 0;
for (const run of runs) {
  i++;
  try {
    const bagian = run.split('|'); const teksRun = []; let semuaAyat = {};
    for (const b of bagian) {
      const m = b.trim().match(/^([A-Z0-9]+) (\d+):(\d+)-(\d+):(\d+)$/);
      if (!m || m[2] !== m[4]) { semuaAyat = null; }
      const usfm = m ? (m[2] === m[4] ? `${m[1]}.${m[2]}.${m[3]}-${m[5]}` : null) : null;
      if (!usfm) { semuaAyat = null; teksRun.push('(perikop lintas pasal: lihat teks)'); continue; }
      const j = await ambil(`${YV}/bibles/${BIBLE}/passages/${usfm}?format=html`, H);
      const p = parseHTML(j.content || '');
      if (Object.keys(p).length) Object.assign(semuaAyat || {}, p); else semuaAyat = null;
      const jt = await ambil(`${YV}/bibles/${BIBLE}/passages/${usfm}?format=text`, H);
      teksRun.push((jt.content || '').trim());
      await tidur(350);
    }
    if (semuaAyat && Object.keys(semuaAyat).length) Object.assign(ayat, semuaAyat);
    perikop[run] = teksRun.join('\n');
    console.log(`[${i}/${runs.size}] OK ${run}`);
  } catch (e) { console.warn(`[${i}/${runs.size}] GAGAL ${run}: ${e.message}`); }
}
let meta = { nama: 'PBTB2 — Perjanjian Baru Terjemahan Baru Edisi 2', hakcipta: '© Lembaga Alkitab Indonesia; teks via YouVersion (bible.com/versions/2863)' };
try {
  const b = await ambil(`${YV}/bibles/${BIBLE}`, H);
  meta = { nama: b.localized_title || meta.nama, hakcipta: b.copyright || meta.hakcipta };
} catch (e) {}
mkdirSync('data', { recursive: true });
writeFileSync('data/alkitab-cache.json', JSON.stringify({ meta, dibuat: new Date().toISOString(), ayat, perikop }));
console.log('Selesai. Ayat:', Object.keys(ayat).length, 'Perikop:', Object.keys(perikop).length);
