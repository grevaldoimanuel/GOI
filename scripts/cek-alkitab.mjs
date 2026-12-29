/* Uji akses API Alkitab. Hanya membaca, tidak menulis file apa pun. */
const KEY = process.env.YVP_APP_KEY;
if (!KEY) { console.error('Secret YVP_APP_KEY belum diisi.'); process.exit(1); }
const H = { 'X-YVP-App-Key': KEY, 'Accept': 'application/json' };
const B = 'https://api.youversion.com/v1';

async function cek(label, url) {
  try {
    const r = await fetch(url, { headers: H });
    const t = await r.text();
    console.log(`\n=== ${label}\nHTTP ${r.status}\n${t.slice(0, 800)}`);
  } catch (e) {
    console.log(`\n=== ${label}\nGAGAL: ${e.message}`);
  }
}

await cek('1. Metadata versi 2863', `${B}/bibles/2863`);
await cek('2. Versi bahasa Indonesia yang boleh dipakai kunci ini', `${B}/bibles?language_ranges%5B%5D=id&page_size=99`);
await cek('3. Satu ayat MAT.1.1', `${B}/bibles/2863/passages/MAT.1.1`);
await cek('4. Satu pasal penuh MAT.1', `${B}/bibles/2863/passages/MAT.1`);
await cek('5a. Rentang bentuk pendek MAT.1.1-25', `${B}/bibles/2863/passages/MAT.1.1-25`);
await cek('5b. Rentang bentuk panjang MAT.1.1-MAT.1.25', `${B}/bibles/2863/passages/MAT.1.1-MAT.1.25`);
await cek('6. Daftar kitab versi 2863', `${B}/bibles/2863/books`);
await cek('7. Uji kunci pada versi terbuka (BSB 3034)', `${B}/bibles/3034/passages/JHN.3.16`);
console.log('\nSelesai.');
