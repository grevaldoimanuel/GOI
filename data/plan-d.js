/* Rencana D: bacaan Perjanjian Lama inline (TB, 66 kitab) pada
   Senja Agung Malam Natal dan Sembahyang Raja Malam Natal.
   Dimuat SESUDAH data/teks-id.js. Tidak mengubah file teks ibadah.
   Barukh (deuterokanonika) tidak ada pada TB: ditampilkan sebagai catatan jujur. */
(() => {
  if (typeof TEKS === 'undefined') return;

  const REF = {
    'Mikha 5:2-4': 'MIC 5:2-5:4',
    'Yesaya 9:6-7': 'ISA 9:6-9:7',
    'Yesaya 7:10-16; 8:1-4, 8-10': 'ISA 7:10-7:16|ISA 8:1-8:4|ISA 8:8-8:10',
    'Yesaya 7:10-16; 8:1-4, 9-10': 'ISA 7:10-7:16|ISA 8:1-8:4|ISA 8:9-8:10',
    'Barukh 3:35-4:4': 'BAR 3:35-4:4'
  };
  const GAB = {
    I: {
      ref: 'GEN 1:1-1:13|NUM 24:2-24:3|NUM 24:5-24:9|NUM 24:17-24:18|MIC 4:6-4:7|MIC 5:2-5:4',
      label: 'Kejadian 1:1–13 · Bilangan 24:2–3, 5–9, 17–18 · Mikha 4:6–7; 5:2–4'
    },
    II: {
      ref: 'ISA 11:1-11:10|DAN 2:31-2:36|DAN 2:44-2:45',
      label: 'Yesaya 11:1–10 · Daniel 2:31–36, 44–45',
      catatan: 'Barukh 3:35–4:4 (deuterokanonika) tidak termuat dalam TB; dibacakan dari Alkitab paroki.'
    },
    III: {
      ref: 'ISA 9:6-9:7|ISA 7:10-7:16|ISA 8:1-8:4|ISA 8:9-8:10',
      label: 'Yesaya 9:6–7 · Yesaya 7:10–16; 8:1–4, 9–10'
    }
  };

  const isCAT = l => l && l.peran === 'Rubrik' && /Perjanjian Lama dibacakan|Alkitab paroki/.test(l.teks || '');
  const isDAFTAR = l => l && l.peran === 'Pembaca' &&
    (/Kejadian 1:1-13|Yesaya 11:1-10|Yesaya 9:6-7|Bacaan dari nubuatan/.test(l.teks || ''));
  const bersih = blok => (blok || []).filter(l => !isCAT(l) && !isDAFTAR(l));

  function jadi(p, target, extraDiDepan) {
    const extra = bersih(p.blok);
    const bacaan = { ref: target.ref, label: target.label };
    if (target.catatan) bacaan.label += ' — ' + target.catatan;
    const inti = Object.assign({}, p, { blok: undefined, bacaan });
    if (!extra.length) return [inti];
    return extraDiDepan ? [{ blok: extra }, inti] : [inti, { blok: extra }];
  }

  function olah(parts) {
    const out = [];
    for (const p of (parts || [])) {
      if (!p || !p.blok) { out.push(p); continue; }
      const j = p.judul || '';
      const m = j.match(/^Bacaan Perjanjian Lama (I|II|III)\b/);
      if (m) { out.push(...jadi(p, GAB[m[1]], false)); continue; }
      if (j === 'Bacaan Perjanjian Lama') {
        const src = ((p.blok.find(l => l.peran === 'Pembaca' && /nubuatan/.test(l.teks || '')) || {}).teks || '');
        const label = src.replace('Bacaan dari nubuatan ', '').replace(/\.\s*$/, '').trim();
        const ref = REF[label];
        if (!ref) { out.push(Object.assign({}, p, { blok: bersih(p.blok) })); continue; }
        out.push(...jadi(p, { ref, label }, true));
        continue;
      }
      out.push(p);
    }
    return out;
  }

  for (const k of ['senja-agung-natal', 'sembahyang-raja-natal']) {
    if (TEKS.services[k] && TEKS.services[k].parts) {
      TEKS.services[k].parts = olah(TEKS.services[k].parts);
    }
  }
})();
