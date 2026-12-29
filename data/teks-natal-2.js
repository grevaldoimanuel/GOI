/* Masa Natal GOI — Bagian 6: Senja Agung Malam Natal & Sembahyang Raja (Jam 1, 3, 6, 9).
   Teks penuh sesuai PDF GOI, dipublikasikan dengan izin.
   Tanda catatan kaki dan kerusakan pindai pada Mazmur dibersihkan; isi tidak diubah.
   Bacaan Perjanjian Baru dibaca inline (Alkitab); Perjanjian Lama berupa rujukan + catatan. */
const TEKS_NATAL_2 = (() => {
const U = t => ({peran:'Umat', teks:t});
const P = t => ({peran:'Presbiter', teks:t});
const D = t => ({peran:'Diakon', teks:t});
const B = t => ({peran:'Pembaca', teks:t});
const R = t => ({peran:'Rubrik', teks:t});
const KEM = 'Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.';
const SEK = 'Sekarang dan selalu, serta sepanjang segala abad. Amin.';
const TN = (typeof TEKS_NATAL !== 'undefined') ? TEKS_NATAL : {};
const TROP_L = TN.TROP_L || `Melalui kelahiran-Mu, ya Kristus, Allah kami, terang pengetahuan-Mu telah menyinari dunia! Dan oleh sebuah bintang, mereka yang menyembah bintang, diajarkan untuk menyembah-Mu, Sang Surya Kebenaran, dan mengenal Engkau, Sang Timur dari tempat tinggi. Ya Tuhan, kemuliaan bagi-Mu!`;
const KONT_L = TN.KONT_L || `Hari ini Sang Perawan memberi kelahiran secara nyata kepada Yang Tak Kelihatan, dan bumi mempersembahkan sebuah gua bagi Yang Tak Terhampiri. Para malaikat dan para gembala memuliakan Dia; Orang Majus berjalan bersama sebuah bintang, karena Anak yang baru lahir demi kita, Allah yang kekal.`;
const CAT_PL = 'Teks Perjanjian Lama dibacakan dari Alkitab yang dipakai paroki (Alkitab memuat Perjanjian Baru); rujukan lengkap tertera di atas.';

const marilah = (t) => [
 U(`Marilah kita menyembah dan bersujud kepada Raja dan Allah kita. (${t})`),
 U(`Marilah kita menyembah dan bersujud kepada Kristus, Raja dan Allah kita. (${t})`),
 U(`Marilah kita menyembah dan bersujud kepada Kristus sendiri, Raja dan Allah kita. (${t})`)
];
const trisagionDoa = () => ({judul:'Doa Trisagion', blok:[
 U('Allah Mahakudus, Sang Kuasa Mahakudus, Sang Baka Mahakudus, kasihanilah kami. (3x)'),
 U(KEM),
 U('Ya Sang Tritunggal Mahakudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Maha Suci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami, demi namaMu.'),
 U('Tuhan kasihanilah. (3x)'),
 U(KEM),
 U('Bapa kami, yang ada di Sorga, dikuduskanlah kiranya namaMu, datanglah kerajaanMu, jadilah kehendakMu di atas bumi, seperti di dalam sorga. Berikanlah kami hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami, seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat.'),
 P('Karena Engkau yang empunya Kerajaan, dan Kuasa dan Kemuliaan, Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'),
 U('Amin.')
]});
const epistel = (label, ref) => [
 {judul:'Pembacaan Surat Rasuliah', blok:[D('Hikmat!'), B(`Pembacaan diambil dari Surat ${label}.`), D('Mari kita memperhatikan!')]},
 {judul:`Teks Surat — ${label} (Alkitab)`, bacaan:{ref, label}}
];
const injil = (label, ref, ayat) => [
 {judul:'Pembacaan Injil Suci', blok:[
  D('Hikmat! Tegak bangkitlah! Mari kita mendengarkan Injil Suci!'),
  P('Damai sejahtera bagi semua.'), U('Dan bagi rohmu juga.'),
  D(`Pembacaan dari Injil Suci menurut ${label}.`),
  P('Mari kita memperhatikan.'), U('Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.'),
  R('Diakon/Pemimpin langsung membaca; teks Alkitab pada kartu berikut.')]},
 {judul:`Teks Injil — ${label} (Alkitab)`, bacaan:{ref, label}},
 {judul:'Sesudah Injil', blok:[U('Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.'), B(ayat)]}
];
const pl = (label) => ({judul:'Bacaan Perjanjian Lama', blok:[D('Hikmat!'), B(`Bacaan dari nubuatan ${label}.`), D('Mari kita memperhatikan!'), R(CAT_PL)]});

/* ================= SENJA AGUNG MALAM NATAL ================= */
const MZ104 = `Pujilah Yehuwah, hai jiwaku! Yehuwah, Allahku, Engkau sangat besar! Engkau yang berpakaian keagungan dan semarak, yang berselimutkan terang seperti kain, yang membentangkan langit seperti tenda, yang mendirikan kamar-kamar lotengMu di air, yang menjadikan awan-awan sebagai kendaraanMu, yang bergerak di atas sayap angin, yang menjadikan angin sebagai suruhan-suruhanMu, dan api yang menyala sebagai pelayan-pelayanMu, yang telah mendasarkan bumi di atas tumpuannya, sehingga takkan goyang untuk seterusnya dan selamanya. Dengan samudera raya Engkau telah menyelubunginya, air telah naik melampaui gunung-gunung. Terhadap hardikMu air itu melarikan diri, lari kebingungan terhadap suara gunturMu, naik gunung, turun lembah ke tempat yang Kautetapkan bagi mereka. Batas Kautentukan, takkan mereka lewati, takkan kembali mereka menyelubungi bumi.
Engkau yang melepas mata-mata air ke dalam lembah-lembah, mengalir di antara gunung-gunung, memberi minum segala binatang di padang, memuaskan haus keledai-keledai hutan; di dekatnya burung-burung di udara bersiul dari antara daun-daunan. Engkau yang memberi minum gunung-gunung dari kamar-kamar lotengMu. Bumi kenyang dari buah pekerjaanMu. Engkau yang menumbuhkan rumput bagi hewan dan tumbuh-tumbuhan untuk diusahakan manusia, yang mengeluarkan makanan dari dalam tanah dan anggur yang menyukakan hati manusia, yang membuat muka berseri karena minyak, dan makanan yang menyegarkan hati manusia. Kenyang pohon-pohon Yehuwah, pohon-pohon aras di Libanon yang ditanamNya, di mana burung-burung bersarang, burung ranggung yang rumahnya di pohon-pohon sanobar; gunung-gunung tinggi adalah bagi kambing-kambing hutan, bukit-bukit batu adalah tempat perlindungan bagi pelanduk. Engkau yang telah membuat bulan menjadi penentu waktu, matahari yang tahu akan saat terbenamnya. Apabila Engkau mendatangkan gelap, maka haripun malamlah; ketika itulah bergerak segala binatang hutan. Singa-singa muda mengaum-aum akan mangsa, dan menuntut makanannya dari Allah. Apabila matahari terbit, berkumpullah semuanya dan berbaring di tempat perteduhannya, manusiapun keluarlah ke tempat pekerjaannya, dan ke usahanya sampai petang.
Betapa banyak perbuatanMu, ya Yehuwah, sekaliannya Kaujadikan dengan kebijaksanaan, bumi penuh dengan ciptaanMu. Lihatlah laut itu, besar dan luas wilayahnya, tak terbilang banyaknya binatang-binatang yang kecil dan besar; di situ kapal-kapal berlayar dan Lewiatan yang telah Kaubentuk untuk bermain dengannya. Semuanya menantikan Engkau, supaya diberikan makanan pada waktunya. Apabila Engkau memberikannya, mereka memungutnya; apabila Engkau membuka tanganMu, mereka kenyang oleh kebaikan. Apabila Engkau menyembunyikan wajahMu, mereka terkejut; apabila Engkau mengambil roh mereka, mereka mati binasa dan kembali menjadi debu. Apabila Engkau mengirim rohMu, mereka tercipta, dan Engkau membaharui muka bumi.
Biarlah kemuliaan Yehuwah tetap untuk selama-lamanya, biarlah Yehuwah bersukacita karena perbuatan-perbuatanNya. Dia yang memandang bumi sehingga bergentar, yang menyentuh gunung-gunung sehingga berasap. Aku hendak menyanyi bagi Yehuwah selama aku hidup, aku hendak bermazmur bagi Allahku selagi aku ada. Biarlah renunganku manis kedengaran kepadaNya! Aku hendak bersukacita karena Yehuwah. Biarlah habis orang-orang berdosa dari bumi, dan biarlah orang-orang fasik tidak ada lagi! Pujilah Yehuwah, hai jiwaku! Haleluyah!`;
const MZ140 = `Ya Tuhan, kuberseru padaMu dengarkanlah aku. Dengarkanlah aku, ya Tuhan. Ya Tuhan, kuberseru padaMu dengarkanlah aku. Perhatikan suara permohonanku padaMu. Pada waktu kuberseru padaMu, dengarkanlah aku, ya Tuhan.
Biarlah doaku sebagai persembahan dupa ukupan, di hadiratMu. Tanganku yang terangkat, seperti korban petang. Dengarkanlah aku, ya Tuhan.`;
const ST1 = `Marilah kita bersukacita di dalam Tuhan seperti yang kita ceritakan tentang misteri saat ini. Tembok pemisah telah dihancurkan; pedang yang menyala telah disarungkan, Kerubim telah mundur dari pohon kehidupan, dan aku mengambil bagian dalam kegembiraan Firdaus dari mana aku diusir karena ketidaktaatan. Untuk menyatakan Gambar Bapa, Rupa kekekalan-Nya, mengambil bentuk seorang hamba, dan tanpa mengalami perubahan Ia lahir dari seorang Ibu yang tidak mengenal nikah. Sebagaimana Dia ada, Dia tetap ada, Allah sejati: dan apa yang bukan Dia, Dia telah mengambil ke atas diri-Nya, menjadi manusia melalui kasihNya kepada umat manusia. Kepada-Nya mari kita berseru dengan suara nyaring: Allah lahir dari seorang Perawan, kasihanilah kami.`;
const ST2 = `Ketika Yesus Tuhan lahir dari Perawan Suci, seluruh dunia telah tercerahkan. Para gembala mengawasi di ladang, orang Majus memuja dan para malaikat menyanyikan kidung pujian; tetapi Herodes gelisah: karena Allah menampakkan diri dalam daging, Juruselamat jiwa kita.`;
const ST3 = `Kerajaanmu, ya Kristus, Allah kami, adalah Kerajaan sepanjang segala abad, dan peraturanMu dari keturunan ke keturunan. Menjadi daging oleh Roh Kudus dan menjadi manusia dari Perawan Maria, Engkau telah menyinari kami dengan kedatanganMu. Terang dari Terang, Kemuliaan dari Sang Bapa, Engkau telah membuat semua ciptaan bersinar dengan sukacita. Segala sesuatu yang bernafas memuji-Mu, Gambar kemuliaan Bapa. Ya Allah — Satu-satuNya yang Ada — dan selalu ada, yang bersinar dari seorang Perawan, kasihanilah kami.`;
const ST4 = `Ya Kristus apa yang harus kami persembahkan kepada-Mu; demi kami Engkau turun ke bumi sebagai manusia? Setiap makhluk ciptaan-Mu mempersembahkan ucapan syukur kepada-Mu. Para malaikat mempersembahkan kepadaMu sebuah kidung. Langit, sebuah bintang. Orang Majus, hadiah. Para gembala, ketakjuban mereka; bumi, guanya; padang gurun, palungan: dan kami mempersembahkan kepadaMu seorang Ibu Perawan. Ya Allah yang Pra-kekal, kasihanilah kami.`;
const AUGUSTUS = `Ketika Augustus memerintah sendirian di bumi, Kerajaan-kerajaan manusia berakhir; dan ketika Engkau menjadi manusia dari Perawan murni, ilah-ilah penyembahan berhala menjadi tidak berdaya. Kota-kota di dunia berada di bawah satu aturan tunggal; dan bangsa-bangsa menjadi percaya pada satu Ketuhanan yang berdaulat. Orang-orang didaftarkan dengan dekrit Kaisar, dan kami, yang setia, didaftarkan dalam nama dari keilahian, ketika Engkau, Allah kami, dijadikan manusia. Besarlah rahmat-Mu: Tuhan, kemuliaan bagi-Mu.`;
const T6A = `Engkau lahir di sebuah gua yang tersembunyi dari pandangan, tetapi surga berbicara melalui bintang dan menyatakan Engkau kepada semua, ya Juruselamat.`;
const T6A_R = `Dan bintang itu membawa kepada-Mu orang Majus, yang dengan iman bersujud dalam penyembahan. Kasihanilah mereka dan kami.`;
const T6B = `Engkau telah bersinar dari seorang Perawan, ya Kristus, Matahari Kebenaran yang ilahi. Dan sebuah bintang menunjukkan Engkau, Yang tidak dapat dikandung oleh apa pun, terkandung di dalam sebuah gua.`;
const T6B_R = `Engkau menuntun orang Majus untuk menyembahMu dan bersama mereka kami mengagungkan-Mu: Kemuliaan bagiMu, ya Pemberi hidup.`;

const senja = [
{judul:'Persiapan', blok:[
 R('Presbiter dan Diakon mengenakan exorasson. Diakon berdiri di sebelah kanan Presbiter di depan Gerbang Kudus yang masih tertutup, melakukan sujud tiga kali, berbalik menghadap ke barat, menunduk dan masuk ke dalam Ruang Maha Kudus: Presbiter melalui pintu utara dan Diakon melalui pintu selatan, sambil mengatakan:'),
 P('Aku akan masuk ke dalam rumahMu dalam kelimpahan belas kasihanMu, dan dengan takut akan Engkau aku akan menyembah ke arah BaitMu yang kudus.'),
 R('Berdiri di hadapan Mezbah Kudus, Presbiter di tengah-tengah dan Diakon di sebelah kanannya agak ke belakang, melakukan sujud tiga kali sambil mengucapkan:'),
 P('Sungguhlah menyenangkan tempat kediamanMu, ya Yehuwah Sebaoth, jiwaku rindu dan haus akan pelataran rumah Tuhan. Sebagaimana rusa mengharapkan akan sumber air, demikian juga jiwaku haus akan Engkau, ya Allah.'),
 R('Presbiter mencium Kitab Injil dan Mezbah Kudus; Diakon hanya mencium sudut Mezbah Kudus sebelah kanan Presbiter. Diakon, dengan Stikarion dan Orarion di tangan, menghampiri Presbiter dan menundukkan kepalanya, berkata:'),
 D('Berkatilah ya Bapa Presbiter, Stikarion dan Orarion.'),
 P('Terberkatilah Allah kita, sekarang dan selalu serta sepanjang segala abad.'),
 D('Amin.'),
 R('Presbiter, setelah mengenakan jubah liturgi lengkap, membuka Tirai/Kataspetasma, sedangkan Gerbang Kudus tetap tertutup, dan berdiri di hadapan Mezbah Kudus menghadap timur, membuat tanda salib dan mengatakan dengan suara keras:')
]},
{judul:'Pembukaan', blok:[
 P('Terberkatilah Allah kita sekarang dan selalu, serta sepanjang segala abad.'),
 U('Amin.'),
 ...marilah('membungkuk')
]},
{judul:'Mazmur 104', blok:[B(MZ104)]},
{judul:'Sesudah Mazmur', blok:[
 U(KEM),
 U('Haleluyah, Haleluyah, Haleluyah. Kemuliaan bagiMu ya Allah. (3x)'),
 U('Ya Allah dan harapan kami, kemuliaan bagiMu.')
]},
{judul:'Litani Agung', blok:[
 D('Dengan damai sejahtera, mari kita berdoa kepada Tuhan.'),
 U('Tuhan kasihanilah.'),
 R('Untuk setiap permohonan pada seluruh tata sembahyang senja ini, jemaat dengan paduan suara menjawab: Tuhan kasihanilah.'),
 D(`Bagi damai yang dari atas dan bagi keselamatan jiwa kita, mari kita berdoa kepada Tuhan.\nBagi perdamaian seluruh dunia, bagi keteguhan Gereja-Gereja kudus Allah, dan bagi persatuan semua, mari kita berdoa kepada Tuhan.\nBagi rumah kudus ini dan bagi mereka yang masuk ke dalamnya dengan iman, kekhusyukan, serta rasa takut akan Allah, mari kita berdoa kepada Tuhan.\nBagi Episkop Agung kita..., Episkop kita..., kepresbiteran kita yang terhormat, kediakonan di dalam Kristus, dan bagi segenap rohaniwan serta segenap kaum awam, mari kita berdoa kepada Tuhan.\nBagi pemimpin negara kita, bagi negara kita ini, dan bagi mereka yang memerintah negara ini, mari kita berdoa kepada Tuhan.\nBagi kota (desa) ini dan bagi setiap kota dan tanah serta bagi kaum beriman yang tinggal di dalamnya, mari kita berdoa kepada Tuhan.\nBagi cuaca-cuaca yang baik, berlimpahnya hasil bumi dan bagi masa-masa tenteram, mari kita berdoa kepada Tuhan.\nBagi mereka yang dalam perjalanan darat, air, udara, bagi mereka yang sakit, bagi mereka yang menderita, bagi mereka yang tertawan dan bagi keselamatan mereka, mari kita berdoa kepada Tuhan.\nBagi pelepasan kita dari semua kesesakan, murka, bahaya, dan kebutuhan, mari kita berdoa kepada Tuhan.\nTolonglah, selamatkanlah, hiburkanlah, dan lindungilah kami, ya Allah, dengan rahmatMu.\nDengan mengenang Ibu kita tersuci, murni, terberkati, dan mulia, Sang Theotokos dan Yang selalu Perawan Maryam, dengan segenap orang suci, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita kepada Kristus Allah kita.`),
 U('Kepadamu, Ya Tuhan.'),
 P('Karena bagimulah segenap kemuliaan, hormat dan sembah, bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad.'),
 U('Amin.')
]},
{judul:'Ya Tuhan, Kuberseru — Mazmur 140 [141]', blok:[U(MZ140)]},
{judul:'Stikera Natal (Irama 2) — Pedupaan Agung', blok:[
 R('Mulai Pedupaan Agung. Stikera dikidungkan pada ayat-ayat berikut sebagaimana dicetak dalam buku.'),
 R('8.'), U(ST1), R('7.'), U(ST1), R('6.'), U(ST2), R('5.'), U(ST2),
 R('4.'), U(ST3), R('3.'), U(ST3), R('2.'), U(ST4), R('1.'), U(ST4),
 U('Kemuliaan bagi Sang Bapa, Putera dan Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.'),
 R('Presbiter membuka Gerbang Ruang Mezbah.'),
 U(AUGUSTUS)
]},
{judul:"T'rang Gembira", blok:[
 U(`T'rang gembira kemuliaan suci. Dari Bapa yang kekal, sorgawi. Suci terberkati, Yesus Kristus! S'karang t'lah sampai pada terbenamnya surya. Kami t'lah lihat t'rang senja. Kami mengidung Sang Bapa, Putra dan Sang Roh Kudus Allah. Kar'na layaklah di setiap waktu, Kau dipuji dengan suara nyaring, ya Anak Allah, Sang Pemberi hidup, Kar'nanya dunia memuliakanMu.`)
]},
{judul:'Prokimenon (menurut hari, sesuai buku)', blok:[
 R('Hari Minggu — Mazmur 134:'),
 B('Mari, pujilah Yehuwah, hai semua hamba Yehuwah, yang datang melayani di rumah Yehuwah pada waktu malam. Angkatlah tanganmu ke tempat kudus dan pujilah Yehuwah! Kiranya Yehuwah yang menjadikan langit dan bumi, memberkati engkau dari Sion.'),
 R('Hari Senin — Mazmur 4:'),
 B('Apabila aku berseru, jawablah aku, ya Allah, yang membenarkan aku. Di dalam kesesakan Engkau memberi kelegaan kepadaku. Kasihanilah aku dan dengarkanlah doaku! Apabila aku berseru jawablah aku.'),
 R('Hari Selasa — Mazmur 23:'),
 B('Yehuwah adalah gembalaku, takkan kekurangan aku. Ia membaringkan aku di padang yang berumput hijau. Kebajikan dan kemurahan belaka akan mengikuti aku, seumur hidupku; dan aku akan diam dalam rumah Yehuwah sepanjang masa.'),
 R('Hari Rabu — Mazmur 54:'),
 B('Ya Allah, selamatkanlah aku karena nama-Mu, berilah keadilan kepadaku karena keperkasaan-Mu! Ya Allah, dengarkanlah doaku, berilah telinga kepada ucapan mulutku! Ya Allah, selamatkanlah aku karena nama-Mu, berilah keadilan kepadaku karena keperkasaan-Mu!'),
 R('Hari Kamis — Mazmur 121:'),
 B('Pertolonganku ialah dari Yehuwah, yang menjadikan langit dan bumi. Aku melayangkan mataku ke gunung-gunung, dari manakah datangnya pertolonganku? Pertolonganku ialah dari Yehuwah, yang menjadikan langit dan bumi.'),
 R('Hari Jumat — Mazmur 59:'),
 B('Allah adalah kota bentengku. Allahku dengan kasih setia-Nya akan menyongsong aku. Lepaskanlah aku dari musuh-musuhku, ya Allah. Bentengilah aku terhadap orang-orang yang bangkit melawan aku. Allah adalah kota bentengku. Allahku dengan kasih setia-Nya akan menyongsong aku.'),
 R('Hari Sabtu — Mazmur 39:'),
 B('Yehuwah adalah Raja, Ia berpakaian kemegahan, Yehuwah berpakaian, berikat pinggang kekuatan. Sungguh, telah tegak dunia, tidak bergoyang. Yehuwah adalah Raja, Ia berpakaian kemegahan. PeraturanMu sangat teguh, baitMu layak kudus, ya Yehuwah, untuk sepanjang masa. Yehuwah adalah Raja, Ia berpakaian kemegahan.')
]},
{judul:'Bacaan Perjanjian Lama I (duduk)', blok:[
 B('Kejadian 1:1-13\nBilangan 24:2-3, 5-9, 17-18\nMika 4:6-7; 5:2-4'), R(CAT_PL)
]},
{judul:'Troparion (Irama 6) — berdiri', blok:[
 R('Presbiter mengidungkan:'), P(T6A + ' ' + T6A_R),
 P('Di gunung-gunung yang kudus ada kota yang dibangunkan-Nya: TUHAN lebih mencintai pintu-pintu gerbang Sion dari pada segala tempat kediaman Yakub.'), U(T6A_R),
 P('Bagi mereka yang mengenal Aku, Aku akan menyebut Rahab dan Babel. Dan lihatlah, orang asing dan orang-orang Tirus dan Etiopia, ini lahir di sana.'), U(T6A_R),
 P('Seseorang akan berkata "Ibu Sion," dan "Orang seperti itu lahir di dalam dirinya," dan "Yang Mahatinggi sendirilah yang menegakannya."'), U(T6A_R),
 P('Tuhan akan menyatakan ini dalam catatan-Nya tentang bangsa dan penguasa yang lahir di dalam dirinya. Betapa bahagianya semua yang tinggal di dalammu.'), U(T6A_R),
 U('Kemuliaan bagi Sang Bapa, Putera dan Roh Kudus, sekarang dan selalu serta sepanjang segala abad.'),
 P(T6A), U(T6A_R)
]},
{judul:'Bacaan Perjanjian Lama II (duduk)', blok:[
 B('Yesaya 11:1-10\nYeremia (Barukh 3:35-4:4)\nDaniel 2:31-36, 44-45'), R(CAT_PL)
]},
{judul:'Troparion (Irama 6) — berdiri', blok:[
 P(T6B + ' ' + T6B_R),
 P('TUHAN adalah Raja, Ia berpakaian kemegahan, TUHAN berpakaian, berikat pinggang kekuatan.'), U(T6B_R),
 P('Sungguh, telah tegak dunia, tidak bergoyang; takhta-Mu tegak sejak dahulu kala, dari kekal Engkau ada.'), U(T6B_R),
 P('Sungai-sungai telah mengangkat, ya TUHAN, sungai-sungai telah mengangkat suaranya, sungai-sungai mengangkat bunyi hempasannya.'), U(T6B_R),
 P('Dari pada suara air yang besar, dari pada pecahan ombak laut yang hebat, lebih hebat TUHAN di tempat tinggi. PernyataanMu sungguh teguh.'), U(T6B_R),
 P('Bait-Mu layak kudus, ya TUHAN, untuk sepanjang masa.'), U(T6B_R),
 U('Kemuliaan bagi Sang Bapa, Putera dan Roh Kudus, sekarang dan selalu serta sepanjang segala abad.'),
 P(T6B), U(T6B_R)
]},
{judul:'Bacaan Perjanjian Lama III (duduk)', blok:[
 B('Yesaya 9:6-7\nYesaya 7:10-16; 8:1-4, 9-10'), R(CAT_PL), R('Sesudah bacaan, jemaat berdiri.')
]},
{judul:'Litani Kecil', blok:[
 D('Lagi sekali lagi, dengan damai sejahtera mari kita berdoa kepada Tuhan.'),
 U('Tuhan kasihanilah.'),
 D('Tolonglah, selamatkanlah, hiburkanlah, dan lindungilah kami, ya Allah, dengan rahmatMu.\nDengan mengenang Ibu kita tersuci, murni, terberkati, dan mulia, Sang Theotokos dan Yang selalu Perawan Maryam, dengan segenap orang suci, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita kepada Kristus Allah kita.'),
 R('Diakon pindah ke depan ikon Yesus.'),
 U('Kepadamu, Ya Tuhan.'),
 P('Karena bagimulah segenap kemuliaan, hormat dan sembah, bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad.'),
 U('Amin.')
]},
trisagionDoa(),
{judul:'Prokimenon (Irama 1)', blok:[
 P('Tuhan berkata kepadaku: "Anak-Ku engkau! Engkau telah Kuperanakkan pada hari ini."'),
 U('Mintalah kepada-Ku, maka bangsa-bangsa akan Kuberikan kepadamu menjadi milik pusakamu, dan ujung bumi menjadi kepunyaanmu.')
]},
{judul:'Pembacaan Surat Rasuliah', blok:[P('Hikmat.'), B('Pembacaan: Ibrani 1:1-12.')]},
{judul:'Teks Surat — Ibrani 1:1-12 (Alkitab)', bacaan:{ref:'HEB 1:1-1:12', label:'Ibrani 1:1-12'}},
{judul:'Irama 8 — menjelang Injil', blok:[
 P('TUHAN berkata kepada Tuanku: "Duduklah di sebelah kanan-Ku, sampai Kubuat musuh-musuhmu menjadi tumpuan kakimu."'),
 U('Tuhan akan mengirimkan kepadaMu tongkat kekuatan dari Zion; dari rahim sebelum bintang fajar Aku diperanakkan.')
]},
{judul:'Pembacaan Injil Suci', blok:[
 P('Hikmat, tegak bangkitlah! Mari mendengarkan Injil Suci. Damai bagi semua.'),
 U('Dan bagi rohmu juga.'),
 P('Pembacaan diambil dari Injil Lukas 2:1-20. Mari memperhatikan.'),
 U('Kemuliaan bagiMu ya Tuhan, kemuliaan bagiMu.'),
 R('Presbiter langsung membaca; teks Alkitab pada kartu berikut.')
]},
{judul:'Teks Injil — Lukas 2:1-20 (Alkitab)', bacaan:{ref:'LUK 2:1-2:20', label:'Lukas 2:1-20'}},
{judul:'Sesudah Injil dan Kelanjutan Ibadah', blok:[
 U('Kemuliaan bagiMu ya Tuhan, kemuliaan bagiMu.'),
 R('Dilanjutkan ke Liturgi Suci Js. Basilius Agung (tersedia pada menu Liturgi & Ibadah di situs ini). Sesudah Liturgi Basilius Agung, langsung Troparion dan Kontakion Perayaan, atau Litia dan Artoklasia; Purna Bujana Agung Natal tersedia pada kelompok Masa Natal.')
]},
{judul:'Troparion Perayaan (Irama 4)', blok:[U(TROP_L)]},
{judul:'Kontakion Perayaan (Irama 3)', blok:[U(KONT_L)]}
];

/* ================= SEMBAHYANG RAJA MALAM NATAL ================= */
const TROP_P = `Maria adalah keturunan Daud, jadi dia pergi bersama Yusuf untuk mendaftar di Betlehem. Dia mengandung di dalam rahimnya Buah yang tidak ditaburkan oleh manusia. Waktu untuk kelahiran sudah dekat. Karena tidak ada kamar di penginapan, gua menjadi istana yang indah untuk Ratu. Kristus lahir, membangkitkan gambar yang telah jatuh pada jaman dahulu.`;
const KONT = `Hari ini Sang Perawan datang ke gua untuk memberi kelahiran kepada Sang Firman yang Kekal. Dengarlah kabar gembira dan bergembiralah, hai alam semesta! Muliakanlah bersama para Malaikat dan para gembala Allah Yang Kekal, yang berkehendak menyatakan diri sebagai Anak kecil!`;
const DOA_JAM = `Ya Kristus, Allah Sesembahan kami, yang pada segala waktu dan dalam setiap jam, di Sorga maupun di bumi, disembah dan dimuliakan, yang panjang sabar, penuh belas kasihan, dan lemah lembut, yang mengasihi orang saleh dan menunjukkan belas kasihan kepada orang berdosa, yang memanggil semua manusia kepada keselamatan melalui janji berkat-berkat zaman yang akan datang, terimalah kiranya, ya Tuhan, permohonan kami pada jam ini, dan arahkanlah kehidupan kami sesuai dengan perintah-perintahMu. Sucikanlah jiwa kami, murnikanlah tubuh kami, luruskanlah angan-angan kami dan bersihkanlah pikiran kami; lepaskanlah kami dari kesesakan, kejahatan dan malapetaka. Kelilingilah kami dengan malaikat-malaikat kudusMu, agar dengan dibimbing dan dijagai oleh mereka, maka kami boleh mencapai kesatuan iman dan pengetahuan akan kemuliaanMu yang tak terjangkau akal, karena Engkau itu terberkati sampai sepanjang segala abad. Amin.`;
const HAB33 = 'Allah akan datang dari Teman dan Yang Kudus dari gunung yang gelap dan rindang. (Habakuk 3:3)';
const HAB32 = 'Ya Tuhan, aku telah mendengar apa yang telah Engkau lakukan, dan aku dipenuhi dengan kekaguman. (Habakuk 3:2)';
const troparionJam = (teotokion) => ({judul:'Troparion Persiapan Perayaan (Irama 4)', blok:[
 U('Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus.'), U(TROP_P), U(SEK),
 {peran:'Theotokion', teks:teotokion}
]});
const kontakionJam = () => ({judul:'Kontakion (Irama 3)', blok:[U(KONT), U('Tuhan kasihanilah. (40x)'), U(KEM)]});
const doaJam = () => ({judul:'Doa Jam', blok:[B(DOA_JAM)]});
const penutupJam = () => ({judul:'Penutup Jam', blok:[
 U('Tuhan kasihanilah. (3x)'), U(KEM),
 U('Lebih terhormat dari Kerubim, dan tak terbanding, lebih mulianya dari para Serafim, dan tanpa cacat cela melahirkan Allah Sang Sabda, sungguh kaulah Sang Theotokos, engkau kujunjung tinggi.'),
 U('Di dalam nama Tuhan, ya bapa sampaikanlah berkat.'),
 P('Kiranya Allah berbelas kasihan kepada kita dan memberkati kita; kiranya dia menunjukkan terang dari wajahnya kepada kita dan mengasihi kita.'),
 U('Amin.'),
 P('Kiranya Allah, Sang Kristus yang benar, melalui permohonan IbuNya yang Amat Murni dan para RasulNya yang mulia dan ternama, dan segenap Janasuci mengasihani dan menyelamatkan kita karena Dia adalah yang Mahamurah dan Yang Maha Mengasihi manusia.'),
 U('Amin.')
]});
const sesudahMazmur = () => ({judul:'Sesudah Mazmur', blok:[
 U(KEM), U('Haleluyah, Haleluyah, Haleluyah. Kemuliaan bagiMu ya Allah. (3x)'), U('Tuhan kasihanilah. (3x)'), U(KEM)
]});

const MZ5 = `Berilah telinga kepada perkataanku, ya TUHAN, indahkanlah keluh kesahku. Perhatikanlah teriakku minta tolong, ya Rajaku dan Allahku, sebab kepada-Mulah aku berdoa. TUHAN, pada waktu pagi Engkau mendengar seruanku, pada waktu pagi aku mengatur persembahan bagi-Mu, dan aku menunggu-nunggu. Sebab Engkau bukanlah Allah yang berkenan kepada kefasikan; orang jahat takkan menumpang pada-Mu. Pembual tidak akan tahan di depan mata-Mu; Engkau membenci semua orang yang melakukan kejahatan; Engkau membinasakan orang-orang yang berkata bohong, TUHAN jijik melihat penumpah darah dan penipu. Tetapi aku, berkat kasih setia-Mu yang besar, aku akan masuk ke dalam rumah-Mu, sujud menyembah ke arah bait-Mu yang kudus dengan takut akan Engkau. TUHAN, tuntunlah aku dalam keadilan-Mu karena seteruku; ratakanlah jalan-Mu di depanku. Sebab perkataan mereka tidak ada yang jujur, batin mereka penuh kebusukan, kerongkongan mereka seperti kubur ternganga, lidah mereka merayu-rayu. Biarlah mereka menanggung kesalahan mereka, ya Allah, biarlah mereka jatuh karena rancangannya sendiri; buanglah mereka karena banyaknya pelanggaran mereka, sebab mereka memberontak terhadap Engkau. Tetapi semua orang yang berlindung pada-Mu akan bersukacita, mereka akan bersorak-sorai selama-lamanya, karena Engkau menaungi mereka; dan karena Engkau akan bersukacita orang-orang yang mengasihi nama-Mu. Sebab Engkaulah yang memberkati orang benar, ya TUHAN; Engkau memagari dia dengan anugerah-Mu seperti perisai.`;
const MZ45 = `Hatiku meluap dengan kata-kata indah, aku hendak menyampaikan sajakku kepada raja; lidahku ialah pena seorang jurutulis yang mahir. Engkau yang terelok di antara anak-anak manusia, kemurahan tercurah pada bibirmu, sebab itu Allah telah memberkati engkau untuk selama-lamanya. Ikatlah pedangmu pada pinggang, hai pahlawan, dalam keagunganmu dan semarakmu! Dalam semarakmu itu majulah demi kebenaran, perikemanusiaan dan keadilan! Biarlah tangan kananmu mengajarkan engkau perbuatan-perbuatan yang dahsyat! Anak-anak panahmu tajam, menembus jantung musuh raja; bangsa-bangsa jatuh di bawah kakimu. Takhtamu kepunyaan Allah, tetap untuk seterusnya dan selamanya, dan tongkat kerajaanmu adalah tongkat kebenaran. Engkau mencintai keadilan dan membenci kefasikan; sebab itu Allah, Allahmu, telah mengurapi engkau dengan minyak sebagai tanda kesukaan, melebihi teman-teman sekutumu. Segala pakaianmu berbau mur, gaharu dan cendana; dari istana gading permainan kecapi menyukakan engkau; di antara mereka yang disayangi terdapat puteri-puteri raja, di sebelah kananmu berdiri permaisuri berpakaian emas dari Ofir. Dengarlah, hai puteri, lihatlah, dan sendengkanlah telingamu, lupakanlah bangsamu dan rumah ayahmu. Biarlah raja menjadi gairah karena keelokanmu, sebab dialah tuanmu! Sujudlah kepadanya! Puteri Tirus datang dengan pemberian-pemberian; orang-orang kaya di antara rakyat akan mengambil muka kepadamu. Keindahan belaka puteri raja itu di dalam, pakaiannya berpakankan emas. Dengan pakaian bersulam berwarna-warna ia dibawa kepada raja; anak-anak dara mengikutinya, yakni teman-temannya, yang didatangkan untuk dia. Dengan sukacita dan sorak-sorai mereka dibawa, mereka masuk ke dalam istana raja. Para bapa leluhurmu hendaknya diganti oleh anak-anakmu nanti; engkau akan mengangkat mereka menjadi pembesar di seluruh bumi. Aku mau memasyhurkan namamu turun-temurun; sebab itu bangsa-bangsa akan bersyukur kepadamu untuk seterusnya dan selamanya.`;
const MZ46 = `Allah itu bagi kita tempat perlindungan dan kekuatan, sebagai penolong dalam kesesakan sangat terbukti. Sebab itu kita tidak akan takut, sekalipun bumi berubah, sekalipun gunung-gunung goncang di dalam laut; sekalipun ribut dan berbuih airnya, sekalipun gunung-gunung goyang oleh geloranya. Kota Allah, kediaman Yang Mahatinggi, disukakan oleh aliran-aliran sebuah sungai. Allah ada di dalamnya, kota itu tidak akan goncang; Allah akan menolongnya menjelang pagi. Bangsa-bangsa ribut, kerajaan-kerajaan goncang, Ia memperdengarkan suara-Nya, dan bumipun hancur. TUHAN semesta alam menyertai kita, kota benteng kita ialah Allah Yakub. Pergilah, pandanglah pekerjaan TUHAN, yang mengadakan pemusnahan di bumi, yang menghentikan peperangan sampai ke ujung bumi, yang mematahkan busur panah, menumpulkan tombak, membakar kereta-kereta perang dengan api! "Diamlah dan ketahuilah, bahwa Akulah Allah! Aku ditinggikan di antara bangsa-bangsa, ditinggikan di bumi!" TUHAN semesta alam menyertai kita, kota benteng kita ialah Allah Yakub.`;
const MZ67 = `Kiranya Allah mengasihani kita dan memberkati kita, kiranya Ia menyinari kita dengan wajah-Nya, supaya jalan-Mu dikenal di bumi, dan keselamatan-Mu di antara segala bangsa. Kiranya bangsa-bangsa bersyukur kepada-Mu, ya Allah; kiranya bangsa-bangsa semuanya bersyukur kepada-Mu. Kiranya suku-suku bangsa bersukacita dan bersorak-sorai, sebab Engkau memerintah bangsa-bangsa dengan adil, dan menuntun suku-suku bangsa di atas bumi. Kiranya bangsa-bangsa bersyukur kepada-Mu, ya Allah, kiranya bangsa-bangsa semuanya bersyukur kepada-Mu. Tanah telah memberi hasilnya; Allah, Allah kita, memberkati kita. Allah memberkati kita; kiranya segala ujung bumi takut akan Dia!`;
const MZ87 = `Di gunung-gunung yang kudus ada kota yang dibangunkan-Nya: TUHAN lebih mencintai pintu-pintu gerbang Sion dari pada segala tempat kediaman Yakub. Hal-hal yang mulia dikatakan tentang engkau, ya kota Allah. Aku menyebut Rahab dan Babel di antara orang-orang yang mengenal Aku, bahkan Filistea, Tirus dan Etiopia: "Ini dilahirkan di sana." Tetapi tentang Sion dikatakan: "Seorang demi seorang dilahirkan di dalamnya," dan Dia, Yang Mahatinggi, menegakkannya. TUHAN menghitung pada waktu mencatat bangsa-bangsa: "Ini dilahirkan di sana." Dan orang menyanyi-nyanyi sambil menari beramai-ramai: "Segala mata airku ada di dalammu."`;
const MZ51 = `Kasihanilah aku, ya Allah, menurut kasih setia-Mu, hapuskanlah pelanggaranku menurut rahmat-Mu yang besar! Bersihkanlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku! Sebab aku sendiri sadar akan pelanggaranku, aku senantiasa bergumul dengan dosaku. Terhadap Engkau, terhadap Engkau sajalah aku telah berdosa dan melakukan apa yang Kauanggap jahat, supaya ternyata Engkau adil dalam putusan-Mu, bersih dalam penghukuman-Mu. Sesungguhnya, dalam kesalahan aku diperanakkan, dalam dosa aku dikandung ibuku. Sesungguhnya, Engkau berkenan akan kebenaran dalam batin, dan dengan diam-diam Engkau memberitahukan hikmat kepadaku. Bersihkanlah aku dari pada dosaku dengan hisop, maka aku menjadi tahir, basuhlah aku, maka aku menjadi lebih putih dari salju! Biarlah aku mendengar kegirangan dan sukacita, biarlah tulang yang Kauremukkan bersorak-sorak kembali! Sembunyikanlah wajah-Mu terhadap dosaku, hapuskanlah segala kesalahanku! Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang teguh! Janganlah membuang aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku! Bangkitkanlah kembali padaku kegirangan karena selamat yang dari pada-Mu, dan lengkapilah aku dengan roh yang rela! Maka aku akan mengajarkan jalan-Mu kepada orang-orang yang melakukan pelanggaran, supaya orang-orang berdosa berbalik kepada-Mu. Lepaskanlah aku dari hutang darah, ya Allah, Allah keselamatanku, maka lidahku akan bersorak-sorai memberitakan keadilan-Mu! Ya Tuhan, bukalah bibirku, supaya mulutku memberitakan puji-pujian kepada-Mu! Sebab Engkau tidak berkenan kepada korban sembelihan; sekiranya kupersembahkan korban bakaran, Engkau tidak menyukainya. Korban sembelihan kepada Allah ialah jiwa yang hancur; hati yang patah dan remuk tidak akan Kaupandang hina, ya Allah. Lakukanlah kebaikan kepada Sion menurut kerelaan hati-Mu, bangunkanlah tembok-tembok Yerusalem! Maka Engkau akan berkenan kepada korban yang benar, korban bakaran dan korban yang terbakar seluruhnya; maka orang akan mengorbankan lembu jantan di atas mezbah-Mu.`;
const MZ72 = `Ya Allah, berikanlah hukum-Mu kepada raja dan keadilan-Mu kepada putera raja! Kiranya ia mengadili umat-Mu dengan keadilan dan orang-orang-Mu yang tertindas dengan hukum! Kiranya gunung-gunung membawa damai sejahtera bagi bangsa, dan bukit-bukit membawa kebenaran! Kiranya ia memberi keadilan kepada orang-orang yang tertindas dari bangsa itu, menolong orang-orang miskin, tetapi meremukkan pemeras-pemeras! Kiranya lanjut umurnya selama ada matahari, dan selama ada bulan, turun-temurun! Kiranya ia seperti hujan yang turun ke atas padang rumput, seperti dirus hujan yang menggenangi bumi! Kiranya keadilan berkembang dalam zamannya dan damai sejahtera berlimpah, sampai tidak ada lagi bulan! Kiranya ia memerintah dari laut ke laut, dari sungai Efrat sampai ke ujung bumi! Kiranya penghuni padang belantara berlutut di depannya, dan musuh-musuhnya menjilat debu; kiranya raja-raja dari Tarsis dan pulau-pulau membawa persembahan-persembahan; kiranya raja-raja dari Syeba dan Seba menyampaikan upeti! Kiranya semua raja sujud menyembah kepadanya, dan segala bangsa menjadi hambanya! Sebab ia akan melepaskan orang miskin yang berteriak minta tolong, orang yang tertindas, dan orang yang tidak punya penolong; ia akan sayang kepada orang lemah dan orang miskin, ia akan menyelamatkan nyawa orang miskin. Ia akan menebus nyawa mereka dari penindasan dan kekerasan, darah mereka mahal di matanya. Hiduplah ia! Kiranya dipersembahkan kepadanya emas Syeba! Kiranya ia didoakan senantiasa, dan diberkati sepanjang hari! Biarlah tanaman gandum berlimpah-limpah di negeri, bergelombang di puncak pegunungan; biarlah buahnya mekar bagaikan Libanon, bulir-bulirnya berkembang bagaikan rumput di bumi. Biarlah namanya tetap selama-lamanya, kiranya namanya semakin dikenal selama ada matahari. Kiranya segala bangsa saling memberkati dengan namanya, dan menyebut dia berbahagia. Terpujilah TUHAN, Allah Israel, yang melakukan perbuatan yang ajaib seorang diri! Dan terpujilah kiranya nama-Nya yang mulia selama-lamanya, dan kiranya kemuliaan-Nya memenuhi seluruh bumi. Amin, ya amin.`;
const MZ132 = `Ingatlah, ya TUHAN, kepada Daud dan segala penderitaannya, bagaimana ia telah bersumpah kepada TUHAN, telah bernazar kepada Yang Mahakuat dari Yakub: "Sesungguhnya aku tidak akan masuk ke dalam kemah kediamanku, tidak akan berbaring di ranjang petiduranku, sesungguhnya aku tidak akan membiarkan mataku tidur atau membiarkan kelopak mataku terlelap, sampai aku mendapat tempat untuk TUHAN, kediaman untuk Yang Mahakuat dari Yakub." Memang kita telah mendengar tentang itu di Efrata, telah mendapatnya di padang Yaar. "Mari kita pergi ke kediaman-Nya, sujud menyembah pada tumpuan kaki-Nya." Bangunlah, ya TUHAN, dan pergilah ke tempat perhentian-Mu, Engkau serta tabut kekuatan-Mu! Biarlah imam-imam-Mu berpakaian kebenaran, dan bersorak-sorai orang-orang yang Kaukasihi! Oleh karena Daud, hamba-Mu, janganlah Engkau menolak orang yang Kauurapi! TUHAN telah menyatakan sumpah setia kepada Daud, Ia tidak akan memungkirinya: "Seorang anak kandungmu akan Kududukkan di atas takhtamu; jika anak-anakmu berpegang pada perjanjian-Ku, dan pada peraturan-peraturan-Ku yang Kuajarkan kepada mereka, maka anak-anak mereka selama-lamanya akan duduk di atas takhtamu." Sebab TUHAN telah memilih Sion, mengingininya menjadi tempat kedudukan-Nya: "Inilah tempat perhentian-Ku selama-lamanya, di sini Aku hendak diam, sebab Aku mengingininya. Perbekalannya akan Kuberkati dengan limpahnya, orang-orangnya yang miskin akan Kukenyangkan dengan roti, imam-imamnya akan Kukenakan pakaian keselamatan, dan orang-orangnya yang saleh akan bersorak-sorai dengan girang. Di sanalah Aku akan menumbuhkan sebuah tanduk bagi Daud, Aku akan menyediakan sebuah pelita bagi orang yang Kuurapi. Musuh-musuhnya akan Kukenakan pakaian penuh malu, tetapi di atas kepalanya akan bersemarak mahkotanya."`;
const MZ91 = `Orang yang duduk dalam lindungan Yang Mahatinggi dan bermalam dalam naungan Yang Mahakuasa akan berkata kepada TUHAN: "Tempat perlindunganku dan kubu pertahananku, Allahku, yang kupercayai." Sungguh, Dialah yang akan melepaskan engkau dari jerat penangkap burung, dari penyakit sampar yang busuk. Dengan kepak-Nya Ia akan menudungi engkau, di bawah sayap-Nya engkau akan berlindung, kesetiaan-Nya ialah perisai dan pagar tembok. Engkau tak usah takut terhadap kedahsyatan malam, terhadap panah yang terbang di waktu siang, terhadap penyakit sampar yang berjalan di dalam gelap, terhadap penyakit menular yang mengamuk di waktu petang. Walau seribu orang rebah di sisimu, dan sepuluh ribu di sebelah kananmu, tetapi itu tidak akan menimpamu. Engkau hanya menontonnya dengan matamu sendiri dan melihat pembalasan orang-orang fasik. Sebab TUHAN tempat perlindunganmu, Yang Mahatinggi telah kaubuat tempat perteduhanmu, malapetaka tidak akan menimpa kamu, dan tulah tidak akan mendekat kepada kemahmu; sebab malaikat-malaikat-Nya akan diperintahkan-Nya kepadamu untuk menjaga engkau di segala jalanmu. Mereka akan menatang engkau di atas tangannya, supaya kakimu jangan terantuk kepada batu. Singa dan ular tedung akan kaulangkahi, engkau akan menginjak anak singa dan ular naga. "Sungguh, hatinya melekat kepada-Ku, maka Aku akan meluputkannya, Aku akan membentenginya, sebab ia mengenal nama-Ku. Bila ia berseru kepada-Ku, Aku akan menjawab, Aku akan menyertai dia dalam kesesakan, Aku akan meluputkannya dan memuliakannya. Dengan panjang umur akan Kukenyangkan dia, dan akan Kuperlihatkan kepadanya keselamatan dari pada-Ku."`;
const MZ110 = `Demikianlah firman TUHAN kepada tuanku: "Duduklah di sebelah kanan-Ku, sampai Kubuat musuh-musuhmu menjadi tumpuan kakimu." Tongkat kekuatanmu akan diulurkan TUHAN dari Sion: memerintahlah di antara musuhmu! Pada hari tentaramu bangsamu merelakan diri untuk maju dengan berhiaskan kekudusan; dari kandungan fajar tampil bagimu keremajaanmu seperti embun. TUHAN telah bersumpah, dan Ia tidak akan menyesal: "Engkau adalah imam untuk selama-lamanya, menurut Melkisedek." TUHAN ada di sebelah kananmu; Ia meremukkan raja-raja pada hari murka-Nya, Ia menghukum bangsa-bangsa, sehingga mayat-mayat bergelimpangan; Ia meremukkan orang-orang yang menjadi kepala di negeri luas. Dari sungai di tepi jalan ia minum, oleh sebab itu ia mengangkat kepala.`;
const MZ111 = `Haleluya! Aku mau bersyukur kepada TUHAN dengan segenap hati, dalam lingkungan orang-orang benar dan dalam jemaah. Besar perbuatan-perbuatan TUHAN, layak diselidiki oleh semua orang yang menyukainya. Agung dan bersemarak pekerjaan-Nya, dan keadilan-Nya tetap untuk selamanya. Perbuatan-perbuatan-Nya yang ajaib dijadikan-Nya peringatan; TUHAN itu pengasih dan penyayang. Diberikan-Nya rezeki kepada orang-orang yang takut akan Dia. Ia ingat untuk selama-lamanya akan perjanjian-Nya. Kekuatan perbuatan-Nya diberitakan-Nya kepada umat-Nya, dengan memberikan kepada mereka milik pusaka bangsa-bangsa. Perbuatan tangan-Nya ialah kebenaran dan keadilan, segala titah-Nya teguh, kokoh untuk seterusnya dan selamanya, dilakukan dalam kebenaran dan kejujuran. Dikirim-Nya kebebasan kepada umat-Nya, diperintahkan-Nya supaya perjanjian-Nya itu untuk selama-lamanya; nama-Nya kudus dan dahsyat. Permulaan hikmat adalah takut akan TUHAN, semua orang yang melakukannya berakal budi yang baik. Puji-pujian kepada-Nya tetap untuk selamanya.`;
const MZ86 = `Sendengkanlah telinga-Mu, ya TUHAN, jawablah aku, sebab sengsara dan miskin aku. Peliharalah nyawaku, sebab aku orang yang Kaukasihi, selamatkanlah hamba-Mu yang percaya kepada-Mu. Engkau adalah Allahku, kasihanilah aku, ya Tuhan, sebab kepada-Mulah aku berseru sepanjang hari. Buatlah jiwa hamba-Mu bersukacita, sebab kepada-Mulah, ya Tuhan, kuangkat jiwaku. Sebab Engkau, ya Tuhan, baik dan suka mengampuni dan berlimpah kasih setia bagi semua orang yang berseru kepada-Mu. Pasanglah telinga kepada doaku, ya TUHAN, dan perhatikanlah suara permohonanku. Pada hari kesesakanku aku berseru kepada-Mu, sebab Engkau menjawab aku. Tidak ada seperti Engkau di antara para allah, ya Tuhan, dan tidak ada seperti apa yang Kaubuat. Segala bangsa yang Kaujadikan akan datang sujud menyembah di hadapan-Mu, ya Tuhan, dan akan memuliakan nama-Mu. Sebab Engkau besar dan melakukan keajaiban-keajaiban; Engkau sendiri saja Allah. Tunjukkanlah kepadaku jalan-Mu, ya TUHAN, supaya aku hidup menurut kebenaran-Mu; bulatkanlah hatiku untuk takut akan nama-Mu. Aku hendak bersyukur kepada-Mu, ya Tuhan, Allahku, dengan segenap hatiku, dan memuliakan nama-Mu untuk selama-lamanya; sebab kasih setia-Mu besar atas aku, dan Engkau telah melepaskan nyawaku dari dunia orang mati yang paling bawah. Ya Allah, orang-orang yang angkuh telah bangkit menyerang aku, dan gerombolan orang-orang yang sombong ingin mencabut nyawaku, dan tidak mempedulikan Engkau. Tetapi Engkau, ya Tuhan, Allah penyayang dan pengasih, panjang sabar, berlimpah kasih dan setia. Berpalinglah kepadaku dan kasihanilah aku, berilah kekuatan-Mu kepada hamba-Mu, dan selamatkanlah anak laki-laki hamba-Mu perempuan! Lakukanlah kepadaku suatu tanda kebaikan, supaya orang-orang yang membenci aku melihat dengan malu, bahwa Engkau, ya TUHAN, telah menolong dan menghiburkan aku.`;

/* ---- Jam Pertama ---- */
const S1A = `Bersiaplah, hai Betlehem! Biarkan palungan bersiap! Biarkan gua menunjukkan sambutannya! Kebenaran datang, dan bayangan kabur. Allah lahir dari seorang Perawan dan menyatakan diri kepada manusia. Dia mengenakan daging kita dan menjadikannya ilahi. Karena itu Adam diperbarui dan berseru bersama Hawa: "Kebaikan-Mu telah muncul di bumi, ya Tuhan, demi keselamatan umat manusia."`;
const S1B = `Sekarang nubuatan itu mendekati penggenapannya, karena secara mistika telah dinyatakan: "Engkau, hai Betlehem, di tanah Yehuda, sama sekali bukan yang terkecil di antara para penguasa Yehuda. Siapkan guamu! Dari mu Penguasa bangsa-bangsa datang kepadaku dalam daging: Kristus, Allah kami, lahir dari seorang perawan muda. Dia akan memberi makan kawanan domba-Nya, Israel baru." Mari kita semua memuliakan Dia!`;
const S1C = `Yusuf berkata kepada Perawan: "Apa yang terjadi padamu, ya Maria? Aku galau; apa yang bisa ku katakan kepada mu? Keraguan menyelimuti pikiranku; pergi dariku! Apa yang terjadi padamu, ya Maria? Alih-alih kehormatan, engkau membuat ku malu. Alih-alih sukacita, engkau memenuhiku dengan kesedihan. Orang yang menghormatiku akan menyalahkan aku. Aku tidak dapat menanggung kecaman dari semua pihak. Aku menerima engkau, seorang perawan murni, dari para imam bait suci Tuhan. Dan apa ini yang sekarang aku lihat?"`;
const jam1 = [
 {judul:'I. Sembahyang Jam Pertama', blok:[
  R('Presbiter mengenakan eksorasson dan epitrakhelion, berdiri di hadapan Gerbang Kudus yang masih tertutup, menghadap ke timur, melakukan sujud tiga kali dan membuat tanda salib. Kemudian dengan suara yang keras mengatakan:'),
  P('Terberkatilah Allah kita sekarang dan selalu, serta sepanjang segala abad.'), U('Amin.'),
  P('Kemuliaan bagiMu ya Allah kami, kemuliaan bagiMu.\nYa Raja Sorgawi, Penghibur, Roh Kebenaran, yang hadir di segala tempat serta yang memenuhi segala sesuatu, harta simpanan segala yang baik serta Sang Pemberi Hidup, datanglah dan tinggallah di dalam kami serta bersihkanlah kami dari segala kenajisan, dan selamatkanlah jiwa kami, ya Yang Mahabaik.')
 ]},
 trisagionDoa(),
 {judul:'Sesudah Doa Pembukaan', blok:[
  U('Tuhan kasihanilah. (12x)'), U(KEM),
  R('Presbiter melakukan Pedupaan Agung di seluruh bagian gereja.'),
  ...marilah('sujud')
 ]},
 {judul:'Mazmur 5', blok:[B(MZ5)]},
 {judul:'Mazmur 44/45', blok:[B(MZ45)]},
 {judul:'Mazmur 45/46', blok:[B(MZ46)]},
 sesudahMazmur(),
 troparionJam(`Harus memanggil engkau apakah kami ini, ya yang penuh rahmat? Langit, karena darimu terpancar Matahari Kebenaran; Firdaus, karena engkau telah menumbuhkan bunga ketakbinasaan; Perawan, karena engkau tetap tidak tercemar; Bunda Murni, karena Engkau telah memeluk Sang Putra, Yang adalah Allah dari semua: Mohon kepada-Nya untuk menyelamatkan jiwa kami!`),
 {judul:'Stikera pada Jam Pertama', blok:[
  R('Irama 8 (oleh Sophronius, Patriark Yerusalem):'), U(S1A), R('(Ulangi: "Bersiaplah, hai Betlehem...")'),
  B(HAB33),
  R('Irama 3:'), U(S1B), B(HAB32), U(S1B),
  U('Kemuliaan bagi Bapa, dan Putra, dan Roh Kudus;'),
  R('Irama 8:'), U(S1C), U(SEK), U(S1C)
 ]},
 {judul:'Prokeimenon (Irama 4)', blok:[
  D('Mari memperhatikan!'),
  B('Tuhan telah berfirman kepada-Ku: Engkau adalah Anak-Ku, hari ini Aku memperanakkan-Mu. Mintalah kepadaKu, dan Aku akan memberikan kepada-Mu bangsa-bangsa sebagai warisan-Mu.')
 ]},
 pl('Mikha 5:2-4'),
 ...epistel('Ibrani 1:1-12', 'HEB 1:1-1:12'),
 ...injil('Matius 1:18-25', 'MAT 1:18-1:25', 'Biarlah jalanku lurus menurut FirmanMu, dan janganlah dosa sampai menguasai aku. Selamatkanlah aku dari tipu muslihat manusia dan aku akan memelihara perintah-perintahMu. Biarlah wajahMu bersinar atas hambaMu, dan ajarlah kami ketetapan-ketetapanMu. Biarlah mulutku dipenuhi dengan pujian dan biarlah aku menyanyikan kemuliaan dan kehebatanMu sepanjang hari.'),
 trisagionDoa(),
 kontakionJam(), doaJam(), penutupJam()
];

/* ---- Jam Ketiga ---- */
const S3A = `Dia adalah Allah kita; tidak ada yang bisa dibandingkan dengan-Nya. Lahir dari seorang Perawan, Dia datang untuk tinggal bersama manusia. Anak Tunggal menyatakan diri sebagai manusia fana. Dia beristirahat di palungan sederhana. Tuhan Kemuliaan dibungkus dengan lampin. Sebuah bintang menuntun Orang Majus untuk menyembah Dia, dan bersama mereka kita bernyanyi: "Ya Tritunggal Mahakudus, selamatkan jiwa kami!"`;
const S3B = `Sebelum kelahiran-Mu, ya Tuhan, paduan suara Malaikat sudah mengetahui misteri itu. Mereka terkejut dan gemetar, karena Engkau, yang menghiasi langit dengan bintang-bintang, sekarang dengan sukarela berkehendak untuk dilahirkan sebagai bayi. Engkau yang memegang ujung-ujung bumi di tanganMu; tetapi sekarang Engkau dibaringkan di palungan binatang ternak. Namun semua hal ini memenuhi rencana penyelamatan-Mu, yang dengannya belas kasih-Mu dinyatakan kepada kami. Ya Kristus yang maha berbelas kasihan, kemuliaan bagi-Mu!`;
const S3C = `Katakan kepada kami, hai Yusuf, bagaimana engkau bisa membawa ke Betlehem, bersama anak hebat, Gadis yang kamu terima dari Yang Maha Suci? "Aku telah mencari para Nabi," katanya. "Aku telah diperintahkan oleh seorang Malaikat. Aku percaya bahwa Maria akan memberi kelahiran kepada Allah dengan cara di luar pemahaman. Orang bijak dari Timur akan datang untuk menyembah Dia, mempersembahkan hadiah-hadiah berharga dalam penyembahan." Ya Tuhan, yang berinkarnasi bagi kami, kemuliaan bagi-Mu!`;
const jam3 = [
 {judul:'II. Sembahyang Jam Ketiga', blok:[
  R('Presbiter melakukan Pedupaan Kecil di ruang bahtera dan ikonostasis.'),
  ...marilah('sujud')
 ]},
 {judul:'Mazmur 66/67', blok:[B(MZ67)]},
 {judul:'Mazmur 86/87', blok:[B(MZ87)]},
 {judul:'Mazmur 50/51', blok:[B(MZ51)]},
 sesudahMazmur(),
 troparionJam(`Ya Theotokos, Engkau adalah pokok anggur sejati yang darinya Buah Kehidupan berkembang. Kami mohon padamu, ya Bunda: "Bersyafaat bersama dengan para Rasul dan semua Orang Suci, agar belas kasihan dapat dianugerahkan kepada jiwa kita!"`),
 {judul:'Stikera pada Jam Ketiga', blok:[
  R('Irama 6:'), U(S3A), R('(Ulangi: "Dia adalah Allah kita...")'),
  B(HAB33),
  R('Irama 8:'), U(S3B), B(HAB32), U(S3B),
  U('Kemuliaan bagi Bapa, dan Putra, dan Roh Kudus;'),
  R('Irama 3:'), U(S3C), U(SEK), U(S3C)
 ]},
 {judul:'Prokeimenon (Irama 4)', blok:[
  D('Mari memperhatikan!'),
  B('Karena bagi kami seorang Anak telah lahir, kepada kami seorang Putra telah diberikan. (Yesaya 9:6) Dan pemerintah akan berada di atas bahu-Nya. (Yesaya 9:6)')
 ]},
 pl('Barukh 3:35-4:4'),
 ...epistel('Galatia 3:23-29', 'GAL 3:23-3:29'),
 ...injil('Lukas 2:1-20', 'LUK 2:1-2:20', 'Terberkatilah Tuhan Allah. Terberkatilah Tuhan hari demi hari. Kiranya Allah mengirimkan keselamatan kepada kita. Allah kita adalah Allah keselamatan.'),
 trisagionDoa(),
 kontakionJam(), doaJam(), penutupJam()
];

/* ---- Jam Keenam ---- */
const S6A = `Datanglah, hai umat beriman yang diilhami Allah, bangkit dan lihatlah turunnya Allah dari tempat tinggi! Dia menyatakan diri-Nya kepada kita di Betlehem. Marilah kita membersihkan pikiran kita dan mempersembahkan kepada-Nya kehidupan yang penuh kebajikan daripada mempersembahkan mur. Marilah kita mempersiapkan diri dengan iman untuk merayakan Kelahiran-Nya, menimbun harta rohani dan berseru: "Kemuliaan yang tertinggi bagi Allah dalam Tritunggal! Kesukaannya sekarang dinyatakan kepada manusia. Dalam kasih-Nya bagi umat manusia, Dia membebaskan Adam dari kutukan leluhur."`;
const S6B = `Dengarkanlah, hai surga! Beri telinga, hai bumi! Biarlah dasar bumi terguncang! Biarkan gemetar menguasai wilayah di bawah bumi, karena Allah dan Pencipta kita telah mengenakan pada diri-Nya daging ciptaan; Dia membentuk semua ciptaan, namun menyatakan diri-Nya di dalam rahim wanita yang Dia bentuk. Ya kedalaman kekayaan hikmat dan pengetahuan dari Allah! Betapa tidak dapat dipahami keputusan-keputusan-Nya, dan betapa tak terselidiki jalan-Nya!`;
const S6C = `Datanglah, hai orang-orang pengemban Kristus, mari kita lihat keajaiban yang akan memukau setiap pikiran! Saat kita menyembah dalam iman, marilah kita menyanyikan pujian! Hari ini seorang Gadis yang agung dengan seorang anak pergi ke Betlehem. Di sana dia akan melahirkan Tuhan. Paduan Suara Malaikat mendahuluinya. Yusuf, suaminya, berteriak ketika dia melihat hal-hal ini: "Misteri aneh apa yang ada di dalam dirimu, ya Perawan? Bagaimana engkau akan melahirkan anak, wahai anak lembu, yang tidak pernah memikul kuk manusia!"`;
const jam6 = [
 {judul:'III. Sembahyang Jam Keenam', blok:[
  R('Presbiter melakukan Pedupaan Kecil di ruang bahtera dan ikonostasis.'),
  ...marilah('sujud')
 ]},
 {judul:'Mazmur 71/72', blok:[B(MZ72)]},
 {judul:'Mazmur 131/132', blok:[B(MZ132)]},
 {judul:'Mazmur 90/91', blok:[B(MZ91)]},
 sesudahMazmur(),
 troparionJam(`Kami tidak memiliki keberanian karena banyaknya dosa kami, tetapi bermohonlah kepada Dia yang lahir darimu, ya Perawan Theotokos, karena doa seorang ibu memiliki kekuatan besar untuk memenangkan hati sang Tuan. Jangan mengabaikan permohonan orang-orang berdosa, ya yang murni, karena penuh kasih dan kuat untuk menyelamatkan adalah Dia yang rela menderita untuk kita!`),
 {judul:'Stikera pada Jam Keenam', blok:[
  R('Irama 1:'), U(S6A), R('(Ulangi: "Datanglah, hai umat beriman yang diilhami Allah...")'),
  B(HAB33),
  R('Irama 4:'), U(S6B), B(HAB32), U(S6B),
  U('Kemuliaan bagi Bapa, dan Putra, dan Roh Kudus;'),
  R('Irama 5:'), U(S6C), U(SEK), U(S6C)
 ]},
 {judul:'Prokeimenon (Irama 4)', blok:[
  D('Mari memperhatikan!'),
  B('"Keluar dari rahim sebelum bintang fajar Aku memperanakkan Mu." Tuhan telah bersumpah dan tidak akan berubah pikiranNya. (Mz. 109:4a-b)\n"Tuhan berkata kepada Tuanku: Duduklah di sebelah kanan-Ku, sampai Aku menjadikan musuh-musuh-Mu tumpuan kaki-Mu." (Mz. 109:1)')
 ]},
 pl('Yesaya 7:10-16; 8:1-4, 8-10'),
 ...epistel('Ibrani 1:10-2:3', 'HEB 1:10-1:12|HEB 2:1-2:3'),
 ...injil('Matius 2:1-12', 'MAT 2:1-2:12', 'Biarlah kemurahanMu, ya Tuhan, turun atas kami dengan segera, karena kebutuhan kami menjadi sangat besar. Tolonglah kami, ya Juruselamat kami, bagi kemuliaan NamaMu. Selamatkanlah kami, ya Baginda, dan ampunilah dosa-dosa kami dengan NamaMu. Amin.'),
 trisagionDoa(),
 kontakionJam(), doaJam(),
 {judul:'Doa Jam Keenam', blok:[
  P(`Ya Allah, Tuhan para kuasa, dan Pencipta segenap ciptaan, ya Engkau yang di dalam kelemah-lembutanMu yang melampaui akal telah berkenan untuk mengirimkan Putera TunggalMu, Tuhan kami, Yesus Kristus, turun bagi keselamatan bangsa kami, manusia, yang melalui SalibNya telah membatalkan surat-surat hutang dosa-dosa kami, serta telah mengalahkan kuasa-kuasa dan penguasa-penguasa kegelapan. Ya Tuhan dan Pengasih manusia, terimalah dari kami, orang-orang berdosa ini, doa-doa ucapan syukur dan permohonan kami ini, serta jagailah kami jangan sampai kami jatuh kepada hal-hal yang membinasakan di dalam kegelapan. Serta jagailah kami melawan setiap musuh, baik yang kelihatan maupun yang tak kelihatan, dan yang barangkali berusaha untuk mencari celaka kami. Tusuklah tubuh kami ini dengan rasa takut akan Engkau, agar dengan memandang Engkau selalu dan dibimbing oleh terang yang bersinar dariMu, kami boleh memandang terang kekal yang tak terhampiri dan tanpa henti-hentinya menyeru kepadaMu, Sang Bapa yang kekal, dan kepada PuteraMu Yang Tunggal, serta kepada RohMu Yang Maha Kudus, Maha Baik, dan Maha Memberi Hidup, serta menyampaikan kepadaMu ucapan syukur dan penyembahan kami, sekarang dan selalu serta sepanjang segala abad.`),
  U('Amin.')
 ]}
];

/* ---- Jam Kesembilan ---- */
const S9A = `Herodes dipenuhi dengan kegelisahan ketika dia melihat orang bijak yang benar. Diatasi oleh amarah, ia menentukan dengan tepat kapan Anak itu lahir. Para ibu dirampas bayinya; kehidupan lembut mereka, dituai dengan panen yang pahit. Susu berhenti mengalir, dan payudara mengering. Besarlah penderitaan. Karena itu, berkumpullah dalam ketakutan yang kudus, hai orang percaya, untuk menyembah kelahiran Kristus!`;
const S9B = `Ketika Yusuf pergi ke Betlehem, hatinya dipenuhi kesedihan. Tetapi engkau berseru kepada-Nya, ya Perawan: "Kenapa kamu begitu bermasalah? Mengapa kamu dalam kesengsaraan melihat aku dengan anak? Apakah kamu tidak mengerti sama sekali? Saya menanggung misteri yang menakutkan. Buang rasa takutmu, dan pelajari keajaiban yang aneh: Allah, dalam rahmat-Nya, turun dari surga ke bumi. Di dalam rahimku Dia telah mengambil daging. Ketika Dia rela untuk dilahirkan, engkau akan melihat Dia. Engkau akan bersukacita, dan menyembah Dia, Penciptamu. Para Malaikat tak henti-hentinya memuji Dia dalam nyanyian, memuliakan Dia bersama dengan Bapa dan Roh Kudus."`;
const S9C = `Hari ini Dia yang memegang seluruh ciptaan di tangan-Nya lahir dari seorang Perawan. (3x)\nDia yang esensiNya tidak dapat disentuh oleh siapa pun terikat dalam kain lampin sebagai Manusia fana. Allah, yang pada mulanya membentuk langit, terletak di dalam palungan. Dia yang menghujankan manna atas umat-Nya di padang gurun disusui dari payudara ibu-Nya. Mempelai Pria Gereja memanggil orang-orang Majus; Putra Perawan menerima pemberian mereka. Kami menyembah kelahiran-Mu, ya Kristus. Kami menyembah kelahiran-Mu, ya Kristus. Kami menyembah kelahiran-Mu, ya Kristus. Tunjukkan juga kepada kami Penampakan Ilahi Kudus-Mu!`;
const jam9 = [
 {judul:'IV. Sembahyang Jam Kesembilan', blok:[
  R('Presbiter melakukan Pedupaan Kecil di ruang bahtera dan ikonostasis.'),
  ...marilah('sujud')
 ]},
 {judul:'Mazmur 109/110', blok:[B(MZ110)]},
 {judul:'Mazmur 110/111', blok:[B(MZ111)]},
 {judul:'Mazmur 85/86', blok:[B(MZ86)]},
 sesudahMazmur(),
 troparionJam(`Ya Tuhan yang pengasih, yang karena kami lahir dari seorang perawan, dan telah menanggung penyaliban, menginjak-injak maut dengan kematian, dan sebagai Allah mengungkapkan Kebangkitan: jangan memandang rendah pada pekerjaan tangan-Mu, tetapi tunjukkan kasih-Mu kepada umat manusia, ya Yang Maha Penyayang. Terimalah doa-doa yang dipanjatkan atas nama kami oleh dia yang melahirkan-Mu, dan selamatkan umat-Mu yang putus asa, ya Juruselamat kami!`),
 {judul:'Stikera pada Jam Kesembilan', blok:[
  R('Irama 7:'), U(S9A), R('(Ulangi: "Herodes dipenuhi dengan kegelisahan...")'),
  B(HAB33),
  R('Irama 2:'), U(S9B), B(HAB32), U(S9B),
  U('Kemuliaan bagi Sang Bapa, dan Sang Putera, dan Sang Roh Kudus; ' + SEK),
  R('Irama 6:'), U(S9C)
 ]},
 {judul:'Prokeimenon', blok:[
  D('Mari memperhatikan!'),
  B('"Seorang manusia akan berkata: Zion adalah ibuku, dan orang seperti itu lahir di dalamnya." (Mazmur 87:5a)\nDasar-dasarnya ada di gunung-gunung yang suci. (Mazmur 86:1a)')
 ]},
 pl('Yesaya 9:6-7'),
 ...epistel('Ibrani 2:11-18', 'HEB 2:11-2:18'),
 ...injil('Matius 2:13-23', 'MAT 2:13-2:23', 'Demi NamaMu Yang Kudus, janganlah membiarkan kami selamanya, janganlah lupa akan perjanjianMu, demi Abraham yang beriman, Ishak hambaMu dan Israel orang kudusMu, janganlah ambil belas kasihanMu dari kami.'),
 trisagionDoa(),
 kontakionJam(), doaJam(), penutupJam(),
 {judul:'Doa Jam Kesembilan', blok:[
  P(`Ya Baginda, Tuhan Yesus Kristus, yang dengan sabarnya menahankan dosa-dosa kami dan telah membimbing kami sampai kepada jam ini, di mana Engkau digantungkan di atas kayu yang memberi hidup, yang membuka jalan ke Firdaus bagi Si Pencuri yang bertobat dan menghancurkan maut oleh kematianMu. Ampunilah pelanggaran-pelanggaran yang telah dilakukan oleh kami, hambaMu ini, meskipun kami ini orang berdosa yang tak layak.\nSungguhlah kami telah berdosa dan melanggar hukumMu, kami tak layak, bahkan untuk mengangkat mata kami ke langit, karena kami telah meninggalkan jalan kekudusanMu, dan mencari keinginan-keinginan hati kami.\nNamun kami sekarang memohon kebaikanMu yang luar biasa. Sayangkanlah kami, ya Tuhan, di dalam kelimpahan belas kasihanMu; selamatkanlah kami demi NamaMu yang kudus. Hari-hari kami terhabiskan dengan sia-sia. Rebutlah kami dari tangan musuh kami dan ampunilah dosa-dosa kami.\nTundukkanlah di dalam kami, keinginan-keinginan daging kami, agar sesudah menanggalkan manusia yang lama, kami boleh mengenakan manusia yang baru dan hidup bagiMu, Tuhan dan Pemelihara kami, dan agar dengan mentaati perintah-perintahMu, kami boleh mencapai istirahat kekal di tempat para orang yang terberkati tinggal, karena Engkau sungguhlah sukacita dan kesenangan bagi mereka yang mengasihiMu, ya Kristus, Allah sesembahan kami.\nKami sampaikan kemuliaan kepadaMu, dan kepada BapaMu yang kekal serta kepada RohMu Yang Maha Kudus, Maha Baik, serta Maha Memberi Hidup, sekarang dan selalu serta sepanjang segala abad. Amin.`),
  U('Amin.')
 ]}
];

const raja = [
 {judul:'Sembahyang Raja — Malam Kelahiran Kristus', blok:[
  R('Gereja Orthodox Indonesia — Paroikia Js. Petrus dan Paulus. Dilayankan pada pagi hari tanggal 24 Desember (Eve Natal), terdiri dari Jam Pertama, Ketiga, Keenam, dan Kesembilan. Sesudahnya dilanjutkan dengan Tipika Natal, Senja Agung, dan Liturgi Basilius Agung (tersedia pada menu di situs ini).')
 ]},
 ...jam1, ...jam3, ...jam6, ...jam9,
 {judul:'Kontakion pada Tipika (Irama 3)', blok:[
  R('Dikidungkan pada Tipika yang menyusul Sembahyang Raja:'),
  U(KONT)
 ]}
];
return {senja, raja};
})();
