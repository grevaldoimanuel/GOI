/* Perakit teks ibadah GOI — termasuk Masa Natal. */
const TEKS = (() => {
  const ada = n => { try { return eval('typeof ' + n) !== 'undefined'; } catch (e) { return false; } };
  const belum = (pdf, ket) => ({ pdf,
    catatan: ket || 'Teks lengkap ibadah ini sedang diketik bertahap. Sementara itu gunakan buku PDF di atas; kidung dan bacaan harian tetap terisi otomatis.',
    parts: [{peran:'Rubrik', teks:'Bagian harian untuk tanggal yang dipilih:'}, {slot:'troparia'}, {slot:'kontakion'}, {slot:'epistle'}, {slot:'gospel'}] });
  const S = {};
  const pasang = (k, judul, pdf,parts, catatan) => { S[k] = parts ? {judul, pdf, parts, catatan} : Object.assign({judul}, belum(pdf)); };
  pasang('krisostomos','Liturgi Suci Js. Yohanes Krisostomos','docs/Liturgi_Suci_Js_Yohanes_Krisostomos.pdf', ada('TEKS_KRISOSTOMOS') ? TEKS_KRISOSTOMOS : null, 'Teks lengkap sesuai buku GOI, dipublikasikan dengan izin. Kidung dan bacaan harian terisi otomatis.');
  pasang('basilius','Liturgi Suci Js. Basilius Agung','docs/Liturgi_Basilius_Agung.pdf', ada('TEKS_BASILIUS') ? TEKS_BASILIUS : null, 'Dipakai pada hari-hari tertentu. Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.');
  pasang('tipika','Tata Ibadah Tipika','docs/Tata_Ibadah_TIPIKA.pdf', ada('TEKS_TIPIKA') ? TEKS_TIPIKA : null, 'Ibadah pembaca bila tidak ada Liturgi Suci.');
  pasang('paraklisis','Paraklisis Singkat kepada Sang Theotokos Tersuci','docs/Liturgi_Paraklisis_Singkat_Kepada_Sang_Theotokos_Tersuci.pdf', ada('TEKS_PARAKLISIS') ? TEKS_PARAKLISIS : null, 'Kanon Syair 1-9 lengkap sesuai buku GOI.');
  const N = Object.assign({}, ada('TEKS_NATAL') ? TEKS_NATAL : {}, ada('TEKS_NATAL_2') ? TEKS_NATAL_2 : {});
  pasang('liturgi-natal','Liturgi Ilahi Js. Yohanes Krisostomos — Natal','docs/Lampiran Liturgi Yohanes Krisostomos Natal.pdf', N.liturgiNatal || null, 'Liturgi Krisostomos dengan seluruh bagian khusus Natal sesuai lampiran resmi: antifon perayaan, pengganti Trisagion, Megalynarion, dan Kidung Perjamuan. Bacaan tetap: Galatia 4:4-7 dan Matius 2:1-12 (PBTB2, dibaca inline).');
  pasang('tipika-natal','Tata Ibadah Tipika Natal — Tanpa Presbiter','docs/Tata_Ibadah_Tipika_Natal_Tanpa_Presbiter.pdf', N.tipikaNatal || null, 'Tipika dengan kidung dan pengganti Trisagion perayaan Natal sesuai buku GOI.');
  pasang('purna-bujana-natal','Purna Bujana Agung Natal','docs/Lampiran_Purna_Bujana_Agung_Natal.pdf', N.purnaBujana || null, 'Dilayani sesudah Liturgi Basilius pada Senja Agung Malam Natal. Teks penuh sesuai lampiran GOI.');
  pasang('senja-agung-natal','Senja Agung Malam Natal','docs/Senja_Agung_Malam_Natal.pdf', N.senja || null, 'Senja Agung Malam Natal dengan Liturgi Suci Js. Basilius Agung. Teks lengkap sesuai buku GOI, dipublikasikan dengan izin: Mazmur 104 dan 140, stikera Natal, prokimenon tujuh hari, dan delapan bacaan. Bacaan Perjanjian Baru dibaca inline (PBTB2).');
  pasang('sembahyang-raja-natal','Sembahyang Raja Malam Kelahiran Kristus','docs/Sembahyang_Raja_Malam_Natal.pdf', N.raja || null, 'Jam Pertama, Ketiga, Keenam, dan Kesembilan: 12 Mazmur, troparion persiapan, stikera, prokimenon, bacaan, dan doa tiap jam. Dilayankan pagi hari 24 Desember. Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.');
  const AK = Object.assign({}, ada('TEKS_AKATHIST') ? TEKS_AKATHIST : {}, ada('TEKS_AKATHIST_2') ? TEKS_AKATHIST_2 : {});
  const ak = (k, judul, pdf, ket) => pasang(k, judul, pdf, AK[k] || null, ket + ' Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.');
  ak('akathist-yesus','Akathist kepada Tuhan Yesus Termanis','docs/Akathist_bagi_Tuhan_Jesus.pdf','Paroikia Js. Petrus dan Paulus.');
  ak('akathist-petruspaulus','Akathist kepada Rasul Petrus dan Paulus','docs/AKATHIST_kepada_Rasul_Petrus_dan_Paulus.pdf','Rm. Yakobus Jimmy S. Mboe, 2025.');
  ak('akathist-yohanes','Akathist kepada Yohanes Pembaptis','docs/Akathist_bagi_Yohanes_Pembaptis.pdf','Kidung pujian kepada Sang Utusan dan Pembaptis Tuhan.');
  ak('akathist-theotokos','Akathist kepada Theotokos','docs/Akathist_bagi_Theotokos.pdf','Digubah oleh Js. Romanos Pengidung Agung (thn. 556), Irama 4.');
  ak('akathist-rohkudus','Akathist kepada Roh Kudus','docs/Akathist_bagi_Roh_Kudus.pdf','Irama 3.');
  S.akathist = {judul:'Akathist', pdf:null, parts:[{peran:'Rubrik', teks:'Silakan pilih salah satu Akathist pada menu pilihan di atas.'}], catatan:'Akathist berarti "tidak duduk"; umat berdiri sepanjang ibadah, kecuali yang sudah tua atau lemah.'};
  return {P:{}, services:S};
})();
