/* Akathist GOI — Bagian 5: Rasul Petrus dan Paulus, Yohanes Pembaptis.
   Teks penuh sesuai PDF GOI, dipublikasikan dengan izin.
   Ejaan yang terpotong akibat pemindaian dirapikan; isi tidak diubah. */
const TEKS_AKATHIST_2 = (() => {
const U = t => ({peran:'Umat', teks:t});
const R = t => ({peran:'Rubrik', teks:t});
const P = t => ({peran:'Presbiter/Pemimpin', teks:t});
const KEM = 'Kemuliaan bagi Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.';
const MEGA = 'Sungguhlah patut dan benar, memberkatimu, ya Sang Theotokos, yang selalu terberkati dan sangat termurni serta Bunda dari Allah kita. Lebih terhormat dari Kerubim, tak terbanding lebih mulianya dari para Serafim, dan Tanpa Cacat-cela melahirkan Allah Sang Sabda, sungguh kaulah Theotokos, engkau kujunjung tinggi.';
const KI = (n, k, i, nama) => [
 {judul:'Kontakion ' + n, blok:[U(k)]},
 {judul:(nama || 'Ikos') + ' ' + n, blok:[U(i)]}
];
const TRIS = () => ({judul:'Doa Trisagion', blok:[
 U('Allah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami. (3x) (Membungkuk dan membuat tanda salib)'),
 U(KEM + ' (Tegak membuat tanda salib)'),
 U('Ya Sang Tritunggal Maha Kudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Maha Suci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami, demi nama-Mu. (Menengadahkan tangan)'),
 U('Tuhan, kasihanilah. (3x) (Sujud)'),
 U(KEM),
 U('Bapa kami, yang ada di Sorga, dikuduskanlah kiranya Nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi seperti di dalam Sorga. Berikanlah kami hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami kedalam pencobaan, tetapi lepaskanlah kami dari si jahat. (Menengadahkan tangan)'),
 P('Karena Engkau yang empunya Kerajaan dan Kuasa dan Kemuliaan, Sang Bapa, Sang Putera, dan Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.'),
 U('Tuhan, kasihanilah. (3x)'),
 U(KEM),
 P('Melalui doa-doa dari para bapa suci, ya Tuhan Yesus Kristus, Allah kami, kasihanilah kami. Amin.')
]});

/* ============ AKATHIST KEPADA RASUL PETRUS DAN PAULUS ============ */
const ppI1 = `"Berbahagialah engkau, Simon, anak Yunus!", kata Kristus, Anak Allah yang hidup, kepadamu, ya Rasul Petrus yang mulia. Bagaimana kami dapat dengan layak menyebutmu berbahagia, padahal engkau telah disebut berbahagia oleh Allah sendiri? Namun, dengan penuh keyakinan, oleh karena kasih yang mendalam, kami berseru kepadamu demikian:
Bersukacitalah, karena engkau adalah yang pertama di antara para rasul, yang mendirikan Gereja yang kudus;
Bersukacitalah, pilar dan landasan Iman Ortodoks yang perkasa!
Bersukacitalah, hai pencinta setia ajaran Kristus;
Bersukacitalah, hai kamu yang menduduki tempat pertama dalam sidang para rasul!
Bersukacitalah, hai penjaga kerajaan surga yang baik;
Bersukacitalah, hai tabib yang mulia bagi mereka yang bertobat dari dosanya!
Bersukacitalah, kamu yang menolak kesia-siaan dunia dan mencintai kehidupan rohani;
Bersukacitalah, hai kamu yang telah meninggalkan jala yang fana, dan telah menangkap ikan di seluruh dunia dengan jala yang tidak fana!
Bersukacitalah bersama Petrus, hai Paulus, karena kamu berdua bersinar seperti dua mercusuar besar;
Bersukacitalah, hai kamu yang bagaikan sepasang kuda jantan yang diikat oleh Tuhan pada kereta perang cahaya rohani-Nya!
Bersukacitalah, hai semua rasul yang kudus, yang melihat Allah, karena kamu adalah terang seluruh dunia;
Bersukacitalah, karena melalui engkau Iman yang menyelamatkan kami telah bersinar dari Kristus di setiap tempat!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`;
const ppK1 = `Tuhan yang menyatakan diri-Nya: "Akulah Gembala yang baik", berkata kepadamu, ya Petrus yang pertama ditakhtakan: "Jika engkau mengasihi Aku, gembalakanlah domba-domba-Ku." Dan Dia yang berkata: "Akulah Yesus", berkata tentang engkau, ya Rasul Paulus yang terkemuka: "Dia adalah bejana pilihan bagi-Ku, untuk membawa nama-Ku di hadapan orang-orang kafir." Dan juga kepada semua kawananmu, para rasul-Nya, Dia berkata: "Sama seperti Bapa-Ku mengutus Aku, demikian juga sekarang Aku mengutus kamu; pergilah, dan ajarlah semua bangsa".
Dan engkau, yang menerima kasih karunia seperti itu dari Gembala Agung yang baik, sebagai gembala dan guru terkemuka di seluruh dunia, dari semua kemalangan, lindungilah kami dalam padang rumput keselamatan, sehingga kami dapat berseru kepadamu: Bersukacitalah, ya Petrus yang pertama ditakhtakan dan Paulus, bersama semua rasul yang kudus!`;
const petruspaulus = [
 {judul:'Pembukaan', blok:[
  R('Gereja Orthodox Indonesia — Paroikia Js. Petrus dan Paulus. Buku memulai langsung dengan Kontakion 1; bila hendak didahului doa pembukaan, pakailah Doa Trisagion sebagaimana pada Akathist Tuhan Yesus di situs ini.'),
  R('Sepanjang Akathist umat berdiri dengan penuh hormat, kecuali yang sudah tua atau lemah.')
 ]},
 ...KI(1, ppK1, ppI1),
 ...KI(2, `Wahai guru orang-orang kafir, yang menerima jabatanmu secara ajaib dari surga, engkau percaya ketika Yesus berkata kepadamu: "Saulus, mengapa engkau menganiaya Aku Yang tidak dapat disentuh oleh ketidakpercayaan? Namun percayalah sekarang juga; karena itu, lihatlah!, berlawanan dengan semangat yang menggelapkanmu, Aku telah memilih engkau untuk menjadi saksi penghakiman-Ku di hadapan para penguasa, bangsa-bangsa dan anak-anak Israel. Dan engkau, wahai Rasul Paulus, yang dipanggil untuk melakukan hal-hal seperti itu oleh Tuhan, berseru: Haleluya!`,
`Mendengar suara dari surga, hai Saul, engkau tidak dapat melihat lagi; karena engkau telah menganiaya Dia yang Tidak Dapat Dijangkau dan menerima kebutaan matamu sebagai balasan atas semangatmu terhadap Taurat; tetapi, dituntun ke kolam, engkau memperoleh baptisan ilahi, di mana, setelah dibenamkan dengan iman, penglihatan mata jasmani dan rohanimu dipulihkan. Oleh karena itu, mengingat panggilanmu yang ajaib, kami berseru kepadamu:
Bersukacitalah, hai para rasul, yang dipanggil oleh Allah dan diutus untuk memberitakan Injil kepada semua bangsa.
Bersukacitalah, bejana terpilih yang mencurahkan kemanisan Iman Kristus kepada semua orang!
Bersukacitalah, penyaksi Cahaya ilahi yang bersinar dari atas;
Bersukacitalah, hai kamu yang, lebih dari orang lain, telah diterangi oleh kasih karunia menurut bayangan Perjanjian Lama!
Bersukacitalah, hai kamu yang di bumi pernah berbincang dengan Tuhan Yesus yang menampakkan diri kepadamu;
Bersukacitalah, hai kamu yang dengan kekuatan-Nya berani mencela orang-orang yang bersikeras dalam ketidakpercayaannya!
Bersukacitalah, engkau yang telah mencerahkan seluruh dunia dengan tulisan-tulisanmu yang bijaksana;
Bersukacitalah, kamu yang mengikuti Kristus, bekerja lebih keras daripada orang lain demi keselamatan manusia!
Bersukacitalah bersama Paulus, hai Petrus, karena engkau menaungi Gereja yang kudus, seperti dua kerubim menaungi bahtera;
Bersukacitalah, hai kalian yang berdiri di hadapan takhta Yang Mahatinggi bagaikan dua serafim!
Bersukacitalah, hai semua rasul yang kudus, karena kalian sama seperti langit yang memberitakan kemuliaan Allah;
Bersukacitalah, karena kalian adalah bintang-bintang yang memahkotai Gereja, Sang Mempelai Kristus!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(3, `Engkau sangat terkejut, ya Rasul Petrus yang kudus, ketika melihat kain kafan turun dari atas, dipenuhi dengan segala macam makhluk hidup, terlebih lagi dengan binatang-binatang yang haram, yang di dalamnya diuraikan suatu perumpamaan tentang kasih Allah bagi manusia, yang menandakan bahwa tidaklah pantas untuk menolak mereka yang dari segala bangsa berkehendak untuk percaya kepada Kristus Yesus. Dan setelah memahami misteri ini, engkau berseru kepada Allah: Haleluya!`,
`Tidak ada yang hina atau najis pernah terucap dari bibirku! Engkau berkata, ya Rasul Petrus yang terberkati. Namun, Sang Pemelihara Yang Maha Ada menjawabmu dengan suara dari surga, berkata: "Apa yang telah disucikan Allah, janganlah engkau mencela, menyebutnya najis; karena Juruselamat datang bukan untuk memanggil orang benar, melainkan orang berdosa, untuk bertobat!" Dan kami, yang mengetahui apa yang diwahyukan kepadamu, berseru:
Bersukacitalah, hai rasul, yang dengan penuh belas kasihan membuka kerajaan surga;
Bersukacitalah, ya engkau yang tidak hanya peduli pada manusia, melainkan juga permasalahan semua bangsa!
Bersukacitalah, ya engkau yang dengan kasih menutupi banyaknya dosa kami;
Bersukacitalah, ya engkau yang menyempurnakan pertobatan kami yang kurang dengan belas kasihan!
Bersukacitalah, ya penolong yang cepat bagi mereka yang berseru kepadamu di tengah-tengah kesusahan rohani;
Bersukacitalah, ya engkau yang dengan syafaatmu membangkitkan mereka yang mati jasmani dan rohani!
Bersukacitalah, ya engkau yang menguatkan orang-orang beriman yang mendengarkan pemberitaanmu dengan Roh Kudus;
Bersukacitalah, ya engkau yang melukai orang-orang yang tidak percaya dengan pemberitaanmu seperti dengan anak panah!
Bersukacitalah bersama Petrus, ya Paulus, karena kalian bagaikan dua mata Gereja, yang dianugerahi penglihatan ilahi;
Bersukacitalah, para pemandu yang selalu waspada mengawasi Israel baru!
Bersukacitalah, ya semua rasul yang kudus, karena kalian seperti penjaga di atas tembok Yerusalem;
Bersukacitalah, ya para pelatih kami, yang berjaga-jaga atas jiwa-jiwa orang Kristen!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(4, `Kepada orang-orang Yahudi yang tinggal di Damaskus, engkau mulai berkhotbah, ya Rasul Paulus, yang diterangi oleh Allah, agar mereka percaya kepada Kristus Yesus, Anak Allah; dan mereka heran bagaimana seseorang yang sebelumnya telah menganiaya mereka yang percaya kepada nama Kristus — Oh, ajaib! — dirinya sendiri telah berubah menjadi seorang percaya! Oleh karena itu, mereka berunding bersama untuk membunuhmu; tetapi mengetahui niat mereka dan kekerasan hati mereka, engkau meninggalkan mereka dalam kebutaan ketidakpercayaan mereka dan, diturunkan dari tembok dalam keranjang oleh orang-orang beriman, engkau berseru kepada Allah: Haleluya!`,
`Dengan penuh semangat, ya Paulus yang kudus, engkau berkhotbah untuk menjauhkan diri dari ketentuan-ketentuan hukum lama dan sunat serta untuk segera menuju ke sumber baptisan ilahi, dengan mewartakan hal ini bukan hanya kepada orang-orang Yahudi, tetapi juga kepada orang-orang kafir yang engkau adalah guru yang paling mengasihi mereka. Oleh karena itu, kami berseru kepadamu demikian:
Bersukacitalah, pengkhotbah yang diutus Allah untuk mengumumkan pertobatan kepada orang-orang berdosa;
Bersukacitalah, hai guru kesalehan dengan suara yang menggelegar, dan pencela kefasikan!
Bersukacitalah, hai kamu yang penuh belas kasihan yang mengundang mereka di antara bangsa-bangsa kafir yang tersesat, namun bergegaslah kepada Iman Kristus;
Bersukacitalah, pemandu sejati menuju jalan yang lurus!
Bersukacitalah, hai kapal yang menjaga umat beriman agar tidak tenggelam dalam dosa;
Bersukacitalah, hai juru mudi yang menuntun kami ke pelabuhan yang menyenangkan hati Allah!
Bersukacitalah, hai penghibur yang cepat bersyafaat bagi mereka yang berduka;
Bersukacitalah, tabib yang tidak menerima imbalan apa pun atas kesembuhan penyakit jiwa dan raga!
Bersukacitalah bersama Paulus, hai Petrus, karena kalian bagaikan dua sayap yang diberikan kepada Gereja oleh Kristus, Sang Rajawali yang agung;
Bersukacitalah, karena kalian seperti dua sayap yang diberikan kepada burung merpati, oleh Roh Kudus!
Bersukacitalah, hai semua rasul yang kudus, yang seperti burung-burung merpati, dan yang karena pengharapan diperlengkapi dengan sayap seperti burung nasar;
Bersukacitalah, karena di mana Kristus hadir dalam jasad, di sanalah kalian berkumpul!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(5, `Berkeringat dari jerih payahmu di dunia dan mencukupi kebutuhan dirimu dengan menjala ikan, ya Rasul Petrus yang kudus, engkau dipanggil menjadi seorang rasul dan percaya kepada Kristus yang memberi makan dengan berlimpah, yang memberi makan seribu orang dengan lima roti; dan engkau mengikuti Dia, bekerja keras untuk makanan yang tidak dapat binasa, tetapi yang bertahan sampai kepada hidup yang kekal; dan engkau berseru kepada-Nya sebagai Tuhan: Haleluya!`,
`Dilarang oleh para imam kepala dan tua-tua orang Yahudi untuk mengajarkan nama Tuhan Yesus, hai Rasul Petrus yang terberkati, dengan mempersenjatai dirimu dengan iman yang teguh, engkau menjawab: "Kita harus lebih taat kepada Allah daripada kepada manusia!" Dan setelah menanggung hukuman penjara dan cambukan karena hal ini, engkau meninggalkan sidang pengadilan, dengan gembira karena engkau telah dianggap layak untuk menderita penghinaan demi nama Tuhan. Oleh karena itu, kami juga menyampaikan seruan sukacita kepadamu, dengan mengatakan:
Bersukacitalah, hai engkau yang telah mempermalukan majelis orang Yahudi dengan tulisan-tulisan para nabi tentang Kristus;
Bersukacitalah, hai engkau yang telah menghancurkan gertakan palsu orang Farisi dan Saduki seperti jaring laba-laba!
Bersukacitalah, hai engkau yang telah melakukan banyak mujizat melalui kasih karunia Roh Kudus;
Bersukacitalah, engkau yang memberikan penglihatan kepada yang buta dan kemampuan berjalan kepada yang lumpuh!
Bersukacitalah, engkau yang dengan bayanganmu telah membangkitkan orang sakit dari tempat tidur mereka yang penuh penderitaan;
Bersukacitalah, hai engkau yang telah menyembuhkan orang yang menderita karena banyaknya roh jahat!
Bersukacitalah, hai engkau yang memanggil para nelayan untuk menangkap ikan yang menakjubkan;
Bersukacitalah, hai kamu yang menarik orang-orang yang tidak percaya kepada iman, seolah-olah mereka adalah ikan yang tidak bersuara!
Bersukacitalah bersama Petrus, hai Paulus, karena kalian bagaikan dua buah dada Gereja, Mempelai Kristus, Ibu kita;
Bersukacitalah, karena kalian seperti dua buah anggur sang suara, yang menyegarkan dan menggembirakan kami!
Bersukacitalah, hai semua rasul yang kudus, karena engkau adalah ranting-ranting Kristus, pokok anggur yang benar.
Bersukacitalah, karena engkau adalah penggarap kebun anggur Kristus yang baik!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(6, `Seorang Israel dari suku Benyamin, seorang Farisi menurut hukum Taurat, seorang penganiaya Gereja Allah dengan semangatmu, engkau menyebut dirimu, ya Rasul Paulus yang kudus, tidak menyembunyikan amarahmu yang dahulu terhadap mereka yang percaya kepada Kristus Yesus; tetapi sebagaimana engkau sangat menganiaya Gereja Allah dan berusaha menghancurkannya, demikian pula sekarang, setelah dihiasi dengan kemuliaan olehmu, dan diteguhkan dalam kekuatan oleh ajaran-ajaranmu yang merdu, Gereja berseru kepada Allah: Haleluya!`,
`Siapakah yang akan memisahkan kita dari kasih Allah? Penindasan, atau kesusahan, atau penganiayaan, atau hal-hal semacam itu? Engkau berkata, ya Rasul Paulus, pengkhotbah Firman yang dikasihi Allah, yang membawa semua orang kepada kasih Kristus. Mereka yang sungguh-sungguh percaya kepada-Nya, agar dengan keberanian dan ucapan syukur kita dapat menanggung penindasan demi Allah. Karena itu, kami dengan penuh kasih menyerukan kepadamu hal-hal ini:
Bersukacitalah, hai kamu yang dahulu seorang fanatik akan hukum Taurat bernama Saul;
Bersukacitalah, hai pencinta Kristus, yang bernama Paulus, yang telah disempurnakan dalam kasih karunia!
Bersukacitalah, hai terang pengetahuan ilahi, yang menerangi mereka yang berada dalam kegelapan ketidakpercayaan;
Bersukacitalah, bintang yang menuntun mereka yang mendekam di kedalaman kejahatan!
Bersukacitalah, engkau yang mempertunangkan jiwa-jiwa umat beriman kepada Kristus dan memanggil mereka ke kamar pengantin surgawi;
Bersukacitalah, engkau yang telah menanggung banyak kesengsaraan, dan telah membuat orang lain juga tabah menanggungnya!
Bersukacitalah, hai engkau yang ke dalam tangannya Allah telah menaruh kekuatan-kekuatan besar;
Bersukacitalah, engkau yang saputangannya yang basah oleh keringat telah menyembuhkan orang sakit!
Bersukacitalah bersama Paulus, hai Petrus, karena kamu bagaikan dua pilar yang menopang Gereja Salomo surgawi;
Bersukacitalah, hai kamu yang seperti dua bunga bakung pada tiang-tiangnya, yang menghiasi tempat kudus Allah!
Bersukacitalah, hai semua rasul yang kudus, karena seperti bunga, kalian menyebarkan keharuman ke seluruh dunia;
Bersukacitalah, hai kamu yang dengan keharumanmu mengusir bau busuk segala kejahatan!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(7, `Setibanya di Lida, Rasul Petrus yang terberkati, engkau membuat orang-orang di sana tercengang ketika engkau membangkitkan Eneas, yang telah terbaring di tempat tidur karena lumpuh selama delapan tahun, dan membuatnya berjalan; di Yope engkau juga menghidupkan kembali Tabita yang sudah mati melalui permohonanmu; dan, setelah dipanggil ke Kaisarea, engkau memberi pencerahan dengan baptisan ilahi kepada Kornelius, perwira itu, beserta semua orang di rumahnya. Karena itu, kami semua dengan satu jiwa segera berseru kepada Allah: Haleluya!`,
`Simon Magus berpikir untuk memperoleh rahmat Roh Kudus dengan perak; tetapi engkau, ya Rasul Petrus yang terberkati, telah menghukumnya untuk mewarisi kutukan dengan peraknya dan dengan tegas melarang praktik simoni yang tamak dan pencurian benda-benda suci. Oleh karena itu, kami berseru kepadamu demikian:
Bersukacitalah, engkau yang memperkaya Gereja Kristus dengan kasih karunia Roh;
Bersukacitalah, hai engkau yang melarang penerimaan imbalan atas hal-hal kudus di Gereja!
Bersukacitalah, engkau yang telah memotong ketamakan, sebagai akar segala kejahatan, melalui kasih karunia Roh;
Bersukacitalah, hai engkau yang telah mengusir ketamakan demi kekudusan sebagai bentuk penyembahan berhala!
Bersukacitalah, hai engkau yang telah menjalani hidup yang keras demi Kristus;
Bersukacitalah, hai engkau yang telah memenuhi perintah Kristus dengan baik: "Kamu tidak dapat mengabdi kepada Allah dan kepada Mamon!"
Bersukacitalah, hai engkau yang telah menghukum keras penistaan Ananias dengan kematian;
Bersukacitalah, hai engkau yang juga telah menyerahkan Safira, yang bersalah karena dosa itu, ke hukuman yang sama!
Bersukacitalah bersama Petrus, hai Paulus, karena engkau seperti dua pohon zaitun yang mencurahkan belas kasihan;
Bersukacitalah, karena engkau seperti dua pelita yang memancarkan hikmat!
Bersukacitalah, hai semua rasul yang kudus, seperti tunas pohon zaitun yang lembut;
Bersukacitalah, karena engkau sekalian seperti pohon zaitun yang subur dalam rumah Allah!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(8, `Setelah mencapai surga ketiga karena kekudusan tubuh dan jiwamu dan diperkaya dengan berkat-berkat yang tak terlukiskan, engkau turun dari sana, ya Rasul Paulus yang diberkati secara ilahi, dan telah mengejutkan semua orang, memenuhi orang-orang Yahudi dan orang-orang kafir yang percaya kepada Kristus dengan ajaran-ajaranmu tentang pengetahuan akan Allah. Dan bersama-sama dengan mereka, kami semua, umat beriman, yang memiliki bagian dari ajaran surgawimu, berseru kepada Allah: Haleluya!`,
`Sebagai contoh bagi umat beriman, engkau dengan gembira menanggung banyak pukulan, cambukan, dan pelemparan batu pada tubuhmu demi Yesus yang manis, hai Rasul Paulus, yang dipanggil oleh Allah, dengan jelas menunjukkan bahwa engkau adalah bagian dari mereka yang percaya kepada Kristus Yesus untuk menjalani segala macam kesengsaraan dengan penuh syukur, demi Dia. Oleh karena itu, kami juga berseru kepadamu, dengan menggunakan seruan-seruan seperti ini:
Bersukacitalah, hai engkau yang dengan sukacita menanggung luka-luka Tuhan pada tubuhmu;
Bersukacitalah, engkau yang teguh jiwa dan raganya, yang dengan gagah berani menanggung segala macam kesengsaraan!
Bersukacitalah, hai pengaku iman Kristus yang tak terkalahkan di hadapan bangsa-bangsa dan para penguasanya;
Bersukacitalah, hai guru yang tak terkalahkan di hadapan guru-guru hukum Israel!
Bersukacitalah, bintang cemerlang yang bersinar dari langit ketiga;
Bersukacitalah, hai cabang yang sangat subur yang bertunas dari surga, penuh dengan makanan rohani!
Bersukacitalah, engkau yang dengan ajaranmu telah menerangi seluruh bumi seperti cahaya yang tak pernah pudar;
Bersukacitalah, engkau yang telah memberi makan orang-orang beriman di seluruh dunia dengan hasil jerih payahmu bagaikan buah-buah yang amat lezat!
Bersukacitalah bersama Paulus, hai Petrus, karena engkau seperti dua pohon di tengah taman Gereja;
Bersukacitalah, hai engkau yang menghasilkan buah kehidupan dan pengertian yang baik!
Bersukacitalah, hai semua rasul yang kudus, yang bagaikan pohon korma dan pohon aras yang tak ada bandingannya;
Bersukacitalah, engkau yang telah dipindahkan ke surga sebagai taman Bapa surgawi!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(9, `Engkau memiliki perhatian yang menyeluruh bagi semua orang yang datang kepada Iman Kristus, ya Rasul Petrus yang terberkati, agar hati dan jiwa mereka menjadi satu. Oleh karena itu, engkau mengangkat seorang diaken, Stefanus yang suci, dan enam diaken lainnya untuk memenuhi kebutuhan mereka; dan engkau sendiri, bersama dengan para rasul lainnya, mengabdikan diri untuk berdoa dan memberitakan Sabda, mengajar semua umat beriman, yang berseru dengan satu pikiran kepada Allah: Haleluya!`,
`Berkobar dengan semangat untuk Tuhanmu, engkau telah memotong telinga Malchus, karena ia tampak bagimu sebagai orang yang tidak mau mengindahkan tulisan para nabi mengenai Yesus Kristus. Namun, setelah ditegur karena keberanian seperti itu oleh Gurumu, ya Rasul Petrus yang terberkati, engkau dengan penuh syukur menerima teguran-Nya dan semua akibat yang bertentangan dengannya. Oleh karena itu, mengingat semangatmu, kami berseru keras kepadamu:
Bersukacitalah, hai engkau yang telah melampaui murid-murid lainnya dalam semangatmu untuk Kristus;
Bersukacitalah, pembawa pedang Kristus yang gagah berani di taman!
Bersukacitalah, hai engkau yang mengikuti Kristus, yang sedang dibawa menuju penderitaan-Nya, bahkan ke rumah Kayafas;
Bersukacitalah, hai engkau yang telah dipersiapkan untuk penjara dan kematian demi Tuhanmu!
Bersukacitalah, engkau yang dengan ratapan pahit telah menyembuhkan kelemahanmu dalam menyangkal Gurumu;
Bersukacitalah, hai engkau yang setelah kebangkitan Tuhan dipanggil kembali ke martabatmu yang dulu!
Bersukacitalah, engkau yang telah memberikan contoh pertobatan bagi kami semua yang berdosa;
Bersukacitalah, engkau yang telah bersumpah untuk mengampuni kelemahan orang yang bertobat berkali-kali!
Bersukacitalah bersama Petrus, hai Paulus, karena kalian seperti loh-loh hukum Tuhan;
Bersukacitalah, para guru cinta kasih kepada Tuhan dan sesama!
Bersukacitalah, hai semua rasul yang kudus, yang telah melakukan dengan sempurna segala perintah Tuhan;
Bersukacitalah, engkau yang meninggalkan segalanya dan mengikuti Kristus, dan menemukan segalanya di dalam Dia!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(10, `Kesaksian besar telah engkau hasilkan dari perkataan para nabi tentang Kristus di hadapan para pemimpin orang Yahudi, dan di hadapan Jaksa Festus dan Raja Agripa, hai Rasul Paulus, yang dipanggil oleh Allah, dan semuanya sama sekali diabaikan; karena banyak orang Yahudi mengutip buku-buku kepadamu dalam kegilaan mereka, dan engkau dijawab oleh Festus dan Agripa dengan salah, dan dihukum untuk dikirim ke Roma. Namun, menanggung segala sesuatu dengan ucapan syukur, engkau berseru bersama orang-orang beriman kepada Allah: Haleluya!`,
`Wahai Rasul Paulus, yang dituntun untuk mewartakan Tritunggal yang menciptakan kehidupan di surga ketiga, bejana yang paling terpilih dari misteri-misteri agung Allah: dengan mewartakan kabar baik di hadapan orang-orang kafir, para hakim dan penguasa, engkau telah menjanjikan keselamatan kepada mereka yang ingin percaya kepada Kristus Yesus dan menerima baptisan suci dalam nama Tritunggal. Karena itu, kami semua umat beriman, yang memiliki harapan baik mengenai keselamatan itu, berseru kepadamu:
Bersukacitalah, hai guru mistika yang memiliki pemahaman agung akan wahyu Tuhan;
Bersukacitalah, pengaku iman akan satu Allah dalam tiga Pribadi!
Bersukacitalah, hai engkau yang telah mewartakan Kristus sebagai satu-satunya Dasar umat beriman;
Bersukacitalah, engkau yang telah membuat semua orang saleh teguh dalam pengakuan itu!
Bersukacitalah, hai engkau yang telah menanggung celaan hebat dari Festus, si orang yang tidak percaya;
Bersukacitalah, hai engkau yang mengucapkan kata-kata kebenaran dan kemurnian di hadapannya!
Bersukacitalah, hai engkau yang telah menceritakan dengan jelas penglihatan surgawimu kepada Raja Agripa;
Bersukacitalah, engkau yang dengan jelas mengecam kesalahannya yang tidak sesuai dengan Iman Kristus!
Bersukacitalah, hai Paulus, dan bersukacitalah bersama Petrus, karena engkau seperti dua terompet perak Musa;
Bersukacitalah, engkau yang memanggil mereka di bumi dan di bawah bumi untuk berperang melawan kejahatan!
Bersukacitalah, hai semua rasul yang kudus, yang telah menderita dengan kejam sebagai prajurit Kristus yang gagah berani;
Bersukacitalah, engkau yang telah menaklukkan kerajaan-kerajaan bumi dengan iman dan telah menerima hal-hal surgawi!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(11, `Setelah membunuh Yakobus, saudara Yohanes, Herodes juga menangkapmu, wahai Rasul Petrus yang diberkati Tuhan; dan menempatkanmu di bawah penjagaan ketat di penjara untuk menunggu eksekusi. Namun, sementara doa yang sungguh-sungguh dipanjatkan oleh Gereja untuk pembebasanmu, malaikat Tuhan melepaskan ikatanmu dan menuntunmu melalui gerbang-gerbang, yang terbuka dengan sendirinya, dan engkau mengira bahwa engkau sedang bermimpi. Namun, ketika malaikat itu pergi, engkau sadar dan benar-benar menyadari bahwa engkau telah dibebaskan; dan engkau berseru kepada Allah dengan rasa syukur: Haleluya!`,
`Apa yang telah diminta oleh Filipus: "Tuhan, tunjukkanlah Bapa kepada kami!" Engkau telah mengetahuinya, wahai Rasul Petrus yang terberkati, di Gunung Tabor, di mana, ketika melihat perubahan yang sangat mulia dari wajah Tuhan yang telah berubah rupa, engkau mendengar suara Allah Bapa berkata tentang Dia dari surga: "Inilah Anak-Ku yang Kukasihi, kepada-Nyalah Aku berkenan; dengarkanlah Dia!" Dan kami berseru kepadamu yang dianggap layak untuk menerima wahyu seperti itu:
Bersukacitalah, saksi yang terpercaya tentang transfigurasi Kristus;
Bersukacitalah, hai orang termasyhur yang mendengar suara ilahi Bapa dari surga!
Bersukacitalah, hai engkau yang telah melihat wajah Anak Allah yang bercahaya seperti matahari;
Bersukacitalah, engkau yang telah menerima naungan Roh Kudus dengan sangat mengagumkan di awan!
Bersukacitalah, engkau yang kepadanya rahasia yang paling agung diungkapkan di atas gunung;
Bersukacitalah, engkau yang kepada-Nya kemuliaan agung Tritunggal Mahakudus dinyatakan!
Bersukacitalah, hai engkau yang mendengar bahwa kepergian Kristus akan terjadi di Yerusalem;
Bersukacitalah, engkau yang mengikuti Kristus, telah merampungkan kepergianmu di kayu salib di Roma!
Bersukacitalah bersama Petrus, hai Paulus, karena kalian adalah dua gunung rohani seperti Tabor dan Hermon;
Bersukacitalah, hai engkau yang dari timur dan barat menyingkapkan tanah perjanjian di surga!
Bersukacitalah, hai semua rasul yang kudus, seperti gunung-gunung Sion;
Bersukacitalah, engkau yang membiarkan manisnya keselamatan turun atas kita!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 ...KI(12, `Kami memuji-Mu, yang sejajar dengan para kerubim, ya Rasul Paulus yang terberkati, yang diterangi oleh hikmat ilahi di surga tingkat ketiga; karena di sana engkau mendengar kata-kata yang tak terlukiskan, yang tidak boleh diucapkan manusia, dan engkau menjelajahi seluruh dunia sambil mengajar semua orang untuk percaya kepada Kristus yang tersalib, Anak Allah, dan untuk terus-menerus melantunkan kepada-Nya sebagai Allah yang benar: Haleluya!`,
`Penuh dengan wahyu agung tentang misteri ilahi, wahai bejana pilihan Yesus, Rasul Paulus yang sangat bijaksana, engkau dengan tekun memberitakan nama Allah yang telah menampakkan diri dalam daging dan menyelamatkan mereka yang percaya kepada-Nya; dan setelah mempertobatkan banyak orang kafir dan berjuang dalam pertempuran yang baik, di kota Roma engkau telah menyelesaikan perjalananmu dengan sangat mulia demi nama Tuhanmu, dan kemudian menerima mahkota kebenaran di sana. Oleh karena itu, kami berseru kepadamu demikian:
Bersukacitalah, engkau yang sangat mencintai nama Yesus, yang telah banyak menderita karena Dia;
Bersukacitalah, hai engkau yang telah memberi kesaksian kepada mereka yang di sorga, yang di bumi, dan yang di bawah bumi tentang nama-Nya!
Bersukacitalah, karena engkau telah memberi kesaksian yang baik tentang Tuhan di Yerusalem;
Bersukacitalah, engkau yang diperintahkan oleh-Nya untuk menjadi saksi juga di Roma!
Bersukacitalah, engkau yang mengecam Kaisar Nero dan mengubah istrinya menjadi penganut Iman Kristen;
Bersukacitalah, engkau yang di Roma yang sama menundukkan kepalamu di bawah pedang, dieksekusi bersama Petrus, yang disalibkan dengan kepala di bawah!
Bersukacitalah, karena ketika kepalamu yang terhormat dipenggal, air susu mengalir keluar;
Bersukacitalah, karena keajaiban besar ini menarik banyak prajurit kepada Iman!
Bersukacitalah bersama Paulus, hai Petrus, karena kamu seperti dua sungai air hidup, yang memancar dari mata air Roh Kudus;
Bersukacitalah, hai engkau yang telah ditunjukkan oleh pertemuan dua sungai yang bernama Jor dan Dan!
Bersukacitalah, hai semua rasul yang kudus, bagai aliran sungai yang menggembirakan kota Gereja Allah;
Bersukacitalah, karena kalian bagaikan aliran air manis yang memberi semua umat beriman minum dari cawan keselamatan!
Bersukacitalah, ya Petrus yang pertama ditakhtakan, dan Paulus yang kudus, bersama semua rasul yang kudus!`),
 {judul:'Kontakion 13 (diulang 3 kali)', blok:[
  U(`Wahai murid-murid Kristus yang paling mulia dan terpuji, Petrus dan Paulus, para Rasul suci yang pertama kali naik takhta dan yang sama-sama naik takhta, yang telah menerangi seluruh alam semesta dengan Iman yang suci dan akan datang bersama Kristus untuk menghakimi seluruh dunia! Martabatmu yang sebenarnya tidak ada di bumi, tetapi kemuliaan dan pujian yang diberikan di surga. Terimalah permohonan kami yang tidak layak ini, dengan syafaatmu yang layak, lindungilah kami dari semua kemalangan, dan bermohonlah kepada Kristus, Hakim yang adil, untuk berbelas kasih kepada kami pada penghakiman terakhir, agar, diselamatkan oleh perantaraanmu, kami dapat bernyanyi bagi Tuhan Juruselamat kami: Haleluya, haleluya, haleluya!`),
  R('(Ulangi Kontakion 13 di atas 3 kali, kemudian lanjutkan di bawah.)')]},
 {judul:'Ikos 1 (diulang)', blok:[
  R('Buku mencetak ulangan Ikos 1 sampai baris "kereta perang cahaya rohani-Nya"; di sini Ikos 1 diulang penuh sebagaimana di atas.'),
  U(ppI1)]},
 {judul:'Kontakion 1 (diulang)', blok:[U(ppK1)]},
 {judul:'Doa bagi Rasul Suci Petrus dan Paulus — Doa 1', blok:[
  U(`Wahai Rasul-rasul yang paling mulia, Petrus dan Paulus, yang telah menyerahkan hidup kalian bagi Kristus dan memperindah padang rumput-Nya dengan darah kalian! Dengarkanlah doa dan keluh kesah anak-anak kalian yang sekarang dipersembahkan dengan hati yang penuh penyesalan. Sebab, lihatlah! kami telah menggelapkan diri kami dengan kejahatan, dan karena alasan ini kami telah diselimuti oleh kemalangan seperti hujan; dan kami telah menjadi sangat miskin dalam minyak kehidupan yang baik, dan kami tidak dapat menangkis serigala-serigala yang rakus yang dengan berani berusaha untuk merebut warisan Allah. Wahai kalian yang perkasa! tanggunglah kelemahan-kelemahan kami dan janganlah pisahkan diri kalian dari kami dalam roh, agar kami tidak benar-benar menjauh dari kasih Allah; tetapi dengan bantuan kalian yang perkasa, belalah kami, agar Tuhan mengasihani kami semua demi doa-doa kalian, agar Dia menghancurkan tulisan tangan dosa-dosa kami yang tak terhitung banyaknya, dan agar Dia menjamin kami bersama semua orang kudus kerajaan yang diberkati dan pesta pernikahan Anak Domba-Nya, bagi-Nyalah kehormatan dan kemuliaan, ucapan syukur dan penyembahan, sampai selama-lamanya. Amin.`)]},
 {judul:'Doa 2', blok:[
  U(`Ya Petrus yang kudus, pemimpin para rasul, batu karang iman yang kokoh di atas Kristus, Batu Penjuru, melalui pengakuanmu! Berdoalah agar, tanpa tergoyahkan oleh imajinasi pikiranku dan hawa nafsu duniawi, aku juga, melalui iman, kokoh di atas Kristus yang sama ini, Batu Karang yang hidup, terpilih dan berharga; agar melalui kasih aku dapat disempurnakan sebagai bait Roh, di mana aku dapat mempersembahkan kurban rohani kepada Yesus Kristus, Allah kita.\nYa Paulus yang kudus, pemimpin para rasul, bejana Kristus yang terpilih, yang melimpah dengan kasih karunia dan kemuliaan Allah! Mohonlah kepada Sang Pencipta, yang memiliki otoritas atas ciptaan, agar Dia menjadikan aku, yang sekarang adalah bejana kebinasaan, menjadi bejana kehormatan bagi Diri-Nya, dikuduskan dan layak, siap untuk setiap pekerjaan baik, untuk selama-lamanya. Amin.`)]},
 {judul:'Doa 3', blok:[
  U(`Ya engkau yang terutama dari para rasul: Petrus, penafsir setia Iman Kristus, dan Paulus, burung layang-layang merdu dari ajaran Tuhan! Kami melihat engkau sebagai sungai yang mengalir deras yang menceritakan sabda Kristus, memancar keluar dari dada Tuhan, menyingkapkan kepada kami kedalaman sumur kebenaran yang diwahyukan secara ilahi. Kami melihat engkau sebagai pelita yang membuat segala sesuatunya jelas bagi kami dengan aliran semangat kasih ilahi dari surga. Kami memberkati engkau, karena engkau menanggung kesengsaraan dan rasa sakit untuk menabur benih ajaran ilahi, dan dengan langkah kakimu mengelilingi semua ujung bumi. Dengan penyesalan kami mohon kepadamu, hai para Rasul yang kudus: buatlah kami, dalam kebodohan kami yang berdosa, bersujud di hadapan Tuhan, Guru kami; sebabkanlah agar kepala kesombongan kami dipenggal, dan bersegeralah untuk membangkitkan kami dengan permohonanmu yang tak henti-hentinya, agar di sana, bersama paduan suara para malaikat dan para rasul, kami dapat memuliakan Bapa segala sesuatu, yang ajaib dalam orang-orang kudus-Nya, yang mengutus Tuhan kita Yesus Kristus ke dunia, dan Roh Kudus, yang pada hakikatnya adalah satu dengan Bapa dan Putera, sampai selama-lamanya. Amin.`)]},
 {judul:'Doa 4', blok:[
  U(`Ya Petrus yang kudus, pemimpin para rasul, batu karang iman yang teguh dalam pengakuanmu, fondasi Gereja yang tak tergoyahkan dalam Kristus, gembala kawanan domba Kristus yang berakal, penjaga kunci-kunci kerajaan surga, penjala yang paling bijaksana yang dari kedalaman ketidakpercayaan menarik manusia! Engkau dengan rendah hati aku mohon, agar jaring tangkapan ilahimu mencakupku dan menarikku keluar dari jurang kebinasaan. Aku tahu bahwa engkau telah menerima dari Tuhan otoritas untuk melepaskan dan mengikat; lepaskan aku yang terikat erat dengan ikatan dosa, tunjukkan belas kasihanmu padaku, aku yang celaka ini, dan berikan kehidupan kepada jiwaku yang telah dibunuh oleh dosa, seperti sebelumnya engkau membangkitkan Tabita dari antara orang mati; kembalikan aku ke jalan yang baik, seperti sebelumnya engkau memulihkan orang lumpuh di Gerbang Indah, yang telah lumpuh sejak dalam kandungan ibunya; dan seperti engkau menyembuhkan semua yang lemah dengan bayanganmu, semoga kasih karunia yang diberikan kepadamu oleh Tuhan menaungiku, menyembuhkan penyakit tubuh dan jiwaku.\nKarena engkau dapat melakukan segala sesuatu, ya orang suci, melalui kuasa Kristus, yang demi Dia engkau telah meninggalkan semua untuk mengikuti jejak-Nya. Karena itu, berdoalah kepada-Nya demi aku, betapa celakanya aku ini, agar melalui permohonanmu Ia dapat membebaskanku dari segala kejahatan dan mengajariku dengan hati yang murni untuk memuliakan Bapa, dan Putra, dan Roh Kudus, sekarang dan selamanya, dan sepanjang segala zaman. Amin.`)]},
 {judul:'Doa 5', blok:[
  U(`Ya Paulus yang kudus, yang terkemuka di antara para rasul, bejana Kristus yang terpilih, pencerita misteri surgawi, guru semua bangsa, terompet Gereja, orator yang terkenal, yang menanggung banyak kemalangan demi nama Kristus, yang menyeberangi lautan dan menjelajahi daratan, dan mengubah kita dari tipu daya penyembahan berhala! Aku mohon dan berseru kepadamu: jangan abaikan aku, karena aku ini najis, tetapi bangkitkanlah aku yang telah jatuh karena kemalasan yang berdosa, seperti di Listra engkau membangkitkan orang yang lumpuh sejak dalam kandungan ibunya; dan seperti engkau menghidupkan Euthychus yang terbaring mati, demikianlah juga bangkitkanlah aku dari pekerjaanku yang mati; dan seperti atas permohonanmu fondasi penjara pernah berguncang dan engkau melepaskan ikatan para tahanan, demikianlah tariklah aku keluar dari jerat musuh, dan kuatkanlah aku untuk melakukan kehendak Tuhan. Karena engkau dapat melakukan segala sesuatu dengan wewenang yang diberikan kepadamu oleh Allah, yang kepada-Nyalah segala kemuliaan, kehormatan dan penyembahan layak diberikan, bersama Bapa-Nya yang tidak berasal usul dan Roh-Nya yang kudus, baik dan pemberi kehidupan, sekarang dan selamanya, dan sepanjang segala zaman. Amin.`)]},
 {judul:'Doa Penutup setelah Akathist — Kidung kepada Theotokos (Irama 8)', blok:[U(MEGA)]},
 TRIS(),
 {judul:'Keterangan Singkat Tentang Akathist', blok:[
  {peran:'Keterangan', teks:`Akathist atau Akathistos (Yunani: Ἀκάθιστος) yang arti harafiahnya "tidak duduk" adalah kidung pujian dalam tradisi Gereja Orthodox yang sangat indah dan mendalam. Biasanya ditujukan kepada Bunda Allah (Theotokos), atau kepada tokoh-tokoh suci lainnya, peristiwa-peristiwa suci, atau salah satu pribadi Tritunggal Mahakudus dan dibacakan atau dinyanyikan sambil berdiri, yang tercermin dari namanya yang berarti "tidak duduk". Jadi, sepanjang ibadah, umat diharapkan untuk tetap berdiri dengan penuh hormat, tanpa duduk (ἀ-, a-, "tanpa, tidak" dan κάθισις, káthisis, "duduk"), kecuali untuk yang sudah tua atau lemah.\nAkathist bisa disertakan sebagai bagian ibadah lain, misalnya Sembahyang Jam Pertama/Singsing Fajar, atau Sembahyang Senja. Bila Akathist dilantunkan sendiri, biasanya dimulai dengan serangkaian doa yang mencakup Doa Trisagion yang sering diucapkan sebagai pendahuluan kidung akathist.`},
  {peran:'Keterangan', teks:`Layanan kidung Akathist bertujuan untuk:\n• Menghormati Tokoh Suci: Akathist didedikasikan untuk tokoh-tokoh suci seperti Yesus Kristus, Bunda Maria, para Rasul atau para malaikat. Melalui kidung ini, umat diajak untuk merenungkan peran dan karya mereka dalam rencana keselamatan.\n• Merenungkan Peristiwa Suci: Beberapa Akathist juga merayakan peristiwa penting dalam kehidupan Kristus, seperti Kelahiran-Nya atau Kebangkitan-Nya. Ini membantu umat untuk mengingat dan menghayati peristiwa-peristiwa tersebut.\n• Membangun Semangat Doa dan Ibadah: Akathist memiliki struktur yang kaya akan simbolisme dan pengulangan, yang membantu umat untuk terlibat dalam doa yang mendalam dan khusyuk.\n• Menumbuhkan Kasih dan Pengabdian: Dengan memuji dan merenungkan tokoh-tokoh suci, umat diajak untuk menumbuhkan kasih dan pengabdian kepada Allah dan orang-orang kudus-Nya.\n• Menyatakan Iman Ortodoks: Akathist merupakan bagian integral dari tradisi liturgi Gereja Ortodoks, dan pelaksanaan layanannya memperkuat dan menegaskan iman Ortodoks.\nSingkatnya, Akathist adalah sarana ibadah yang kaya makna, yang bertujuan untuk memuliakan tokoh-tokoh suci, merenungkan peristiwa penting, dan membangun semangat doa serta iman umat Ortodoks.`},
  {peran:'Keterangan', teks:`"Berdoalah setiap waktu di dalam Roh dan berjaga-jagalah di dalam doamu itu dengan permohonan yang tak putus-putusnya untuk segala orang Kudus, juga untuk aku," Surat Rasul Paulus kepada Gereja di Efesus pasal 6.`},
  R('Hari ketiga Masa Puasa Para Rasul Kudus 2025, Parokia Js. Petrus dan Paulus, Tangerang Selatan, Rm. Yakobus Jimmy S. Mboe.')]}
];

/* ============ AKATHIST KEPADA Y.K. YOHANES PEMBAPTIS ============ */
const REF = 'Bersukacitalah, Yohanes yang agung, Nabi, Utusan dan Pembaptis Tuhan!';
const KJ = (n, k, i) => [
 {judul:'Kontakion ' + n, blok:[U(k)]},
 {judul:'Kidung ' + n, blok:[U(i)]}
];
const yohanes = [
 {judul:'Pembukaan', blok:[
  R('Akathist kepada Y.K. Yohanes Pembaptis. Buku memulai langsung dengan Kontakion; doa pembukaan Trisagion dapat memakai pola yang sama seperti pada Akathist Tuhan Yesus di situs ini.'),
  R('Sepanjang Akathist umat berdiri dengan penuh hormat, kecuali yang sudah tua atau lemah.')
 ]},
 {judul:'Kontakion 1', blok:[U(`Engkau terpilih sejak hari-hari purbakala untuk menjadi Utusan dan Pembaptis Kristus Allah, ya Yohanes yang terpuji Ilahi, sedang kami memuliakan Tuhan Yang memuliakanmu, kami mengidung pujian bagimu yang terbesar diantara semua yang lahir dari perempuan, sebagai seorang malaikat dalam daging dan pengkhotbah pertobatan. Sebab engkau memiliki keyakinan yang besar dihadapan Tuhan, bebaskanlah kami dari segala marabahaya dan gerakkanlah kami kepada pertobatan, sedang kami berseru padamu dengan kasih:\n${REF}`)]},
 {judul:'Kidung Pertama', blok:[U(`Penghulu Malaikat Gabriel yang berdiri dihadapan Allah diutus kepada Imam Zakarias ketika ia, dalam pelayanan sesuai urutannya, memasuki dengan membawa ukupan kedalam Tempat Kudus Tuhan. Sang Malaikat berdiri di sebelah kanan Mezbah Ukupan dan mewartakan kabar baik kelahiranmu, ya Yohanes yang agung, ia kumandangkan kepada Zakarias sukacita dan kesukaan, dan sebanyak yang bersukacita akan kehendak baik Allah yang menakjubkan mengenai engkau, dengan hormat berseru memuji engkau:
Bersukacitalah, orang kepercayaan tak-terungkap akan keputusan Allah!
Bersukacitalah, pemenuhan penyediaan ajaibNya!
Bersukacitalah, engkau yang telah dinyatakan tahun-tahun lama sebelumnya oleh nubuat nabi Yesaya!
Bersukacitalah, utusan yang mendahului dihadapan Tuhan yang dinubuatkan sejak hari-hari lampau!
Bersukacitalah, engkau yang ditetapkan menjadi nabi besar Sang Mahatinggi!
Bersukacitalah, engkau yang dilahirkan menurut janji seorang Malaikat!
Bersukacitalah, engkau yang dipenuhi Sang Roh Kudus bahkan dalam rahim ibumu!
Bersukacitalah, engkau yang dikuduskan untuk pelayanan agung sebelum kelahiranmu!
Bersukacitalah, kelepasan dari kemandulan bagi orangtua!
Bersukacitalah, sukacita dan kesukaan bagi seorang Imam Allah!
Bersukacitalah, keturunan anak perempuan Harun!
Bersukacitalah, buah doa yang dikaruniakan Allah!
${REF}`)]},
 ...KJ('Kedua', `Ketika Zakarias melihat sang Malaikat menampakkan diri kepadanya, ia gemetar dan ketakutan jatuh atasnya, dan ia tidak mempercayai kabar pewartaan mengenai kelahiranmu; namun ketika ia menjadi bisu oleh karena ketidak-percayaannya, ia menjadi takjub akan keajaiban yang amat mulia ini, dan berseru kepada Allah dengan segenap hatinya: Haleluya!`,
`Hendak memahami Pikiran Yang tak-terpahami, umat menanti Zakarias, bertanya-tanya karena ia berlama-lama dalam Tempat Kudus; namun ketika ia keluar dan tidak dapat berbicara pada mereka, namun hanya memberi tanda, mereka semua mengerti bahwa ia telah melihat suatu penglihatan di dalam Tempat Kudus. Dan kami yang memuliakan Allah Sang Pencipta mukjizat Yang ajaib, berseru padamu:
Bersukacitalah, sumber yang baik keheningan ayahmu!
Bersukacitalah, perubahan airmata ibumu menjadi sukacita!
Bersukacitalah, penyingkiran celanya diantara rakyat!
Bersukacitalah, penghiburan besar baginya yang melahirkanmu!
Bersukacitalah, sebab pada bulan keenam sesudah pengandunganmu, sang Dara Teramat-kudus Maryam dikunjungi seorang malaikat di Nazaret!
Bersukacitalah, sebab banyak yang bersukacita atas kelahiranmu!
Bersukacitalah, sebab engkau menerima suatu nama yang dipenuhi Perkenan, yang diberikan oleh seorang malaikat!
Bersukacitalah, sebab oleh namamu keheningan ayahmu Zakarias diakhiri!
Bersukacitalah, sebab Nama Tuhan dipuji oleh ayahmu oleh karenamu!
Bersukacitalah, sebab ketakutan dan takjub atas kelahiranmu yang ajaib datang atas mereka yang tinggal disekelilingmu!
Bersukacitalah, sebab kabar kelahiranmu yang ajaib menyebar diseluruh negeri Yudea!
Bersukacitalah, sebab olehmu keselamatan nyata bagi banyak orang di dunia!
${REF}`),
 ...KJ('Ketiga', `Kuasa Sang Mahatinggi mengakhiri kemandulan Elisabet yang benar, yang telah melewati usia alami mengandung anak, sebab ia mengandungmu, ya Utusan Tuhan yang mulia, dan menyimpan rahasia ini selama lima bulan, ia berkata: Inilah suatu perbuatan Tuhan bagiku, dan sekarang Ia berkenan menghapuskan aibku di depan orang. Namun ketika ia menerima dia yang mengandung Kristus dalam rahimnya, ia dipenuhi Sang Roh Kudus dan berseru dengan suara nyaring: Siapakah aku ini sampai ibu Tuhanku mengunjungi aku? Dan bersukacita bersamanya, ia berseru kepada Allah: Haleluya!`,
`Engkau yang mendahului Tuhan dalam roh dan kuasa Elia dipenuhi Sang Roh Kudus dalam rahim ibumu, karenanya engkau nyata sebagai seorang nabi yang ajaib, ketika engkau melonjak girang pada kedatangan ibu Tuhan; sebab engkau mengenali Allah dikandung dalam rahimnya yang penuh Perkenan, dan oleh suara ibumu mewartakanNya; sebab pantaslah awal hal-hal Ilahi teramat mulia. Karenanya dengan hormat kami takjub akan ini, dengan sukacita kami berseru padamu:
Bersukacitalah, sementara dalam rahim ibumu engkau kumandangkan dengan kegirangan ajaib Tuhan Yang memuliakanmu!
Bersukacitalah, sebab karenamu dan ibumu Elisabet pendagingan Kristus dinyatakan!
Bersukacitalah, sebab ia juga dipenuhi Sang Roh Kudus!
Bersukacitalah, sebab ia nyata sebagai seorang nabiah yang amat ajaib!
Bersukacitalah, sebab olehnya sang Dara Teramat-kudus Maryam disebut yang diberkati diantara para wanita!
Bersukacitalah, sebab olehnya ia juga dinamai Ibu Tuhan!
Bersukacitalah, sebab buah tanpa-benihnya dinyatakan Teramat-Terberkati!
Bersukacitalah, pernyataan hikmat Ilahi!
Bersukacitalah, berkat pernikahan kudus!
Bersukacitalah, keturunan ajaib rahim mandul!
Bersukacitalah, engkau yang memeranjatkan orang-orang oleh kelahiranmu!
Bersukacitalah, suara gemilang Sang Firman!
${REF}`),
 ...KJ('Keempat', `Terganggu oleh badai keraguan, Imam Zakarias tidak mampu berbicara, sesuai dengan perkataan sang malaikat. Namun sesudah kelahiranmu, ya sang Utusan Tuhan, ia menuliskan namamu yang penuh-Perkenan, segera bibir dan lidahnya dilepaskan dan ia berbicara, memberkati Allah dan bernubuat, berkata: Diberkatilah Tuhan Allah Israel, sebab Dia telah melawat dan menebus umatNya, dan engkau anakku akan disebut nabi Sang Mahatinggi, mengidung padaNya: Haleluya!`,
`Mendengar akan kelahiranmu yang amat mulia dan ajaib, orang-orang yang tinggal disekeliling berkata satu sama lain dengan takjub: Akan menjadi apakah anak ini? Namun kami dengan tidak layak menghormatimu, sang Utusan Tuhan yang teramat-mulia, sebagai yang terbesar dari antara yang lahir dari perempuan, memuliakanmu demikian:
Bersukacitalah, engkau yang dipenuhi penyataan Perkenan sejak dikandungmu!
Bersukacitalah, engkau yang dimuliakan Allah dalam kelahiranmu!
Bersukacitalah, engkau yang dalam masa kanakmu disebut seorang nabi Sang Mahatinggi oleh ayahmu!
Bersukacitalah, engkau yang adalah saudara sedarah Allah Yang menjadi-daging!
Bersukacitalah, engkau yang menerima dari Allah panggilan tinggi sebagai Utusan dan Pembaptis!
Bersukacitalah, sinar yang mengumandangkan Terang Baru atas Dunia!
Bersukacitalah, bintang yang menerangi jalan yang membawa kepada Kristus!
Bersukacitalah, bintang timur dari Matahari Yang tak-terbenam!
Bersukacitalah, pelita Terang Yang tak-redup!
Bersukacitalah, engkau yang mempersiapkan jalan bagi Kristus Yang mendekat!
Bersukacitalah, engkau yang menampakkan diri sebagai malaikat dan manusia!
${REF}`),
 ...KJ('Kelima', `Perintah fasik dari si pembunuh anak-anak yang keji, Herodes, mengusirmu keluar dari rumah ayahmu kedalam padang gurun yang tak-terjalani, dibawa oleh ibumu, ya sang Utusan Tuhan, dan disana engkau berdiam hingga hari penampakanmu pada Israel, memakan belalang liar dan madu liar, dan memanggil kepada Tuhan: Haleluya!`,
`Melihat penyediaan Allah yang ajaib atasmu, ya Yohanes yang dipuji oleh Allah, engkau menampakkan diri sebagai pecinta kehidupan puasa sejak dari kain lampin kanak-kanakmu, karenanya oleh kehendak Sang Mahatinggi engkau diutus untuk mewartakan keselamatan yang datang dalam Kristus. Oleh karenanya dengan takjub dan kasih kami berseru padamu:
Bersukacitalah, engkau yang sedang masih seorang kanak telah menakuti raja Herodes!
Bersukacitalah, engkau yang dijagai dari pembunuhan sia-sianya oleh tangan kanan Sang Mahatinggi!
Bersukacitalah, bunga mawar yang harum dari padang gurun!
Bersukacitalah, engkau yang menakjubkan semua orang oleh tingginya perjuangan pertapaanmu!
Bersukacitalah, penunjuk setia jalan sejati!
Bersukacitalah, penjaga teramat-ajaib kemurnian dan kesucian!
Bersukacitalah, teladan sempurna penyangkalan-diri dalam Injil!
Bersukacitalah, perlindungan dan keamanan bagi para rahib!
Bersukacitalah, penerangan bagi akal budi mereka yang mengenal Allah!
Bersukacitalah, engkau yang membukakan pintu rahmat Allah bagi orang-orang berdosa!
Bersukacitalah, engkau yang membantu menghasilkan buah-buah yang sesuai dengan pertobatan!
${REF}`),
 ...KJ('Keenam', `Sebagai seorang pengkhotbah mulia, seorang Utusan Ilahi, engkau nyata di padang gurun Yordan pada hari penampakan Kristus Allah pada dunia, sebab ketika Dia mendekatimu, engkau menunjukkanNya pada rakyat, berkata: Lihatlah Sang Anak Domba Allah Yang menghapus dosa-dosa dunia! Dan kami setelah mengenalNya melalui iman mengidung kepadaNya: Haleluya!`,
`Engkau bersinar sebagai suatu terang kebenaran, ya Yohanes, yang diterangi oleh Allah, menyatakan pada semua Pancaran Kemuliaan Sang Bapa, yang datang dalam daging demi kami. Sebab engkau berseru pada rakyat di padang gurun: Bertobatlah, sebab Kerajaan Sorga telah dekat! Hasilkanlah buah-buah yang sesuai dengan pertobatan! Sebab datang sesudah aku Dia Yang akan membaptis kamu dengan air dan Sang Roh. Karenanya kami berseru padamu dengan pujian:
Bersukacitalah, pewarta kedatangan Sang Mesias!
Bersukacitalah, penyiap jalan Tuhan!
Bersukacitalah, pensyafaat Perkenan lama dan baru!
Bersukacitalah, akhir Nabi-Nabi dan awal Rasul-Rasul!
Bersukacitalah, suara Sang Firman yang termahsyur!
Bersukacitalah, pengkhotbah pertobatan yang mengguntur!
Bersukacitalah, engkau yang telah memalingkan banyak anak-anak Israel kepada Tuhan!
Bersukacitalah, engkau yang menyempurnakan umat bagi Tuhan!
Bersukacitalah, engkau yang dengan berani menelanjangi orang-orang Farisi dan Saduki!
Bersukacitalah, engkau yang mengajari untuk menghasilkan buah-buah yang sesuai dengan pertobatan!
Bersukacitalah, pensyafaat yang tak-capai bagi mereka yang mencari syafaatmu!
${REF}`),
 ...KJ('Ketujuh', `Ketika Tuhan Yesus akan dibaptis, ya Yohanes yang terberkati-Ilahi, engkau berkata: Akulah yang perlu dibaptis olehMu. Namun dengan tunduk kepadaNya Yang berkata: Biarlah demikian untuk sekarang! Engkau mengangkat tangan kananmu atas kepalaNya dan setelah membaptisNya Yang tidak memerlukan penyucian, engkau berseru: Haleluya!`,
`Memberimu Perkenan baru, Tuhan berkehendak dibaptis olehmu, mengaruniakanmu untuk menyaksikan kedatangan Sang Roh dan untuk mendengar Suara Sang Bapa dari Sorga bersaksi akan AnakNya. Karenanya engkau mengajari kami untuk menyembah Satu Allah dalam Tiga Pribadi; Yang kami muliakan dengan bibir tanah liat, kami mempersembahkan puji-pujian ini kepadamu:
Bersukacitalah, pengkhotbah pertama Pernyataan Sang Tritunggal!
Bersukacitalah, penyembah sejati Allah Yang Satu dalam Tiga Pribadi!
Bersukacitalah, pemandang jelas Sang Roh Kudus dalam rupa burung dara!
Bersukacitalah, saksi akan turunnya Dia dari Sang Bapa atas Sang Anak!
Bersukacitalah, pendengar suara Allah Sang Bapa dari Sorga!
Bersukacitalah, pemandang wahyu kasih Sang Bapa bagi Sang Anak!
Bersukacitalah, sang pembaptis Anak Allah yang terpilih!
Bersukacitalah, pemenuh kehendak kudusNya!
Bersukacitalah, pejuang penuh-cinta dalam pelayanan mulia bagi keselamatan umat manusia!
Bersukacitalah, pewarta sukacita Ilahi!
Bersukacitalah, pengajar pertama Perjanjian Baru!
${REF}`),
 ...KJ('Kedelapan', `Setelah melihat kerendahan hati ajaib dan tak-terungkap Allah Sang Firman Yang menjadi-daging, ya Pembaptis yang terilham-Ilahi, ketika Dia menundukkan KepalaNya yang Ilahi padamu dan menerima baptisan yang rendah, engkau sendiri sepenuhnya dipenuhi kerendahan hati yang agung. Mohonkanlah juga kebajikan yang dikasihi Allah ini bagi kami, yang dirasuki keangkuhan, agar kami boleh berseru kepadaNya dari hati yang rendah: Haleluya!`,
`Engkau sepenuhnya dipenuhi pemberian-pemberian Perkenan, dalam menyelesaikan jalan kehidupan di bumi ini, ya Yohanes yang terpilih-Ilahi, engkau mengajari semua orang untuk berkenan kepada Allah melalui pemenuhan Taurat dan pertobatan. Karenanya, kami mengidungkan pujian syukur padamu, sang pengajar kebenaran yang agung:
Bersukacitalah, penanam hukum dan ketetapan Tuhan!
Bersukacitalah, penyingkap kefasikan Herodes!
Bersukacitalah, pecinta pertobatannya!
Bersukacitalah, engkau yang menanggung penjara dan belenggu demi kebenaran!
Bersukacitalah, engkau yang dipenggal demi kebenaran!
Bersukacitalah, sebab tubuhmu diberikan penguburan yang terhormat oleh murid-muridmu!
Bersukacitalah, sebab oleh Penyediaan Allah kepalamu dijagai tak-binasa!
Bersukacitalah, sebab ia telah mengaruniakan penghiburan, pengudusan dan kesembuhan bagi orang-orang Kristen!
Bersukacitalah, sebab orang-orang beriman juga dengan saleh menunduk pada tangan kananmu yang telah membaptis Tuhan!
Bersukacitalah, sebab banyak mukjizat juga dilakukan olehnya bahkan hingga hari ini!
Bersukacitalah, sebab olehmu orang-orang beriman dilepaskan dari cela hawa nafsu!
Bersukacitalah, sebab olehmu orang-orang berdosa digerakkan kepada pertobatan!
${REF}`),
 ...KJ('Kesembilan', `Alam malaikat takjub akan tingginya pelayananmu, dan Gereja dengan hormat memujimu sebagai sahabat Kristus Allah, yang datang sebelum Dia dalam roh dan kuasa Elia. Sebab, dengan cinta akan kebenaran, engkau dengan berani menyingkapkan orang-orang Farisi dan Herodes yang fasik, yang darinya engkau menerima wafat martir. Karenanya, kami menunduk dihadapan kepalamu yang kudus, dan berdoa padamu: Lepaskanlah kami dari cela hawa nafsu, agar dengan hati dan bibir yang suci kami boleh mengidung: Haleluya!`,
`Tiada ucapan dari mahluk yang lahir di bumi yang cukup dengan layak boleh memujimu, ya Yohanes yang terpuji-Ilahi; sebab bibir Kristus memujimu, menyebutmu lebih tinggi daripada Nabi-Nabi dan sebagai yang terbesar diantara semua yang lahir dari perempuan. Karenanya, tanpa mengetahui bagaimana mempersembahkanmu pujian yang layak, kami menyerukan demikian padamu:
Bersukacitalah, kemuliaan besar Gereja Kristus!
Bersukacitalah, keajaiban yang amat menakjubkan Malaikat-Malaikat!
Bersukacitalah, sukacita dan pemuliaan Bapa-Bapa Leluhur!
Bersukacitalah, pujian tinggi Nabi-Nabi!
Bersukacitalah, mahkota yang diterangi-Ilahi Rasul-Rasul!
Bersukacitalah, keindahan agung Hierark-Hierark!
Bersukacitalah, awal Martir-Martir dalam Perkenan baru!
Bersukacitalah, kesempurnaan Rahib-Rahib kudus!
Bersukacitalah, hiasan Orang-Orang Benar!
Bersukacitalah, dasar Dara-Dara dan Pengerja-Pengerja Puasa!
Bersukacitalah, penghiburan besar semua Orang-Orang Kristen!
Bersukacitalah, sebab namamu dimuliakan seluruh angkatan-angkatan Kristen!
${REF}`),
 ...KJ('Kesepuluh', `Engkau mengumandangkan pada mereka yang di Hades Injil Kristus Yang datang dalam daging untuk menyelamatkan dunia; sebab bagaikan bintang timur mendahului Matahari, engkau menerangi mereka yang duduk dalam kegelapan dan dalam bayang maut, yang darinya engkau segera dibawa keluar oleh Tuhan beserta segenap orang-orang benar dari awal zaman, mengidung kepadaNya sebagai Sang Pelepas dan Sang Penakluk maut: Haleluya!`,
`Engkau suatu dinding dan perlindungan yang menyelamatkan bagi semua yang bergegas padamu dalam doa, ya Yohanes yang Ilahi; karenanya, kami memberkatimu dengan kidung-kidung pujian, demikian:
Bersukacitalah, pensyafaat perkasa dan penjaga setia bagi kami dari marabahaya!
Bersukacitalah, penolong yang lekas dan pelepas mereka yang menanggung derita dari roh-roh kejahatan!
Bersukacitalah, engkau yang menurunkan berkat dari Allah atas mereka yang mandul!
Bersukacitalah, engkau yang melepaskan mereka yang lari padamu dengan iman dari gangguan hawa nafsu!
Bersukacitalah, engkau yang segera mendamaikan mereka yang bermusuhan!
Bersukacitalah, engkau yang memberikan pertolongan yang cepat bagi mereka yang sungguh bergegas padamu dalam segala kebutuhan dan duka!
Bersukacitalah, engkau yang menolong mereka yang berlari dalam pertandingan yang baik dari tipu-daya diri dan kebohongan!
Bersukacitalah, engkau yang oleh syafaatmu melepaskan mereka yang mengasihimu dari rumah-rumah tol angkasa!
Bersukacitalah, engkau yang menjaminkan hidup kekal pada mereka yang menghormati peringatanmu yang mulia!
Bersukacitalah, perlindungan orang-orang miskin dan janda-janda dan anak-anak yatim piatu!
Bersukacitalah, yang setelah Allah dan sang Theotokos, adalah perlindungan dan pengharapan orang-orang Kristen!
${REF}`),
 ...KJ('Kesebelas', `Tiada kidung yang layak memujimu sesuai warisan perbuatan-perbuatan besarmu, ya Pembaptis Tuhan. Namun kami, didorong oleh kasih, memberanikan diri mengidungkan kebesaranmu. Kiranya engkau dengan berbelas-kasih menerima ini dari kami, ya pensyafaat dihadapan Tahta Sang Tritunggal Mahakudus, dan berdoa untuk membebaskan kami dari setiap kebinasaan penuh-dosa, agar dengan hati dan bibir yang suci kami boleh mengidung kepada Allah: Haleluya!`,
`Dengan mengenalmu sebagai pelita Terang Yang Tak-Terhampiri dan sepenuhnya dipenuhi pemberian-pemberian teramat-gemilang Perkenan, ya Yohanes yang diterangi-Ilahi, dengan penuh sukacita kami mempersembahkanmu ucapan-ucapan ini:
Bersukacitalah, saksi mata Terang Ilahi Yang bersinar dari Tempat Tinggi!
Bersukacitalah, engkau yang memuji Allah oleh terang kebajikanmu!
Bersukacitalah, engkau yang mengungkapkan kemuliaan agung Sang Tritunggal Mahakudus!
Bersukacitalah, engkau yang menunjukkan jalan yang benar dan ajaib menuju Sorga!
Bersukacitalah, pewarta Injil Allah Yang Menjadi-Daging bagi mereka di Hades!
Bersukacitalah, pembawa kabar gembira bagi orang-orang benar yang ditawan dalam tempat-tempat terbawah sejak awal zaman!
Bersukacitalah, sahabat tulus Sang Penguasa, Kristus Allah!
Bersukacitalah, engkau yang mengungkapkan pada dunia Sang Terang Benar!
Bersukacitalah, pancaran terang bersinar Injil!
Bersukacitalah, pemuliaan umat Kristen!
Bersukacitalah, pemenuhan rencana Allah!
Bersukacitalah, sebab dari terbitnya matahari sampai terbenamnya NamaNya dipuji!
${REF}`),
 ...KJ('Keduabelas', `Dengan membawakan nama Perkenan, ya Pembaptis Tuhan, dan diperkaya olehnya, engkau nyata sebagai pembawa kemenangan yang teramat-mulia; sebab engkau telah taklukkan musuh dan setiap kejahatan, dan engkau telah memateraikan pelayananmu dengan kemartiran. Dan sekarang, berdiri dihadapan Tahta Sang Raja atas segala raja, mohonkanlah Dia agar mengaruniakan bagi semua orang beriman kemenangan atas musuh-musuh mereka dan Berkat Allah dalam segala sesuatu, dan penguatan Perkenan dalam kebajikan, sedang mereka mengidung kepadaNya: Haleluya!`,
`Dengan mengidungkan Allah, Yang dengan ajaib dimuliakan dalammu, kami memujimu, ya Pembaptis yang terberkati-Ilahi, sebagai sahabat tulus Kristus; kami memuji perjuangan pertapaanmu yang agung, kami memberkati wafat martirmu, dan dengan penuh sukacita kami menyerukan padamu:
Bersukacitalah, Rasul semesta dan Martir pertama Perjanjian Baru!
Bersukacitalah, Pengkhotbah pertama Kerajaan Sorga yang nyata oleh datangnya Kristus di bumi!
Bersukacitalah, penubuat panggilan Ilahi segala bangsa!
Bersukacitalah, engkau yang menyatakan bagi dunia hal-hal tersembunyi dan rahasia hikmat Allah!
Bersukacitalah, engkau yang nyata lebih berbuah dari orang lain dalam perbuatan Ilahi!
Bersukacitalah, sebab oleh terang perbuatanmu Sang Bapa Sorgawi dimuliakan!
Bersukacitalah, sebab engkau secara tak-terkatakan menyukakan Gereja Kristus mengenai peringatanmu!
Bersukacitalah, sebab sekarang engkau kekal menikmati kesukaan berlimpah!
Bersukacitalah, yang diterangi oleh sinar Ilahi Terang dari Terang Tiga-Matahari!
Bersukacitalah, sebab engkau tanpa-henti mengidungkan bersama kuasa-kuasa tanpa-tubuh Trisagion kepada Allah!
Bersukacitalah, sebab sekarang tanpa cermin, engkau langsung memandang Sang Tritunggal Kudus!
${REF}`),
 {judul:'Kontakion 13', blok:[U(`Ya Yohanes yang agung dan mulia, Utusan dan Pembaptis Tuhan! Terimalah dari kami sekarang permohonan ini yang dipersembahkan padamu, dan oleh doa-doamu, yang berkenan kepada Allah, lepaskanlah kami dari segala kejahatan, dan tolonglah kami dari siksaan kekal, dan jadikan kami ahli-ahli waris Kerajaan Sorga, agar sepanjang segala zaman kami boleh mengidung kepada Allah: Haleluya!`)]},
 {judul:'Doa kepada Y.K. Yohanes Pembaptis', blok:[U(`Ya Pembaptis Kristus, Utusan Kudus, yang terakhir dari antara Nabi-Nabi, yang pertama dari antara Martir-Martir, pengajar pelaku-pelaku puasa dan penduduk-penduduk padang gurun, pengajar kesucian dan sahabat karib Kristus! Aku berdoa padamu; aku berlari padamu. Jangan menolak bagiku perlindunganmu, namun angkatlah aku yang jatuh dalam banyak dosa-dosa; perbaharuilah jiwaku dalam pertobatan, seperti oleh suatu Baptisan kedua. Sucikanlah aku, yang binasa oleh dosa, dan doronglah aku untuk masuk dimana tiada kebinasaan bisa memasukinya: Kedalam Kerajaan Sorga. Amin.`)]},
 {judul:'Penutup', blok:[
  R('Buku berakhir di sini. Bila hendak ditutup dengan Doa Trisagion dan pembubaran, pakailah pola yang sama seperti pada Akathist Tuhan Yesus di situs ini.')]}
];
return {petruspaulus, yohanes};
})();
