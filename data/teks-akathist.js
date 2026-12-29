/* Akathist GOI — Bagian 4: Tuhan Yesus Termanis, Theotokos, Roh Kudus.
   Teks penuh sesuai PDF, dipublikasikan dengan izin. */
const TEKS_AKATHIST = (() => {
const U = t => ({peran:'Umat', teks:t});
const R = t => ({peran:'Rubrik', teks:t});
const P = t => ({peran:'Presbiter/Pemimpin', teks:t});
const KEM = U('Kemuliaan bagi Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.');
const SUJ = n => R(`(sujud${n ? ' ' + n + 'x' : ''})`);
const pembukaan = () => [
 {judul:'Doa Pembukaan — Membungkuk Tujuh Kali', blok:[
  U('Ya Allah, kasihanilah aku, orang berdosa ini. (sujud)'),
  U('Ya Allah, sucikanlah aku, orang berdosa ini, dan kasihanilah aku. (sujud)'),
  U('Engkaulah yang menciptakan aku, ya Tuhan, kasihanilah aku. (sujud)'),
  U('Berkali-kali aku telah berdosa, ya Tuhan, ampunilah aku. (sujud)'),
  U('Sang Theotokos tersuci, doakanlah aku, orang berdosa ini. (sujud)'),
  U('Ya Malaikat Suci, Pen jagaku, lindungilah aku dari semua kejahatan. (sujud)'),
  U('Rasul Suci (atau Martir, atau Bapa Suci)... doakanlah aku. (sujud)'),
  P('Melalui doa-doa dari para bapa suci, ya Tuhan Yesus Kristus, Allah kami, kasihanilah kami. Amin.'),
  U('Kemuliaan bagi-Mu, ya Allah kami, kemuliaan bagi-Mu.')]},
 {judul:'Doa Ya Raja Sorgawi', blok:[
  P('Ya Raja Sorgawi, Penghibur, Roh Kebenaran, yang hadir di segala tempat serta yang memenuhi segala sesuatu, harta simpanan segala yang baik, serta Sang Pemberi hidup, datanglah di tengah-tengah kami dan bersihkanlah kami dari segala kenajisan dan selamatkanlah jiwa kami, ya Yang Maha Baik.'),
  R('(Menengadahkan tangan)')]}
];
const trisagion = () => ({judul:'Doa Trisagion', blok:[
 U('Allah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami. (3x) (Membungkuk dan membuat tanda salib)'),
 U('Kemuliaan bagi Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin. (Tegak membuat tanda salib)'),
 U('Ya Sang Tritunggal Maha Kudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Maha Suci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami, demi nama-Mu. (Menengadahkan tangan)'),
 U('Tuhan, kasihanilah. (3x) (Sujud)'),
 U('Kemuliaan bagi Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.'),
 U('Bapa kami, yang ada di Sorga, dikuduskanlah kiranya Nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi seperti di dalam Sorga. Berikanlah kami hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat. (Menengadahkan tangan)'),
 P('Karena Engkau yang empunya Kerajaan dan Kuasa dan Kemuliaan, Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.'),
 U('Tuhan, kasihanilah. (12x) (Sujud)'),
 U('Kemuliaan bagi Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.'),
 U('Marilah kita menyembah dan bersujud kepada Raja dan Allah kita. (Membungkuk dan membuat tanda salib)'),
 U('Marilah kita menyembah dan bersujud kepada Kristus, Raja dan Allah kita. (Membungkuk dan membuat tanda salib)'),
 U('Marilah kita menyembah dan bersujud kepada Kristus Sendiri, Raja dan Allah kita. (Membungkuk dan membuat tanda salib)')]});
const NIKEA = {judul:'Pengakuan Iman Nikea Konstantinopel', blok:[U(`1. Aku percaya, kepada satu Allah, Sang Bapa yang Maha Kuasa, Pencipta langit dan bumi, dan segala sesuatu yang kelihatan maupun tak kelihatan.\n2. Dan pada satu Tuhan, Yesus Kristus, Putera Tunggal Allah, yang diperanakkan dari Sang Bapa sebelum segala zaman. Terang yang keluar dari Terang, Allah sejati yang keluar dari Allah sejati, yang diperanakkan dan bukan diciptakan, satu Dzat Hakekat dengan Sang Bapa, yang melalui-Nya segala sesuatu diciptakan.\n3. Yang untuk kita manusia, dan untuk keselamatan kita, telah turun dari Sorga, dan menjelma oleh Sang Roh Kudus dan dari Sang Perawan Maria, serta menjadi manusia.\n4. Telah disalibkan bagi keselamatan kita, di bawah pemerintahan Pontius Pilatus. Dia menderita sengsara dan dikuburkan.\n5. Dan telah bangkit lagi pada hari ketiga sesuai dengan Kitab Suci.\n6. Dan telah naik ke Sorga, serta duduk di sebelah kanan Sang Bapa.\n7. Serta Dia akan datang lagi di dalam kemuliaan untuk menghakimi orang hidup maupun orang mati; yang kerajaan-Nya tak akan ada akhirnya.\n8. Dan aku percaya pada Sang Roh Kudus, Tuhan, Sang Pemberi Hidup, Yang keluar dari Sang Bapa, yang bersama dengan Sang Bapa dan Sang Putera disembah dan dimuliakan, yang berbicara melalui para Nabi.\n9. Aku percaya pada Gereja yang Satu, Kudus, Katolik, dan Apostolik.\n10. Aku mengakui Satu Baptisan bagi penghapusan dosa-dosa.\n11. Aku menunggu akan kebangkitan orang-orang mati.\n12. Serta kehidupan zaman yang akan datang. Amin.`)]};
const MEGA = 'Sungguhlah patut dan benar, memberkatimu, ya Sang Theotokos, yang selalu terberkati dan sangat termurni serta Bunda dari Allah kita. Lebih terhormat dari Kerubim, tak terbanding lebih mulianya dari para Serafim, dan Tanpa Cacat-cela melahirkan Allah Sang Sabda, sungguh kaulah Theotokos, engkau kujunjung tinggi.';
const penutup = () => [
 {judul:'Doa setelah Akathist — Kidung kepada Theotokos (Irama 8)', blok:[U(MEGA)]},
 trisagion(),
 {judul:'Pembubaran', blok:[U('Tuhan, kasihanilah. (3x)'), KEM, P('Melalui doa-doa dari para bapa suci, ya Tuhan Yesus Kristus, Allah kami, kasihanilah kami. Amin.')]}
];
const KI = (n, k, i) => [{judul:'Kontakion ' + n, blok:[U(k)]}, {judul:'Ikos ' + n, blok:[U(i)]}];

/* ================= AKATHIST TUHAN YESUS TERMANIS ================= */
const yK1 = 'Ya Pemimpin Pemenang dan Tuhan kami, Sang Penakluk hades, aku hamba dan ciptaan-Mu, mempersembahkan kidung pujian kepada-Mu, karena Engkau telah melepaskan aku dari kematian kekal; karena Engkau memiliki kasih setia yang tak tergoyahkan, Engkau melepaskan aku dari setiap bahaya, ketika aku berseru: Yesus, Anak Allah, kasihanilah aku!';
const yI1 = `Pencipta para malaikat dan Tuhan semesta alam, sebagaimana dulu Engkau membuka telinga dan lidah orang yang tuli dan bisu, maka sekarang bukalah juga pikiran dan lidahku yang bingung untuk memuji Nama-Mu Yang Maha Kudus, karenanya aku berseru kepada-Mu:
Yesus, Yang Paling Ajaib, Keagungan para Malaikat!
Yesus, Yang Maha Kuasa, Pembebas para Bapa Leluhur!
Yesus, Yang Paling Manis, Sukacita para Patriakh!
Yesus, Yang Paling Mulia, Benteng para Raja!
Yesus, Yang Paling Dicintai, Pemenuhan para Nabi!
Yesus, Yang Paling Luar Biasa, Kekuatan para Martir!
Yesus, Yang Paling Penuh Damai, Sukacita para Rahib!
Yesus, Yang Paling Pemurah, Manisnya para Presbiter!
Yesus, Yang Paling Penyayang, Penahan Nafsu orang-orang yang Berpuasa!
Yesus, Yang Paling Lembut, Sukacita para Orang Suci!
Yesus, Yang Paling Mulia, Kemurnian para Perawan!
Yesus, Yang pra-kekal, Keselamatan para orang berdosa!
Yesus, Anak Allah, kasihanilah aku!`;
const yesus = [
 ...pembukaan(), trisagion(),
 {judul:'Mazmur 51/50', blok:[U(`Kasihanilah aku, ya Allah, menurut belas kasihan-Mu yang besar, hapuskanlah pelanggaranku menurut pengasihan-Mu yang melimpah! Basuhlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku! Sebab aku sendiri sadar akan pelanggaranku, dan dosaku senantiasa ada di hadapan-Mu. Terhadap Engkau sajalah aku telah berdosa dan melakukan apa yang jahat di hadapan-Mu, maka Engkau memang benar dalam perkataan-Mu, dan keperkasaan-Mu nampak dalam penghakiman-Mu. Sesungguhnya, dalam kesalahan aku diperanakkan, dalam dosa aku dikandung ibuku. Sesungguhnya, Engkau mengasihi kebenaran, dan Engkau menyingkapkan hikmat-Mu yang rahasia dan tersembunyi kepadaku. Percikilah aku dengan hisop, maka aku menjadi tahir, basuhlah aku, maka aku menjadi lebih putih dari salju! Buatlah aku mendengar kelegaan dan sukacita, tulang-tulang yang menderita bersorak-sorai! Palingkanlah wajah-Mu dari dosaku, hapuskanlah segala kesalahanku! Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang benar! Janganlah mengusir aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku! Kembalikanlah padaku sukacita karena keselamatan yang dari pada-Mu, dan tegakkanlah aku dengan tuntutan roh-Mu. Maka aku akan mengajarkan kepada orang-orang yang menyimpang dari jalan-Mu, supaya orang-orang berdosa berbalik kepada-Mu. Lepaskanlah aku dari hutang darah, ya Allah, Allah keselamatanku, maka lidahku akan bersorak-sorai memberitakan keadilan-Mu! Ya TUHAN, bukalah bibirku, supaya mulutku memberitakan kepujian-Mu! Apabila Engkau menginginkan korban sembelihan, aku akan mempersembahkannya, tetapi Engkau tidak berkenan kepadanya. Korban sembelihan kepada Allah ialah roh yang hancur; hati yang remuk dan hina tidak Allah pandang hina. Lakukanlah kebaikan kepada Sion menurut kerelaan hati-Mu, bangunkanlah tembok-tembok Yerusalem! Maka Engkau akan berkenan kepada korban pembenaran, korban persembahan dan korban yang terbakar seluruhnya; maka orang akan mengorbankan lembu jantan di atas mezbah-Mu.`)]},
 NIKEA,
 {judul:'Akathist kepada Tuhan dan Juru Selamat kita Yesus Kristus Yang Termanis', blok:[R('Kontakion dan Ikos dinyanyikan sambil berdiri.')]},
 ...KI(1, yK1, yI1),
 ...KI(2, 'Seperti ketika melihat seorang janda yang meratap dengan sedihnya, ya Tuhan, Engkau telah tergerak oleh belas kasihan, dan membangkitkan putranya dari kematian ketika ia dibawa untuk dikuburkan, demikian juga berbelas kasihanilah kepadaku, ya Pengasih umat manusia, dan bangkitkanlah jiwaku, yang mati oleh dosa, saat aku berseru: Alleluia!',
`Mencari tahu yang tidak dapat dipahami, Filipus bertanya: "Tuhan, tunjukkanlah kepada kami Bapa," dan Engkau menjawabnya: "Telah sekian lama Aku bersamamu dan belumkah Engkau tahu bahwa Aku di dalam Bapa dan Bapa di dalam Aku?" Demikian juga, ya Yang Tak Dapat Dipahami, dengan rasa takut aku berseru kepada-Mu:
Yesus, Allah Yang Pra-Kekal!
Yesus, Raja Yang Maha Kuasa!
Yesus, Tuhan yang Panjang Sabar!
Yesus, Juru Selamat yang Maha Pengampun!
Yesus, Pengawalku yang paling murah hati!
Yesus, bersihkanlah dosa-dosaku!
Yesus, singkirkanlah pelanggaranku!
Yesus, ampunilah kesalahanku!
Yesus, Harapanku, jangan tinggalkan aku!
Yesus, Penolongku, jangan tolak aku!
Yesus, Penciptaku, jangan lupakan aku!
Yesus, Gembalaku, jangan binasakan aku!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(3, 'Engkau yang telah memperlengkapi para rasul-Mu yang berjaga-jaga di Yerusalem dengan Kuasa dari Tempat Tinggi, ya Yesus, kenakanlah juga kepadaku, lepaskan semua pekerjaan yang baik, dengan kehangatan Roh Kudus-Mu, dan anugerahkanlah dengan kasih saat aku bernyanyi kepada-Mu: Alleluia!',
`Dalam kelimpahan belas kasihan-Mu, ya Yesus, Engkau telah memanggil para pemungut cukai dan orang-orang berdosa serta orang-orang tak percaya. Sekarang jangan jijik terhadap aku yang seperti mereka, tetapi sebagai narwastu yang berharga terimalah kidung ini:
Yesus, Kekuatan Tak Terkalahkan!
Yesus, Belas Kasihan Tanpa Batas!
Yesus, Keindahan yang memancar!
Yesus, Kasih yang Tak Terkatakan!
Yesus, Anak dari Allah yang Hidup!
Yesus, kasihanilah aku, orang berdosa ini!
Yesus, dengarkanlah aku yang dikandung dalam dosa!
Yesus, bersihkanlah aku yang dilahirkan dalam dosa!
Yesus, ajarlah aku yang tidak berguna!
Yesus, terangilah kegelapanku!
Yesus, murnikanlah aku yang cemar!
Yesus, pulihkanlah aku, anak yang hilang!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(4, 'Karena memiliki badai keraguan dalam pikirannya, Petrus tenggelam. Tetapi dengan memandang Engkau, ya Yesus, yang mengenakan daging berjalan di atas air, ia mengakui Engkau sebagai Allah yang sejati; dan menerima uluran tangan keselamatan, dia berseru: Alleluia!',
`Ketika orang buta itu mendengar Engkau, ya Tuhan, yang sedang melintas di jalan, ia berseru, "Yesus, Anak Daud, kasihanilah aku!" Dan Engkau memanggilnya dan mencelikkan matanya. Demikian juga terangilah mata rohani hatiku dengan kasih-Mu ketika aku berseru kepada-Mu dan berkata:
Yesus, Pencipta makhluk-makhluk yang berada di tempat tinggi!
Yesus, Penebus makhluk-makhluk yang berada di bawah!
Yesus, Penakluk kekuatan hades!
Yesus, Penghias setiap ciptaan!
Yesus, Penghibur jiwaku!
Yesus, Penerang pikiranku!
Yesus, Sukacita hatiku!
Yesus, Kesehatan tubuhku!
Yesus, Juruselamatku, selamatkan aku!
Yesus, Terangku, terangilah aku!
Yesus, lepaskan aku dari semua siksaan!
Yesus, selamatkanlah aku yang tidak layak ini!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(5, 'Seperti dahulu Engkau telah menebus kami dari kutuk hukum Taurat dengan curahan Darah Ilahi-Mu, ya Yesus, demikian juga selamatkanlah aku dari jerat yang dipasang si ular untuk menjerat aku melalui hawa nafsu kedagingan, melalui bujukan nafsu dan keputus-asaan yang jahat, karenanya kami berseru kepada-Mu: Alleluia!',
`Setelah melihat Sang Pencipta dalam wujud manusia dan mengenal-Nya sebagai Tuhan, anak-anak Ibrani bergegas menyambut Dia dengan ranting-ranting, sambil berseru: Hosanna! Tetapi kami mempersembahkan kepada-Mu sebuah kidung pujian, dengan mengatakan:
Yesus, Allah Sejati!
Yesus, Anak Daud!
Yesus, Raja yang Paling Mulia!
Yesus, Anak Domba yang Tanpa Cela!
Yesus, Gembala Yang Terindah!
Yesus, Penjaga masa kecilku!
Yesus, Pemelihara masa mudaku!
Yesus, Kemuliaan masa tuaku!
Yesus, Harapanku saat kematian!
Yesus, Hidupku setelah mati!
Yesus, Penghiburanku pada Penghakiman-Mu!
Yesus, Keinginanku, jangan biarkan aku menjadi malu!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(6, 'Dalam menggenapi kata-kata dan pesan para nabi yang diilhami Allah, ya Yesus, Engkau menampakkan diri di bumi, dan Engkau yang tak terbatas berkehendak diam di antara manusia. Oleh karena telah disembuhkan melalui luka-Mu, kami belajar untuk bernyanyi: Alleluia!',
`Ketika cahaya kebenaran-Mu menyinari dunia, dan angan-angan yang jahat diusir pergi; karena berhala-berhala, ya Juruselamat kami, telah roboh tidak mampu menahan kuasa-Mu. Sebab itu kami yang telah menerima keselamatan, berseru kepada-Mu:
Yesus, Kebenaran, yang mengusir kepalsuan!
Yesus, Terang di atas segala terang!
Yesus, sang Raja, melampaui segala kekuatan!
Yesus, Allah, tak henti-hentinya berbelas kasihan!
Yesus, Roti Hidup, kenyangkan aku yang lapar ini!
Yesus, Sumber Air Pengetahuan, segarkan aku yang dahaga ini!
Yesus, Jubah Kegembiraan, jubahi aku yang fana ini!
Yesus, Perteduhan Sukacita, naungilah aku, yang tidak layak ini!
Yesus, Pemberi bagi mereka yang meminta, berikan aku penyesalan atas dosa-dosaku!
Yesus, Penemu bagi mereka yang mencari, temukanlah jiwaku!
Yesus, Pembuka bagi mereka yang mengetuk, bukalah hatiku yang buruk ini!
Yesus, Penebus orang berdosa, hapuskanlah pelanggaran-pelanggaranku!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(7, 'Karena berkehendak untuk mengungkapkan misteri yang tersembunyi sepanjang segala abad, Engkau dituntun seperti seekor domba ke penyembelihan, ya Yesus, dan seperti seekor domba di hadapan pencukurnya. Tetapi sebagai Allah Engkau bangkit dari kematian dan naik ke surga dalam kemuliaan, dan bersama dengan Engkau sendiri, Engkau membangkitkan kami yang berseru: Alleluia!',
`Sang Pencipta telah memperlihatkan kepada kita Makhluk Yang Luar Biasa, yang menjelma dari seorang Perawan tanpa benih, bangkit dari kubur tanpa merusakkan materai, dan secara jasmani masuk ke dalam ruangan para rasul ketika pintu-pintu ditutup. Karena kagum akan hal itu kami bernyanyi:
Yesus, Firman Yang Tak Terbatas!
Yesus, Firman Yang Tak Terkira!
Yesus, Kuasa Yang Tak Terbayangkan!
Yesus, Kebijaksanaan Yang Tidak Digambarkan!
Yesus, Keilahian Yang Tidak Terungkapkan!
Yesus, Penguasa Yang Tak Terbatas!
Yesus, Kerajaan Yang tak terkalahkan!
Yesus, Kedaulatan Tanpa Akhir!
Yesus, Kekuatan Tertinggi!
Yesus, Kekuatan Yang Kekal!
Yesus, Penciptaku, berbelas kasihanlah padaku!
Yesus, Juruselamatku, selamatkan aku!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(8, 'Melihat Allah yang berinkarnasi secara menakjubkan, marilah kita menghindari dunia yang sia-sia dan mengarahkan pikiran kita pada hal-hal yang ilahi; karena Allah turun ke bumi agar Ia dapat mengangkat kita ke surga yang berseru kepada-Nya: Alleluia!',
`Yang Tak Terukur berada di bawah segalanya, namun sama sekali tidak terpisah dari hal-hal di atas, ketika Dia rela menderita demi kita, dan oleh kematian-Nya kematian kita dimatikan-Nya, dan dengan Kebangkitan-Nya telah memberikan kehidupan kepada kita yang bernyanyi:
Yesus, Manisnya hatiku!
Yesus, Kekuatan tubuhku!
Yesus, Terang dari jiwaku!
Yesus, Kesigapan pikiranku!
Yesus, Sukacita nuraniku!
Yesus, Harapan Terutama!
Yesus, Kenangan yang kekal!
Yesus, Pujian yang paling dimuliakan!
Yesus, Kemuliaan Yang Termulia!
Yesus, hasratku, jangan tolak aku!
Yesus, Gembalaku, temukanlah aku!
Yesus, Juruselamatku, selamatkan aku!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(9, 'Seluruh jenjang malaikat di surga tanpa henti-hentinya memuliakan Nama-Mu yang paling kudus, ya Yesus, berseru: Kudus, Kudus, Kudus! Tetapi kami orang-orang berdosa di bumi, dengan mulut yang berasal dari tanah berseru: Alleluia!',
`Kami melihat para pengkotbah yang paling fasih pun bisu seperti ikan tentang Engkau, ya Yesus Juru Selamat kami. Karena mereka kehilangan kata-kata untuk menjelaskan, bagaimana Engkau yang adalah manusia sempurna namun juga Allah yang kekal. Tetapi kami, yang kagum akan Misteri ini, berseru dengan iman:
Yesus, Allah yang pra kekal!
Yesus, Raja segala raja!
Yesus, Tuhan para penguasa!
Yesus, Hakim bagi yang hidup dan yang mati!
Yesus, Harapan bagi yang putus asa!
Yesus, Penghiburan bagi mereka yang berduka!
Yesus, Kekayaan bagi yang miskin!
Yesus, jangan hukum aku menurut perbuatanku!
Yesus, bersihkanlah aku menurut belas kasihan-Mu!
Yesus, hapuskanlah kesedihanku!
Yesus, terangilah pikiran-pikiran hatiku!
Yesus, buatlah aku sadar akan kematianku!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(10, 'Berkehendak untuk menyelamatkan dunia, ya Sang Terang dari Timur, Engkau datang ke sisi Barat yang gelap dari kodrat kami, dan telah merendahkan diri-Mu sendiri sampai mati. Karenanya Nama-Mu sangat dimuliakan di atas segala nama, dan dari semua ciptaan di langit dan di bumi, Engkau mendengar: Alleluia!',
`Raja Kekal, Penghibur, Kristus yang sejati! Bersihkan kami dari setiap noda seperti Engkau membersihkan sepuluh orang kusta, dan sembuhkan kami sebagaimana Engkau menyembuhkan jiwa Zakheus, pemungut cukai, yang tamak, sehingga kami dapat berseru kepada-Mu dalam pertobatan dengan suara keras:
Yesus, Harta Karun Yang Tak Dapat Dirusakkan!
Yesus, Kekayaan Tak dapat habis!
Yesus, Makanan Yang Utama!
Yesus, Minuman Yang Tak Dapat Kering!
Yesus, Pakaian orang miskin!
Yesus, Perlindungan para janda!
Yesus, Pembela anak yatim!
Yesus, Penolong para pekerja keras!
Yesus, Penuntun para peziarah!
Yesus, Nahkoda bagi para pelayar!
Yesus, Penenang badai!
Yesus, Allah, bangkitkanlah aku yang terjatuh!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(11, 'Kidung-kidungan penyesalan, aku, meskipun tak layak, persembahkan kepada-Mu, dan seperti wanita Kanaan, aku berseru kepada-Mu: Ya Yesus, kasihanilah aku! Bukan karena anak perempuan itu, tetapi dagingku yang dengan ganas dirasuki oleh nafsu dan terbakar oleh amarah. Karenanya berilah kesembuhan bagiku yang berseru kepadamu: Alleluia!',
`Setelah sebelumnya menganiaya Engkau, Sang Terang yang menganugerahkan cahaya kepada mereka yang berada dalam kegelapan kebodohan, Paulus mendengarkan suara pencerahan Ilahi yang kuat, dan dengan sigap mengerti jiwanyapun bertobat. Demikian juga Engkau menerangi mata jiwaku yang gelap, ketika aku berseru:
Yesus, Rajaku Yang Maha Berkuasa!
Yesus, Tuhanku Yang Maha Kuasa!
Yesus, Tuhanku yang Kekal!
Yesus, Penciptaku Yang Maha Mulia!
Yesus, Penuntunku yang Paling Baik!
Yesus, Gembalaku yang Maha Pengasih!
Yesus, Tuanku yang Maha Penyayang!
Yesus, Juru Selamatku yang Maha Pemurah!
Yesus, terangilah inderaku yang menjadi gelap karena hawa nafsu!
Yesus, sembuhkan tubuhku yang dilukai dosa!
Yesus, bersihkan pikiranku dari pikiran sia-sia!
Yesus, jagailah hatiku dari kejahatan!
Yesus, Anak Allah, kasihanilah aku!`),
 ...KI(12, 'Karuniailah aku dengan rahmat-Mu, ya Yesus, Yang berkuasa atas semua surat hutang dosa, dan terimalah aku yang bertobat, seperti Engkau menerima Petrus yang menyangkali Engkau, dan panggillah aku yang tertunduk, seperti dahulu Engkau memanggil Paulus yang menganiaya Engkau, dan dengarkanlah aku yang berseru kepada-Mu: Alleluia!',
`Memuliakan inkarnasi-Mu, kami semua memuji-Mu dan bersama Thomas kami percaya, bahwa Engkau sungguh Tuhan dan Allah kami, yang duduk bersama Bapa dan akan datang untuk menghakimi yang hidup dan yang mati. Kabulkanlah jika aku nanti berdiri di sebelah kanan-Mu, yang sekarang berseru:
Yesus, Raja sebelum segala abad, kasihanilah aku!
Yesus, Bunga yang berbau Harum, jadikanlah aku harum semerbak!
Yesus, Kehangatan Kesukaan, jadikanlah aku bersemangat!
Yesus, Bait Yang Kekal, naungilah aku!
Yesus, Pakaian Yang Berkilauan, hiasilah aku!
Yesus, Mutiara yang Sangat Berharga, sinarilah aku!
Yesus, Batu Permata Mulia, terangilah aku!
Yesus, Matahari Kebenaran, bersinarlah kepadaku!
Yesus, Cahaya Kudus, buatlah aku bercahaya!
Yesus, dari penyakit jiwa dan raga, lepaskanlah aku!
Yesus, dari tangan musuh, bebaskanlah aku!
Yesus, dari api yang tak terpadamkan dan siksaan-siksaan kekal, selamatkanlah aku!
Yesus, Anak Allah, kasihanilah aku!`),
 {judul:'Kontakion 13 (3x)', blok:[U('Ya, Yesus yang termanis dan penuh kasih sayang! Terimalah sekarang permohonan kecil kami ini, seperti Engkau menerima dua peser dari seorang janda, dan jagailah warisan milik-Mu dari semua musuh, yang kelihatan maupun yang tidak kelihatan, dari serangan bangsa asing, dari penyakit dan kelaparan, dari semua kesengsaraan dan luka-luka yang mematikan, dan lepaskanlah dari siksaan yang akan datang, kami semua yang berseru kepada-Mu: Alleluia! (3x)')]},
 {judul:'Ikos 1 (diulang)', blok:[U(yI1)]},
 {judul:'Kontakion 1 (diulang)', blok:[U(yK1)]},
 {judul:'Doa kepada Tuhan kita Yesus Kristus', blok:[U(`Kepada-Mu, Ya Tuhan, satu-satunya Yang Baik, Yang tidak mengingat-ingat yang jahat, aku mengakui dosa-dosaku, aku bersujud di hadapan-Mu, aku yang tidak layak ini, berseru: Aku telah berdosa, ya Tuhan, aku telah berdosa, dan aku tidak layak untuk melihat ketinggian surga karena kesalahanku yang banyak. Tetapi, Tuhanku, ya Tuhanku, anugerahi aku air mata penyesalan, Engkau saja yang baik dan berbelas kasih, sehingga dengannya aku dapat memohon kepada-Mu untuk membersihkan aku dari semua dosa sebelum akhir jaman; karena sangat menakutkan dan mengerikan tempat yang harus aku lewati ketika aku telah terpisah dari tubuh ini, dan banyak kuasa kegelapan dan iblis yang tidak manusiawi menunggu aku, dan tidak ada seorangpun yang datang membantu aku atau melepaskan aku; karenanya, aku bersujud di hadapan kebaikan-Mu: lepaskanlah aku, jangan serahkan aku kepada mereka yang mendakwa aku, jangan biarkan para musuh menang atasku, ya Tuhan Yang Baik, jangan biarkan mereka berkata: engkau telah masuk ke dalam genggaman tangan kami, dan engkau telah diserahkan kepada kami. Jangan, ya Tuhan, jangan lupakan belas kasihan-Mu, dan jangan timpakan kepadaku sesuai dengan kedurhakaanku, dan jangan palingkan wajah-Mu dariku; tetapi lakukanlah ya Tuhan, hajar aku, tetapi dengan belas kasihan dan welas asih, dan jangan biarkan musuhku bersukacita atas aku, tetapi padamkanlah ancamannya terhadap aku, dan jadikanlah sia-sia semua perbuatannya. Dan berikan kepadaku jalan yang tidak ternoda kepada-Mu, ya Tuhan, karena, setelah berdosa, aku belum pernah meminta bantuan tabib lain, dan tidak mengulurkan tanganku kepada ilah lain. Karena itu, jangan menolak permohonanku, tetapi dengarkanlah aku dalam kebaikan-Mu, dan kuatkan hatiku dalam takut akan Engkau; dan biarlah rahmat-Mu melimpahi aku, ya Tuhan, seperti api yang membakar pikiran-pikiran yang tidak murni dalam diriku. Karena Engkau, ya Tuhan, adalah Terang di atas semua terang, Sukacita di atas semua sukacita, Ketenangan di atas segala ketenangan, Kehidupan Sejati, dan Keselamatan yang bersemayam sampai sepanjang segala abad. Amin.`)]},
 ...penutup()
];

/* ================= AKATHIST THEOTOKOS ================= */
const tK1 = `Padamulah Pemimpin kami dan Pemenang
Kami umatmu persembahkan pujian syukur kemenangan
Sebagai yang t'lah kau selamatkan, O Theotokos
Karena engkaulah yang empunya kuasa yang besar
Dari sgala marabahaya kau telah lepaskan kami
Ku berseru padamu: Salam, Mempelai yang tetap perawan`;
const tI1 = `Seorang Malaikat yang terutama di antara para malaikat dikirim dari sorga untuk berseru kepada Sang Theotokos: Salam! Dan memandang Engkau ya Tuhan yang mengambil rupa jasmani, ia berdiri dengan heran dan dengan suara yang tiada berjasa ia berseru kepada Sang Perawan dengan kata-kata seperti ini:
Salam, Ya Engkau yang melaluimu sukacita telah bersinar terang
Salam, Ya Engkau yang melaluimu kutuk dosa telah dimusnahkan
Salam, Engkau yang memulihkan Adam yang jatuh
Salam, penebusan air mata Hawa
Salam, ketinggian yang tak terjangkau oleh pikiran manusia
Salam, kedalaman yang tak terselami oleh para malaikat
Salam, Ya Engkau yang adalah tahta Sang Raja
Salam, Ya Engkau yang menyusui Sang Pemberi makan semua makhluk
Salam, bintang yang membuat surya bersinar
Salam, Engkau yang melalui segala ciptaan telah dipulihkan
Salam, Ya Mempelai yang tetap Perawan`;
const theotokos = [
 ...pembukaan(), trisagion(),
 {judul:'Mazmur 51', blok:[U(`Kasihanilah aku, ya Allah, menurut kasih setia-Mu, hapuskanlah pelanggaranku menurut rahmat-Mu yang besar! Bersihkanlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku! Sebab aku sendiri sadar akan pelanggaranku, aku senantiasa bergumul dengan dosaku. Terhadap Engkau, terhadap Engkau sajalah aku telah berdosa dan melakukan apa yang Kauanggap jahat, supaya ternyata Engkau adil dalam putusan-Mu, bersih dalam penghukuman-Mu. Sesungguhnya, dalam kesalahan aku diperanakkan, dalam dosa aku dikandung ibuku. Sesungguhnya, Engkau berkenan akan kebenaran dalam batin, dan dengan diam-diam Engkau memberitahukan hikmat kepadaku. Bersihkanlah aku dari pada dosaku dengan hisop, maka aku menjadi tahir, basuhlah aku, maka aku menjadi lebih putih dari salju! Biarlah aku mendengar kegirangan dan sukacita, biarlah tulang yang Kauremukkan bersorak-sorak kembali! Sembunyikanlah wajah-Mu terhadap dosaku, hapuskanlah segala kesalahanku! Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang teguh! Janganlah membuang aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku! Bangkitkanlah kembali padaku kegirangan karena selamat yang dari pada-Mu, dan lengkapilah aku dengan roh yang rela! Maka aku akan mengajarkan jalan-Mu kepada orang-orang yang melakukan pelanggaran, supaya orang-orang berdosa berbalik kepada-Mu. Lepaskanlah aku dari hutang darah, ya Allah, Allah keselamatanku, maka lidahku akan bersorak-sorai memberitakan keadilan-Mu! Ya Tuhan, bukalah bibirku, supaya mulutku memberitakan puji-pujian kepada-Mu! Sebab Engkau tidak berkenan kepada korban sembelihan; sekiranya kupersembahkan korban bakaran, Engkau tidak menyukainya. Korban sembelihan kepada Allah ialah jiwa yang hancur; hati yang patah dan remuk tidak akan Kaupandang hina, ya Allah. Lakukanlah kebaikan kepada Sion menurut kerelaan hati-Mu, bangunkanlah tembok-tembok Yerusalem! Maka Engkau akan berkenan kepada korban yang benar, korban bakaran dan korban yang terbakar seluruhnya; maka orang akan mengorbankan lembu jantan di atas mezbah-Mu.`)]},
 {judul:'Pengakuan Iman Nikea', blok:[U(`1. Aku percaya pada satu Allah, Bapa yang Mahakuasa, Pencipta langit dan bumi, dan segala sesuatu yang kelihatan maupun yang tak kelihatan.\n2. Dan pada satu Tuhan Yesus Kristus, Anak Tunggal Allah, yang diperanakkan dari Sang Bapa sebelum segala zaman. Terang yang keluar dari Terang, Allah sejati yang keluar dari Allah sejati, yang diperanakkan dan bukan diciptakan, satu dzat hakekat dengan Sang Bapa, yang melalui-Nya segala sesuatu diciptakan.\n3. Yang untuk kita manusia dan untuk keselamatan kita, telah turun dari sorga, dan menjelma oleh Sang Roh Kudus dan dari Sang Perawan Maria, serta menjadi manusia.\n4. Telah disalibkan bagi keselamatan kita, di bawah pemerintahan Pontius Pilatus, Dia menderita sengsara dan dikuburkan.\n5. Dan telah bangkit lagi pada hari ketiga sesuai dengan kitab suci.\n6. Dan telah naik ke sorga, serta duduk di sebelah kanan Sang Bapa.\n7. Serta Dia akan datang lagi di dalam kemuliaan untuk menghakimi orang hidup maupun orang mati, yang Kerajaan-Nya tak akan ada akhirnya.\n8. Dan aku percaya pada Sang Roh Kudus, Tuhan, Sang Pemberi Hidup, yang keluar dari Sang Bapa, yang bersama dengan Sang Bapa dan Sang Putra disembah dan dimuliakan, yang berbicara melalui para Nabi.\n9. Aku percaya pada Gereja yang Satu, Kudus, Katolik dan Apostolik.\n10. Aku mengakui Satu Baptisan bagi penghapusan dosa-dosa.\n11. Aku menunggu akan kebangkitan orang-orang mati.\n12. Serta kehidupan zaman yang akan datang. Amin.`)]},
 {judul:'Kidung Pembuka (Irama 4, dikidungkan 3x sebagaimana pada buku)', blok:[
  U('Seorang Malaikat yang terutama diantara para malaikat dikirim dari sorga, untuk berseru kepada Sang Theotokos: Salam!'),
  U('Sang Theotokos Tersuci, doakan kami. (3x bersama ayat di atas)')]},
 {judul:'Akathist kepada Theotokos — Digubah oleh St. Romanos Pengidung Agung (Thn. 556), Irama 4', blok:[R('Kontakion dan Ikos dinyanyikan sambil berdiri.')]},
 ...KI(1, tK1, tI1),
 ...KI(2, 'Melihat dirinya penuh terjaga dalam kesucian, Ia yang suci dengan berani berkata kepada Gabriel: Berita suaramu yang tak biasa itu, sukarlah jiwaku menerimanya. Karena bagaimana engkau berkata tentang pengandungan yang tanpa benih? Sambil berseru: Alleluia',
`Ingin tahu pengetahuan yang tak diketahui orang itu, Sang Perawan berseru kepada Sang Pelayan Ilahi: Bagaimana mungkin Seorang Putera dapat lahir dari rahim yang suci? Katakanlah kepadaku. Kepadanya Sang Malaikat menjawab dengan rasa takut, dan berseru demikian:
Salam, Engkau yang memulai sebuah karya yang tiada terkatakan
Salam, Iman yang membuat orang terdiam
Salam, Pembuka Mukjizat Kristus
Salam, Puncak ajaran Kristus
Salam, Tangga sorgawi, melaluinya Allahpun turun
Salam, Jembatan yang menuntun mereka yang di bumi ke sorga
Salam, Mukjizat yang diherani oleh para malaikat
Salam, Engkau yang membuat luka yang amat ditangisi para roh jahat
Salam, Engkau yang dengan ajaib telah melahirkan sang terang
Salam, Engkau yang adalah rahasia mistika
Salam, Yang melampaui ilmu para bijaksana
Salam, Yang menerangi pikiran orang beriman
Salam, Ya Mempelai yang tetap perawan`),
 ...KI(3, 'Kuasa dari Yang Maha Tinggi menaungi dia yang tetap perawan. Dan membuatnya mengandung, dan menunjukkan rahim sucinya sebagai Ladang padang yang hijau dan elok bagi mereka yang mengharapkan tuaian keselamatan. Sambil bernyanyi: Alleluia',
`Sang Perawan, setelah menerima Allah didalam rahimnya, maka bergegaslah ia mengunjungi Elizabeth, yang bayi dalam kandungannya mengenal suara salamnya dan bersukacita, dengan lonjakan kidungan ia berkata kepada Sang Theotokos:
Salam, Pokok Anggur yang menghasilkan bunga yang tak pernah layu
Salam, Kebun Buah yang tak bernoda
Salam, Engkau Bunda Sang pengusaha ladang yang mengasihi manusia
Salam, Engkau yang memberikan Sang Penabur Kehidupan kami
Salam, Ladang yang menghasilkan belas kasih yang berlipat ganda
Salam, Meja Jamuan yang atasnya belas kasih berlimpahan
Salam, Engkau yang mempersiapkan tempat bagi para jiwa
Salam, Engkau yang menghidupkan pada suka cita
Salam, Dupa permohonan yang diterima
Salam, Persembahan bagi segenap semesta
Salam, Pertolongan Allah bagi segenap umat fana
Salam, Jalan masuk umat manusia kepada Allah
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(4, 'Batin penuh badai, oleh keraguan, Yusuf yang suci dan murni merasa cemas. Ketika melihat Yang Tetap Perawan dan mendugamu berbuat salah, O Sang Tanpa Cela, namun ketika ia tahu akan pembuahanmu oleh Roh Kudus, diapun berseru: Alleluia',
`Ketika mendengar para malaikat memuji kehadiran Kristus sebagai manusia, para gembala datang kepada Sang Gembala dan memandang Dia Sang Domba yang tak bernoda, yang telah digembalakan di dalam rahim Bunda Maria yang mereka kidungkan, katanya:
Salam, Bunda Anak Domba, Bunda Sang Gembala
Salam, kumpulan dari Domba bernalar
Salam, Pengusir Para Musuh yang tak nampak
Salam, Pembuka pintu gerbang Firdaus
Salam, Penyebab persatuan sorga dan bumi dalam kidung pujian
Salam, Penyebab duniawi dan sorgawi menari gembira
Salam, Ya Engkau yang adalah Suara Para Rasul Tak Kenal Lelah
Salam, Keberanian para martir tak terkalahkan
Salam, Menara Iman yang tak tergoyahkan
Salam, Batu Penjuru yang bersinar dari kasih karunia
Salam, Yang Melaluimu alam maut dikosongkan
Salam, Yang Melaluimu kami telah diberi pakaian kemuliaan
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(5, 'Melihat Bintang penunjuk Ilahi, Para Majus mengikuti kegemilangan sang bintang bagaikan lentera, mereka mencari Sang Raja Maha Kuasa, dan ketika mereka mendekati Dia Yang Tak Terdekati, mereka berseru kepadaNya: Alleluia',
`Para Putra Bangsa Khaldea melihat Dia di lengan perawan, Dia yang menciptakan manusia dan mengenal Dia sebagai Tuhan, walaupun dalam rupa seorang hamba, mereka cepat menyembah dan mempersembahkan persembahan, seraya berseru kepada bundaNya yang terberkati:
Salam, Bunda Sang Bintang Tak kunjung Terbenam
Salam, Sinar Surya Fajar Hari Mistika
Salam, Pemadam Dapur Api Kesesatan
Salam, Engkau yang menerangi mereka yang baru diterima dalam nama Sang Tritunggal
Salam, Engkau yang menggulingkan kekuasaan tirani yang tak berperikemanusiaan
Salam, Engkau yang memperlihatkan Sang Kristus Sang Pengasih Manusia
Salam, Penebus dari agama kafir
Salam, Engkau yang menebus kami dari kepercayaan yang buas
Salam, Engkau yang menghentikan penyembahan api
Salam, Engkau yang membebaskan kami dari nyala api hawa nafsu
Salam, Engkau yang membimbing kaum beriman pada kesucian
Salam, Ya Sukacita semua keturunan
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(6, 'Para pembawa berita Ilahi yaitu para Majus ketika mereka kembali ke tanah Babilon dan menggenapi Nubuatan, mereka mulai memberitakan Engkau kepada semua sebagai Kristus, dan mereka meninggalkan Herodes sebagai orang yang tak mampu mengidungkan: Alleluia',
`Engkau menerangi, di Mesir, dengan Terang Kebenaran. Engkau mengusir kegelapan kesesatan, para berhala runtuh karena tak mampu menahan kuasaMu, Ya Sang Juruselamat, mereka yang telah Engkau lepaskan berseru kepada Sang Theotokos:
Salam, Engkau yang mengangkat Umat Manusia
Salam, Ya Engkau Sang Kejatuhan para roh jahat
Salam, Ya Engkau yang telah meremukan tipuan kesesatan
Salam, Ya Engkau yang telah menghukum dusta para berhala
Salam, Ya Engkau yang adalah Sang Samudera Penenggelam Firaun akali
Salam, Ya Batu karang Pemberi Minum orang yang haus Sang Kehidupan
Salam, Ya Tiang Api, yang membimbing mereka yang dalam kegelapan
Salam, Ya Pelindung semesta yang lebih luas dari awan
Salam, Ya Sang Penyediaan Ilahi, yang sama seperti Manna
Salam, Sang Pemberi Suka Cita Surgawi yang Suci
Salam, Ya Engkau Sang Tanah Perjanjian
Salam, Ya Engkau Yang dari padamu mengalir Susu dan Madu
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(7, 'Simeon yang ada pada ambang meninggalkan zaman yang penuh tipu daya ini, sebagai seorang bayi kepadanya Engkau dipersembahkan. Namun ia sadar bahwa Engkau Allah yang sempurna, Oleh karenanya dia terheran atas hikmatMu yang tak terjangkau oleh akal, dan berseru: Alleluia',
`Sebagai Ciptaan Baru yang telah ditunjukan kepada kami ciptaanNya oleh Sang Pencipta, ketika Ia keluar dari rahim yang tiada bernoda, dan Ia menjaga kesuciannya, sebagaimana mulanya, kami yang melihat mukjizat yang ajaib ini memuji Sang Bunda dengan berseru demikian:
Salam, Ya Sang Bunga Ketidak-lapukan
Salam, Ya Sang Mahkota Penguasaan diri
Salam, Ya Engkau yang didalammu Lambang Kebangkitan ditegaskan
Salam, Ya Melaluimu kehidupan para Malaikat dibukakan
Salam, Pohon Kebaikan yang darinya kaum beriman diberi makan
Salam, Pohon Kokoh yang meneduhi banyak orang
Salam, Engkau yang mengandung Sang Pembimbing mereka yang tersesat
Salam, Engkau yang melahirkan Sang Penebus Orang yang tertawan
Salam, Ya Engkau yang adalah Permohonan bagi Hakim Yang Adil
Salam, Ya Engkau yang adalah Pengampunan para pendosa
Salam, Jubah keyakinan bagi mereka yang telanjang
Salam, Sang Kelembutan yang mengalahkan semua hawa nafsu
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(8, 'Dengan melihat kelahiranMu yang mengherankan, marilah kita menjauhkan diri dari dunia dengan mengangkat hati-pikiran kita ke Surga; Demi melihat kelahiran yang asing, Karenanya Allah Yang Mahatinggi menjadi hamba di bumi agar Ia bisa mengangkat naik mereka yang berseru kepadaNya: Alleluia',
`Sepenuhnya hadir dengan mereka yang berada dibawah (di bumi), Engkau Ya Sang Sabda yang tak terperi tetaplah selalu hadir bagi mereka yang di atas; sebab inilah pengosongan diri yang Ilahi yang tiada sekedar berganti tempat akan KelahiranMu yang dari Sang Perawan Pilihan Allah yang telah menerima pujian sebagaimana berikut:
Salam, Ya Hadirat dari Allah Yang Tiada berbatas
Salam, Gerbang Misteri Agung
Salam, Ya Engkau yang dimengerti oleh orang yang lemah imannya
Salam, Ya Engkau Kebanggaan yang tiada tergoyahkan bagi Kaum Beriman
Salam, Ya Engkau Kereta Kencana Kudus yang ditarik oleh para Kerubim
Salam, Ya Engkau tempat hadirat pilihan Dia yang duduk diatas Serafim
Salam, Engkau yang membuat hal-hal yang berlawanan bersatu
Salam, Engkau yang menyatukan Keperawanan dan Keibuan
Salam, Ya Engkau yang melaluimu pelanggaran ditiadakan
Salam, Ya Engkau yang melaluimu Firdaus telah dibuka
Salam, Ya Engkau yang adalah Kunci dari Kerajaan Kristus
Salam, Harapan akan berkat yang kekal
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(9, 'Segala lapisan malaikat terkagum heran akan InkarnasiMu yang Agung, karena mereka telah melihat Allah yang tiada terhampiri menjadi Manusia yang dihampiri semua orang, tinggal diantara kita dan mendengar dari segala sesuatu seruan: Alleluia',
`Para Orator dan filsuf yang fasih menjadi bisu seperti ikan dihadapanmu Ya Sang Theotokos, sebab mereka telah kehilangan akal untuk menjelaskan bagaimana engkau tetaplah tinggal sebagai seorang perawan dan tepat memberi kelahiran, tetapi kami yang kagum akan misteri ini berseru dengan iman:
Salam, Bejana Hikmat Allah
Salam, Kekayaan dari Penyediaan Ilahi
Salam, Engkau yang menyatakan Para Filsuf Tak Berhikmat
Salam, Engkau yang membuktikan kebodohan kaum pemikir
Salam, Engkau yang membuat bisu para pendebat
Salam, Ya Engkau yang membuat para orang licik menjadi bodoh
Salam, Ya Engkau yang memudarkan para pencipta dongeng
Salam, Ya Engkau yang meruntuhkan jaring nalar para filsuf Athena
Salam, Ya Engkau yang memenuhi jala-jala para nelayan
Salam, Ya Engkau yang menarik kami dari dalamnya kebebalan kami
Salam, Ya Engkau yang menerangi banyak orang dengan pengetahuan
Salam, Ya Bahtera untuk semua orang yang mencari keselamatan
Salam, Ya Pelabuhan dalam perjalanan kehidupan
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(10, 'Oleh karena kehendakNya Sendiri yang ingin menyelamatkan dunia, maka Sang Penguasa Dunia pun datanglah; walaupun Ia adalah Allah, Ia juga seorang Gembala, bagi kitalah Ia datang sebagai seorang manusia, oleh karenanya Ia memanggil semua manusia; Sebagai Allah, Ia mendengar: Alleluia',
`Benteng Perlindungan para perawan dan semua orang yang berlindung kepadamu, Ya Theotokos dan Sang Perawan, sebab Sang Pencipta dan Surga dan Bumi menyiapkan engkau Ya Sang Tak Bernoda dan tinggal di dalammu dan mengajar kami untuk berseru kepadamu:
Salam, Pilar utama dari kesucian
Salam, Pintu Gerbang Keselamatan
Salam, Pemimpin dan Pemulihan rohani
Salam, Pemberi Kebaikan Ilahi
Salam, Engkau yang lahirkan kembali mereka yang dikandung dalam dosa
Salam, Engkau yang menasihati mereka yang berpikiran keruh
Salam, Engkau yang memberi kelahiran dari Sang Penabur kesucian
Salam, Engkau yang mengusir mereka yang menajiskan hati manusia
Salam, Engkau yang adalah kamar Mempelai yang tetap perawan
Salam, Engkau yang menyatukan orang beriman dengan Tuhan
Salam, Bunda-perawat yang merawat para perawan yang suci
Salam, Pendamping-Mempelai para jiwa kudus
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(11, 'Terkalahkanlah semua kidung yang berusaha untuk memuji kekayaan yang tak terbandingi dari besarnya belas kasihanMu; Sesungguhnya walaupun kami mempersembahkan kidung yang sebanyak pasir di lautan kepadaMu Ya Raja Yang Kudus, tetaplah kami tidak membuat sesuatu apapun yang layak untuk apa yang telah kau perbuat bagi kami yang berseru kepadaMu: Alleluia',
`Sebagai Obor penerang yang menerangi mereka yang didalam kegelapan, demikianlah juga kami memandang engkau Ya Sang Perawan, sebab engkau telah menyalakan Terang Ilahi dan menuntun kami kedalam pengetahuan Ilahi. Engkau telah menerangi pikiran kami dengan sinar terangmu, dan engkau dihormati dengan seruan kami:
Salam, Sinar Surya Rohani
Salam, Pancaran Cahaya kegemilangan rohani
Salam, Sinar Kilat yang menerangi jiwa kami
Salam, Guntur yang menerkam para musuh jatuh
Salam, Ya Engkau yang telah menerbitkan Terang Gemilang
Salam, Ya Engkau yang menyebabkan Sang Sungai Deras mengalir kuat
Salam, Ya Engkau yang menggambarkan bejana pembasuhan
Salam, Ya Engkau yang menghapus bersih noda dosa
Salam, Ya Engkau Bejana Pembasuhan hati nurani
Salam, Ya Engkau yang adalah piala anggur yang mencurahkan suka cita
Salam, Ya Engkau yang adalah Semerbak manis keharuman Kristus
Salam, Kehidupan dari Pesta Mistika
Salam, Ya Mempelai yang tetap Perawan`),
 ...KI(12, 'Ia yang menginginkan untuk memberikan Kurnia-RahmatNya, Ia telah mengampuni segala hutang dosa dari semua manusia sejak zaman dahulu kala, dengan kehendakNya sendiri, Ia telah tinggal di antara orang-orang yang meninggal didalam kasihNya setelah mengoyakkan segala tuduhan terhadap mereka, Ia mendengar dari semua orang yang berseru kepadaNya: Alleluia',
`Kami Kidungkan pelahiranmu selagi kami memuji Puteramu dengan kidungan, kami juga memujimu Ya Sang Theotokos, Bait Allah yang Hidup, sebab Tuhan yang menopang segala sesuatu di dalam tanganNya, telah tinggal di dalam rahimmu, Ia telah menyucikan dan memuliakanmu, dan mengajar kami untuk berseru kepadamu:
Salam, Tabernakel Allah Sang Sabda
Salam, Engkau Yang Kudus Yang lebih Kudus dari Ruangan Mahakudus
Salam, Tabut Perjanjian Suci tersalut emas oleh Sang Roh Kudus
Salam, Harta Karun kehidupan tanpa yang tiada pernah habis
Salam, Mahkota mulia terhormat dari para raja yang saleh
Salam, Pujian kehormatan dari para Imam yang setia
Salam, Menara Gereja Tak Tergoyahkan
Salam, Benteng kerajaan yang tak terkalahkan
Salam, Yang oleh karenamu piala-piala telah diangkat dalam kemenangan
Salam, Yang oleh karenamu para musuh telah jatuh terusir
Salam, Penyembuhan dari dagingku
Salam, Keselamatan kekal jiwaku
Salam, Ya Mempelai yang tetap Perawan`),
 {judul:'Kontakion 13', blok:[U('Ya Engkau Bunda yang dipuji dalam nyanyian, Yang telah memberi kelahiran bagi Sang Sabda yang lebih Kudus dari semua orang kudus, sebagaimana engkau menerima persembahan kami, selamatkan kami dari semua kesesakan dan lepaskanlah kami dari siksa dimasa mendatang, kami yang berseru dengan satu suara: Alleluia')]},
 {judul:'Doa kepada Bunda Allah yang tersuci (Doa Akathist Theotokos)', blok:[U(`Terimalah dari kami hamba-hambamu yang tak layak ini, Ya Engkau yang amat baik, dan sungguh teramat murni, serta agung dan Bunda dari Allah kami, kami persembahkan kepadamu, kidung yang mulia ini yang sungguh layak bagimu, karena engkaulah yang dipilih oleh Allah dari segala keturunan manusia, engkau yang tertinggi dari segala ciptaan baik yang surgawi dan duniawi. Sebab melalui engkaulah kami mengenal Sang Putera Allah dan kami dianugerahkan TubuhNya yang suci dan DarahNya yang murni. Oleh karenanya segala keturunan menyebut engkau sebagai yang berbahagia, engkau yang sungguh terberkati dari Allah. Engkau yang lebih gemilang dari para kerubim dan lebih mulia dari para serafim. Dan sekarang engkau yang amat terpuji, Sang Pelahir Allah sejati, janganlah berhenti untuk mendoakan kami yang tak layak ini supaya kami terbebas dari setiap jebakan iblis dan kuasa jahat dan kami tetap terjaga tanpa dari segala serangan beracun dari setan. Oleh doa-doamu jagalah kami tak bernoda sampai akhir hayat kami dan selamat oleh syafaat-pertolonganmu, boleh kiranya kami menyampaikan ucapan syukur serta penyembahan bagi Allah yang Esa di dalam Sang Tritunggal, Sang Pencipta segala, sekarang selalu serta sepanjang segala abad. Amin.`)]}
];

/* ================= AKATHIST ROH KUDUS (Irama 3) ================= */
const REF = 'Datanglah, Ya Roh Kudus, Penghibur, dan tinggallah didalam kami!';
const rohkudus = [
 {judul:'Akathist bagi Sang Roh Kudus (Irama 3)', blok:[R('Catatan penyalinan: PDF sumber adalah hasil pindai; beberapa baris yang rusak ditandai [perlu dicocokkan dengan PDF]. Doa pembuka Trisagion dapat memakai pola yang sama seperti Akathist Tuhan Yesus.')]},
 ...KI(1, `Mari datanglah hai semua umat, marilah kita bersama memuji Sang Roh Kudus, Yang dari pangkuan Sang Bapa turun ke atas para Rasul, seperti aliran air yang mengalir mencurahkan pengetahuan hikmat akan Allah ke atas bumi dan mencurahkan pengadopsian yang memberikan hidup oleh rahmat sehingga kita menjadi anak-anak Allah, dan mencurahkan kemuliaan surgawi kepada mereka yang mendekatiNya dengan hati yang murni serta menguduskan dan membenarkan mereka yang berseru kepadaNya:\n${REF}`,
`Para malaikat balatentara paduan surgawi disurga tak hentinya bernyanyi pujian kepada Sang Roh Kudus sebagai Sang Sumber dan Terang yang tak terperikan. Dan bersama dengan mereka kami memuliakan Engkau, Ya Roh Yang Tak Terselami, oleh karena semua belas kasihanMu baik yang nyata maupun yang tak nyata, kami dengan rendah berdoa memohon berkat dari penaunganMu:
Datanglah, terang sejati dan sukacita rohani
Datanglah, awan yang memberikan embun dan keindahan yang tak terkatakan
Datanglah, dan terimalah pujian kami sebagai dupa yang harum
Datanglah, dan ijinkanlah kami mencicipi sukacita dari pencurahanMu
Datanglah, dan berikanlah sukacita pada kami dengan karuniaMu
Datanglah, Matahari abadi yang tak kunjung terbenam, jadilah pengungsian kami
${REF}`),
 {judul:'Kontakion 2', blok:[U(`Dalam keserupaan lidah-lidah api, dalam terang serta angin yang bergemuruh dan sukacita tak terperi, Sang Roh Kudus turun atas para Rasul. Para nelayan dibungkus dengan api yang menyala-nyala pergi dan memanggil seluruh dunia bagi Gereja Kristus. Dengan sukacita walaupun harus melalui kesukaran baik di darat maupun dilautan, mereka tidak takut bahaya maut. Dan kidung kudus mereka tersiar keseluruh dunia: Alleluia!`)]},
 {judul:'Ikos 2', blok:[U(`Datanglah, pengudus dan pelindung Gereja
Datanglah, dan jadikanlah kami sehati dan sejiwa, kami umatMu
Datanglah, dan kobarkanlah semangat doa kami yang membeku dan tumpul
Datanglah, dan usirlah kabut tebal dari keraguan dan dosa yang menutup dunia
Datanglah, dan pimpinlah dunia kepada jalan kebajikan hidup
Datanglah, Hikmat yang Tak terselami dan selamatkanlah kami dari penghakimanMu
${REF}`)]},
 ...KI(3, 'Ya Rahasia yang terdalam, Roh Allah yang tak terselami, bersama dengan Sang Bapa dan Sang Firman, Pencipta segala! Engkau Yang menghiasi tata susunan para malaikat disurga dan para malaikat didalam Bait Sang Terang yang tak terhampiri! Engkau yang memanggil para paduan suara malaikat surgawi didalam terang kemuliaan yang gemilang. Engkau yang mempersatukan roh dan tubuh didalam makhluk dan menciptakan kemanusiaan. Oleh karenanya semua yang bernafas memuji Engkau dengan bernyanyi: Alleluia',
`Alpha dan Omega, Sang Awal dan Sang Akhir, Sang Roh yang Kekal, yang melayang-layang diatas air dan dengan kuasaMu yang besar menghembuskan nafas kehidupan seluruh kehidupan, melalui NafasMu yang memberi kehidupan dunia yang baru diciptakan yang tadinya belum berbentuk dan kosong kini penuh dengan keindahan yang tiada taranya. Oleh karenanya kami berseru kepadaMu:
Datanglah, kepada kami Sang Pencipta dunia yang Berhikmat
Datanglah, Roh yang menunjukan kuasaMu pada sebuah bunga kecil dan bintang dilangit
Datanglah, Engkau yang keindahan kekalMu dilihat dalam segala sesuatu
Datanglah, dan terangilah jiwaku yang gelap dan kacau ini
Datanglah, dan bentuklah hidupku yang malang ini sesuai dengan Rencana Sang Pencipta
Datanglah, dan tunjukan kami sebagai ciptaan baru didalam Kristus
${REF}`),
 ...KI(4, 'Ya Sang Roh yang Kudus, Terberkati dan tak terhampiri! Engkau yang melingkupi Sang Perawan Maria yang termurni dengan kemuliaan KeAllahanMu yang terang yang gemilang serta tak terselami, sehingga ia menjadi Bunda dari Putera Allah, dan Ratu para Malaikat serta keselamatan dari kemanusiaan kita. Melalui kuasaMu yang agung dan hebat engkau melingkupi para Nabi. Engkau mengangkat mereka kepada surga ketiga, Engkau menerangi hati mereka dengan keindahan surgawi dan mengobarkan hati mereka dan mengurapi perkataan lidah mereka dengan kefasihan yang menyala-nyala serta membimbing manusia kepada Allah. Engkau yang membalikan hati para pendosa dan dengan berapi-api mereka bernyanyi: Alleluia',
`Setiap makhluk hidup oleh Roh Kudus. Oleh kuasaNya mereka akan bangkit pada hari kebangkitan, di hari-hari terakhir dari dunia ini, dan dunia yang akan datang. Oleh karenanya Ya Sang Penghibur yang Terberkati bangkitkanlah kami dari kubur kami bukan kepada kebinasaan melainkan kepada kegemilangan Allah bersama dengan para kudus serta sahabat dan keluarga kami.
Datanglah, dan bebaskanlah kami dari kematian rohani
Datanglah, segarkanlah kami dengan Tubuh dan Darah dari Kristus Juruselamat kami
Datanglah, berikanlah kebangkitan yang damai dengan hati nurani yang murni
Datanglah, dan bangunkanlah kami dari tidur kematian dengan sinarMu
Datanglah, dan buatlah kami memandang dengan sukacita Surya pagi yang kekal
Datanglah, seperti Matahari dan mandikan tubuh kami dengan SinarMu
${REF}`),
 ...KI(5, 'Mendengar Sabda: "Barangsiapa haus, baiklah ia datang kepada-Ku dan minum!" oleh karena ini kami berdoa kepadaMu, Ya Putera Allah, tolonglah kehausan rohani dan berikanlah kami Air Hidup. Curahkanlah kepada kami sinar dari Rahmat dari Sang Roh Kudus, sehingga kami tidak menjadi haus lagi dan kami bernyanyi: Alleluia',
`Sang Roh yang tak terciptakan dan tak kunjung padam serta penuh kemurahan! Engkau adalah pelindung umat yang setia dan penyuci mereka yang berdosa. Bebaskanlah kami dari ketidakbenaran, sehingga terang dari rahmat tak pernah kunjung padam didalam kami yang bernyanyi padaMu:
Datanglah, Yang sangat terberkati, berikanlah kerendahan hati dan mata air mata
Datanglah, dan ajarilah kami untuk menyembahMu didalam roh dan kebenaran
Datanglah, Kebenaran yang tertinggi, terangilah kegelapan dari keraguan pikiran
Datanglah, hidup yang abadi dan selamatkanlah kami dari dunia yang lapuk ini
Datanglah, Terang kekal yang bersinar ditengah ketakutan yang gelap
Datanglah, Kuasa yang abadi kuatkanlah anak-anakMu yang malang
Datanglah, sukacita kekal maka olehMu segala kekhawatiran dunia tersingkirkan
${REF}`),
 ...KI(6, 'Bersukacitalah putri Sang Terang, bersukacitalah ibunda kudus Sang Sion. Pengantin agung hiasilah dirimu, engkau yang seperti surga, gemilang dengan kemuliaan, Gereja Agung Sang Kristus. Sang Roh Kudus berdiam atasmu, menyembuhkan segala kelemahanmu, dan memuaskan rasa laparmu, memberikan hidup bagi jiwa yang mati dan membawa semua umat kedalam hidup kekal, semua yang dilayakan untuk berseru dengan sungguh-sungguh: Alleluia',
`Tuhan bersabda: "Dalam dunia kamu menderita". Dimanakah kami mendapat penghiburan, siapakah yang akan mendengar kami? Ya Roh Kudus, Sang Penghibur ambilah dukacita kami. Jadilah pengantara kami, doakanlah kami dengan keluhan yang tak terucapkan. Terangilah hati kami yang berdoa kepadaMu:
Datanglah, Sang Pembebas orang tertawan dan penopang orang yang tak punya
Datanglah, penyegar dari mereka yang tertekan dan berbeban berat
Datanglah, penolong mereka yang lemah dan tak tertolong
Datanglah, berikanlah pertolongan kepada mereka yang lelah dan lapar
Datanglah, sembuhkanlah hawa nafsu gelap jiwa dan sakit tubuhku
Datanglah, dan kunjungilah semua mereka yang haus akan sinar terangMu
Datanglah, buat kami lupa akan kesengsaraan kami dengan harapan Sukacita kekalMu
${REF}`),
 ...KI(7, 'Tuhan bersabda: "barangsiapa menghujat Roh Kudus, ia tidak akan diampuni". Mendengar hal ini kita gemetar apabila kita terhitung diantara mereka yang bersungut-sungut dengan ketidaktaatan kepada Allah. Ya Sang Roh Kudus, jangan biarkan hati kami berpegang kepada tipuan iblis, jauhkanlah kami dari skisma dan kesesatan dan semua ketidakpercayaan akan Allah serta pengajaran-pengajaran palsu, dan didalam Gereja pertama dari umat percaya-Mu lepaskan kami untuk selamanya kepadaMu bernyanyi: Alleluia',
`Ketika Sang Roh Kudus meninggalkan Saul, ketakutan dan kesengsaraan jatuh atasnya dan segeralah ia terperosok kedalam lembah keputus-asaan yang gelap. Sehingga pada saat aku jatuh dalam keputus-asaan dan kemalangan yang gelap aku berpikir bahwa Allah telah meninggalkan aku. Tetapi mampukanlah aku tanpa keraguan untuk berseru kepadaMu Ya Sang Roh Penghibur, dan biarlah jiwaku yang malang dan lemah diangkat kepada kegemilanganMu:
Datanglah, sehingga keluh kesah dan ketidak sabaranku tidak meruntuhkan aku
Datanglah, dan tenangkanlah badai berkecamuk dari kepahitan hidup kami
Datanglah, dan hentikanlah kemarahan jiwaku
Datanglah, lembutkanlah hatiku saat kemarahan dan kekejaman menguasaiku
Datanglah, dan bebaskanlah mereka yang berbeban berat
Datanglah, dan usirlah semua percideraan dan serangan musuh
Datanglah, hembuskanlah kuasaMu supaya kesabaranMu menyelamatkanku
${REF}`),
 ...KI(8, 'Selamatkanlah kami Ya Bapa Surgawi, kami yang malang dan tak tertolong ini, buta secara rohani dan telanjang. Berikanlah kepada kami kemuliaanMu, bersihkanlah kami dengan api, tutupilah segala kerendahan kami dengan jubah suci, urapilah mata kami dengan minyak urapanMu. Kiranya rahmat dari Sang Roh Kudus turun atas kami untuk menyucikan kami dari segala kenajisan dan kegelapan jiwa kami, bangkitkanlah kami agar kami dapat bernyanyi: Alleluia',
`Kenikmatan duniawi runtuh bagaikan menara Babel, segala usaha manusia adalah kemalangan dan sia-sia. Adalah layak bagi kami kalau Engkau menghukum kami dan membuat kami melihat semua dosa, kejatuhan dan kelemahan serta ketidaklayakan kami. Kami tidak dapat melakukan suatu apapun tanpa Engkau, kami menaruh pengharapan keselamatan kami dalam rahmat belas kasihanMu. Oleh sebab itu datanglah kepada kami Engkau yang satu-satunya pemulih dari hidup kami:
Datanglah, serta nyatakanlah jalanMu kepada kami
Datanglah, serta terangilah bagi kami penyertaanMu di akhir kehidupan kami
Datanglah, dan berkatilah semua awal kami yang baik
Datanglah, dan tolonglah kami dalam setiap perbuatan baik yang kami lakukan
Datanglah, dan terangilah pikiran kami disaat kami menjadi ragu
Datanglah, dan berikanlah pertobatan sehingga kami menjauhi dosa dunia
${REF}`),
 {judul:'Kontakion 9', blok:[U('Allah begitu mengasihi dunia ini sehingga Ia menganugerahkan Putera TunggalNya untuk menjadi manusia dari Sang Perawan Maria oleh kuasa dari Sang Roh Kudus dan walaupun Ia adalah Khalik semesta alam, Ia menderita disalibkan dan merentangkan tanganNya, dan menebus dunia melalui DarahNya yang suci dan mulia. Oleh karenanya semua mahkluk, yang telah ditebus kedalam kemuliaan kemerdekaan dari anak-anak Allah, bernyanyi kepada Sang Bapa, Sang Putera Penebus dan Sang Roh Pengudus: Alleluia yang suci dan mulia. Oleh karenanya semua makhluk, yang telah ditebus kedalam kemuliaan kemerdekaan dari anak-anak Allah, bernyanyi kepada Sang Bapa, Sang Putera Penebus dan Sang Roh Pengudus: Alleluia')]},
 {judul:'Ikos 9', blok:[U(`Sang Roh Pemberi hidup, turun atas Kristus di sungai Yordan dalam rupa seekor merpati, Engkau juga yang telah turun atasku pada pembaptisanku. Tetapi kegelapan dari dosaku telah mengotori kebaikanMu. Oleh sebab itu sebagaimana pengembara yang tersesat siang dan malam merindukan kebebasan, aku merindukan terangMu, Engkau yang terberkati, sehingga aku tidak menjadi binasa.
Datanglah, kepadaku yang telah dimeteraikan dengan NamaMu yang Ajaib
Datanglah, bebaskanlah nuraniku yang tersiksa yang terbakar bagai api
Datanglah, hancur buyarkanlah semua penglihatan jahat
Datanglah, perbaharuilah citraMu didalamku yang menjadi gelap oleh dosaku
Datanglah, ajarkanlah aku untuk berbelas kasihan kepada mereka yang menderita
Datanglah, ajarkanlah aku untuk mengasihi semua ciptaanMu
Datanglah, berikanlah sukacita akan keselamatan yang datang daripadaMu
${REF}`)]},
 ...KI(10, 'Sang Roh Kudus menumbuhkan kita didalam hidup kekal. Sang Roh Kudus menyertai para martir, pengaku iman, para raja, menguduskan para imam, mengubah roti dan anggur menjadi Tubuh dan Darah Kristus yang mulia dan Ilahi. Ya Kedalaman dari keilahian dan misteri Allah! Berikanlah kepada kami mahkota dari karuniaMu, kasih kekal yang selalu mengampuni yang mengasihani semua musuhnya, serta mengharapkan keselamatan bagi semua dan menerangi semua orang percaya, sebagai anak-anak terang, kami berseru: Alleluia',
`Apakah yang dapat memisahkan kita dari kasih Allah, apakah penderitaan, apakah kesusahan, atau penganiayaan, atau kelaparan, atau ketelanjangan atau kemiskinan atau pedang: sebab apabila kita kekurangan didunia ini kita akan menerima penghiburan disurga. Tetapi anugerahkanlah kepada kami Ya Tuhan untuk mengasihi Engkau tidak hanya dengan kata-kata tetapi dengan perbuatan dan didalam pimpinanMu di hidup kami.
Datanglah, Roh yang Mahakuasa, tumbuhkanlah didalam kami iman pemenang
Datanglah, buatlah kami berani didalam doa
Datanglah, hangatkanlah hati kami sehingga kasih kami tidak menjadi dingin
Datanglah, kuatkanlah agar iman kami tidak jatuh dalam aniaya dan cemoohan
Datanglah, lindungilah kami dari pencobaan serta penghakiman
Datanglah, segarkanlah hati kami dengan tetesan embun kesembuhanMu
Datanglah, kuduskanlah, bangkitkanlah kami dengan rahmatMu, Engkau yang terberkati
${REF}`),
 ...KI(11, 'Tuhan berfirman: "Aku akan mencurahkan Roh-Ku ke atas semua manusia: maka anak-anakmu laki-laki dan perempuan akan bernubuat, dan teruna-terunamu akan mendapat penglihatan-penglihatan, dan orang-orangmu yang tua akan mendapat mimpi". Ya Sang Roh Kudus yang kami rindukan, berikanlah kepada kami remah-remah roti dari meja penghiburanMu, kami yang berseru dengan penuh kasih: Alleluia',
`Engkau yang dengan sekejap bagaikan kilat menerangi kegelapan jiwaku, Engkau mengubahnya dengan kuasaMu yang besar dan Ilahi. Oleh karenanya Ya Sang Penghibur yang terberkati, mampukanlah kami didalam kehidupan ini dengan penuh kemurnian melihat Engkau serta berseru kepadaMu:
Datanglah, Sang Terang sekejap yang menerangi kami kekal selamanya
Datanglah, terangilah kami dengan terang yang tak kunjung padam
Datanglah, harta simpanan kesucian dan sukacita mereka yang lembut
Datanglah, Air Hidup serta sejukanlah kami dari api hawa nafsu
Datanglah, sebab tanpaMu tidak ada suka cita ataupun kedamaian
Datanglah, sebab didalam Engkau ada kepenuhan keAllahan
Datanglah, serta lukiskanlah dijiwa kami, wajahMu yang terang gemilang
${REF}`),
 ...KI(12, 'Ya Engkau yang adalah Aliran Sungai yang tak kunjung kering, Sang Roh Kudus pengampun dosa-dosa kami, terimalah doa permohonan anak-anakMu diseluruh dunia, semua kami, umatMu, yang sering tidak percaya, memberontak terhadap kasihMu. Pimpinlah kami semua kepada Kerajaan yang terberkati dari Sang Tritunggal Mahakudus; sehingga musuh terakhir, maut boleh tunduk kepadaMu, dan dunia ini boleh disucikan dan dipulihkan dengan apiMu, bolehlah kami semua mengidung: Alleluia',
`Dan aku melihat didalam roh kota yang kudus, Yerusalem yang baru, turun dari sorga, dari Allah, yang berhias bagaikan pengantin perempuan yang berdandan terang bagaikan matahari untuk mempelainya dengan sukacita yang agung. Aku mendengar kidung para orang benar didalam perjamuan Anak Domba Allah, suara dari para malaikat; serta kesakitan, kesedihan dan keluh kesah telah dihilangkan untuk selamanya. Raja surgawi, Sang Roh Kudus, melalui tujuh karuniaMu mampukanlah kami untuk turut serta ambil bagian didalam pesta yang tak kunjung henti, mereka yang berseru kepadaMu:
Datanglah, Yang Terberkati, bangkitkan dalam kami kehausan akan Hidup Kekal
Datanglah, tanamkan dalam jiwa kami hikmat akan dunia sejati yang akan datang
Datanglah, dan nyatakanlah kepada kami sukacita akan kerajaan yang akan datang
Datanglah, dan berikanlah kepada kami jubah suci kemurnian
Datanglah, dan mampukan kami untuk memerintah didalam kemuliaan kekal
${REF}`),
 {judul:'Kontakion 13', blok:[U('Ya Mata Air dari kasih yang menyelamatkan, Roh yang memberi hidup, hembuskanlah kehidupan kepada kemanusiaan yang telah beku dan mengeras didalam kejahatan, dan dengan penghakimanMu yang tak terselami hancurkanlah kuasa kejahatan dan nyatakanlah kemuliaan kekal dari kebenaran Allah. Supaya Allah boleh didalam dan melampaui segala sesuatu dan semua lutut dibumi dan disurga dan dibawah bumi akan bertelut dan semua lidah akan berseru: Alleluia'), R('PDF berakhir di sini. Doa penutup Trisagion dapat memakai pola yang sama seperti pada Akathist Tuhan Yesus di situs ini.')]}
];
return {yesus, theotokos, rohkudus};
})();
