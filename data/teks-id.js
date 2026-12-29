/* Teks ibadah bahasa Indonesia sesuai PDF GOI.
   Bagian yang diucapkan dengan suara rendah oleh imam dan kanon lengkap
   tetap dirujuk ke PDF asli agar tidak ada teks yang terpotong. */
const TEKS = (() => {
const P = {
'litani-damai': [
 {peran:'Diakon', teks:'Dengan damai sejahtera, mari kita berdoa kepada Tuhan.'},
 {peran:'Umat', teks:'Tuhan kasihanilah. (Untuk setiap permohonan berikut, umat menjawab: Tuhan kasihanilah.)'},
 {peran:'Diakon', teks:'Bagi damai yang dari atas dan bagi keselamatan jiwa kita, mari kita berdoa kepada Tuhan.\nBagi perdamaian seluruh dunia, bagi keteguhan Gereja-gereja kudus Allah, dan bagi persatuan semua, mari kita berdoa kepada Tuhan.\nBagi rumah kudus ini dan bagi mereka yang masuk ke dalamnya dengan iman, kekhusyukan, serta rasa takut akan Allah, mari kita berdoa kepada Tuhan.\nBagi Episkop Agung kita…, bagi Metropolitan kita…, bagi para Presbiter kita yang terhormat, bagi para Diakon di dalam pelayanan Kristus, dan bagi segenap rohaniwan serta segenap umat beriman, mari kita berdoa kepada Tuhan.\nBagi pemimpin negara kita, bagi negara kita ini, dan bagi mereka yang memerintah negara ini, mari kita berdoa kepada Tuhan.\nBagi kota/desa ini dan bagi setiap kota/desa dan tanah serta bagi kaum beriman yang tinggal di dalamnya, mari kita berdoa kepada Tuhan.\nBagi cuaca-cuaca yang baik, berlimpahnya hasil bumi dan bagi masa-masa tenteram, mari kita berdoa kepada Tuhan.\nBagi mereka yang dalam perjalanan darat, air, udara, bagi mereka yang sakit, bagi mereka yang menderita, bagi mereka yang tertawan dan bagi keselamatan mereka, mari kita berdoa kepada Tuhan.\nBagi pelepasan kita dari semua kesesakan, murka, bahaya, dan kebutuhan, mari kita berdoa kepada Tuhan.\nTolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah, dengan rahmat-Mu.\nDengan mengenang Ibu kita tersuci, murni, terberkati, dan mulia, Sang Theotokos dan Yang Selalu Perawan Maria, dengan segenap orang suci, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita kepada Kristus Allah kita.'},
 {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'}
],
'litani-kecil': [
 {peran:'Diakon', teks:'Lagi, sekali lagi, dengan damai sejahtera mari kita berdoa kepada Tuhan.'},
 {peran:'Umat', teks:'Tuhan kasihanilah.'},
 {peran:'Diakon', teks:'Tolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah dengan rahmat-Mu.\nDengan mengenang Ibu kita yang tersuci, murni, terberkati dan mulia, Sang Theotokos dan Yang Selalu Perawan Maria, dengan segenap orang suci, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita kepada Kristus Allah kita.'},
 {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'}
],
'trisagion': [
 {peran:'Umat', teks:'Allah Mahakudus, Sang Kuasa Mahakudus, Sang Baka Mahakudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nSang Baka Mahakudus, kasihanilah kami.'},
 {peran:'Diakon', teks:'Lebih kuat.'},
 {peran:'Umat', teks:'Allah Mahakudus, Sang Kuasa Mahakudus, Sang Baka Mahakudus, kasihanilah kami.'},
 {peran:'Presbiter', teks:'Karena Engkau, ya Allah kami, adalah kudus dan kepada-Mu kami sampaikan kemuliaan, kepada Sang Bapa, dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu…'},
 {peran:'Diakon', teks:'…serta sepanjang segala abad.'},
 {peran:'Umat', teks:'Amin.'}
],
'pengakuan-iman': [
 {teks:'1. Aku percaya, pada satu Allah, Sang Bapa Yang Mahakuasa, Pencipta langit dan bumi, dan segala sesuatu yang kelihatan maupun yang tak kelihatan.\n2. Dan pada satu Tuhan, Yesus Kristus, Anak Tunggal Allah, yang diperanakkan dari Sang Bapa sebelum segala zaman. Terang yang keluar dari terang, Allah sejati yang keluar dari Allah sejati, yang diperanakkan dan bukan diciptakan, satu dzat hakekat dengan Sang Bapa, yang melalui-Nya segala sesuatu diciptakan.\n3. Yang untuk kita manusia, dan untuk keselamatan kita, telah turun dari surga, dan menjelma oleh Sang Roh Kudus dan dari Sang Perawan Maria, serta menjadi manusia.\n4. Telah disalibkan bagi keselamatan kita, di bawah pemerintahan Pontius Pilatus, Dia menderita sengsara dan dikuburkan.\n5. Dan telah bangkit lagi pada hari ketiga sesuai dengan Kitab Suci.\n6. Dan telah naik ke surga, serta duduk di sebelah kanan Sang Bapa.\n7. Serta Dia akan datang lagi di dalam kemuliaan untuk menghakimi orang hidup maupun orang mati; yang kerajaan-Nya tak akan ada akhirnya.\n8. Dan aku percaya pada Sang Roh Kudus, Tuhan, Sang Pemberi Hidup, Yang keluar dari Sang Bapa, Yang bersama dengan Sang Bapa dan Sang Putra disembah dan dimuliakan, yang berbicara melalui para nabi.\n9. Aku percaya pada Gereja yang satu, kudus, katolik, dan apostolik.\n10. Aku mengakui satu baptisan bagi penghapusan dosa-dosa.\n11. Aku menunggu akan kebangkitan orang-orang mati.\n12. Serta kehidupan zaman yang akan datang. Amin.'}
],
'bapa-kami': [
 {peran:'Semua', teks:'Bapa kami yang di sorga, dikuduskanlah nama-Mu, datanglah Kerajaan-Mu, jadilah kehendak-Mu di bumi seperti di sorga. Berikanlah kami pada hari ini makanan kami yang secukupnya dan ampunilah kami akan kesalahan kami, seperti kami juga mengampuni orang yang bersalah kepada kami; dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari pada yang jahat.'},
 {peran:'Presbiter', teks:'Karena Engkaulah yang empunya kerajaan, dan kuasa, dan kemuliaan Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'},
 {peran:'Umat', teks:'Amin.'}
],
'doa-pra-perjamuan': [
 {teks:'Aku percaya, ya Tuhan, dan mengaku bahwa Engkau adalah sungguh-sungguh Sang Kristus, Putra dari Allah yang hidup, yang telah datang ke dalam dunia untuk menyelamatkan orang-orang berdosa, yang di antaranya akulah yang terutama.\nJuga aku percaya bahwa inilah tubuh-Mu yang kudus serta inilah darah-Mu yang mulia. Oleh karenanya aku berdoa kepada-Mu: Kasihanilah aku dan ampunilah segala pelanggaranku, yang secara sengaja maupun yang tidak, dalam perkataan maupun dalam tindakan, baik yang ketahuan maupun yang tak ketahuan, dan anggaplah aku layak tanpa penghukuman untuk ikut serta mengambil bagian dalam rahasia kudus-Mu, bagi penghapusan dosa-dosa dan bagi kehidupan yang kekal. Amin.\nBagaimana aku, yang tak layak ini, masuk ke dalam kehebatan para orang kudus-Mu? Kalau aku memberanikan diri masuk ke dalam kamar pengantin, pakaianku akan menyalahkan aku, karena ini bukan pakaian pengantin; dan dalam keterikatan, aku akan diusir oleh para malaikat.\nDalam kasih-Mu ya Tuhan, bersihkanlah jiwaku dan selamatkanlah aku. Ya Baginda yang penuh kasih, Tuhan Yesus Kristus, Allahku, jangan biarkan anugerah kudus ini menjadi penghukumanku karena ketidaklayakanku, tetapi bagi pembersihan dan pengudusan jiwa dan tubuh dan janji kehidupan yang akan datang dan kerajaan. Ini adalah baik bagiku untuk berharap kepada Allah dan untuk menempatkan harapan keselamatanku kepada-Nya.\nTerimalah aku hari ini ya Putra Allah, sebagai yang ikut ambil bagian dalam pesta mistika-Mu, karena aku tak akan membicarakan rahasia-Mu kepada musuh-musuh-Mu serta tak akan mencium-Mu sebagaimana Yudas. Namun, sebagaimana si pencuri aku akan mengaku: ya Tuhan, ingatlah akan aku apabila Engkau datang dalam kerajaan-Mu.\nBukan bagi penghakiman ataupun bagi penghukuman bahwa aku ikut ambil bagian dalam misteri kudus-Mu, ya Tuhan, tetapi bagi penyembuhan jiwa dan tubuh.'}
],
'litani-permohonan': [
 {peran:'Diakon', teks:'Marilah kita lengkapi doa kita kepada Tuhan.'},
 {peran:'Umat', teks:'Tuhan kasihanilah.'},
 {peran:'Diakon', teks:'Bagi benda anugerah mulia yang dipersembahkan di sini, mari kita berdoa kepada Tuhan.\nBagi rumah kudus ini dan bagi mereka yang masuk ke dalamnya dengan iman, kekhusyukan, serta rasa takut akan Allah, mari kita berdoa kepada Tuhan.\nBagi pelepasan kita dari semua kesesakan, murka, bahaya, dan kebutuhan, mari kita berdoa kepada Tuhan.\nTolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah dengan rahmat-Mu.'},
 {peran:'Diakon', teks:'Bagi sepenuh hari ini, agar boleh hidup sempurna, suci, damai dan tanpa berdosa, mari kita memohon kepada Tuhan.'},
 {peran:'Umat', teks:'Kabulkanlah, ya Tuhan. (Untuk setiap permohonan berikut.)'},
 {peran:'Diakon', teks:'Bagi malaikat damai, pembimbing yang setia, penjaga jiwa dan tubuh kita, mari kita memohon kepada Tuhan.\nBagi pengampunan dan penghapusan dosa-dosa dan pelanggaran-pelanggaran kita, mari kita memohon kepada Tuhan.\nBagi segala hal yang baik dan berguna, bagi jiwa kita dan bagi perdamaian dunia, mari kita memohon kepada Tuhan.\nAgar kita menghabisi sisa-sisa hidup kita ini di dalam damai sejahtera dan pertobatan, mari kita memohon kepada Tuhan.\nAgar akhir hidup kita secara Kristen, tanpa siksaan, tanpa cela, dan damai sejahtera, serta bagi suatu pertanggungjawaban yang baik di hadapan takhta pengadilan Kristus yang menakutkan itu, mari kita memohon kepada Tuhan.\nDengan mengenang ibu kita yang tersuci, murni, terberkati, dan mulia Sang Theotokos dan Yang Selalu Perawan Maria, dengan segenap orang kudus, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita, kepada Kristus, Allah kita.'},
 {peran:'Umat', teks:'Kepada-Mu ya Tuhan.'}
],
'doa-trisagion': [
 {peran:'Umat', teks:'Allah Mahakudus, Sang Kuasa Mahakudus, Sang Baka Mahakudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nYa Sang Tritunggal Mahakudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Mahasuci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami, demi nama-Mu.\nTuhan kasihanilah. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.'}
]
};

/* ---- Liturgi Suci Js. Yohanes Krisostomos (bagian yang diucapkan keras) ---- */
const K = [
 {judul:'Pembukaan', blok:[
  {peran:'Diakon', teks:'Ya Bapa, sampaikanlah berkat.'},
  {peran:'Presbiter', teks:'Terberkatilah Kerajaan Sang Bapa, Sang Putra, serta Sang Roh Kudus sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'}]},
 {part:'litani-damai', judul:'Litani Damai'},
 {judul:'Antifon Pertama', blok:[
  {peran:'Pembaca', teks:'Pujilah Yehuwa, hai jiwaku! Terpujilah Engkau Yehuwa, pujilah nama-Nya yang kudus, hai segenap batinku! Pujilah Yehuwa, hai jiwaku, dan janganlah lupakan segala kebaikan-Nya!'},
  {peran:'Umat', teks:'Oleh doa Sang Theotokos, Mukhalis, selamatkan kami.'},
  {peran:'Pembaca', teks:'Dia yang mengampuni segala kesalahanmu, yang menyembuhkan segala penyakitmu, Yehuwa adalah penyayang dan pengasih, panjang sabar dan berlimpah kasih setia.'},
  {peran:'Umat', teks:'Oleh doa Sang Theotokos, Mukhalis, selamatkan kami.'},
  {peran:'Pembaca', teks:'Pujilah Yehuwa, hai jiwaku! Terpujilah Engkau Yehuwa.'},
  {peran:'Umat', teks:'Oleh doa Sang Theotokos, Mukhalis, selamatkan kami.'},
  {peran:'Presbiter', teks:'Karena bagi-Mulah semua kemuliaan, hormat dan sembah, bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'}]},
 {part:'litani-kecil', judul:'Litani Kecil'},
 {judul:'Antifon Kedua', blok:[
  {peran:'Umat', teks:'Selamatkan kami, Anak Allah, yang telah bangkit dari mati (hari biasa: yang disembah segenap orang kudus), yang menyanyi pada-Mu: "Haleluya".'},
  {peran:'Pembaca', teks:'Pujilah Yehuwa, hai jiwaku! Aku hendak memuliakan Yehuwa selama aku hidup, dan bermazmur bagi Allahku selagi aku ada.'},
  {peran:'Umat', teks:'Selamatkan kami, Anak Allah, yang telah bangkit dari mati, yang menyanyi pada-Mu: "Haleluya".'},
  {peran:'Pembaca', teks:'Janganlah percaya kepada para bangsawan, kepada anak manusia yang tidak dapat memberikan keselamatan. Apabila nyawanya melayang, ia kembali ke tanah, pada hari itu juga lenyaplah maksud-maksudnya.'},
  {peran:'Umat', teks:'Selamatkan kami, Anak Allah, yang telah bangkit dari mati, yang menyanyi pada-Mu: "Haleluya".'},
  {peran:'Pembaca', teks:'Yehuwa itu Raja untuk selama-lamanya, Allahmu, ya Sion, turun-temurun.'},
  {peran:'Bersama-sama', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nYa Anak Tunggal dan Sang Firman Allah, yang ada dalam baka, dan berkehendak demi keselamatan kita jadi daging, dari Sang Theotokos Suci, dan Yang Selalu Perawan Maria, tanpa berubah jadi manusia. Dan disalibkan, ya Kristus Allah kami, oleh mati menginjak-injak maut, satu dari Sang Tritunggal Kudus, dimuliakan bersama Sang Bapa, dan juga Sang Roh Kudus; selamatkan kami.'}]},
 {part:'litani-kecil', judul:'Litani Kecil'},
 {judul:'Antifon Ketiga / Sabda Bahagia', blok:[
  {peran:'Umat', teks:'Berbahagialah orang yang miskin di hadapan Allah, karena merekalah yang empunya Kerajaan Surga.\nBerbahagialah orang yang berdukacita, karena mereka akan dihibur.\nBerbahagialah orang yang lemah lembut, karena mereka akan memiliki bumi.\nBerbahagialah orang yang lapar dan haus akan kebenaran, karena mereka akan dipuaskan.\nBerbahagialah orang yang murah hatinya, karena mereka akan beroleh kemurahan.\nBerbahagialah orang yang suci hatinya, karena mereka akan melihat Allah.\nBerbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.\nBerbahagialah orang yang dianiaya oleh sebab kebenaran, karena merekalah yang empunya Kerajaan Surga.\nBerbahagialah kamu, jika karena Aku kamu dicela dan dianiaya dan kepada-Mu difitnahkan segala yang jahat.\nBersukacita dan bergembiralah, karena upahmu besar di surga, sebab demikian juga telah dianiaya nabi-nabi yang sebelum kamu.'},
  {peran:'Rubrik', teks:'Di antara ayat Sabda Bahagia di atas, troparion hari ini disisipkan (lihat bagian berikut). Pada hari Minggu dapat diganti Kidung Apolitikion Kebangkitan menurut Irama.'}]},
 {slot:'troparia'},
 {judul:'Arak-arakan Injil (Arakan Masuk Kecil)', blok:[
  {peran:'Diakon', teks:'Mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Rubrik', teks:'Presbiter dan Diakon melakukan arak-arakan dengan Kitab Injil melalui pintu Utara; doa arakan masuk dibacakan (teks lengkap dalam PDF).'},
  {peran:'Diakon', teks:'Berkatilah, ya Bapa, arak-arakan masuk ini.'},
  {peran:'Presbiter', teks:'Diberkatilah arak-arakan masuk ke dalam tempat-Mu yang kudus, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Diakon', teks:'Amin. Hikmat! Tegak waspadalah!'},
  {peran:'Umat', teks:'Mari kita menyembah dan bersujud pada Kristus. Selamatkan kami Anak Allah, yang t\'lah bangkit dari mati (hari lain: yang disembah segenap orang kudus; hari raya Theotokos: oleh doa Sang Theotokos), yang bernyanyi pada-Mu: Haleluya!'}]},
 {slot:'kontakion'},
 {part:'trisagion', judul:'Kidung Trisuci (Trisagion)'},
 {slot:'prokeimenon'},
 {slot:'epistle'},
 {judul:'Menjelang Injil', blok:[
  {peran:'Umat', teks:'Haleluya, haleluya, haleluya.'},
  {peran:'Diakon', teks:'Mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Rubrik', teks:'Imam mendaraskan doa penerangan Injil dengan suara rendah (teks lengkap dalam PDF), lalu memberkati Diakon yang akan membacakan Injil.'},
  {peran:'Diakon', teks:'Hikmat! Tegak bangkitlah! Mari kita mendengarkan Injil Suci!'},
  {peran:'Presbiter', teks:'Damai sejahtera bagi semua.'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'},
  {peran:'Diakon', teks:'Pembacaan dari Injil Suci menurut… (lihat bacaan hari ini di bawah).'},
  {peran:'Presbiter', teks:'Mari kita memperhatikan.'},
  {peran:'Umat', teks:'Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.'}]},
 {slot:'gospel'},
 {judul:'Sesudah Injil dan Khotbah', blok:[
  {peran:'Umat', teks:'Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.'},
  {peran:'Rubrik', teks:'Khotbah disampaikan oleh Presbiter atau orang yang terlatih dalam dasar-dasar iman Orthodox.'}]},
 {judul:'Doa Ektenia (Doa Penuh Semangat)', blok:[
  {peran:'Diakon', teks:'Marilah kita mengatakan dengan seluruh jiwa kita dan dengan seluruh pikiran kita, mari kita mengatakan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Ya Tuhan Yang Mahakuasa, Allah, Bapa kami, kami berdoa kepada-Mu, dengarkan dan kasihanilah.\nKasihanilah kami, ya Allah, menurut belas kasihan-Mu yang besar, kami berdoa kepada-Mu, dengarkan dan kasihanilah.'},
  {peran:'Umat', teks:'Tuhan kasihanilah. (3x)'},
  {peran:'Diakon', teks:'Lagi kami berdoa bagi Episkop Agung kami…, Metropolitan kami…\nLagi kami berdoa bagi saudara-saudara kami: para Presbiter, Presbiter rahib, Diakon, Diakon rahib dan para rahib dan rahibah serta semua saudara kami dalam Kristus.\nLagi kami berdoa bagi pengasihan, hidup, damai, kesehatan, keselamatan dan kunjungan dan pengampunan dosa-dosa dari hamba-Mu… (nama) dan semua orang Kristen Orthodox yang saleh, yang hidup dan tinggal di sini.\nLagi kami berdoa bagi para pendiri yang terberkati dan selalu dikenang dari Gereja kudus ini… (nama) dan semua bapa dan saudara kami, Orthodox yang telah meninggalkan hidup ini sebelum kami, yang tertidur dalam Tuhan di sini dan di mana saja.\nLagi kami berdoa bagi mereka yang menghasilkan buah dan melakukan pekerjaan-pekerjaan yang baik di dalam rumah kudus dan terhormat ini, bagi mereka yang melayani dan bagi mereka yang mengidung dan bagi semua orang yang hadir di sini, yang menantikan belas kasih-Mu yang agung dan besar.'},
  {peran:'Umat', teks:'Tuhan kasihanilah. (3x untuk setiap permohonan.)'},
  {peran:'Presbiter', teks:'Karena Engkaulah Allah Yang Mahakasih dan Pengasih manusia, dan kepada-Mu kami sampaikan kemuliaan kepada Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'}]},
 {judul:'Litani bagi Para Katekumen', blok:[
  {peran:'Diakon', teks:'Berdoalah kepada Tuhan, ya para katekumen.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Marilah kita berdoa, ya kaum beriman, bagi para katekumen, agar Tuhan akan memberi belas kasih kepada mereka.\nAgar Tuhan mengajar mereka Firman kebenaran.\nAgar Tuhan menyatakan Injil kebenaran kepada mereka.\nAgar Tuhan mempersatukan mereka dengan Gereja-Nya yang kudus, katolik dan apostolik.\nSelamatkanlah; kasihanilah; tolonglah; dan lindungilah mereka, ya Allah, dengan rahmat-Mu.\nTundukkanlah kepalamu kepada Tuhan, ya para katekumen.'},
  {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'},
  {peran:'Rubrik', teks:'Imam mendaraskan doa bagi katekumen (PDF), lalu:'},
  {peran:'Diakon', teks:'Semua katekumen keluarlah. Semua katekumen keluarlah. Jangan sampai ada katekumen yang tertinggal.'}]},
 {judul:'Liturgi Umat Percaya', blok:[
  {peran:'Diakon', teks:'Semua umat percaya, lagi sekali lagi dalam damai sejahtera, mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Tolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah, dengan rahmat-Mu. Hikmat!'},
  {peran:'Rubrik', teks:'Imam mendaraskan doa kelayakan diri (PDF). Litani kedua umat percaya diulangi, lalu:'}]},
 {judul:'Kidung Kerubim', blok:[
  {peran:'Presbiter', teks:'Kita yang secara rahasia menggambarkan kerubim, mengidungkan Kidung Trisuci kepada Sang Tritunggal yang memberi hidup. Marilah kita singkirkan segala kekuatiran dunia,'},
  {peran:'Diakon', teks:'supaya kita boleh menerima Raja dari segala sesuatu yang secara tak tampak diiring oleh bala malaikat. Haleluya.'}]},
 {judul:'Arak-arakan Agung', blok:[
  {peran:'Rubrik', teks:'Pendupaan, lalu benda-benda anugerah kudus diarak dari meja prothesis melalui pintu Utara kembali ke mezbah kudus. Mazmur 51 dan doa-doa persiapan selengkapnya dalam PDF.'},
  {peran:'Diakon', teks:'Kiranya Tuhan Allah kita mengingat kita semua di dalam kerajaan-Nya, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Presbiter', teks:'Bagi Episkop Agung kita…, Metropolitan kita… dan semua saudara kita dalam Kristus; bagi presiden kita, para pejabat negara kita, dan angkatan bersenjata kita; bagi para hamba Allah yang Orthodox…; bagi para hamba Allah yang Orthodox yang telah pergi meninggalkan hidup ini dalam pengharapan akan kebangkitan dan hidup kekal… (nama): kiranya Tuhan Allah kita mengingat mereka di dalam kerajaan-Nya, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin. (untuk setiap permohonan)\nRaja dari segala sesuatu yang secara tak tampak diiring oleh bala malaikat, haleluya, haleluya, haleluya.'},
  {peran:'Presbiter', teks:'Yusuf yang terhormat, ketika telah menurunkan tubuh-Mu yang tanpa cacat dari kayu dan membungkusnya dengan kain lenan putih dan rempah-rempah wangi, dengan dukacita, menempatkannya dalam kuburan baru.'}]},
 {part:'litani-permohonan', judul:'Doa-doa Permohonan'},
 {judul:'Cium Kudus dan Pengakuan Iman', blok:[
  {peran:'Presbiter', teks:'Damai sejahtera bagi semua.'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'},
  {peran:'Diakon', teks:'Marilah kita mengasihi satu sama lain, agar dengan satu pikiran kita boleh mengaku.'},
  {peran:'Umat', teks:'Sang Bapa, Sang Putra, serta Sang Roh Kudus, Tritunggal satu dalam dzat dan tak terpisahkan.'},
  {peran:'Diakon', teks:'Pintu gerbang! Pintu gerbang! Dalam hikmat! Mari kita memperhatikan.'}]},
 {part:'pengakuan-iman', judul:'Pengakuan Iman Nikea'},
 {id:'anafora', judul:'Anafora (Kurban Syukur Agung)', blok:[
  {peran:'Diakon', teks:'Mari kita berdiri tegak dengan baik. Mari berdiri dengan rasa gentar dan khusyuk. Marilah memperhatikan, agar kita boleh mempersembahkan kurban kudus ini dalam damai sejahtera.'},
  {peran:'Umat', teks:'Pengasihan damai, persembahan pujian.'},
  {peran:'Presbiter', teks:'Kasih karunia Tuhan kita Yesus Kristus, dan kasih Allah Sang Bapa, serta persekutuan Sang Roh Kudus, menyertai engkau semua.'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'},
  {peran:'Presbiter', teks:'Mari kita mengangkat hati kita.'},
  {peran:'Umat', teks:'Telah kami angkatkan kepada Tuhan.'},
  {peran:'Presbiter', teks:'Marilah kita menyampaikan rasa syukur kepada Tuhan.'},
  {peran:'Umat', teks:'Sungguhlah patut dan benar.'},
  {peran:'Rubrik', teks:'Imam mendaraskan doa Anafora dengan suara rendah (teks lengkap dalam PDF), lalu dengan suara keras:'},
  {peran:'Presbiter', teks:'Sambil menyanyi, menyuarakan, meneriakkan dan mengatakan kidung keunggulan:'},
  {peran:'Umat', teks:'Kudus, Kudus, Kudus, Yehuwa Sabaoth, bumi dan surga penuhlah kemuliaan-Mu. Hosana di tempat tinggi, terpujilah Dia yang datang di dalam nama Tuhan. Hosana di tempat tinggi.'},
  {peran:'Presbiter', teks:'Ambillah, makanlah, inilah tubuh-Ku, yang dipecah-pecahkan bagi kamu, bagi pengampunan dosa-dosa.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Presbiter', teks:'Minumlah engkau semua darinya. Inilah darah-Ku, dari Perjanjian Baru, yang telah dicurahkan untukmu dan untuk banyak orang, bagi pengampunan dosa-dosa.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Presbiter', teks:'Benda-benda anugerah yang dari milik-Mu, kepada-Mu kami persembahkan, bagi semua dan melalui semua.'},
  {peran:'Umat', teks:'Engkau kami puji, Engkau kami berkati, pada-Mu kami bersyukur, ya Tuhan, serta pada-Mu kami memohon, ya Allah kami.'},
  {peran:'Rubrik', teks:'Epiklesis — permohonan turunnya Roh Kudus:'},
  {peran:'Diakon', teks:'Berkatilah, ya Bapa, roti kudus ini.'},
  {peran:'Presbiter', teks:'Serta buatlah roti ini tubuh Kristus-Mu yang mulia.'},
  {peran:'Diakon', teks:'Amin. Berkatilah, ya Bapa, cawan kudus ini.'},
  {peran:'Presbiter', teks:'Dan apa yang ada dalam cawan ini, darah Kristus-Mu yang mulia.'},
  {peran:'Diakon', teks:'Amin. Berkatilah, ya Bapa, keduanya.'},
  {peran:'Presbiter', teks:'Ubahkan mereka dengan Roh-Mu yang kudus.'},
  {peran:'Diakon', teks:'Amin. Amin. Amin.'},
  {peran:'Presbiter', teks:'Teristimewa bagi ibu kita yang tersuci, murni, terberkati dan mulia: Sang Theotokos dan Yang Selalu Perawan Maria.'},
  {peran:'Umat', teks:'Sungguhlah patut dan benar, memberkatimu, ya Sang Theotokos, yang selalu terberkati dan sangat termurni serta bunda dari Allah kita. Lebih terhormat dari kerubim, tak terbanding lebih mulianya dari para serafim, dan tanpa cacat cela melahirkan Allah Sang Sabda, sungguh kaulah Theotokos, engkau kujunjung tinggi.'},
  {peran:'Rubrik', teks:'Imam melanjutkan peringatan orang kudus, yang hidup dan yang wafat (diptych), lalu dengan suara keras:'},
  {peran:'Presbiter', teks:'Dan karuniakanlah agar dengan satu suara dan satu hati kami boleh memuliakan dan memuji nama-Mu yang agung dan hebat, Sang Bapa, dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Presbiter', teks:'Kasih karunia dari Allah kita Yang Mahabesar, dan Juruselamat kita Yesus Kristus, kiranya menyertai engkau semua.'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'}]},
 {judul:'Litani Sesudah Anafora', blok:[
  {peran:'Diakon', teks:'Setelah memperingati semua orang-orang suci, lagi sekali lagi, dalam damai sejahtera mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Bagi benda-benda anugerah yang mulia, yang telah dipersembahkan dan disucikan ini, mari kita berdoa kepada Tuhan.\nAgar Allah kita Yang Maha Pengasih, yang telah menerimanya pada mezbah-Nya yang surgawi dan tak tampak oleh mata, bagi napas bau-bauan harum rohani, mengirimkan kita rahmat ilahi, dan karunia Sang Roh Kudus, mari kita berdoa kepada Tuhan.\nBagi pelepasan kita dari semua kesesakan, murka, bahaya, dan kebutuhan, mari kita berdoa kepada Tuhan.\nTolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah dengan rahmat-Mu.\nBagi sepenuh hari ini, agar boleh hidup sempurna, suci, damai dan tanpa berdosa, mari kita memohon kepada Tuhan.'},
  {peran:'Umat', teks:'Kabulkanlah ini ya Tuhan. (untuk setiap permohonan berikut)'},
  {peran:'Diakon', teks:'Bagi malaikat damai, pembimbing yang setia, penjaga jiwa dan tubuh kita; bagi pengampunan dan penghapusan dosa-dosa dan pelanggaran-pelanggaran kita; bagi segala hal yang baik dan berguna bagi jiwa kita dan bagi perdamaian dunia; agar kita menghabisi sisa hidup kita dalam damai sejahtera dan pertobatan; agar akhir hidup kita secara Kristen, tanpa siksaan, tanpa cela, dan damai sejahtera, serta bagi pertanggungjawaban yang baik di hadapan takhta pengadilan Kristus yang menakutkan itu, mari kita memohon kepada Tuhan.\nSementara kita memohon bagi persatuan iman, dan bagi persekutuan Sang Roh Kudus, marilah kita menyerahkan diri kita sendiri, seorang pada yang lain, serta segenap hidup kita kepada Kristus Allah kita.'},
  {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'},
  {peran:'Presbiter', teks:'Dan anggaplah kami, ya Baginda, layak agar kami dengan keberanian, tanpa penghukuman, berani untuk memanggil Engkau, Allah sorgawi sebagai Bapa, dan mengatakan:'}]},
 {part:'bapa-kami', judul:'Doa Bapa Kami'},
 {judul:'Menjelang Perjamuan Kudus', blok:[
  {peran:'Presbiter', teks:'Damai bagi semua.'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'},
  {peran:'Diakon', teks:'Marilah kita tundukkan kepala kita kepada Tuhan.'},
  {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'},
  {peran:'Rubrik', teks:'Imam mendaraskan doa penundukan kepala (PDF), lalu:'},
  {peran:'Diakon', teks:'Marilah kita memperhatikan!'},
  {peran:'Presbiter', teks:'Benda-benda suci bagi orang-orang suci.'},
  {peran:'Umat', teks:'Satu saja yang suci, satu saja yang Tuhan, Yesus Kristus, bagi kemuliaan Allah, Bapa. Amin.\nPujilah Tuhan dari surga, pujilah Dia di tempat tinggi. Haleluya, haleluya, haleluya.'}]},
 {part:'doa-pra-perjamuan', judul:'Doa Pra-Perjamuan Kudus'},
 {judul:'Perjamuan Kudus', blok:[
  {peran:'Diakon', teks:'Dengan rasa takut kepada Allah, dengan iman dan dengan kasih, datang mendekatlah.'},
  {peran:'Umat', teks:'Terberkatilah Dia yang datang di dalam nama Tuhan. Allah itulah Tuhan dan telah menyatakan diri-Nya kepada kita.'},
  {peran:'Presbiter', teks:'Hamba Allah… (nama) diberikan tubuh dan darah Tuhan dan Allah dan Juruselamat kita Yesus Kristus, bagi pengampunan dosa-dosa dan hidup kekal.'},
  {peran:'Rubrik', teks:'Umat maju satu per satu menerima Perjamuan Kudus; paduan suara mengidungkan kidung yang ditentukan.'}]},
 {judul:'Syukur Sesudah Perjamuan', blok:[
  {peran:'Presbiter', teks:'Ya Allah, selamatkanlah umat-Mu dan berkatilah warisan milik-Mu.'},
  {peran:'Umat', teks:'Kita telah melihat terang benar, telah terima Sang Roh dari surga. Kita telah temukan iman benar, menyembah Sang Tritunggal yang tak terpisahkan. Dialah yang menyelamatkan kita.'},
  {peran:'Presbiter', teks:'Terpujilah Allah kita, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin. Biarlah mulut kami dipenuhi dengan pujian-Mu, ya Tuhan, agar kami dapat menyanyikan kemuliaan-Mu. Engkau telah membuat kami layak untuk ikut ambil bagian dalam pesta mistika-Mu yang kudus. Jagailah kami dalam kekudusan-Mu, agar kami tetap tinggal dalam kebenaran-Mu sepanjang hari. Haleluya, haleluya, haleluya.'},
  {peran:'Diakon', teks:'Marilah tegak berdiri. Setelah dengan layak kita menerima rahasia Kristus yang bersifat ilahi, kudus, murni, surgawi, memberi hidup dan hebat, dengan layak marilah kita bersyukur kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Tolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah, dengan rahmat-Mu.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Diakon', teks:'Sambil memohon kepada Tuhan agar segenap hari ini kiranya kita boleh hidup sempurna, suci, damai, dan tanpa berbuat dosa, marilah kita menyerahkan diri kita sendiri, dan seorang kepada yang lain, serta segenap hidup kita kepada Kristus Allah kita.'},
  {peran:'Umat', teks:'Kepada-Mu, ya Tuhan.'},
  {peran:'Presbiter', teks:'Karena Engkau adalah kekudusan kami dan kepada-Mu kami sampaikan kemuliaan, kepada Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'}]},
 {judul:'Doa di Balik Amvon dan Pembubaran', blok:[
  {peran:'Presbiter', teks:'Marilah kita keluar dengan damai.'},
  {peran:'Umat', teks:'Di dalam nama Tuhan.'},
  {peran:'Diakon', teks:'Mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah.'},
  {peran:'Presbiter', teks:'Ya Tuhan, berkatilah orang yang memuji-Mu dan sucikanlah orang yang meletakkan keyakinannya kepada-Mu. Selamatkanlah umat-Mu dan berkatilah warisan milik-Mu. Lindungilah tubuh Gereja-Mu sepenuhnya. Serta sucikanlah mereka yang mencintai keindahan rumah-Mu. Muliakanlah mereka dengan kuasa ilahi-Mu dan jangan tinggalkan kami yang meletakkan harapan kami kepada-Mu. Anugerahkanlah damai sejahtera kepada dunia-Mu, kepada Gereja-gereja-Mu, kepada pemangku jabatan rohaniwan, kepada pemimpin-pemimpin negara kami, kepada angkatan bersenjata kami, dan kepada semua umat-Mu. Karena segala pemberian yang baik serta setiap karunia yang sempurna berasal dari atas, turun dari Engkau, Bapa segala terang. Kepada-Mu kami sampaikan kemuliaan, dan ucapan syukur serta penyembahan, kepada Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang, dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin. Terpujilah kiranya nama dari Tuhan, mulai sekarang dan sampai selamanya. (3x)'},
  {peran:'Diakon', teks:'Mari kita berdoa kepada Tuhan.'},
  {peran:'Umat', teks:'Tuhan kasihanilah. (3x) Ya Bapa Presbiter, sampaikanlah berkat.'},
  {peran:'Presbiter', teks:'Kiranya berkat Tuhan dan pengasihan-Nya turun atas saudara sekalian melalui rahmat ilahi-Nya serta kasih-Nya akan manusia, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Presbiter', teks:'Kemuliaan bagi-Mu, ya Kristus dan Allah kami dan harapan kami, kemuliaan bagi-Mu.'},
  {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus sekarang dan selalu, serta sepanjang segala abad. Amin.'},
  {peran:'Presbiter', teks:'Kiranya Sang Kristus Allah kita yang benar, yang telah bangkit dari mati, menyelamatkan dan mengasihi kita semua, sebagai Allah Yang Mahabaik, Yang Mahakasih, dan Pengasih manusia. Melalui doa permohonan dari Ibu-Nya yang tersuci dan yang murni; melalui kuasa salib yang mulia dan yang memberi hidup; melalui perlindungan dari kuasa-kuasa surgawi; melalui doa permohonan dari pembuka jalan dan nabi yang mulia: Yohanes Pembaptis; doa permohonan dari para rasul yang mulia dan yang ternama; doa permohonan dari para martir yang suci dan mulia, dan unggul; doa permohonan dari Bapa Suci… (nama Gereja) yang diilhami oleh Allah; doa permohonan dari datuk moyang Sang Kristus, kakek Yoyakim dan nenek Hana; doa permohonan dari Janasuci… (yang namanya kita peringati hari ini), serta doa permohonan dari semua para janasuci: kasihanilah kami dan selamatkanlah kami, karena Engkau adalah baik dan pengasih manusia.'},
  {peran:'Presbiter', teks:'Melalui doa-doa para bapa suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Rubrik', teks:'Umat maju menerima antidoron dan mencium tangan kanan Presbiter. Doa syukur sesudah Perjamuan Kudus selengkapnya dalam PDF.'}]}
];

/* ---- Liturgi Js. Basilius Agung: kerangka sama, anafora berbeda ---- */
const anaforaBasil = [
 {peran:'Diakon', teks:'Mari kita berdiri tegak dengan baik. Mari berdiri dengan rasa gentar dan khusyuk. Marilah memperhatikan, agar kita boleh mempersembahkan penyembahan kudus ini dalam damai sejahtera.'},
 {peran:'Umat', teks:'Pengasihan damai, persembahan pujian.'},
 {peran:'Presbiter', teks:'Kasih karunia Tuhan kita Yesus Kristus, dan kasih Allah Sang Bapa, serta persekutuan Sang Roh Kudus, menyertai engkau semua.'},
 {peran:'Umat', teks:'Dan bagi rohmu juga.'},
 {peran:'Presbiter', teks:'Mari kita mengangkat hati kita.'},
 {peran:'Umat', teks:'Telah kami angkatkan kepada Tuhan.'},
 {peran:'Presbiter', teks:'Marilah kita menghaturkan rasa syukur kepada Tuhan.'},
 {peran:'Umat', teks:'Sungguhlah patut dan benar.'},
 {peran:'Rubrik', teks:'Anafora Js. Basilius Agung yang panjang didaraskan imam dengan suara rendah (teks lengkap dalam PDF Liturgi Basilius Agung), lalu dengan suara keras:'},
 {peran:'Presbiter', teks:'Sambil menyanyi, menyuarakan, meneriakkan dan mengatakan kidung keunggulan:'},
 {peran:'Umat', teks:'Kudus, Kudus, Kudus, Yehuwa Sabaoth, bumi dan sorga penuhlah kemuliaan-Mu. Hosana di tempat tinggi, terpujilah Dia yang datang di dalam nama Tuhan. Hosana di tempat tinggi.'},
 {peran:'Presbiter', teks:'Ambillah, makanlah, inilah tubuh-Ku, yang dipecah-pecahkan bagi kamu, bagi pengampunan dosa-dosa.'},
 {peran:'Umat', teks:'Amin.'},
 {peran:'Presbiter', teks:'Minumlah engkau semua darinya, inilah darah-Ku, dari Perjanjian Baru, yang telah dicurahkan untukmu dan untuk banyak orang, bagi pengampunan dosa-dosa.'},
 {peran:'Umat', teks:'Amin.'},
 {peran:'Presbiter', teks:'Benda-benda anugerah yang dari milik-Mu, kepada-Mu kami persembahkan, bagi semua dan melalui semua.'},
 {peran:'Umat', teks:'Engkau kami puji, Engkau kami berkati, pada-Mu kami bersyukur, ya Tuhan, serta pada-Mu kami memohon, ya Allah kami.'},
 {peran:'Diakon', teks:'Berkatilah, ya Bapa, roti kudus ini.'},
 {peran:'Presbiter', teks:'Roti ini menjadi pada dirinya sendiri Tubuh yang mulia dari Tuhan dan Allah dan Juruselamat kami, Yesus Kristus.'},
 {peran:'Diakon', teks:'Amin. Berkatilah, ya Bapa, cawan kudus ini.'},
 {peran:'Presbiter', teks:'Dan cawan menjadi pada dirinya sendiri Darah yang mulia dari Tuhan dan Allah serta Juruselamat kami, Yesus Kristus.'},
 {peran:'Diakon', teks:'Amin. Berkatilah, ya Bapa, keduanya.'},
 {peran:'Presbiter', teks:'Yang telah dicurahkan bagi kehidupan dan keselamatan dunia.'},
 {peran:'Diakon', teks:'Amin. Amin. Amin.'},
 {peran:'Presbiter', teks:'Teristimewa bagi Ibu kita yang tersuci, murni, terberkati dan mulia: Sang Theotokos dan Yang Selalu Perawan Maria.'},
 {peran:'Umat', teks:'Sungguhlah patut dan benar, memberkatimu, ya Sang Theotokos, yang selalu terberkati dan sangat termurni serta bunda dari Allah kita. Lebih terhormat dari kerubim, tak terbanding lebih mulianya dari para serafim, dan tanpa cacat cela melahirkan Allah Sang Sabda, sungguh kaulah Theotokos, engkau kujunjung tinggi.'},
 {peran:'Presbiter', teks:'Dan karuniakanlah agar dengan satu suara dan satu hati kami boleh memuliakan dan memuji nama-Mu yang agung dan hebat, Sang Bapa, dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.'},
 {peran:'Umat', teks:'Amin.'},
 {peran:'Presbiter', teks:'Kasih karunia dari Allah kita yang Mahabesar, dan Juruselamat kita Yesus Kristus, kiranya menyertai engkau semua.'},
 {peran:'Umat', teks:'Dan bagi rohmu juga.'}
];
const B = K.map(p => p.id === 'anafora' ? {id:'anafora', judul:'Anafora Js. Basilius Agung', blok:anaforaBasil} : p);

/* ---- Ibadah Tipika ---- */
const T = [
 {judul:'Pembukaan', blok:[
  {peran:'Pemimpin', teks:'Melalui doa-doa dari para Bapa Suci ya Tuhan Yesus, Allah kami, kasihanilah dan selamatkanlah kami. Amin.'},
  {peran:'Jemaat', teks:'Kemuliaan bagi-Mu ya Allah kami, kemuliaan bagi-Mu.\nYa Raja Sorgawi, Penghibur, Roh Kebenaran, yang hadir di segala tempat serta yang memenuhi segala sesuatu, harta simpanan segala yang baik serta Sang Pemberi Hidup, datanglah dan tinggallah di dalam kami serta bersihkanlah kami dari segala kenajisan, dan selamatkanlah jiwa kami, ya Yang Mahabaik.'}]},
 {part:'doa-trisagion', judul:'Doa Trisagion'},
 {part:'bapa-kami', judul:'Doa Bapa Kami'},
 {judul:'Seruan dan Litani Damai', blok:[
  {peran:'Jemaat', teks:'Tuhan kasihanilah. (12x)\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nMarilah kita menyembah dan bersujud kepada Raja dan Allah kita.\nMarilah kita menyembah dan bersujud kepada Kristus, Raja dan Allah kita.\nMarilah kita menyembah dan bersujud kepada Kristus sendiri, Raja dan Allah kita.'}]},
 {part:'litani-damai', judul:'Litani Damai'},
 {judul:'Mazmur 103 dan Mazmur 146', blok:[
  {peran:'Pembaca', teks:'Pujilah Yehuwah, hai jiwaku! Pujilah nama-Nya yang kudus, hai segenap batinku! Pujilah Yehuwah, hai jiwaku, dan janganlah lupakan segala kebaikan-Nya! (Mazmur 103)'},
  {peran:'Rubrik', teks:'Teks lengkap Mazmur 103 dan Mazmur 146 mengikuti buku Tipika (PDF di atas) atau Alkitab SABDA: https://alkitab.sabda.org/passage.php?passage=Mazmur 103; https://alkitab.sabda.org/passage.php?passage=Mazmur 146'},
  {peran:'Pembaca', teks:'Pujilah Yehuwah, hai jiwaku! Aku hendak memuliakan Yehuwah selama aku hidup, dan bermazmur bagi Allahku selagi aku ada. (Mazmur 146)'}]},
 {part:'pengakuan-iman', judul:'Pengakuan Iman Nikea'},
 {judul:'Arak-arakan Injil dan Kidung Hari Ini', blok:[
  {peran:'Pemimpin', teks:'Terberkatilah arak-arakan masuk para orang kudus-Mu, sekarang dan selalu, serta sepanjang segala abad. Amin. Hikmat! Tegak waspadalah!'},
  {peran:'Jemaat', teks:'Mari kita menyembah dan bersujud pada Kristus. Selamatkan kami Anak Allah yang telah bangkit dari mati, yang bernyanyi pada-Mu: Halleluyah!'}]},
 {slot:'troparia'},
 {judul:'Sabda Bahagia', blok:[
  {peran:'Jemaat', teks:'Ingatlah kami, ya Tuhan, apabila Engkau datang dalam Kerajaan-Mu.\nBerbahagialah orang yang miskin di hadapan Allah, karena merekalah yang empunya Kerajaan Sorga.\nBerbahagialah orang yang berdukacita, karena mereka akan dihibur.\nBerbahagialah orang yang lemah lembut, karena mereka akan memiliki bumi.\nBerbahagialah orang yang lapar dan haus akan kebenaran, karena mereka akan dipuaskan.\nBerbahagialah orang yang murah hatinya, karena mereka akan beroleh kemurahan.\nBerbahagialah orang yang suci hatinya, karena mereka akan melihat Allah.\nBerbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.\nBerbahagialah orang yang dianiaya oleh sebab kebenaran, karena merekalah yang empunya Kerajaan Sorga.\nBerbahagialah kamu, jika karena Aku kamu dicela dan dianiaya dan kepadamu difitnahkan segala yang jahat.\nBersukacita dan bergembiralah, karena upahmu besar di sorga, sebab demikian juga telah dianiaya nabi-nabi yang sebelum kamu.\nKemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.'}]},
 {slot:'kontakion'},
 {part:'trisagion', judul:'Kidung Trisagion'},
 {slot:'prokeimenon'},
 {slot:'epistle'},
 {slot:'gospel'},
 {judul:'Sesudah Khotbah', blok:[
  {peran:'Jemaat', teks:'Ingatlah akan kami ya Tuhan, apabila Engkau datang dalam Kerajaan-Mu. Ingatlah kami, ya Baginda, apabila Engkau datang dalam Kerajaan-Mu. Ingatlah akan kami ya Mahakudus, apabila Engkau datang dalam Kerajaan-Mu.\nSegenap tentara sorgawi memuliakan-Mu dan mengatakan: Kudus, kudus, kuduslah Tuhan bala tentara Sorga dan bumi penuhlah kemuliaan-Mu.\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nHapuskanlah, dan maafkanlah dan ampunilah segala kesalahan kami, baik yang sengaja maupun yang tidak sengaja, pada waktu malam maupun siang, dalam perkataan maupun dalam tindakan, dalam pikiran maupun angan-angan. Kasihanilah kami ya Allah, karena Engkaulah Yang Mahabaik dan Maha Mengasihi manusia.'}]},
 {part:'bapa-kami', judul:'Doa Bapa Kami'},
 {part:'litani-permohonan', judul:'Doa-doa Permohonan'},
 {judul:'Pengambilan Ekaristi (bila ada Romo/Diaken dan Ekaristi yang telah dipersiapkan)', blok:[
  {peran:'Rubrik', teks:'Bagian ini hanya dilakukan bila hadir Presbiter atau Diaken dengan Ekaristi yang sudah dipersiapkan dari Liturgi Suci sebelumnya.'}]},
 {part:'doa-pra-perjamuan', judul:'Doa Persiapanenerimaan'},
 {judul:'Sesudah Perjamuan', blok:[
  {peran:'Jemaat', teks:'Engkaulah satu-satunya Yang Maha Kudus, satu-satunya Tuhan, Yesus Kristus, bagi kemuliaan Allah Bapa. Amin.'},
  {peran:'Rubrik', teks:'Mazmur 34 dibaca bersahut-sahutan antara pemimpin dan jemaat; teks lengkap dalam PDF Tipika dan SABDA: https://alkitab.sabda.org/passage.php?passage=Mazmur 34'}]},
 {judul:'Doa Penutup', blok:[
  {peran:'Pemimpin', teks:'Kiranya Sang Kristus Allah kita yang benar, yang telah bangkit dari mati, melalui doa permohonan dari Ibu-Nya yang suci dan murni dan segenap orang kudus-Nya, mengasihani dan menyelamatkan kita, karena Dia itu Yang Maha Baik dan Maha Mengasihi manusia.\nMelalui doa-doa dari para Bapa Suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami.'},
  {peran:'Jemaat', teks:'Amin.'}]}
];

/* ---- Paraklisis Singkat kepada Sang Theotokos ---- */
const PR = [
 {judul:'Pembukaan', blok:[
  {peran:'Presbiter', teks:'Terberkatilah Allah kita, sekarang dan selalu, serta sepanjang segala abad.'},
  {peran:'Umat', teks:'Amin.'}]},
 {judul:'Mazmur 143', blok:[
  {peran:'Pembaca', teks:'Ya TUHAN, dengarkanlah doaku, berilah telinga kepada permohonanku! Jawablah aku dalam kesetiaan-Mu, demi keadilan-Mu! Janganlah beperkara dengan hamba-Mu ini, sebab di antara yang hidup tidak seorang pun yang benar di hadapan-Mu.'},
  {peran:'Rubrik', teks:'Teks lengkap Mazmur 143 dalam PDF Paraklisis dan SABDA: https://alkitab.sabda.org/passage.php?passage=Mazmur 143'}]},
 {judul:'Allah Itulah Tuhan (Irama 4)', blok:[
  {peran:'Umat', teks:'Allah itulah Tuhan dan telah menyatakan diri-Nya kepada kita, terpujilah Dia yang datang di dalam nama Tuhan.\nBersyukurlah kepada Yehuwah dan serulah akan nama-Nya. (ulangi)\nSegenap bangsa telah mengelilingi aku, namun dalam nama Yehuwah aku telah mengalahkan mereka. (ulangi)\nHal ini adalah pekerjaan Yehuwah, serta mengherankan di mata kita. (ulangi)'}]},
 {judul:'Apolitikion kepada Theotokos (Irama 4)', blok:[
  {peran:'Umat', teks:'Pada Theotokos, mari kini dengan semangat sebagai pendosa hina. Mari sujud, berseru dari kedalaman jiwa kita. Ibu, datang, tolonglah, kasihanilah kami, cepat kami terhilang dalam banyaknya dosa. Jangan usir para hamba ini, karena hanya kau harapan kami.\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus.\nYa Sang Theotokos, kami tak akan berdiam akan semua karya dahsyatmu, kami yang tak layak. Jika kau tak doakan, siapa yang lepaskan kami dari marabahaya. Siapa yang jaga kami sampai kini terbebas, kami tak akan meninggalkan engkau, karena kau selalu menyelamatkan para hamba ini dari semua kesesakan.\nSekarang dan selalu, serta sepanjang segala abad. Amin.'}]},
 {judul:'Mazmur 51', blok:[
  {peran:'Pembaca', teks:'Kasihanilah aku, ya Allah, menurut kasih setia-Mu, hapuskanlah pelanggaranku menurut rahmat-Mu yang besar! Bersihkanlah aku seluruhnya dari kesalahanku, dan tahirkanlah aku dari dosaku!'},
  {peran:'Rubrik', teks:'Teks lengkap Mazmur 51 dalam PDF Paraklisis dan SABDA: https://alkitab.sabda.org/passage.php?passage=Mazmur 51'}]},
 {judul:'Kanon Paraklisis (Syair 1–9)', blok:[
  {peran:'Rubrik', teks:'Kanon lengkap (Irmos dan troparion Syair 1, 3, 4, 5, 6, 7, 8, 9) dengan jawaban "Sang Theotokos tersuci, doakan kami" mengikuti buku Paraklisis; teks lengkap pada PDF di atas agar tidak ada bait yang terpotong.'}]},
 {judul:'Kontakion (Irama 2)', blok:[
  {peran:'Umat', teks:'Perlindungan umat Kristen yang tak memalukan. Pensyafaat pada Salib Kudus yang tak tergoyahkan. Jangan tolak tangisan doa orang-orang dalam dosa. Malah datanglah, sebab kau baik, bawakan bantuanmu yang baik kepada kami yang berseru dalam iman padamu. Cepatlah memohon, segeralah mendoakan, sebagai perlindungan segenap waktu, Theotokos bagi yang menghormatimu.'}]},
 {judul:'Prokimenon dan Injil', blok:[
  {peran:'Presbiter', teks:'Aku akan mengingat nama-Mu yang Kudus dari keturunan sampai keturunan.\nDengarlah hai Sang Puteri dan lihatlah serta sendengkanlah telingamu, dan lupakan umatmu dan rumah ayahmu, dan Sang Raja akan berkenan akan kecantikanmu.'},
  {peran:'Presbiter', teks:'Hikmat! Tegak bangkitlah! Mari kita mendengarkan Injil Suci. Damai bagi semua!'},
  {peran:'Umat', teks:'Dan bagi rohmu juga.'},
  {peran:'Presbiter', teks:'Pembacaan diambil dari Injil Suci menurut Lukas 1:39-56. Mari kita memperhatikan.'},
  {peran:'Umat', teks:'Kemuliaan bagi-Mu, ya Tuhan, kemuliaan bagi-Mu.'},
  {peran:'Rubrik', teks:'Teks perikop: https://alkitab.sabda.org/passage.php?passage=Lukas 1:39-56 (teks lengkap juga dalam PDF Paraklisis).'},
  {peran:'Umat', teks:'Kemuliaan bagi-Mu, ya Tuhan, kemuliaan bagi-Mu.'}]},
 {judul:'Litani dan Syafaat', blok:[
  {peran:'Presbiter', teks:'Kasihanilah kami, ya Allah menurut belas kasihan-Mu yang besar, kami berdoa kepada-Mu, dengarkanlah dan kasihanilah.'},
  {peran:'Umat', teks:'Tuhan kasihanilah. (3x, juga untuk setiap permohonan berikut.)'},
  {peran:'Presbiter', teks:'Lagi kami berdoa bagi episkop kami (nama) serta segenap rohaniwan dan kaum awam di dalam Kristus.\nLagi kami berdoa bagi belas kasihan, hidup damai sejahtera, kesehatan, keselamatan, perkunjungan, pengampunan, dan penghapusan dosa-dosa para hamba Allah, semua orang Kristen Orthodox yang hidup saleh, para anggota, para pengurus gereja, serta para dermawan dari Gereja Kudus ini.\nLagi kami berdoa bagi para hamba Allah… (nama orang dan kebutuhan yang ditujukan dalam Paraklisis ini).\nLagi kami berdoa bagi keamanan Gereja Kudus dan kota ini, serta bagi segenap kota dan tanah ini dari penyakit menular, kelaparan, gempa bumi, banjir, kebakaran, dan pedang dari serbuan musuh, perang saudara, dan mati mendadak.\nLagi kami berdoa agar Tuhan Allah mendengarkan suara permohonan kita orang-orang berdosa ini dan mengasihani kita.'},
  {peran:'Presbiter', teks:'Ya Allah, selamatkanlah umat-Mu dan berkatilah warisan milik-Mu. Tengoklah umat-Mu dengan belas kasihan dan welas asih. Tinggikan kaum Orthodox kepada kemuliaan dan hujani kami dengan welas asih-Mu yang melimpah, melalui permohonan dari Ibu kami yang amat murni; melalui kuasa salib yang mulia dan memberi hidup; melalui perlindungan para kuasa sorgawi yang tak berjasad; permohonan dari para nabi yang terhormat dan mulia Yohanes Pembaptis; permohonan dari para rasul yang mulia dan ternama; permohonan dari para bapa suci dan Guru Jagad Agung Basilius Agung, Gregorius pakar theologi dan Yohanes Krisostomos; permohonan dari martir suci yang agung dan mulia; permohonan dari Janasuci… (nama gereja); permohonan dari datuk moyang Sang Kristus, kakek Yoakim dan nenek Hana; permohonan dari Janasuci… yang namanya kita peringati hari ini dan permohonan dari segenap orang suci: kami memohon kepada-Mu, ya Tuhan, Engkau yang satu-satunya Maha berbelaskasihan, dengarkanlah doa-doa kami orang-orang berdosa ini dan kasihanilah.'},
  {peran:'Umat', teks:'Tuhan kasihanilah. (12x)'}]},
 {part:'doa-trisagion', judul:'Doa Trisagion'},
 {part:'bapa-kami', judul:'Doa Bapa Kami'},
 {judul:'Troparion Penutup (Irama 6)', blok:[
  {peran:'Umat', teks:'Kasihanilah kami, ya Tuhan, kasihanilah kami, karena kami tak memiliki pembelaan, pun sebagai orang berdosa, kami persembahkan permohonan ini. Ya Baginda, kasihanilah kami.\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus.\nTuhan, kasihanilah kami karena pada-Mu kutaruh keyakinanku, jangan murka terhadap kami, jangan ingat kefasikan kami yang banyak. Namun tengoklah kami kini, sebagai Yang Maha Welas Asih dan lepaskan kami dari musuh-musuh kami, karena Engkaulah Allah kami, dan kamilah umat-Mu. Kami semua karya tangan-Mu, dan atas nama-Mu kini kami menyeru.\nSekarang dan selalu serta sepanjang segala abad. Amin.\nBukalah bagi kami gerbang welas asih ya Theotokos Yang Terberkati, sehingga dengan berharap padamu, kami tak akan gagal. Melaluimu kami boleh dilepaskan dari segala kesulitan, karena kaulah asal keselamatan dari umat Kristen.'}]},
 {judul:'Pembubaran', blok:[
  {peran:'Presbiter', teks:'Kemuliaan bagi-Mu, ya Allah, harapan kami, kemuliaan bagi-Mu.'},
  {peran:'Umat', teks:'Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.'},
  {peran:'Presbiter', teks:'Kiranya Sang Kristus, Allah sesembahan kita, melalui permohonan dari ibu-Nya yang amat murni dan tanpa cacat; permohonan dari para rasul-Nya yang mulia dan ternama; permohonan dari para martir kudus, mulia, dan unggul; permohonan dari Janasuci… (nama gereja); permohonan dari leluhur Sang Kristus yang benar, kakek Yoakim dan nenek Hana; permohonan dari Janasuci… yang namanya kita peringati hari ini dan permohonan dari segenap Janasuci, mengasihi dan menyelamatkan sebagai Allah yang Maha Baik dan mengasihi manusia.'},
  {peran:'Umat', teks:'Amin.'},
  {peran:'Rubrik', teks:'Umat maju menghormati ikon Sang Theotokos sementara troparion akhir dikidungkan (teks lengkap dalam PDF).'}]}
];

const services = {
 krisostomos: {judul:'Liturgi Suci Js. Yohanes Krisostomos', pdf:'docs/Liturgi_Suci_Js_Yohanes_Krisostomos.pdf', parts:K,
  catatan:'Halaman ini memuat bagian yang diucapkan dengan suara keras beserta bagian harian yang berubah otomatis. Doa-doa imam yang didaraskan dengan suara rendah tetap utuh pada PDF buku ibadah.'},
 basilius: {judul:'Liturgi Suci Js. Basilius Agung', pdf:'docs/Liturgi_Basilius_Agung.pdf', parts:B,
  catatan:'Dipakai pada hari-hari tertentu (Minggu Puasa Agung, Kamis Putih, Sabtu Kudus, eve Natal dan Teofani, 1 Januari). Anafora berbeda dari Krisostomos; bagian lain sama.'},
 tipika: {judul:'Tata Ibadah Tipika', pdf:'docs/Tata_Ibadah_TIPIKA.pdf', parts:T,
  catatan:'Ibadah pembaca bila tidak ada Liturgi Suci. Kidung dan bacaan menyesuaikan hari dan tanggal secara otomatis.'},
 paraklisis: {judul:'Paraklisis Singkat kepada Sang Theotokos Tersuci', pdf:'docs/Liturgi_Paraklisis_Singkat_Kepada_Sang_Theotokos_Tersuci.pdf', parts:PR,
  catatan:'Dikidungkan pada masa kesusahan, bahaya, penderitaan dan dukacita, serta 14 hari pertama bulan Agustus.'},
 akathist: {judul:'Akathist', pdf:null, parts:[{peran:'Rubrik', teks:'Teks Akathist belum tersedia dalam lampiran. Mohon kirimkan file teks Akathist yang dipakai paroki, nanti bagian ini diisi dengan format yang sama seperti ibadah lainnya.'}],
  catatan:'Halaman disiapkan; menunggu teks resmi dari pengurus gereja.'}
};
return {P, services};
})();
