/* Ibadah Paraklisis Singkat kepada Sang Theotokos Tersuci — teks lengkap sesuai PDF GOI,
   terjemahan Rm. Arkhimandrit Daniel B.D. Byantoro. Dipublikasikan dengan izin.
   Seluruh Kanon Syair 1-9, Mazmur 143 dan 51, Injil Lukas 1:39-56, dan Exapostilaria diketik penuh. */
const TEKS_PARAKLISIS = (() => {
const U = t => ({peran:'Umat', teks:t});
const P = t => ({peran:'Presbiter', teks:t});
const R = t => ({peran:'Rubrik', teks:t});
const REF = U(`Sang Theotokos tersuci, doakan kami`);
const KEM = U(`Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus.`);
const SEK = U(`Sekarang dan selalu, serta sepanjang segala abad. Amin.`);
const TK3 = U(`Tuhan kasihanilah. (3x)`);
const litaniSingkat = () => [
 R(`Mendupai Ikon Theotokos, Presbiter mengucapkan:`),
 P(`Kasihanilah kami, ya Allah menurut belas kasihan-Mu yang besar, kami berdoa kepada-Mu, dengarkanlah dan kasihanilah.`), TK3,
 P(`Lagi kami berdoa bagi episkop kami... (nama) dan... (nama) serta segenap rohaniwan dan kaum awam di dalam Kristus.`), TK3,
 P(`Lagi kami berdoa bagi belas kasihan, hidup damai sejahtera, kesehatan, keselamatan, perkunjungan, pengampunan, dan penghapusan dosa-dosa para hamba Allah, semua orang Kristen Orthodox yang hidup saleh, para anggota, para pengurus gereja, serta para dermawan dari Gereja Kudus ini.`), TK3,
 P(`Lagi kami berdoa bagi para hamba Allah... (Presbiter mengingat orang dan kebutuhan yang ditujukan dalam Paraklisis ini).`), TK3,
 P(`Karena Engkaulah Allah Yang Maha Pengasih dan mengasihi manusia, dan kepada-Mu kami sampaikan kemuliaan, kepada Sang Bapa dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.`),
 U(`Amin.`)
];
return [
{judul:'Pembukaan', blok:[
 R(`Ibadah Paraklisis ini dikidungkan saat mengalami masa kesusahan, bahaya, penderitaan dan dukacita serta selama 14 hari pertama di bulan Agustus. Ikon Theotokos dapat ditempatkan di atas dudukan di tengah-tengah Solea. Presbiter mengenakan exorasson dan epitrakhelion, berdiri di hadapan Altar Kudus melakukan sujud 3 kali, kemudian membuat tanda salib dan berkata dengan suara yang keras:`),
 P(`Terberkatilah Allah kita, sekarang dan selalu, serta sepanjang segala abad.`),
 U(`Amin.`)
]},
{judul:'Mazmur 143', blok:[
 {peran:'Pembaca', teks:`Ya TUHAN, dengarkanlah doaku, berilah telinga kepada permohonanku! Jawablah aku dalam kesetiaan-Mu, demi keadilan-Mu! Janganlah beperkara dengan hamba-Mu ini, sebab di antara yang hidup tidak seorangpun yang benar di hadapan-Mu.\nSebab musuh telah mengejar aku dan mencampakkan nyawaku ke tanah, menempatkan aku di dalam gelap seperti orang yang sudah lama mati. Semangatku lemah lesu dalam diriku, hatiku tertegun dalam tubuhku. Aku teringat kepada hari-hari dahulu kala, aku merenungkan segala pekerjaan-Mu, aku memikirkan perbuatan tangan-Mu. Aku menadahkan tanganku kepada-Mu, jiwaku haus kepada-Mu seperti tanah yang tandus. Sela.\nJawablah aku dengan segera, ya TUHAN, sudah habis semangatku! Jangan sembunyikan wajah-Mu terhadap aku, sehingga aku seperti mereka yang turun ke liang kubur.\nPerdengarkanlah kasih setia-Mu kepadaku pada waktu pagi, sebab kepada-Mulah aku percaya! Beritahukanlah aku jalan yang harus kutempuh, sebab kepada-Mulah kuangkat jiwaku. Lepaskanlah aku dari pada musuh-musuhku, ya TUHAN, pada-Mulah aku berteduh! Ajarlah aku melakukan kehendak-Mu, sebab Engkaulah Allahku!\nKiranya Roh-Mu yang baik itu menuntun aku di tanah yang rata! Hidupkanlah aku oleh karena nama-Mu, ya TUHAN, keluarkanlah jiwaku dari dalam kesesakan demi keadilan-Mu! Binasakanlah musuh-musuhku demi kasih setia-Mu, dan lenyapkanlah semua orang yang mendesak aku, sebab aku ini hamba-Mu!`},
 R(`Ketika pembaca membacakan Mazmur 143 atau Mazmur 51, Presbiter pindah berdiri di depan Ikon Theotokos atau di tengah Solea dengan menghadap pada ikon Theotokos di Ikonostasis.`)
]},
{judul:'Allah Itulah Tuhan (Irama 4)', blok:[
 U(`Allah itulah Tuhan dan telah menyatakan diri-Nya kepada kita, terpujilah Dia yang datang di dalam nama Tuhan.\nBersyukurlah kepada Yehuwah dan serulah akan nama-Nya.\nAllah itulah Tuhan dan telah menyatakan diri-Nya kepada kita, terpujilah Dia yang datang di dalam nama Tuhan.\nSegenap bangsa telah mengelilingi aku, namun dalam nama Yehuwah aku telah mengalahkan mereka.\nAllah itulah Tuhan dan telah menyatakan diri-Nya kepada kita, terpujilah Dia yang datang di dalam nama Tuhan.\nHal ini adalah pekerjaan Yehuwah, serta mengherankan di mata kita.`)
]},
{judul:'Apolitikion dan Theotokion (Irama 4)', blok:[
 U(`Pada Theotokos, mari kini dengan semangat sebagai pendosa hina. Mari sujud, berseru dari kedalaman jiwa kita. Ibu, datang, tolonglah, kasihanilah kami, cepat kami terhilang dalam banyaknya dosa. Jangan usir para hamba ini, karena hanya kau harapan kami.`),
 KEM,
 R(`(Ulangi Theotokion di atas atau kidungkan Kidung Apolitikion Gereja atau sesuai Kidung Perayaan.)`),
 SEK,
 U(`Ya Sang Theotokos, kami tak akan berdiam akan semua karya dahsyatmu, kami yang tak layak. Jika kau tak doakan, siapa yang lepaskan kami dari marabahaya. Siapa yang jaga kami sampai kini terbebas, kami tak akan meninggalkan engkau, karena kau selalu menyelamatkan para hamba ini dari semua kesesakan.`)
]},
{judul:'Mazmur 51', blok:[
 {peran:'Pembaca', teks:`Kasihanilah aku, ya Allah, menurut kasih setia-Mu, hapuskanlah pelanggaranku menurut rahmat-Mu yang besar! Bersihkanlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku! Sebab aku sendiri sadar akan pelanggaranku, aku senantiasa bergumul dengan dosaku.\nTerhadap Engkau, terhadap Engkau sajalah aku telah berdosa dan melakukan apa yang Kauanggap jahat, supaya ternyata Engkau adil dalam putusan-Mu, bersih dalam penghukuman-Mu. Sesungguhnya, dalam kesalahan aku diperanakkan, dalam dosa aku dikandung ibuku.\nSesungguhnya, Engkau berkenan akan kebenaran dalam batin, dan dengan diam-diam Engkau memberitahukan hikmat kepadaku. Bersihkanlah aku dari pada dosaku dengan hisop, maka aku menjadi tahir, basuhlah aku, maka aku menjadi lebih putih dari salju! Biarlah aku mendengar kegirangan dan sukacita, biarlah tulang yang Kauremukkan bersorak-sorak kembali!\nSembunyikanlah wajah-Mu terhadap dosaku, hapuskanlah segala kesalahanku! Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang teguh! Janganlah membuang aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku!\nBangkitkanlah kembali padaku kegirangan karena selamat yang dari pada-Mu, dan lengkapilah aku dengan roh yang rela! Maka aku akan mengajarkan jalan-Mu kepada orang-orang yang melakukan pelanggaran, supaya orang-orang berdosa berbalik kepada-Mu.\nLepaskanlah aku dari hutang darah, ya Allah, Allah keselamatanku, maka lidahku akan bersorak-sorai memberitakan keadilan-Mu! Ya Tuhan, bukalah bibirku, supaya mulutku memberitakan puji-pujian kepada-Mu!\nSebab Engkau tidak berkenan kepada korban sembelihan; sekiranya kupersembahkan korban bakaran, Engkau tidak menyukainya. Korban sembelihan kepada Allah ialah jiwa yang hancur; hati yang patah dan remuk tidak akan Kaupandang hina, ya Allah.\nLakukanlah kebaikan kepada Sion menurut kerelaan hati-Mu, bangunkanlah tembok-tembok Yerusalem! Maka Engkau akan berkenan kepada korban yang benar, korban bakaran dan korban yang terbakar seluruhnya; maka orang akan mengorbankan lembu jantan di atas mezbah-Mu.`}
]},
{judul:'Kanon — Syair 1 (Irmos, Irama 5)', blok:[
 {peran:'Irmos', teks:`Seberangi air bak tanah kering, dengan begitu singkiri kejahatan Mesir. Bangsa Israel berseru, nyanyikan kidung bagi Penebus dan Allah kita.`},
 REF,
 U(`Dengan cobaan mengelilingiku, mencari keselamatan, 'ku mengungsi padamu. Ya Ibu Sang Sabda dan Yang Selalu Perawan, dari kesesakan dan marabahaya lepaskan aku.`),
 REF,
 U(`Serangan nafsu mengguncangkan aku, batas jiwaku penuh dengan banyak putus asa. Beri damai, ya Perawan, dalam ketenangan, Anak dan Allahmu, kau tanpa cela.`),
 KEM,
 U(`Kau beri lahir Allah dan Juruselamat. Kumohon kau Perawan dari marabahaya lepaskanlah aku, karena kini 'ku mengungsi padamu dengan jiwa dan akalku.`),
 SEK,
 U(`Sakitlah tubuh dan jiwaku, anggaplah 'ku layak bagi daya dan perhatianku. Karena engkau saja Bunda Allah sebagai yang baik dan pelahir Yang Baik.`)
]},
{judul:'Syair 3', blok:[
 {peran:'Irmos', teks:`Bentangan sorga, Engkau Tuhan Pembentuknya, dan Gereja Kudus, Pendiri Agungnya. Juga aku pun tegakkan dalam kasih lestari bagi-Mu, karena Engkaulah puncak rindu kami, Penopang kaum beriman, satu-satunya sahabat manusia.`},
 REF,
 U(`Perlindungan dan Pengungsian, ku miliki dalammu dalam hidupku, kau Sang Theotokos, Perawan arahkanku ke bandar labuhmu, sebab kaulah pelahir dari apa yang baik. Penopang kaum beriman, satu-satunya yang amat tersanjung.`),
 REF,
 U(`Kumohon, ya Perawan, halau badai dukaku dan kekacauan terdalam jiwaku. Buyarkan jauh dariku, kau pengantin-Nya Allah, karena telah lahirkan Kristus, Sang Raja Damai, ya Yang Tanpa Cela.`),
 KEM,
 U(`Setelah lahirkan bagi kami, Penyebab dan Pemberi hal yang baik, dari limpahan agung kebaikanmu, curahkan atas kami semua, segalanya mungkin bagimu. Karena kau yang kandung Kristus yang sangat kuat dalam Kuasa, kau yang diberkati Allah.`),
 SEK,
 U(`Dengan sakit amat berat dan dengan nafsu yang amat gelap, ku diuji ya Perawan. Datang dan tolonglah aku, karena aku tahu kau sungguh tak pernah gagal, harta kesembuhan tanpa akhir, satu-satunya yang tanpa cacat.`),
 R(`Lepaskanlah aku!`),
 U(`Semua para hamba dari marabahaya, Theotokos. Setelah Allah ku lari padamu, sebagai perteduhan dan perlindungan, sebagai tembok yang tak tergoyahkan dan penjagaan kami.`),
 R(`Tengoklah kami!`),
 U(`Dalam perkenanan hatimu, Theotokos terpuji. Tengoklah sakit beratku! yang amat sakit dalam dagingku dan sembuhkan muasal derita sakit jiwaku.`),
 ...litaniSingkat()
]},
{judul:'Kidung Kathisma (Irama 2)', blok:[
 U(`Doa bersemangat dan tembok tak tergoyahkan. Sumber belas kasih dan perlindungan segenap manusia. Bersemangat ku berseru kepadamu, Theotokos Ibu kami, datanglah, dan dari semua bahaya, sekarang lepaskan kami, satu-satunya pelindung yang bergegas kepada kami.`)
]},
{judul:'Syair 4', blok:[
 {peran:'Irmos', teks:`Ya Tuhan, ku telah dengar misteri keselamatan-Mu yang ajaib. Ku telah renungkan segenap karya-Mu dan ku telah muliakan keilahian-Mu yang agung.`},
 REF,
 U(`Teduhkan nafsu tergelap. Tenangkan laut kesalahan dalam damaimu yang besar. Kaulah kandung Tuhan yang membimbing, dan kau mempelai-Nya Allah yang terberkati.`),
 REF,
 U(`Kedalaman kasih-Mu, karuniakanku, sebagai yang memohon kepadamu, kaulah yang telah kandung Yang Welas Asih, Juruselamat manusia yang memujimu.`),
 KEM,
 U(`Kami bersyukur atas segala karunia yang diberi olehmu, ya Yang Tanpa Cacat Cela dan padamu teruntuk pujian. Mengerti kau sebagai Bunda Allah.`),
 SEK,
 U(`Sebagai harapan dan dasar, dan tembok keselamatan kami yang tak tergoyahkan, kami memilikimu, ya Yang Terpuji, dari kesesakan, kau lepaskan kami.`)
]},
{judul:'Syair 5', blok:[
 {peran:'Irmos', teks:`Tuhan terangi kami dengan jalan-Mu, yang dapat menuntun hidup kami, dan dengan lengan-Mu yang sangat berkuasa beri kami damai-Mu, ya engkau sobat segenap orang.`},
 REF,
 U(`Lepaskan kami semua dari bahaya, Theotokos termurni, karena kau kandung Pelepas Kekal. Kau kandung Sang Damai yang melampaui segala akal.`),
 KEM,
 U(`Hamburkan awan kedosaanku, ya Mempelai-Nya Allah, dengan gemilang kemuliaanmu. Karena kau telah lahirkan Sang Terang Ilahi yang Prakekal.`),
 SEK,
 U(`Sembuhkan aku, dari sakit sebab nafsu, ya Yang Murni. Layakkanku bagi pemeliharaanmu dan berikan kesehatan melalui syafaat dan doa-doamu.`)
]},
{judul:'Syair 6', blok:[
 {peran:'Irmos', teks:`Permohonanku aku curahkan kepada Tuhan dan pada-Nya kuakui segenap dukaku. Karena banyak bala penuhi hidupku kini mendekati bak Yunus kumohon Engkau, ya Allah lepaskanku kini dari kebinasaan.`},
 REF,
 U(`Dari maut dan kelapukan Dia selamatkan kodratku yang dikuasai maut dan lapuk. Sebab pada maut Dia sendiri telah serahkan diri. Karenanya, ya Perawan, bermohonlah pada-Nya. Allahmu dan Anakmu, dari kejahatan lawan lepaskanlah aku.`),
 REF,
 U(`Ku tahu kau sebagai pelindung hidupku. Perteduhan dan perlindungan kokoh, ya Perawan. Buyarkan keriapan pencobaanku yang banyak, paksa bubar serangan Iblis atasku. Kumohon padamu tanpa henti dari kerusakan nafsu lepaskan kami.`),
 KEM,
 U(`Kami miliki kau sebagai tembok pengungsian dan keselamatan sempurna jiwaku. Kau penolong dalam sesak, ya Ibu, dan dalam terangmu, kami bersukaria kekal. Ya Ibu, kini juga dari hawa nafsu dan bahaya lepaskan aku.`),
 SEK,
 U(`Kini ku berbaring atas ranjang kelemahan dan tiada kesembuhan pun bagi tubuhku, kecuali kau yang telah lahirkan Juruselamat. Allah Penyembuh segala kelemahan. Dari kebaikanmu, kumohon dari kerusakan penyakit bangkitkan aku.`),
 U(`Lepaskan kami, para hamba dari bahaya, ya Theotokos. Setelah Allah, kami lari padamu. Bagi pertolongan dan perlindungan sebagai tembok tak tergoyahkan dan penjagaan kami.`),
 U(`Sang Tanpa Cacat yang oleh satu kata bawa pada kami Sabda Kekal. Di akhir zaman secara tak terkirakan. Mohonkan kini pada-Nya sebagai pemilik perkenan keibuan.`),
 ...litaniSingkat()
]},
{judul:'Kontakion (Irama 2)', blok:[
 U(`Perlindungan umat Kristen yang tak memalukan. Pensyafaat pada Salib Kudus yang tak tergoyahkan. Jangan tolak tangisan doa orang-orang dalam dosa. Malah datanglah, sebab kau baik, bawakan bantuanmu yang baik kepada kami yang berseru dalam iman padamu. Cepatlah memohon, segeralah mendoakan, sebagai perlindungan segenap waktu, Theotokos bagi yang menghormatimu.`)
]},
{judul:'Antifon 1 dan Anabatmi (Irama 4)', blok:[
 U(`Dari masa mudaku banyak nafsu menyerangku, tetapi Engkau Ya Juruselamat, tolong dan selamatkan aku. (2x)\nBiarlah pembenci Sion malu di hadapan Tuhan, karena kau 'kan layu seperti rumput. (2x)`),
 KEM,
 U(`Oleh Roh Kudus setiap jiwa hidup dan dibangkitkan oleh pengudusan dan digemilangkan oleh Tritunggal Esa secara mistika.`),
 SEK,
 U(`Aliran rahmat mengalir oleh Roh Suci, mengairi semua ciptaan, berikan hidup atasnya.`)
]},
{judul:'Prokimenon', blok:[
 R(`Presbiter masuk ke Ruang Maha Kudus dan mengenakan Phelonion.`),
 P(`Aku akan mengingat nama-Mu yang Kudus dari keturunan sampai keturunan.`),
 U(`Dengarlah hai Sang Puteri dan lihatlah serta sendengkanlah telingamu, dan lupakan umatmu dan rumah ayahmu, dan Sang Raja akan berkenan akan kecantikanmu.`),
 P(`Aku akan mengingat nama-Mu yang kudus dari keturunan sampai keturunan.`),
 U(`Dengarlah hai Sang Puteri dan lihatlah serta sendengkanlah telingamu, dan lupakan umatmu dan rumah ayahmu, dan Sang Raja akan berkenan akan kecantikanmu.`)
]},
{judul:'Pembacaan Injil (Lukas 1:39-56)', blok:[
 P(`Marilah kita berdoa kepada Tuhan, Allah kita, agar kita boleh mendengarkan Injil Suci.`),
 TK3,
 P(`Hikmat! Tegak bangkitlah! Mari kita mendengarkan Injil Suci. Damai bagi semua!`),
 U(`Dan bagi rohmu juga.`),
 P(`Pembacaan diambil dari Injil Suci menurut Lukas 1:39-56. Mari kita memperhatikan.`),
 U(`Kemuliaan bagi-Mu, ya Tuhan, kemuliaan bagi-Mu.`),
 P(`Beberapa waktu kemudian berangkatlah Maria dan langsung berjalan ke pegunungan menuju sebuah kota di Yehuda. Di situ ia masuk ke rumah Zakharia dan memberi salam kepada Elisabet. Dan ketika Elisabet mendengar salam Maria, melonjaklah anak yang di dalam rahimnya dan Elisabetpun penuh dengan Roh Kudus, lalu berseru dengan suara nyaring: "Diberkatilah engkau di antara semua perempuan dan diberkatilah buah rahimmu. Siapakah aku ini sampai ibu Tuhanku datang mengunjungi aku? Sebab sesungguhnya, ketika salammu sampai kepada telingaku, anak yang di dalam rahimku melonjak kegirangan. Dan berbahagialah ia, yang telah percaya, sebab apa yang dikatakan kepadanya dari Tuhan, akan terlaksana."\nLalu kata Maria: "Jiwaku memuliakan Tuhan, dan hatiku bergembira karena Allah, Juruselamatku, sebab Ia telah memperhatikan kerendahan hamba-Nya. Sesungguhnya, mulai dari sekarang segala keturunan akan menyebut aku berbahagia, karena Yang Mahakuasa telah melakukan perbuatan-perbuatan besar kepadaku dan nama-Nya adalah kudus. Dan rahmat-Nya turun-temurun atas orang yang takut akan Dia. Ia memperlihatkan kuasa-Nya dengan perbuatan tangan-Nya dan menceraiberaikan orang-orang yang congkak hatinya; Ia menurunkan orang-orang yang berkuasa dari takhtanya dan meninggikan orang-orang yang rendah; Ia melimpahkan segala yang baik kepada orang yang lapar, dan menyuruh orang yang kaya pergi dengan tangan hampa; Ia menolong Israel, hamba-Nya, karena Ia mengingat rahmat-Nya, seperti yang dijanjikan-Nya kepada nenek moyang kita, kepada Abraham dan keturunannya untuk selama-lamanya."\nDan Maria tinggal kira-kira tiga bulan lamanya bersama dengan Elisabet, lalu pulang kembali ke rumahnya.`),
 U(`Kemuliaan bagi-Mu, ya Tuhan, kemuliaan bagi-Mu.`)
]},
{judul:'Irama 2', blok:[
 KEM,
 U(`Bapa, Firman, serta Roh, Tritunggal Maha Esa, basuhlah banyaknya pelanggaran pribadiku.`),
 SEK,
 U(`Oleh syafaat dari Sang Theotokos, ya Engkau Yang Maha Pengasih, basuhlah banyaknya pelanggaran pribadiku.`),
 U(`Kasihanilah kami, ya Allah, menurut melimpahnya belas kasihan-Mu, hapuskanlah pelanggaran-pelanggaranku.`)
]},
{judul:'Plagal Irama 2 dan Theotokia', blok:[
 U(`Jangan taruh aku di tangan penjagaan manusia, ya Ibu Tersuci, tetapi terima kini doa pemohonmu. Derita kuasaiku dan aku tak mampu menghadapi dan tahankan panah roh jahat. Perteduhan tak punya, pun tempat lari, sia-sialah aku, ya Ibu manusia. Perlindungan harapan kaum beriman, jangan tolak permohonan padamu. Lakukan hal yang berguna bagiku.`),
 R(`Theotokia:`),
 U(`Tak seorang pun yang mengungsi padamu ditolak darimu, malu, dan hampa. Ya Perawan Murni Theotokos. Namun orang yang meminta perkenanan, maka karunia diterima darimu bagi kegunaan pemohonnya.`),
 U(`Pemulihan orang tertekan, kau kesembuhan orang sakit, Theotokos Sang Perawan, selamatkan umat-Nya dan kotamu. Engkau damai bagi yang bingung, keteduhan bagi yang terguncang, satu-satunya pelindung kaum beriman.`)
]},
{judul:'Syafaat', blok:[
 P(`Ya Allah, selamatkanlah umat-Mu dan berkatilah warisan milik-Mu. Tengoklah umat-Mu dengan belas kasihan dan welas asih. Tinggikan kaum Orthodox kepada kemuliaan dan hujani kami dengan welas asih-Mu yang melimpah.\nMelalui permohonan dari Ibu kami yang amat murni.\nMelalui kuasa salib yang mulia dan memberi hidup.\nMelalui perlindungan para kuasa sorgawi yang tak berjasad jasmani yang terhormat.\nPermohonan dari para nabi yang terhormat dan mulia Yohanes Pembaptis.\nPermohonan dari para rasul yang mulia dan ternama.\nPermohonan dari para bapa suci, para episkop dan Guru Jagad Agung Basilius Agung, Gregorius pakar theologi dan Yohanes Krisostomos, Athanasios dan Kyrillos dan Yohanes Pengasih, para Patriakh dari Alexandria; Nikolas dari Myra, Spyridon episkop dari Trymitus, sang Pelaku Mujizat.\nPermohonan dari martir suci yang agung dan mulia Jurjis sang Pemenang, Demetrius sang Alir Narwastu, Theodorus dari Tyrus, Theodoros sang Panglima.\nPermohonan dari para martir kudus, mulia, dan unggul.\nPermohonan dari bapa yang saleh dan pengemban Allah.\nPermohonan dari Janasuci... (nama gereja).\nPermohonan dari datuk moyang Sang Kristus yang suci dan saleh, kakek Yoakim dan nenek Hana.\nPermohonan dari Janasuci... yang namanya kita peringati hari ini, dan permohonan dari segenap orang suci, kami memohon kepada-Mu, ya Tuhan. Engkau yang satu-satunya Maha berbelaskasihan, dengarkanlah doa-doa kami orang-orang berdosa ini dan kasihanilah.`),
 U(`Tuhan kasihanilah. (12x)`),
 P(`Oleh belas kasihan dan pengasihan dan kasih dari Anak Tunggal-Mu, yang dengan-Nya Engkau itu dipuji, bersama dengan Roh-Mu yang Mahakudus dan Maha Memberi Hidup, sekarang dan selalu, serta sepanjang segala abad.`),
 U(`Amin.`),
 R(`Presbiter pindah berdiri di depan Ikon Theotokos atau di tengah Solea dengan menghadap pada ikon Theotokos di Ikonostasis.`)
]},
{judul:'Syair 7', blok:[
 {peran:'Irmos', teks:`Suatu saat dari Yudea keluarlah para pemuda tertawan di Babilon. Mereka menginjak-injak nyala api, sementara mengidungkan dalam iman kepada Sang Tritunggal. Ya Allah dari leluhur kami, Terberkatilah Kau Allahku.`},
 REF,
 U(`Sebagaimana yang kau kehendaki, ya Juruselamat, tuk berikan keselamatan kami melalui rencana-Mu di dalam Rahim Sang Dara. Kau tunjukkan pada segenap umat, bahwa dia adalah penjaga kami sendiri. Ya Allah dari leluhur kami, Terberkatilah Kau Allahku.`),
 REF,
 U(`Pencurah belas kasihan yang kau kandung ya Bunda Yang Murni, mohonkan demi kami. Dari dosa lepaskan kami, pula dari kenajisan jiwa. Kami yang berseru dengan amat setia. Ya Allah dari leluhur kami, Terberkatilah Kau Allahku.`),
 KEM,
 U(`Harta keselamatan dan sumber ketaklapukanlah Dia yang mengandung Engkau, Menara Kekokohan. Bagi mereka yang berseru, dia dinyatakan. Ya Allah dari leluhur kami, Terberkatilah Kau Allahku.`),
 SEK,
 U(`Kelemahan jasmaniah dan kesakitan jiwa, Sang Pelahir Ilahi. Yang lari 'tuk mengungsi pada kerudungmu, layakkan bagi keselamatan Ilahi, karena Juruselamat Kristus lahir darimu.`)
]},
{judul:'Syair 8', blok:[
 {peran:'Irmos', teks:`Sang Maharaja dari sorga yang dikidungkan bala tantara Malaikat, pujilah, tinggikanlah sepanjang segala abad.`},
 REF,
 U(`Mereka yang memohon pertolongan dari engkau, jangan abaikan, ya Sang Dara. Mereka kidungkan dan tinggikanmu sepanjang segala abad.`),
 REF,
 U(`Kesembuhan yang melimpah, curahkanlah atas Kaum Beriman yang kidungkanmu, ya Perawan, dan yang meninggikan mujizat kandunganmu.`),
 KEM,
 U(`Kelemahan dari jiwaku, kau sembuhkan. Pun sakitnya dagingku, ya Sang Dara, agar ku muliakanmu, ya Sang Penuh Rahmat.`),
 SEK,
 U(`Serangan pencobaan engkau halau, juga serbuan musuh, ya Perawan, karenanya kami puji kau sepanjang segala abad.`)
]},
{judul:'Syair 9', blok:[
 {peran:'Irmos', teks:`Terutama, kami mengakuimu sebagai pemberi kelahiran Tuhan kita, yang melaluimu diselamatkan, ya Perawan Murni. Bersama paduan suara malaikat, kami besarkan engkau.`},
 REF,
 U(`Derasnya air mataku, janganlah kau tolak, karena kau lahirkan Dia, Pengering segenap air mata dari wajah setiap orang, Kristus lahir darimu.`),
 REF,
 U(`Penuhi hatiku dengan sukacita, ya Sang Dara, karena kau telah terima kepenuhan sukacita. Ambil duka dosaku dan jadikan musnah.`),
 REF,
 U(`Perteduhan dan perlindungan, jadilah ya Perawan, serta tembok tak goyah bagi yang mengungsi padamu, kerudung pengungsian terlindung, tempat kesukaan.`),
 KEM,
 U(`Terangmu pada yang memohon, sinarkan, ya Sang Dara, dan lenyapkan keremangan dosa kami, yang dengan saleh menyebutmu Sang Theotokos.`),
 SEK,
 U(`Tertekan di tempat, direndahkan oleh kelemahan. Kumohon sembuhkan, ya Perawan, ubahkan derita sakitku jadi sehat alfiat.`)
]},
{judul:'Pedupaan Agung dan Megalynaria', blok:[
 R(`Presbiter melakukan Pedupaan Agung: ke empat sudut altar, seluruh ruang Gereja dan umat atau tempat di mana Paraklisis diadakan, sementara umat menyanyikan megalynaria berikut.`),
 U(`Sungguhlah patut dan benar memberkatimu, ya Sang Theotokos, yang selalu terberkati dan sangat termurni serta Bunda dari Allah kita. Lebih terhormat dari Kerubim, tak terbanding lebih mulianya dari para Serafim, dan tanpa cacat cela melahirkan Allah Sang Sabda, sungguh kaulah Sang Theotokos, engkau kujunjung tinggi.`),
 U(`Lebihlah tinggi dari sorga dan lebihlah cerah dari sinar cahaya surya, kau telah tebus kami dari kutuk atas kami, Ibu segenap dunia, kuhormati dalam kidung.`),
 U(`Dari limpahan dosa-dosaku, sakit di tubuhku, sakit pula di jiwaku, kuberlari padamu, engkau yang terberkati, harapan yang putus asa, tolonglah diriku.`),
 U(`Ibu dan Bunda Sang Penebus, terimalah permohonan orang yang hina dan tak layak ini, tengahi antara kami dengan Dia yang kau lahirkan: Ibu segenap dunia, mohonkan bagi kami.`),
 U(`Kini kukidungkan dengan semangat bagimu, Yang Terpuji Theotokos, dengan merdu, dengan para kudus tersuci, bersama Sang Pembaptis, mohonkan Theotokos, belas kasihan bagiku.`),
 U(`Gagulah bibir orang yang fasik yang tak mau menghormat ikonmu yang amat murni, yang disebut Pembimbing, digambar bagi kami oleh seorang Rasul: Lukas Sang Penginjil.`),
 R(`(Kidung Megalynarion Gereja dinyanyikan.)`),
 U(`Dengan para malaikat, duta Allah, dengan Bentara Sang Kristus, serta Rasul Dua Belas, Para Kudus Tersuci, serta kau Theotokos, kami cari syafaatmu, demi pelepasan kami.`),
 R(`Setelah selesai melakukan Pedupaan Agung, Presbiter kembali berdiri di depan ikon Theotokos.`)
]},
{judul:'Doa Trisagion dan Bapa Kami', blok:[
 U(`Allah Mahakudus, Sang Kuasa Mahakudus, Sang Baka Mahakudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nYa Sang Tritunggal Mahakudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Sang Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Mahasuci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami demi nama-Mu.\nTuhan kasihanilah. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus.\nBapa kami yang ada di sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di bumi seperti di dalam sorga. Berikanlah kami pada hari ini makanan kami yang secukupnya, dan ampunilah kami seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat.`),
 P(`Karena Engkaulah yang empunya Kerajaan, Kuasa, dan Kemuliaan, bagi Sang Bapa dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.`),
 R(`(Doa di atas hanya Presbiter yang mengucapkan. Bila tidak ada Presbiter, diganti:)`),
 {peran:'Pemimpin', teks:`Melalui doa-doa dari para bapa dan ibu suci, ya Tuhan Yesus Kristus, Allah sesembahan kami, kasihanilah kami dan selamatkanlah kami. Amin.`}
]},
{judul:'Troparion (Irama 6)', blok:[
 U(`Kasihanilah kami, ya Tuhan, kasihanilah kami, karena kami tak memiliki pembelaan, pun sebagai orang berdosa, kami persembahkan permohonan ini. Ya Baginda, kasihanilah kami.`),
 KEM,
 U(`Tuhan, kasihanilah kami karena pada-Mu kutaruh keyakinanku, jangan murka terhadap kami, jangan ingat kefasikan kami yang banyak. Namun tengoklah kami kini, sebagai Yang Maha Welas Asih, dan lepaskan kami dari musuh-musuh kami, karena Engkaulah Allah kami, dan kamilah umat-Mu. Kami semua karya tangan-Mu, dan atas nama-Mu kini kami menyeru.`),
 SEK,
 U(`Bukalah bagi kami gerbang welas asih, Ya Theotokos Yang Terberkati, sehingga dengan berharap padamu, kami tak akan gagal. Melaluimu kami boleh dilepaskan dari segala kesulitan, karena kaulah asal keselamatan dari umat Kristen.`)
]},
{judul:'Litani Penutup', blok:[
 R(`Mendupai Ikon Theotokos, Presbiter mengucapkan:`),
 P(`Kasihanilah kami, ya Allah menurut belas kasihan-Mu yang besar, kami berdoa kepada-Mu, dengarkanlah dan kasihanilah.`), TK3,
 P(`Lagi kami berdoa bagi episkop kami... (nama) dan... (nama) serta segenap rohaniwan dan kaum awam di dalam Kristus.`), TK3,
 P(`Lagi kami berdoa bagi belas kasihan, hidup damai sejahtera, kesehatan, keselamatan, perkunjungan, pengampunan, dan penghapusan dosa-dosa para hamba Allah, semua orang Kristen Orthodox yang hidup saleh, para anggota, para pengurus gereja, serta para dermawan dari Gereja Kudus ini.`), TK3,
 P(`Lagi kami berdoa bagi para hamba Allah... (nama orang dan kebutuhan).`), TK3,
 P(`Lagi kami berdoa bagi keamanan Gereja Kudus dan kota ini, serta bagi segenap kota dan tanah ini dari penyakit menular, kelaparan, gempa bumi, banjir, kebakaran, dan pedang dari serbuan musuh, perang saudara, dan mati mendadak; bagi belas kasihan-Nya agar Dia berbaik hati kepada kita sebagai Allah yang Mahabaik, yang mengasihi semua manusia, serta Dia boleh membalikkan serta memporakporandakan segala murka dan penyakit yang bergerak melawan kami dan melepaskan kami dari hajaran yang akan datang dan adil, serta mengasihi manusia.`), TK3,
 P(`Lagi kami berdoa agar Tuhan Allah mendengarkan suara permohonan kita orang-orang berdosa ini dan mengasihani kita.`), TK3,
 P(`Dengarkanlah kami, ya Allah, Juruselamat kami, harapan segenap ujung bumi, dan mereka yang jauh di atas samudera, dan tunjukkan belas kasihan-Mu kepada kami, ya Baginda, dan atas banyaknya dosa kami serta kasihanilah kami.`), TK3,
 P(`Karena Engkaulah Allah Yang Maha Pengasih dan mengasihi manusia, dan kepada-Mu kami sampaikan kemuliaan, kepada Sang Bapa dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.`),
 U(`Amin.`)
]},
{judul:'Pembubaran', blok:[
 R(`Presbiter pindah ke tengah-tengah Solea, dan mengucapkan:`),
 P(`Kemuliaan bagi-Mu, ya Allah, harapan kami, kemuliaan bagi-Mu.`),
 U(`Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.`),
 P(`Kiranya Sang Kristus, Allah sesembahan kita, melalui permohonan dari ibu-Nya yang amat murni dan tanpa cacat; permohonan dari para rasul-Nya yang mulia dan ternama; permohonan dari para martir kudus, mulia, dan unggul; permohonan dari Janasuci... (nama gereja); permohonan dari leluhur Sang Kristus yang benar, kakek Yoakim dan nenek Hana; permohonan dari Janasuci... (nama) yang namanya kita peringati hari ini, dan permohonan dari segenap Janasuci, mengasihi dan menyelamatkan sebagai Allah yang Maha Baik dan mengasihi manusia.`),
 U(`Amin.`),
 R(`Presbiter memberi cium hormat atau sujud pada ikon Sang Theotokos, diikuti umat berbaris satu persatu, sementara troparion dikidungkan.`)
]},
{judul:'Troparion Akhir (Irama 2)', blok:[
 U(`Semua kau lindungi, ya Yang Baik. Yang mengungsi di dalam iman kau jaga dengan tanganmu yang kuat. Aku pendosa yang lain tak punya, yang memohonkan di hadirat Allah tanpa henti saat sakit dan bahaya bagi kami yang penuh dosa oleh dosa kesalahan, ya Ibu Sang Sabda Allah Maha Tinggi, karenanya kami tersungkur dengan rendah. Dari semua kemalangan jagai para hamba dengan aman.`),
 U(`Untuk mereka yang susah, kau berikan sukacita; yang tertekan kau berikan perlindungan; yang lapar kau berikan makanan; hiburan bagi mereka yang terasing; kau berikan tongkat pada orang yang buta; berikan perkunjungan bagi yang sakit dan bagi yang kesakitan berikan perteduhan dan penghiburan; bagi yang yatim berikan pertolongan, ya Ibu Sabda Allah Mahatinggi, engkau tanpa cacat, bergegaslah selamatkan para hamba, kami memohon.`),
 R(`Irama 4:`),
 U(`Ibu, kiranya kau terima dari para hamba, dan lepaskan kami semua dari kesedihan dan kebutuhan.`),
 R(`Irama 2:`),
 U(`Limpahan harap kuletakkan di depanmu, ya Yang Terhormat. Ibu Sabda Allah Mahatinggi, jagailah kami dengan kerudungmu.`),
 R(`(Pada masa tanggal 1-14 Agustus kalender baru / 14-28 Agustus kalender lama, sebagai ganti Troparion Akhir di atas, dikidungkan Exapostilaria di bawah ini.)`)
]},
{judul:'Exapostilaria Wafatnya Sang Theotokos (Irama 3)', blok:[
 U(`Para rasul di tempat yang jauh, dikumpulkan bersama di dalam desa Getsemani, menguburkan tubuhku, dan Kau Anakku dan Allahku, terimalah roh sukmaku.`),
 U(`Kau manisnya para malaikat, sukacita untuk yang tersesak, perlindungan umat Kristen. Sang Dara Ibu-Nya Tuhan, tolong dan lepaskanku dari siksa yang kekal.`),
 U(`Aku punya kau sebagai pendoa di depan Allah Sang Pengasih, kiranya Dia tidak menanyai perbuatanku di depan para malaikat, kumohon padamu, Perawan, bergegas tolonglah aku.`),
 U(`Kau menara terhias emas, kota tembok dua belas, takhta bersinar disentuh surya, tempat duduk Sang Maha Raja. Ya Mujizat tak terterangkan, bagaimana kau susui Yang Dipertuan.`),
 P(`Melalui doa-doa dari para bapa dan ibu suci, ya Tuhan Yesus Kristus, Allah sesembahan kami, kasihanilah kami dan selamatkanlah kami.`),
 U(`Amin.`),
 R(`Diterjemahkan oleh Rm. Arkhimandrit Daniel B.D. Byantoro.`)
]}
];
})();
