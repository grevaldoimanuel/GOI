/* Mesin bacaan Alkitab inline GOI.
   Diambil langsung dari browser (CORS terbuka), tanpa API key, tanpa workflow.
   Sumber: TB (bolls.life) dan AYT (bible.helloao.org). */
const BACA = (() => {
  const URUT = ('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ' +
    'ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL ' +
    'MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV').split(' ');
  const NO = {}; URUT.forEach((b, i) => NO[b] = i + 1);

  const SUMBER = {
    TB: {
      nama: 'Terjemahan Baru (TB)',
      hak: 'Alkitab Terjemahan Baru © Lembaga Alkitab Indonesia. Teks diambil dari cermin bolls.life; pemakaian di situs ini bersifat non-komersial untuk ibadah.',
      url: (b, c) => `https://bolls.life/get-text/TB/${NO[b]}/${c}/`,
      baca: j => { const o = {}; for (const v of j) o[v.verse] = String(v.text || '').trim(); return o; }
    },
    AYT: {
      nama: 'Alkitab Yang Terbuka (AYT)',
      hak: 'Alkitab Yang Terbuka © YLSA-AYT · lisensi CC BY-NC-SA 4.0 · teks via eBible/HelloAO.',
      url: (b, c) => `https://bible.helloao.org/api/ind_ayt/${b}/${c}.json`,
      baca: j => {
        const o = {};
        for (const it of (j.chapter && j.chapter.content) || []) {
          if (it.type !== 'verse') continue;
          o[it.number] = (it.content || []).map(x => typeof x === 'string' ? x : (x && x.text) || '').join('').trim();
        }
        return o;
      }
    }
  };
  const DEFAULT = 'TB'; // ganti 'AYT' bila ingin default yang berlisensi terbuka
  const kunci = s => 'goi:sumber';
  function pilihan() { const v = localStorage.getItem(kunci()); return SUMBER[v] ? v : DEFAULT; }
  function pilih(s) { if (SUMBER[s]) localStorage.setItem(kunci(), s); }
  const daftar = () => Object.entries(SUMBER).map(([id, x]) => ({ id, nama: x.nama }));
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const tidur = ms => new Promise(r => setTimeout(r, ms));

  async function pasal(s, b, c) {
    const ck = `goi:baca:${s}:${b}:${c}`;
    try { const h = localStorage.getItem(ck); if (h) { const o = JSON.parse(h); if (Date.now() - o.t < 30 * 864e5) return o.v; } } catch (e) {}
    let err;
    for (let i = 0; i < 4; i++) {
      try {
        const r = await fetch(SUMBER[s].url(b, c));
        if (r.status === 429) { await tidur((Number(r.headers.get('retry-after')) || 4 + i * 4) * 1000); continue; }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const v = SUMBER[s].baca(await r.json());
        if (!Object.keys(v).length) throw new Error('kosong');
        try { localStorage.setItem(ck, JSON.stringify({ t: Date.now(), v })); } catch (e) {}
        return v;
      } catch (e) { err = e; await tidur(1200 * (i + 1)); }
    }
    throw err || new Error('gagal');
  }

  async function perikop(canonical, s) {
    s = SUMBER[s] ? s : pilihan();
    const lokal = (typeof ALKITAB !== 'undefined') ? ALKITAB : {};
    const out = []; let pakaiLokal = false;
    for (const run of String(canonical).split('|')) {
      const m = run.trim().match(/^([A-Z0-9]+) (\d+):(\d+)-(\d+):(\d+)$/);
      if (!m) return null;
      const [, B, c1, v1, c2, v2] = m;
      if (!NO[B]) return { html: `<div class="catatan">Kitab ${esc(B)} (deuterokanonika) belum tersedia pada sumber daring ini. Silakan dibacakan dari Alkitab paroki.</div>`, sumber: SUMBER[s].nama, hak: SUMBER[s].hak };
      const baris = [];
      for (let c = +c1; c <= +c2; c++) {
        const verses = await pasal(s, B, c);
        const lo = c === +c1 ? +v1 : 1, hi = c === +c2 ? +v2 : 1e9;
        for (let n = lo; n <= hi; n++) {
          const t = verses[n];
          const l = lokal.ayat && lokal.ayat[`${B} ${c}:${n}`];
          if (l) pakaiLokal = true;
          const isi = l || t;
          if (!isi) continue;
          baris.push(`<span class="ayat"><sup>${c === +c1 ? n : c + ':' + n}</sup>${esc(isi)}</span>`);
        }
      }
      if (!baris.length) return null;
      out.push(`<p class="teks">${baris.join(' ')}</p>`);
    }
    return { html: out.join(''), sumber: SUMBER[s].nama + (pakaiLokal ? ' + teks lokal paroki' : ''), hak: SUMBER[s].hak };
  }
  return { perikop, pilihan, pilih, daftar };
})();
