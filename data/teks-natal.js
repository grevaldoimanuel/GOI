/* Ibadah Masa Natal GOI. Tipika & Liturgi Natal dibangun dari teks lengkap
   yang sudah ada + lampiran resmi; Purna Bujana diketik penuh dari PDF. */
const TEKS_NATAL = (() => {
const TROP = `Kelahiranmu ya Kristus Allah kami, telah sinari dunia dengan terang makrifat: Karena dengan itu mereka yang menyembah bintang melalui sebuah bintang diajar untuk menyembah-Mu, Sang Surya Kebenaran dan untuk mengetahui-Mu embun pagi dari tempat tinggi ya Tuhan, Kemuliaan bagi-Mu.`;
const KONT = `Hari ini sang Perawan memberikan kelahiran kepada Dia yang mengatasi semua keberadaan, dan bumi mempersembahkan suatu goa kepada Dia yang tak seorangpun dapat menghampiri. Para malaikat dan para gembala menyampaikan kemuliaan, dan para majus berkelana bersama sebuah bintang. Karena kepada kita telah lahir seorang anak kecil Allah yang pra kekal.`;
const TROP_L = `Melalui kelahiran-Mu, ya Kristus, Allah kami, terang pengetahuan-Mu telah menyinari dunia! Dan oleh sebuah bintang, mereka yang menyembah bintang, diajarkan untuk menyembah-Mu, Sang Surya Kebenaran, dan mengenal Engkau, Sang Timur dari tempat tinggi. Ya Tuhan, kemuliaan bagi-Mu!`;
const KONT_L = `Hari ini Sang Perawan memberi kelahiran secara nyata kepada Yang Tak Kelihatan, dan bumi mempersembahkan sebuah gua bagi Yang Tak Terhampiri. Para malaikat dan para gembala memuliakan Dia; Orang Majus berjalan bersama sebuah bintang, karena Anak yang baru lahir demi kita, Allah yang kekal.`;
const BAPTIS = t => [
 {peran:t, teks:'Seberapa banyak yang dibaptis dalam Kristus, telah mengenakan Kristus. Haleluya. (3x)\nKemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nTelah mengenakan Kristus. Haleluya.'},
 {peran:'Diakon/Pemimpin', teks:'Lebih kuat.'},
 {peran:t, teks:'Seberapa banyak yang dibaptis dalam Kristus, telah mengenakan Kristus. Haleluya.'}
];
const GAL = {judul:'Pembacaan Surat Rasuliah', bacaan:{ref:'GAL 4:4-4:7', label:'Galatia 4:4-7'}};
const MAT = {judul:'Pembacaan Injil Suci', bacaan:{ref:'MAT 2:1-2:12', label:'Matius 2:1-12'}};

/* ---- Tipika Natal Tanpa Presbiter ---- */
const tipikaNatal = (typeof TEKS_TIPIKA !== 'undefined') ? TEKS_TIPIKA.map(p => {
  if (p.judul === 'Kidung Trisagion') return {judul:'Pengganti Trisagion — Kelahiran Kristus', blok:[...BAPTIS('Jemaat'), ...p.blok.filter(l => l.peran && l.peran.includes('berdoa'))]};
  if (p.slot === 'troparia') return {judul:'Kidung Perayaan Natal (sesuai buku)', blok:[
    {peran:'Pembaca', teks:'Yehuwah berkata kepada Tuhanku: duduklah di sebelah kanan-Ku, sampai Aku membuat musuh-musuh-Mu menjadi tumpuan kaki-Mu.'},
    {peran:'Pengidung', teks:TROP},
    {peran:'Pembaca', teks:'Yehuwah akan mengirimkan kepadamu suatu tongkat kekuatan dari Sion.'},
    {peran:'Pengidung', teks:TROP},
    {peran:'Pembaca', teks:'Dengan Engkau adalah pembenahan pada hari kekuasaan-Mu, di dalam keindahan para orang-orang kudus-Mu.'},
    {peran:'Pengidung', teks:TROP},
    {peran:'Rubrik', teks:'Lalu Kidung Troparion nama Gereja, kemudian Kidung Sabda Bahagia di bawah ini.'}]};
  if (p.slot === 'kontakion') return {judul:'Kontakion Perayaan Natal', blok:[{peran:'Jemaat', teks:KONT}]};
  if (p.slot === 'epistle') return GAL;
  if (p.slot === 'gospel') return MAT;
  if (p.judul === 'Kidung Sabda Bahagia') return {...p, blok:p.blok.map(l => ({...l, teks:l.teks.replace('yang telah bangkit dari mati', 'yang lahir dari Perawan')}))};
  return p;
}) : null;

/* ---- Liturgi Krisostomos Natal (lampiran resmi) ---- */
const R1 = {peran:'Umat', teks:'Oleh doa Sang Theotokos, Mukhalis, selamatkan kami.'};
const R2 = {peran:'Umat', teks:'Selamatkan kami Anak Allah, yang telah lahir dari Sang Perawan, yang bernyanyi pada-Mu: Haleluya.'};
const AN1 = [
 {peran:'Pembaca', teks:'Aku hendak mengucap syukur kepada-Mu, ya Tuhan, dengan segenap hatiku; Aku akan membuat semua keajaiban-Mu termasyhur. (Mzm. 110:1a)'}, R1,
 {peran:'Pembaca', teks:'Dalam kumpulan orang-orang benar, dalam jemaah, agunglah pekerjaan-pekerjaan Tuhan. (Mzm. 110:1b-2a)'}, R1,
 {peran:'Pembaca', teks:'Mereka dikunjungi sesuai dengan kehendak-Nya. (Mzm. 110:2b)'}, R1,
 {peran:'Pembaca', teks:'Penuh hormat dan keagunganlah pekerjaan-Nya, dan kebenaran-Nya tetap untuk selama-lamanya. (Mzm. 110:3)'}, R1,
 {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, dan Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.'}, R1
];
const AN2 = [
 {peran:'Pembaca', teks:'Berbahagialah orang yang takut akan TUHAN, yang sangat suka kepada segala perintah-Nya. (Mzm. 111:1)'}, R2,
 {peran:'Pembaca', teks:'Anak cucunya akan perkasa di bumi; angkatan orang benar akan diberkati. (Mzm. 111:2)'}, R2,
 {peran:'Pembaca', teks:'Harta dan kekayaan ada dalam rumahnya, kebajikannya tetap untuk selamanya. (Mzm. 111:3)'}, R2,
 {peran:'Pembaca', teks:'Di dalam gelap terbit terang bagi orang benar; Tuhan itu penuh kasih dan murah hati dan keadilan. (Mzm. 111:4)'}, R2,
 {peran:'Bersama-sama', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, dan Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nYa Anak Tunggal dan Sang Firman Allah, yang ada dalam baka, dan berkehendak demi keselamatan kita jadi daging, dari Sang Theotokos Suci, dan Yang Selalu Perawan Maria, tanpa berubah jadi manusia. Dan disalibkan, ya Kristus Allah Sesembahan kami, oleh mati menginjak-injak maut, satu dari Sang Tritunggal Kudus, dimuliakan bersama Sang Bapa, dan juga Sang Roh Kudus, selamatkan kami.'}
];
const AN3 = [
 {peran:'Pembaca', teks:'TUHAN berfirman kepada Tuanku: "Duduklah di sebelah kanan-Ku." (Mzm. 109:1a)'},
 {peran:'Umat (Irama 4)', teks:TROP_L},
 {peran:'Pembaca', teks:'"Sampai Kubuat musuh-musuhmu menjadi tumpuan kakimu!" (Mzm. 109:1b)'},
 {peran:'Umat', teks:TROP_L},
 {peran:'Pembaca', teks:'Tuhan akan mengirimkan kepada-Mu tongkat kekuasaan dari Sion: "Berkuasalah di tengah-tengah musuh-Mu!" (Mzm. 109:2)'},
 {peran:'Umat', teks:TROP_L},
 {peran:'Pembaca', teks:'Bersama-Mu ada kekuasaan pada hari kuasa-Mu, dalam pancaran kekudusan. (Mzm. 109:3)'},
 {peran:'Rubrik', teks:'Arak-arakan Masuk:'},
 {peran:'Pembaca', teks:'Keluar dari kandungan sebelum bintang fajar Aku memperanakkan Engkau. Tuhan telah bersumpah, dan tidak akan berubah pikiran: "Engkau adalah imam selamanya, menurut peraturan Melkisedek." (Mzm. 109:4)'},
 {peran:'Umat', teks:TROP_L}
];
const MEGA = {judul:'Pengganti Megalynarion dan Kidung Perjamuan (Natal)', blok:[
 {peran:'Rubrik', teks:'Pengganti "Sungguhlah patut dan benar..." pada Anafora:'},
 {peran:'Umat', teks:'Besarkanlah, hai jiwaku, Perawan Theotokos yang paling murni, lebih terhormat dan lebih mulia dari para penghuni surga!\nAku melihat misteri yang aneh dan paling mulia: surga—gua; tahta kerubim—Sang Perawan; palungan—tempat Kristus dibaringkan: Allah yang tak tertahankan, yang kami agungkan dalam kidungan.'},
 {peran:'Rubrik', teks:'Atau Heirmos ke-9 dari kanon kedua:'},
 {peran:'Umat', teks:'Kami lebih senang memilih untuk diam karena takut, itu adalah cara yang lebih baik; karena begitu sulit untuk merangkai kidung-kidung yang penuh kasih kepadamu, ya Perawan. Oleh karenanya berilah kami kekuatan, ya Bunda, sesuai dengan kehendak kodrat kita.'},
 {peran:'Rubrik', teks:'Kidung Perjamuan Kudus pengganti:'},
 {peran:'Umat', teks:'Tuhan telah mengirimkan penebusan kepada umat-Nya. (Mzm. 110:8a) Haleluya, haleluya, haleluya.'}
]};
const liturgiNatal = (typeof TEKS_KRISOSTOMOS !== 'undefined') ? TEKS_KRISOSTOMOS.flatMap(p => {
  if (p.judul === 'Antifon Pertama') return [{...p, blok:AN1}];
  if (p.judul === 'Antifon Kedua') return [{...p, blok:AN2}];
  if (p.judul === 'Antifon Ketiga / Kidung Sabda Bahagia') return [{judul:'Antifon Ketiga (Natal)', blok:AN3}];
  if (p.judul === 'Kidung Trisuci') return [{judul:'Pengganti Trisagion — Kelahiran Kristus', blok:BAPTIS('Umat')}];
  if (p.slot === 'troparia') return [{judul:'Troparion Perayaan (Irama 4)', blok:[{peran:'Umat', teks:TROP_L}]}];
  if (p.slot === 'kontakion') return [{judul:'Kontakion Perayaan (Irama 3)', blok:[{peran:'Umat', teks:KONT_L}]}];
  if (p.slot === 'prokeimenon') return [{judul:'Prokimenon (Irama 8)', blok:[
    {peran:'Pembaca', teks:'Biarlah seluruh bumi menyembah-Mu dan memuji-Mu; biarlah bumi memuji Nama-Mu, ya Yang Maha Tinggi. (Mzm. 65:3)'},
    {peran:'Pembaca', teks:'Bersorak-sorailah bagi Allah, hai seluruh bumi, mazmurkanlah kemuliaan nama-Nya, muliakanlah Dia dengan puji-pujian! (Mzm. 65:1)'}]}];
  if (p.slot === 'epistle') return [GAL];
  if (p.slot === 'gospel') return [MAT];
  if (p.judul === 'Pendupaan dan Berkat bagi Pembaca') return [{...p, blok:p.blok.map(l => l.teks === 'Haleluya, haleluya, haleluya.' ? {peran:'Umat', teks:'Haleluya, haleluya, haleluya.\nLangit menceritakan kemuliaan Allah, dan cakrawala memberitakan pekerjaan tangan-Nya. (Mzm. 18:1)\nHaleluya, haleluya, haleluya.\nHari meneruskan berita itu kepada hari, dan malam menyampaikan pengetahuan itu kepada malam. (Mzm. 18:2)\nHaleluya, haleluya, haleluya.'} : l)}];
  if (p.id === 'anafora') return [p, MEGA];
  return [p];
}) : null;

/* ---- Purna Bujana Agung Natal (teks penuh sesuai PDF) ---- */
const purnaBujana = [
{judul:'Pembukaan', blok:[
 {peran:'Rubrik', teks:'25 Desember — Kelahiran dalam Daging Tuhan Allah dan Juruselamat kita Yesus Kristus. Setelah "Allah beserta kita", dinyanyikan kidung berikut.'}]},
{judul:'Irama 8', blok:[
 {peran:'Umat', teks:'Sekarang karena harinya telah berakhir; aku bersyukur kepada-Mu, ya Tuhan! Beri aku kesempatan untuk melewati senja ini dan malam ini tanpa dosa, dan selamatkan aku, ya Juruselamat!'},
 {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, dan Sang Roh Kudus;'},
 {peran:'Umat', teks:'Sekarang karena harinya telah berakhir; aku memuliakan-Mu, ya Baginda! Beri aku kesempatan untuk melewati senja ini dan malam ini tanpa pelanggaran, dan selamatkan aku, ya Juruselamat!'},
 {peran:'Umat', teks:'Sekarang dan selalu, serta sepanjang segala abad. Amin.'},
 {peran:'Umat', teks:'Sekarang karena harinya telah berakhir; aku mengidung bagi-Mu, ya Yang Kudus! Beri aku kesempatan untuk melewati senja ini dan malam ini bebas dari godaan, dan selamatkan aku, ya Juruselamat!'}]},
{judul:'Irama 6', blok:[
 {peran:'Umat', teks:'Kerubim yang tak berjasad jasmani memuliakan-Mu dengan kidung-kidung yang tanpa akhir. Seraphim yang bersayap enam meninggikan Engkau dengan suara pujian yang tak henti-hentinya. Semua paduan suara para malaikat menghormati-Mu dengan kidung tri suci. Karena Engkau, ya Bapa, yang tanpa asal, bersama Putra-Mu yang kekal, dan dengan Roh yang memberi hidup, yang sama dengan-Mu, Engkau telah mengungkapkan keesaan Tritunggal.'},
 {peran:'Umat', teks:'Ya Perawan yang tersuci dan Bunda Allah, dan engkau adalah saksi mata dan hamba Firman, seluruh paduan suara para nabi dan para martir, yang menikmati hidup yang kekal, berdoalah dengan sungguh-sungguh untuk kami semua, yang berada dalam kesusahan yang menakutkan, agar kami dibebaskan dari tipu daya si jahat, agar kami dapat menyanyikan kidung para Malaikat: Kudus, kudus, kudus, Tuhan Tritunggal Kudus, kasihanilah kami dan selamatkan kami!'}]},
{judul:'Setelah Doa Trisagion ke-2 — Troparion (Irama 4)', blok:[{peran:'Umat', teks:TROP_L}]},
{judul:'Setelah Doa Trisagion ke-3 — Kontakion (Irama 3)', blok:[
 {peran:'Umat', teks:'Hari ini Sang Perawan melahirkan Yang Tak Terpahami, dan bumi mempersembahkan sebuah gua bagi Yang Tak Terhampiri. Para malaikat dan para gembala memuliakan Dia; Orang bijak melakukan perjalanan bersama sebuah bintang, karena demi kita, Allah yang kekal lahir sebagai Anak kecil.'}]},
{judul:'Litya — Irama 1 (oleh Yohanes Sang Rahib)', blok:[
 {peran:'Umat', teks:'Bergembiralah, hai langit dan bumi, seperti yang dinubuatkan para Nabi! Rayakan dengan bersemangat, hai para Malaikat dan umat manusia! Allah lahir dari seorang wanita dan muncul dalam daging bagi mereka yang duduk dalam kegelapan dan bayang-bayang. Sebuah gua dan palungan menyambut-Nya. Para gembala mengumumkan keajaiban itu. Orang bijak dari Timur mempersembahkan hadiah di Betlehem. Mari kita dari bibir kita yang tidak layak ini memberikan pujian seperti para Malaikat: "Kemuliaan bagi Allah di tempat yang mahatinggi, dan damai di atas bumi!" Harapan bangsa-bangsa telah datang. Dia telah datang dan menyelamatkan kita dari perbudakan Musuh.'},
 {peran:'Umat', teks:'Hari ini surga dan bumi bersatu, karena Kristus telah lahir. Hari ini Allah telah datang ke bumi, dan manusia naik ke surga. Hari ini Allah, yang secara kodrat tidak dapat dilihat, terlihat dalam daging demi kita. Mari kita memuliakan Dia, berseru: "Kemuliaan bagi Allah di tempat tertinggi, dan damai di atas bumi! Kedatanganmu membawa kedamaian bagi kami. Kemuliaan bagi-Mu, ya Juruselamat kami!"'},
 {peran:'Umat', teks:'"Kemuliaan bagi Allah di tempat tertinggi" — Aku mendengar para Malaikat bernyanyi hari ini di Betlehem. Kemuliaan bagi Dia yang kesukaannya adalah perdamaian harus datang ke bumi. Sang Perawan sekarang lebih luas dari surga. Terang telah menyinari mereka yang berada dalam kegelapan, Ia telah meninggikan orang-orang yang rendah hati, yang bernyanyi seperti para Malaikat: Kemuliaan bagi Allah di tempat tertinggi!'},
 {peran:'Umat', teks:'Manusia telah diciptakan menurut gambar dan rupa Allah, tetapi ketika Yesus melihat dia jatuh karena pelanggaran, Dia menundukkan langit dan turun, berdiam di dalam rahim seorang Perawan, tanpa meninggalkan keilahian-Nya. Adam, yang pernah rusak, dikembalikan bentuknya. Dia berseru: "Kemuliaan bagi kelahiran-Mu, Wahai Penebusku dan Allahku!"'},
 {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, dan Sang Roh Kudus;'},
 {peran:'Rubrik', teks:'Irama 5 (oleh Yohanes Sang Rahib):'},
 {peran:'Umat', teks:'Orang Majus, raja-raja dari Persia, merasakan tanpa keraguan bahwa Engkau dilahirkan di bumi, ya Raja Surgawi. Dituntun oleh cahaya bintang, mereka bergegas ke Betlehem. Mereka mempersembahkan kepada-Mu hadiah yang layak diterima: emas, mur, dan kemenyan. Mereka sujud di hadapan-Mu dan menyembah-Mu, Melihat-Mu, Yang Abadi, berbaring di gua sebagai bayi.'},
 {peran:'Umat', teks:'Sekarang dan selalu serta sepanjang segala abad. Amin.'},
 {peran:'Rubrik', teks:'Irama 6 (oleh Germanus):'},
 {peran:'Umat', teks:'Seluruh Malaikat di surga bergembira dan menari hari ini. Semua ciptaan melompat kegirangan. Tuhan dan Juruselamat lahir di Betlehem. Setiap tipu daya berhala tersapu bersih, dan Kristus memerintah sampai segala abad.'}]},
{judul:'Apostika', blok:[
 {peran:'Rubrik', teks:'Irama 2 (oleh Germanos):'},
 {peran:'Umat', teks:'Sebuah misteri besar dan menakjubkan terungkap hari ini. Seorang perawan melahirkan dan tetap perawan. Sang Firman menjadi daging tanpa meninggalkan Bapa-Nya. Malaikat dan gembala memuliakan Dia. Mari kita bergabung dalam kidung mereka: "Kemuliaan bagi Allah di tempat maha tinggi, dan di bumi, damai!"'},
 {peran:'Pembaca', teks:'Tuhan berkata kepada Tuanku: "Duduklah di sebelah kanan-Ku sampai Aku menjadikan musuh-musuh-Mu tumpuan kaki-Mu!" (Mzm. 109:1)'},
 {peran:'Rubrik', teks:'Irama 3 (oleh Germanos):'},
 {peran:'Umat', teks:'Hari ini Sang Perawan melahirkan Pencipta segalanya. Eden mempersembahkan sebuah gua. Bagi mereka yang berada dalam kegelapan, sebuah bintang mengungkapkan Kristus, Sang Matahari. Orang bijak tercerahkan oleh iman dan menyembah dengan hadiah. Para gembala melihat keajaiban, dan para Malaikat bernyanyi: "Kemuliaan bagi Allah di tempat maha tinggi!"'},
 {peran:'Pembaca', teks:'Keluar dari rahim sebelum bintang fajar Aku memperanakkan Engkau. (Mzm. 109:4a)'},
 {peran:'Rubrik', teks:'Irama 3 (oleh Anatolius):'},
 {peran:'Umat', teks:'Ketika Yesus Tuhan lahir di Betlehem di tanah Yehuda, orang bijak datang dari Timur untuk menyembah Allah yang menjadi manusia. Dengan penuh semangat membuka harta mereka, mereka mempersembahkan hadiah yang berharga kepada-Nya: emas paling murni untuk Raja segala zaman; kemenyan, untuk Allah dari segalanya; mur, untuk Yang Abadi, seolah-olah Dia sudah mati tiga hari. Mari hai semua bangsa, marilah kita menyembah Dia! Dia lahir untuk menyelamatkan jiwa kita.'},
 {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, dan Sang Roh Kudus;'},
 {peran:'Rubrik', teks:'Irama 4 (oleh Yohanes Sang Rahib):'},
 {peran:'Umat', teks:'Bernyanyilah, hai Yerusalem! Bergembiralah, semua yang mengasihi Sion! Hari ini belenggu purba Adam dipatahkan. Surga terbuka untuk kita. Si ular itu dilemparkan ke bawah. Dulu ibu pertama kami ditipu olehnya. Sekarang dia melihat seorang wanita menjadi ibu dari Sang Pencipta. Oh kedalaman kekayaan hikmat dan pengetahuan Allah! Melalui Hawa, wanita menjadi alat dosa, membawa kematian bagi semua daging, tetapi melalui Maria, ia menjadi buah sulung keselamatan bagi seluruh dunia, karena Allah, Yang Maha Sempurna, lahir darinya. Dengan kelahiran-Nya Dia menyegel keperawanannya. Dia diikat dengan lampin untuk melepaskan ikatan dosa. Melalui kelahiran-Nya, rasa sakit Hawa disembuhkan. Biarkan semua ciptaan bernyanyi dan menari kegirangan, karena Kristus telah datang untuk memulihkannya dan untuk menyelamatkan jiwa kita!'},
 {peran:'Umat', teks:'Sekarang dan selalu serta sepanjang segala abad. Amin.'},
 {peran:'Rubrik', teks:'Irama 4 (oleh Anatolius):'},
 {peran:'Umat', teks:'Engkau telah tinggal di sebuah gua, ya Kristus, Allah kami; Sebuah palungan menyambut-Mu; para gembala dan orang bijak menyembah-Mu. Kemudian kata-kata para Nabi digenapi, dan pasukan para Malaikat kagum dan menangis: Kemuliaan bagi kerendahan hati-Mu, ya satu-satunya Pengasih Manusia!'}]},
{judul:'Troparion Penutup (Irama 4, 3x)', blok:[{peran:'Umat', teks:TROP_L + ' (3x)'}]}
];
return {tipikaNatal, liturgiNatal, purnaBujana, TROP, KONT, TROP_L, KONT_L};
})();
