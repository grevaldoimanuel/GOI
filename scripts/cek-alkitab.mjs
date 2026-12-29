/* Diagnosis penuh: daftar semua versi Indonesia + uji akses AGS/FAYH. */
const KEY = process.env.YVP_APP_KEY;
if (!KEY) { console.error('Secret YVP_APP_KEY belum diisi.'); process.exit(1); }
const H = { 'X-YVP-App-Key': KEY, 'Accept': 'application/json' };
const B = 'https://api.youversion.com/v1';

async function daftar(label, extra) {
  const r = await fetch(`${B}/bibles?language_ranges%5B%5D=id&page_size=99${extra}`, { headers: H });
  const j = await r.json().catch(() => ({}));
  console.log(`\n=== ${label} (HTTP ${r.status}) total=${j.total_size ?? '?'}`);
  for (const b of (j.data || [])) console.log(`  ${b.id}  ${b.abbreviation}  ${b.localized_title} — ${b.publisher_name}`);
}
async function uji(label, url) {
  const r = await fetch(url, { headers: H });
  const t = await r.text();
  console.log(`\n=== ${label}\nHTTP ${r.status}\n${t.slice(0, 250)}`);
}

await daftar('Versi ID yang boleh dipakai kunci ini', '');
await daftar('SEMUA versi ID di katalog (all_available=true)', '&all_available=true');
await uji('AGS 3384 satu ayat MAT.1.1', `${B}/bibles/3384/passages/MAT.1.1`);
await uji('AGS 3384 rentang MAT.1.1-25', `${B}/bibles/3384/passages/MAT.1.1-25`);
await uji('AGS 3384 satu pasal HEB.1 (html)', `${B}/bibles/3384/passages/HEB.1?format=html`);
await uji('FAYH 2727 satu ayat MAT.1.1', `${B}/bibles/2727/passages/MAT.1.1`);
console.log('\nSelesai.');
