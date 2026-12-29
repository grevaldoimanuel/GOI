/* Perakit teks ibadah GOI.
   File teks lengkap: teks-krisostomos.js, teks-basilius.js, teks-tipika.js,
   teks-paraklisis.js, teks-akathist.js (diunggah bertahap, Bagian 1-5). */
const TEKS = (() => {
  const ada = n => { try { return typeof window[n] !== 'undefined' || eval('typeof ' + n) !== 'undefined'; } catch (e) { return false; } };
  const belum = pdf => ({
    pdf,
    catatan: 'Teks lengkap ibadah ini sedang diketik bertahap (Bagian 2-5). Sementara itu, gunakan buku ibadah PDF di atas; kidung dan bacaan harian di bawah tetap terisi otomatis.',
    parts: [
      {peran:'Rubrik', teks:'Bagian harian untuk tanggal yang dipilih:'},
      {slot:'troparia'}, {slot:'kontakion'}, {slot:'epistle'}, {slot:'gospel'}
    ]
  });
  const S = {};
  S.krisostomos = ada('TEKS_KRISOSTOMOS')
    ? {judul:'Liturgi Suci Js. Yohanes Krisostomos', pdf:'docs/Liturgi_Suci_Js_Yohanes_Krisostomos.pdf', parts:TEKS_KRISOSTOMOS,
       catatan:'Teks lengkap sesuai buku GOI (terjemahan Arkhimandrit Romo Daniel B.D. Byantoro, editor Romo Yakobus, 23 Juni 2021), dipublikasikan dengan izin. Kidung dan bacaan harian terisi otomatis menurut tanggal.'}
    : Object.assign({judul:'Liturgi Suci Js. Yohanes Krisostomos'}, belum('docs/Liturgi_Suci_Js_Yohanes_Krisostomos.pdf'));
  S.basilius = ada('TEKS_BASILIUS')
    ? {judul:'Liturgi Suci Js. Basilius Agung', pdf:'docs/Liturgi_Basilius_Agung.pdf', parts:TEKS_BASILIUS,
       catatan:'Dipakai pada hari-hari tertentu (Minggu Puasa Agung, Kamis Putih, Sabtu Kudus, eve Natal dan Teofani, 1 Januari). Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.'}
    : Object.assign({judul:'Liturgi Suci Js. Basilius Agung'}, belum('docs/Liturgi_Basilius_Agung.pdf'));
  S.tipika = ada('TEKS_TIPIKA')
    ? {judul:'Tata Ibadah Tipika', pdf:'docs/Tata_Ibadah_TIPIKA.pdf', parts:TEKS_TIPIKA,
       catatan:'Ibadah pembaca bila tidak ada Liturgi Suci. Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.'}
    : Object.assign({judul:'Tata Ibadah Tipika'}, belum('docs/Tata_Ibadah_TIPIKA.pdf'));
  S.paraklisis = ada('TEKS_PARAKLISIS')
    ? {judul:'Paraklisis Singkat kepada Sang Theotokos Tersuci', pdf:'docs/Liturgi_Paraklisis_Singkat_Kepada_Sang_Theotokos_Tersuci.pdf', parts:TEKS_PARAKLISIS,
       catatan:'Dikidungkan pada masa kesusahan, bahaya, penderitaan dan dukacita, serta 14 hari pertama bulan Agustus. Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.'}
    : Object.assign({judul:'Paraklisis Singkat kepada Sang Theotokos Tersuci'}, belum('docs/Liturgi_Paraklisis_Singkat_Kepada_Sang_Theotokos_Tersuci.pdf'));
  const AK = ada('TEKS_AKATHIST') ? TEKS_AKATHIST : {};
  const akathist = (k, judul, pdf, ket) => AK[k]
    ? {judul, pdf, parts:AK[k], catatan:ket + ' Teks lengkap sesuai buku GOI, dipublikasikan dengan izin.'}
    : Object.assign({judul}, belum(pdf));
  S['akathist-yesus'] = akathist('yesus', 'Akathist kepada Tuhan Yesus Termanis', 'docs/Akathist_bagi_Tuhan_Jesus.pdf', 'Paroikia Js. Petrus dan Paulus.');
  S['akathist-petruspaulus'] = akathist('petruspaulus', 'Akathist kepada Rasul Petrus dan Paulus', 'docs/AKATHIST_kepada_Rasul_Petrus_dan_Paulus.pdf', 'Parokia Js. Petrus dan Paulus, Tangerang Selatan (Rm. Yakobus Jimmy S. Mboe).');
  S['akathist-yohanes'] = akathist('yohanes', 'Akathist kepada Yohanes Pembaptis', 'docs/Akathist_bagi_Yohanes_Pembaptis.pdf', 'Kidung pujian kepada Sang Utusan dan Pembaptis Tuhan.');
  S['akathist-theotokos'] = akathist('theotokos', 'Akathist kepada Theotokos', 'docs/Akathist_bagi_Theotokos.pdf', 'Digubah oleh Js. Romanos Pengidung Agung (thn. 556), Irama 4.');
  S['akathist-rohkudus'] = akathist('rohkudus', 'Akathist kepada Roh Kudus', 'docs/Akathist_bagi_Roh_Kudus.pdf', 'Irama 3.');
  S.akathist = {judul:'Akathist', pdf:null, parts:[{peran:'Rubrik', teks:'Silakan pilih salah satu dari lima Akathist pada menu pilihan di atas: Tuhan Yesus Termanis, Rasul Petrus dan Paulus, Yohanes Pembaptis, Theotokos, atau Roh Kudus.'}], catatan:'Akathist berarti "tidak duduk"; sepanjang ibadah umat berdiri dengan penuh hormat, kecuali yang sudah tua atau lemah.'};
  return {P:{}, services:S};
})();
