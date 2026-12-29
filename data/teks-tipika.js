/* Tata Ibadah Tipika — teks lengkap sesuai PDF GOI,
   terjemahan Arkhimandrit Romo Daniel B.D. Byantoro. Dipublikasikan dengan izin.
   Kidung 8 Irama dicetak lengkap dari data/kidung-id.js; bagian harian terisi otomatis. */
const TEKS_TIPIKA = (() => {
const NAMA = ['Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Delapan'];
const ROM = ['I','II','III','IV','V','VI','VII','VIII'];
const adaKidung = typeof KIDUNG !== 'undefined' && KIDUNG.apolitikion;
const apolitikion8 = [], kontakion8 = [];
if (adaKidung) {
  for (let t = 1; t <= 8; t++) {
    apolitikion8.push({peran:'Rubrik', teks:`${ROM[t-1]}. Irama ${NAMA[t-1]}`});
    apolitikion8.push({peran:'Jemaat', teks:`Kemuliaan bagi Sang Bapa, dan Sang Putra serta Sang Roh Kudus.`});
    apolitikion8.push({peran:'Apolitikion', teks:KIDUNG.apolitikion[t]});
    apolitikion8.push({peran:'Jemaat', teks:`Sekarang dan selalu, serta sepanjang segala abad. Amin.`});
    apolitikion8.push({peran:'Theotokion', teks:KIDUNG.teotokion[t]});
    kontakion8.push({peran:'Rubrik', teks:`Irama ${t}:`});
    kontakion8.push({peran:'Kontakion', teks:KIDUNG.kontakion[t]});
  }
} else {
  apolitikion8.push({peran:'Rubrik', teks:'Teks lengkap delapan Irama dimuat dari data/kidung-id.js.'});
  kontakion8.push({peran:'Rubrik', teks:'Teks lengkap delapan Irama dimuat dari data/kidung-id.js.'});
}
return [
{judul:'Pembukaan', blok:[
 {peran:'Pemimpin', teks:`Melalui doa-doa dari para Bapa Suci ya Tuhan Yesus, Allah kami, kasihanilah dan selamatkanlah kami. Amin.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Kemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.)`},
 {peran:'Jemaat', teks:`Kemuliaan bagi-Mu ya Allah kami, kemuliaan bagi-Mu.\nYa Raja Sorgawi, Penghibur, Roh Kebenaran, yang hadir di segala tempat serta yang memenuhi segala sesuatu, harta simpanan segala yang baik serta Sang Pemberi Hidup, datanglah dan tinggallah di dalam kami serta bersihkanlah kami dari segala kenajisan, dan selamatkanlah jiwa kami, ya Yang Maha Baik.`}
]},
{judul:'Doa Trisagion', blok:[
 {peran:'Jemaat', teks:`Allah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nYa Sang Tritunggal Maha Kudus, kasihanilah kami. Ya Tuhan, ampunilah dosa-dosa kami. Ya Baginda, maafkanlah pelanggaran-pelanggaran kami. Ya Sang Maha Suci, kunjungilah kami dan sembuhkanlah kelemahan-kelemahan kami, demi nama-Mu.\nTuhan kasihanilah. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\nBapa kami yang ada di dalam Sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi, seperti di dalam sorga. Berikanlah kami pada hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami, seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa dari para Bapa suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami. Amin.`},
 {peran:'Jemaat', teks:`Tuhan kasihanilah. (12x)\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nMarilah kita menyembah dan bersujud kepada Raja dan Allah kita.\nMarilah kita menyembah dan bersujud kepada Kristus, Raja dan Allah kita.\nMarilah kita menyembah dan bersujud kepada Kristus sendiri, Raja dan Allah kita.`}
]},
{judul:'Litani Damai', blok:[
 {peran:'Pemimpin', teks:`Dengan damai sejahtera mari kita berdoa kepada Tuhan.`},
 {peran:'Jemaat', teks:`Tuhan kasihanilah.`},
 {peran:'Rubrik', teks:`(Untuk setiap permohonan di bawah ini, jemaat menjawab: Tuhan kasihanilah.)`},
 {peran:'Pemimpin', teks:`Bagi damai yang dari atas dan bagi keselamatan jiwa kita, mari kita berdoa kepada Tuhan.\nBagi perdamaian seluruh dunia, bagi keteguhan Gereja-gereja kudus Allah, dan bagi persatuan semua, mari kita berdoa kepada Tuhan.\nBagi rumah kudus ini dan bagi mereka yang masuk ke dalamnya dengan iman, kekhusyukan, serta rasa takut akan Allah, mari kita berdoa kepada Tuhan.\nBagi Episkop kita..., para presbiter kita yang terhormat, para Diakon di dalam pelayanan Kristus, dan bagi segenap rohaniwan serta segenap umat, mari kita berdoa kepada Tuhan.\nBagi pemimpin negara kita, bagi negara kita ini, dan bagi mereka yang memerintah negara ini, mari kita berdoa kepada Tuhan.\nBagi kota/desa ini dan bagi setiap kota dan tanah serta bagi kaum beriman yang tinggal di dalamnya, mari kita berdoa kepada Tuhan.\nBagi cuaca-cuaca yang baik, berlimpahnya hasil bumi dan bagi masa-masa tenteram, mari kita berdoa kepada Tuhan.\nBagi mereka yang dalam perjalanan darat, air, udara, bagi mereka yang sakit, bagi mereka yang menderita, bagi mereka yang tertawan dan bagi keselamatan mereka, mari kita berdoa kepada Tuhan.\nBagi pelepasan kita dari semua kesesakan, murka, bahaya, dan kebutuhan, mari kita berdoa kepada Tuhan.\nTolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah, dengan rahmat-Mu.\nDengan mengenang Ibu kita Yang Tersuci, murni, terberkati, dan mulia, Sang Theotokos dan Yang Selalu Perawan Maria, dengan segenap orang suci, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita kepada Kristus Allah kita.`},
 {peran:'Jemaat', teks:`Kepada-Mu ya Tuhan.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa para Bapa dan Ibu Suci, ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Karena bagi-Mulah segenap kemuliaan, hormat, dan sembah, bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad.)`},
 {peran:'Jemaat', teks:`Amin.`}
]},
{judul:'Mazmur 103', blok:[
 {peran:'Pembaca', teks:`Pujilah Yehuwah, hai jiwaku! Pujilah nama-Nya yang kudus, hai segenap batinku! Pujilah Yehuwah, hai jiwaku, dan janganlah lupakan segala kebaikan-Nya! Dia yang mengampuni segala kesalahanmu, yang menyembuhkan segala penyakitmu, Dia yang menebus hidupmu dari lubang kubur, yang memahkotai engkau dengan kasih setia dan rahmat, Dia yang memuaskan hasratmu dengan kebaikan, sehingga masa mudamu menjadi baru seperti pada burung rajawali. Yehuwah menjalankan keadilan dan hukum bagi segala orang yang diperas. Ia telah memperkenalkan jalan-jalan-Nya kepada Musa, perbuatan-perbuatan-Nya kepada orang Israel.\nYehuwah adalah penyayang dan pengasih, panjang sabar dan berlimpah kasih setia. Tidak selalu Ia menuntut, dan tidak untuk selama-lamanya Ia mendendam. Tidak dilakukan-Nya kepada kita setimpal dengan dosa kita, dan tidak dibalas-Nya kepada kita setimpal dengan kesalahan kita, tetapi setinggi langit di atas bumi, demikian besarnya kasih setia-Nya atas orang-orang yang takut akan Dia; sejauh Timur dari Barat, demikian dijauhkan-Nya daripada kita pelanggaran kita. Seperti bapa sayang kepada anak-anaknya, demikian Yehuwah sayang kepada orang-orang yang takut akan Dia. Sebab Dia sendiri tahu apa kita, Dia ingat, bahwa kita ini debu.\nAdapun manusia, hari-harinya seperti rumput, seperti bunga di padang demikian ia berbunga; apabila angin melintasinya, maka tidak ada lagi ia, dan tempatnya tidak mengenalnya lagi. Tetapi kasih setia Yehuwah dari selama-lamanya sampai selama-lamanya atas orang-orang yang takut akan Dia, dan keadilan-Nya bagi anak cucu, bagi orang-orang yang berpegang pada perjanjian-Nya dan yang ingat untuk melakukan titah-Nya.\nYehuwah sudah menegakkan tahta-Nya di Sorga dan kerajaan-Nya berkuasa atas segala sesuatu. Pujilah Yehuwah, hai malaikat-malaikat-Nya, hai pahlawan-pahlawan perkasa yang melaksanakan firman-Nya dengan mendengarkan suara firman-Nya. Pujilah Yehuwah, hai segala tentara-Nya, hai pejabat-pejabat-Nya yang melakukan kehendak-Nya. Pujilah Yehuwah, hai segala buatan-Nya, di segala tempat kekuasaan-Nya. Pujilah Yehuwah, hai jiwaku. Pujilah Yehuwah hai jiwaku di segala tempat kekuasaan-Nya!`}
]},
{judul:'Mazmur 146', blok:[
 {peran:'Pembaca', teks:`Pujilah Yehuwah, hai jiwaku! Aku hendak memuliakan Yehuwah selama aku hidup, dan bermazmur bagi Allahku selagi aku ada.\nJangan percaya kepada para bangsawan, kepada anak manusia yang tidak dapat memberikan keselamatan. Apabila nyawanya melayang, ia kembali ke tanah. Pada hari itu juga lenyaplah maksud-maksudnya.\nBerbahagialah orang yang mempunyai Allah Yakub sebagai penolong, yang harapannya pada Tuhan Allahnya: Dia yang menjadikan langit dan bumi, laut dan segala isinya; yang tetap setia untuk selama-lamanya, yang menegakkan keadilan untuk orang-orang yang diperas, yang memberi makan kepada orang-orang yang lapar.\nYehuwah membebaskan orang-orang yang terkurung, Yehuwah membuka mata orang buta, Yehuwah menegakkan orang yang tertunduk, Tuhan mengasihi orang-orang benar. Tuhan menjaga orang-orang asing, anak yatim dan anak janda ditegakkan-Nya kembali, tetapi jalan orang fasik dibenkokkan-Nya. Tuhan itu Raja untuk selama-lamanya, Allahmu, ya Sion, turun-temurun! Haleluyah!`}
]},
{judul:'Pengakuan Iman Nikea', blok:[
 {peran:'Jemaat', teks:`1. Aku percaya, pada satu Allah, Sang Bapa yang Maha Kuasa Pencipta langit dan bumi, dan segala sesuatu yang kelihatan maupun yang tak kelihatan.\n2. Dan pada satu Tuhan, Yesus Kristus, Anak Tunggal Allah, yang diperanakkan dari Sang Bapa sebelum segala zaman. Terang yang keluar dari Terang, Allah sejati yang keluar dari Allah sejati, yang diperanakkan dan bukan diciptakan, satu dzat hakekat dengan Sang Bapa, yang melalui-Nya segala sesuatu diciptakan.\n3. Yang untuk kita manusia, dan untuk keselamatan kita, telah turun dari sorga, dan menjelma oleh Sang Roh Kudus dan dari Sang Perawan Maria, serta menjadi manusia.\n4. Telah disalibkan bagi keselamatan kita, di bawah pemerintahan Pontius Pilatus, Dia menderita sengsara dan dikuburkan.\n5. Dan telah bangkit lagi pada hari ketiga sesuai dengan Kitab Suci.\n6. Dan telah naik ke sorga, serta duduk di sebelah kanan Sang Bapa.\n7. Serta Dia akan datang lagi di dalam kemuliaan untuk menghakimi orang hidup maupun orang mati; yang kerajaan-Nya tak akan ada akhirnya.\n8. Dan aku percaya pada Sang Roh Kudus, Tuhan, Sang Pemberi Hidup, Yang keluar dari Sang Bapa, Yang bersama dengan Sang Bapa dan Sang Putra disembah dan dimuliakan, yang berbicara melalui para Nabi.\n9. Aku percaya pada Gereja yang Satu, Kudus, katolik dan Apostolik.\n10. Aku mengakui Satu Baptisan bagi penghapusan dosa-dosa.\n11. Aku menunggu akan kebangkitan orang-orang mati.\n12. Serta kehidupan zaman yang akan datang. Amin.`}
]},
{judul:'Arak-arakan Injil (Arakan Masuk Kecil)', blok:[
 {peran:'Pemimpin (berdoa)', teks:`Ya Baginda dan Tuhan, Allah kami, yang telah menciptakan tata susunan dan bala tentara malaikat, serta malaikat penghulu, untuk melaksanakan pelayanan kemuliaan-Mu di sorga, anugerahkanlah dengan arak-arakan masuk Injil ini, suatu arak-arakan oleh para malaikat kudus, melayani dengan kami, serta dengan kami memuliakan Engkau karena kebaikan-Mu. Bagi-Mulah semua kemuliaan, hormat dan sembah, bagi Sang Bapa, Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad.`},
 {peran:'Umat', teks:`Amin.`},
 {peran:'Rubrik', teks:`(Sementara Kidung Apolitikion dinyanyikan, Diakon/Pemimpin/Presbiter membawa Kitab Injil Suci bersama dengan arak-arakan, didahului putra-putra mezbah, sampai di depan Gerbang Kudus, berhenti di tengah di muka pintu gerbang mezbah.)`},
 {peran:'Rubrik', teks:`Kidung Apolitikion Kebangkitan menurut Irama hari ini, beserta troparion peringatan hari ini, terisi otomatis di bawah ini. Teks lengkap kedelapan Irama sebagaimana dicetak dalam buku menyusul sesudahnya.`}
]},
{slot:'troparia'},
{judul:'Kidung-kidung Apolitikion Kebangkitan (delapan Irama, sesuai buku)', blok:apolitikion8},
{judul:'Kidung Troparion Gereja', blok:[
 {peran:'Rubrik', teks:`(Tergantung dari Kidung untuk nama Gereja/Paroikia masing-masing.)`}
]},
{judul:'Kidung Sabda Bahagia', blok:[
 {peran:'Jemaat', teks:`Ingatlah kami, ya Tuhan, apabila Engkau datang dalam Kerajaan-Mu.\nBerbahagialah orang yang miskin di hadapan Allah, karena merekalah yang empunya Kerajaan Sorga.\nBerbahagialah orang yang berdukacita, karena mereka akan dihibur.\nBerbahagialah orang yang lemah lembut, karena mereka akan memiliki bumi.\nBerbahagialah orang yang lapar dan haus akan kebenaran, karena mereka akan dipuaskan.\nBerbahagialah orang yang murah hatinya, karena mereka akan beroleh kemurahan.\nBerbahagialah orang yang suci hatinya, karena mereka akan melihat Allah.\nBerbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.\nBerbahagialah orang yang dianiaya oleh sebab kebenaran, karena merekalah yang empunya Kerajaan Sorga.\nBerbahagialah kamu, jika karena Aku kamu dicela dan dianiaya dan kepadamu difitnahkan segala yang jahat.\nBersukacita dan bergembiralah, karena upahmu besar di sorga, sebab demikian juga telah dianiaya nabi-nabi yang sebelum kamu.\nKemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.`},
 {peran:'Pemimpin', teks:`Terberkatilah arak-arakan masuk para orang kudus-Mu, sekarang dan selalu, serta sepanjang segala abad. Amin.`},
 {peran:'Rubrik', teks:`(Kemudian Pemimpin mengangkat Kitab Injil Suci, sambil mengatakan:)`},
 {peran:'Pemimpin', teks:`Hikmat! Tegak waspadalah!`},
 {peran:'Jemaat', teks:`Mari kita menyembah dan bersujud pada Kristus. Selamatkan kami Anak Allah yang telah bangkit dari mati, yang bernyanyi pada-Mu: Halleluyah!`},
 {peran:'Rubrik', teks:`Kidung Apolitikion: (diulang dari yang di atas).\nKidung Troparion Gereja: (diulang dari yang di atas).\nKidung Kontakion: (diulang; teks menurut Irama hari ini terisi otomatis pada bagian Kidung Kontakion di bawah).`},
 {peran:'Pemimpin', teks:`Mari kita berdoa kepada Tuhan.`},
 {peran:'Jemaat', teks:`Tuhan, kasihanilah.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa para Bapa dan Ibu Suci, ya Tuhan Yesus Kristus, Allah kami, kasihanilah dan selamatkanlah kami.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Karena Engkaulah Yang Maha Baik dan Maha mengasihi manusia dan kepada-Mu kami sampaikan kemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad.)`},
 {peran:'Jemaat', teks:`Amin.`}
]},
{judul:'Kidung Trisagion', blok:[
 {peran:'Jemaat', teks:`Allah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nSang Baka Maha Kudus, kasihanilah kami.\nAllah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami.`},
 {peran:'Pemimpin (berdoa)', teks:`Ya Allah Yang Maha Kudus, yang bersemayam di antara orang-orang kudus-Mu, dan yang dimuliakan oleh para Kerubim, serta dipuji oleh Serafim dengan Suara Kidung Trisuci, dan yang disembah oleh segenap bala tentara Sorga. Engkau yang telah menjadikan ada, segala sesuatu dari ketiadaan. Engkau yang telah menciptakan manusia menurut Gambar dan Rupa-Mu dan mengasihinya dengan segala kemurahan-Mu. Engkau yang telah memberikan pada orang yang memohon, hikmat dan kebijaksanaan, dan tidak mengabaikan orang berdosa, tetapi telah mempersiapkan jalan pertobatan yang menuju kepada keselamatan. Engkau yang telah menganggap kami, hamba-hamba-Mu yang hina dan tidak layak ini, menjadi layak untuk berdiri pada saat ini di depan mezbah kemuliaan-Mu yang suci, dan membawa ke hadirat-Mu pemujaan dan pujian yang layak. Semoga kiranya, Ya Baginda, Engkau menerima dari mulut kami orang-orang berdosa ini: Kidung Trisuci, dan kunjungilah kami di dalam kebenaran-Mu. Ampunilah kami, semua pelanggaran kami, baik yang secara sengaja maupun yang tanpa sengaja. Sucikanlah jiwa kami dan tubuh kami dan anugerahkanlah kepada kami, supaya kami dapat menyembah Engkau dalam kesucian di segala hari-hari kehidupan kami ini, melalui doa permohonan dari Sang Theotokos dan orang-orang kudus semua, yang sejak permulaan zaman telah memperkenankan Engkau; karena Engkau, ya Allah kami, adalah kudus dan kepada-Mu kami sampaikan kemuliaan, kepada Sang Bapa, dan Sang Putra serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.`}
]},
{judul:'Pembacaan Surat Kerasulan', blok:[
 {peran:'Pemimpin', teks:`Mari memperhatikan.`},
 {peran:'Rubrik', teks:`(Pembaca membaca Surat-surat Kerasulan yang sudah ditentukan untuk hari ini; rujukan terisi otomatis di bawah.)`},
 {peran:'Pemimpin', teks:`Hikmat!`},
 {peran:'Pembaca', teks:`Pembacaan diambil dari Surat... pasal... ayat...`},
 {peran:'Pemimpin', teks:`Mari kita memperhatikan!`},
 {peran:'Rubrik', teks:`(Pembaca langsung membaca Surat Rasuliah yang ditetapkan.)`}
]},
{slot:'epistle'},
{judul:'Menjelang Injil', blok:[
 {peran:'Pemimpin', teks:`Kiranya damai sejahtera Allah menyertai kita semua.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Damai sejahtera bagi semua.)`},
 {peran:'Jemaat', teks:`Halleluyah, Halleluyah, Halleluyah.`},
 {peran:'Pemimpin (berdoa)', teks:`Ya Baginda yang Maha Pengasih, jadikanlah cahaya murni dari pengetahuan akan Engkau itu bersinar dalam kami, dan bukalah mata pikiran kami untuk mengerti berita dari Injil-Mu. Penuhilah kami dengan rasa gentar akan perintah-perintah-Mu yang terberkati itu, agar dengan menginjak-injak keinginan-keinginan kedagingan kami, boleh kiranya kami mencari kewargaan di sorga, dan agar kiranya kami boleh melakukan hal-hal yang sangat memperkenankan Engkau. Karena Engkau, ya Kristus, Allah kami, adalah sumber terang bagi jiwa dan tubuh kami dan kepada-Mu kami sampaikan kemuliaan, dengan Bapa-Mu yang kekal, serta Roh-Mu yang Maha Kudus sekarang dan selalu, serta sepanjang segala abad.`},
 {peran:'Jemaat', teks:`Amin.`}
]},
{judul:'Pembacaan Injil', blok:[
 {peran:'Pemimpin', teks:`Hikmat! Tegak, bangkitlah! Mari kita mendengarkan Injil Suci!`},
 {peran:'Pemimpin', teks:`Kiranya damai sejahtera Allah menyertai kita semua.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Damai bagi semua.)`},
 {peran:'Jemaat', teks:`Dan bagi kita semua.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter, jemaat menjawab: Dan bagi rohmu juga.)`},
 {peran:'Pemimpin', teks:`Pembacaan dari Injil Suci menurut..., pasal... ayat... Mari kita memperhatikan.`},
 {peran:'Jemaat', teks:`Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.`},
 {peran:'Pemimpin', teks:`Pada saat itu Tuhan bersabda...`},
 {peran:'Rubrik', teks:`(Pemimpin langsung membaca Injil Suci yang telah ditentukan; rujukan terisi otomatis di bawah. Setelah selesai pembacaan Injil, jemaat menyerukan:)`},
 {peran:'Jemaat', teks:`Kemuliaan bagi-Mu ya Tuhan, kemuliaan bagi-Mu.`}
]},
{slot:'gospel'},
{judul:'Khotbah dan Seruan Sesudahnya', blok:[
 {peran:'Rubrik', teks:`Khotbah disampaikan oleh Pemimpin atau orang yang mengerti dasar-dasar iman Orthodox.`},
 {peran:'Jemaat', teks:`Ingatlah akan kami ya Tuhan, apabila Engkau datang dalam Kerajaan-Mu.\nIngatlah kami, ya Baginda, apabila Engkau datang dalam Kerajaan-Mu.\nIngatlah akan kami Ya Mahakudus, apabila Engkau datang dalam Kerajaan-Mu.\nSegenap tentara sorgawi memuliakan-Mu dan mengatakan: Kudus, kudus, kuduslah Tuhan bala tentara Sorga dan bumi penuhlah kemuliaan-Mu.\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus.\nSegenap tentara Sorga memuji-Mu dan mengatakan: Kudus, kudus, kuduslah Tuhan Bala Tentara Sorga dan bumi penuhlah kemuliaan-Mu.\nSekarang dan selalu serta sepanjang segala abad. Amin.`},
 {peran:'Rubrik', teks:`(Dilanjutkan dengan berdoa:)`},
 {peran:'Jemaat', teks:`Hapuskanlah, dan maafkanlah dan ampunilah segala kesalahan kami, baik yang sengaja maupun yang tidak sengaja, pada waktu malam maupun siang, dalam perkataan maupun dalam tindakan, dalam pikiran maupun angan-angan. Kasihanilah kami Ya Allah, karena Engkaulah Yang Mahabaik dan Maha Mengasihi manusia.\nBapa kami, yang ada di dalam Sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi, seperti di dalam sorga. Berikanlah kami hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami, seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa dari para Bapa suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami. Amin.`},
 {peran:'Rubrik', teks:`Kidung Kontakion Kebangkitan menurut Irama hari ini terisi otomatis di bawah ini; teks lengkap kedelapan Irama sebagaimana dicetak dalam buku menyusul sesudahnya.`}
]},
{slot:'kontakion'},
{judul:'Kidung Kontakion Kebangkitan (delapan Irama, sesuai buku)', blok:kontakion8},
{judul:'Kontakion Gereja', blok:[
 {peran:'Rubrik', teks:`(Setelah itu, disusul dengan Kidung Kontakion Gereja yang bersangkutan, kemudian jemaat mengucapkan:)`},
 {peran:'Jemaat', teks:`Sekarang dan selalu serta sepanjang segala abad. Amin.`}
]},
{judul:'Doa-doa Permohonan', blok:[
 {peran:'Pemimpin', teks:`Tolonglah, selamatkanlah, kasihanilah, dan lindungilah kami, ya Allah dengan rahmat-Mu.`},
 {peran:'Jemaat', teks:`Tuhan kasihanilah. (3x)`},
 {peran:'Pemimpin', teks:`Bagi sepenuh hari ini, agar boleh hidup sempurna, suci, damai dan tanpa berdosa, mari kita berdoa kepada Tuhan.`},
 {peran:'Jemaat', teks:`Kabulkanlah ya Tuhan.`},
 {peran:'Rubrik', teks:`(Untuk setiap permohonan berikut, jemaat menjawab: Kabulkanlah ya Tuhan.)`},
 {peran:'Pemimpin', teks:`Bagi malaikat damai, pembimbing yang setia, penjaga jiwa dan tubuh kita, mari kita memohon kepada Tuhan.\nBagi pengampunan dan penghapusan dosa-dosa dan pelanggaran-pelanggaran kita, mari kita memohon kepada Tuhan.\nBagi segala yang baik dan berguna, bagi jiwa kita dan bagi perdamaian dunia, mari kita memohon kepada Tuhan.\nAgar kita menghabisi sisa-sisa hidup kita ini di dalam damai sejahtera dan pertobatan, mari kita memohon kepada Tuhan.\nAgar akhir hidup kita secara Kristen, tanpa siksaan, tanpa cela, dan damai sejahtera, serta bagi suatu pertanggungan-jawab yang baik di hadapan tahta pengadilan Kristus yang menakutkan itu, mari kita memohon kepada Tuhan.\nDengan mengenang Ibu kita yang tersuci, murni, terberkati, dan mulia Sang Theotokos, dan yang Selalu Perawan Maria, dengan segenap orang kudus, marilah kita menyerahkan diri kita sendiri, seorang kepada yang lain, dan segenap hidup kita, kepada Kristus, Allah kita.`},
 {peran:'Jemaat', teks:`Kepada-Mu ya Tuhan.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa para Bapa dan Ibu Suci, ya Tuhan Yesus Kristus, Allah kami, kasihanilah dan selamatkanlah kami.`},
 {peran:'Rubrik', teks:`(Jika ada Presbiter: Melalui kasih karunia dari Putra-Mu yang tunggal dan cinta kasih-Nya kepada umat manusia, yang dengan-Nya Engkau dipuji bersama Roh-Mu Yang Kudus dan Murni, Mahabaik dan Maha Memberi Hidup, sekarang dan selalu serta sepanjang segala abad.)`},
 {peran:'Jemaat', teks:`Amin.`}
]},
{judul:'Pengambilan Ekaristi', blok:[
 {peran:'Rubrik', teks:`(Pada saat ini apabila hadir Romo Presbiter atau Diaken dengan Ekaristi yang sudah dipersiapkan dari Liturgi Suci sebelumnya, boleh dilayankan setelah berdoa demikian:)`},
 {peran:'Jemaat', teks:`Aku percaya, ya Tuhan, dan mengaku bahwa Engkau adalah sungguh-sungguh Sang Kristus, Putra dari Allah yang hidup, yang telah datang ke dalam dunia untuk menyelamatkan orang-orang berdosa, yang di antaranya akulah yang terutama.\nJuga aku percaya bahwa inilah Tubuh-Mu yang kudus serta inilah Darah-Mu yang mulia. Oleh karenanya aku berdoa kepada-Mu: Kasihanilah aku dan ampunilah segala pelanggaranku, yang secara sengaja maupun yang tidak, dalam perkataan maupun dalam tindakan, baik yang ketahuan maupun yang tak ketahuan, dan anggaplah aku layak tanpa penghukuman untuk ikut serta mengambil bagian dalam rahasia kudus-Mu, bagi penghapusan dosa-dosa dan bagi kehidupan yang kekal. Amin.\nBagaimana aku, yang tak layak ini, masuk ke dalam kehebatan para janasuci-Mu? Kalau aku memberanikan diri masuk ke dalam kamar pengantin, pakaianku akan menyalahkan aku, karena ini bukan pakaian pengantin; dan dalam keterikatan, aku akan diusir oleh para malaikat.\nDalam kasih-Mu, ya Tuhan, bersihkanlah jiwaku dan selamatkanlah aku. Ya Baginda yang Penuh kasih, Tuhan Yesus Kristus, Allahku, jangan biarkan Anugerah Kudus ini menjadi penghukumanku karena ketidaklayakanku, tetapi bagi pembersihan dan pengudusan jiwa dan tubuh dan janji kehidupan yang akan datang dan kerajaan. Ini adalah baik bagiku untuk berharap kepada Allah dan untuk menempatkan harapan keselamatanku kepada-Nya.\nTerimalah aku hari ini ya Putra Allah, sebagai yang ikut ambil bagian dalam pesta mistika-Mu, karena aku tak akan membicarakan rahasia-Mu kepada musuh-musuh-Mu serta tak akan mencium-Mu sebagaimana Yudas, namun sebagaimana si pencuri aku akan mengaku: ya Tuhan, ingatlah akan aku apabila Engkau datang dalam kerajaan-Mu.\nLihatlah, aku datang mendekat pada Kristus, Raja, dan Allah kita yang baka.`},
 {peran:'Rubrik', teks:`(Selesai doa ini langsung Perjamuan diberikan oleh Diaken, dan setelah semua menerima Tubuh dan Darah Kristus, jemaat menaikkan doa-doa Trisagion.)`},
 {peran:'Jemaat', teks:`Allah Maha Kudus, Sang Kuasa Maha Kudus, Sang Baka Maha Kudus, kasihanilah kami. (3x)\nKemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.\nBapa kami, yang ada di Sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi, seperti di dalam sorga. Berikanlah kami hari ini, makanan kami yang secukupnya, dan ampunilah kami akan kesalahan kami, seperti kami juga mengampuni orang yang bersalah kepada kami, dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari si jahat.`},
 {peran:'Pemimpin', teks:`Melalui doa-doa dari para Bapa suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami. Amin.`},
 {peran:'Jemaat', teks:`Engkaulah satu-satunya Yang Maha Kudus, satu-satunya Tuhan, Yesus Kristus, bagi kemuliaan Allah Bapa. Amin.`}
]},
{judul:'Mazmur 34', blok:[
 {peran:'Rubrik', teks:`(Mazmur ini dibaca bersahut-sahutan antara pemimpin dengan jemaat.)`},
 {peran:'Pemimpin dan Jemaat', teks:`Aku hendak memuji Yehuwah pada segala waktu; puji-pujian kepada-Nya tetap di dalam mulutku.\nKarena Yehuwah jiwaku bermegah; biarlah orang-orang yang rendah hati mendengarnya dan bersukacita.\nMuliakanlah Yehuwah bersama-sama dengan aku, marilah kita bersama-sama memasyurkan nama-Nya!\nAku telah mencari Yehuwah, lalu Ia menjawab aku, dan melepaskan aku dari segala kegentaranku.\nTujukanlah pandanganmu kepada-Nya, maka mukamu akan berseri-seri, dan tidak akan malu tersipu-sipu.\nOrang yang tertindas ini berseru, dan Yehuwah mendengar; Ia menyelamatkan dia dari segala kesesakannya.\nMalaikat Yehuwah berkemah di sekeliling orang-orang yang takut akan Dia, lalu meluputkan mereka.\nKecaplah dan lihatlah, betapa baiknya Yehuwah itu! Berbahagialah orang yang berlindung pada-Nya!\nTakutlah akan Yehuwah, hai orang-orang-Nya yang kudus, sebab tidak berkekurangan orang yang takut akan Dia!\nSinga-singa muda merana kelaparan, tetapi orang-orang yang mencari Yehuwah, tidak kekurangan sesuatupun yang baik.\nMarilah anak-anak, dengarkanlah aku, takut akan Yehuwah akan kuajarkan kepadamu!\nSiapakah orang yang menyukai hidup, yang mengingini umur panjang untuk menikmati yang baik?\nJagalah lidahmu terhadap yang jahat dan bibirmu terhadap ucapan yang menipu;\nJauhilah yang jahat dan lakukanlah yang baik, carilah perdamaian dan berusahalah mendapatkannya!\nMata Yehuwah tertuju kepada orang-orang benar, dan telinga-Nya kepada teriak mereka minta tolong;\nWajah Yehuwah menentang orang-orang yang berbuat jahat untuk melenyapkan ingatan kepada mereka dari muka bumi.\nApabila orang-orang benar itu berseru-seru, maka Yehuwah mendengar, dan melepaskan mereka dari segala kesesakannya.\nYehuwah itu dekat kepada orang-orang yang patah hati, dan Ia menyelamatkan orang-orang yang remuk jiwanya.\nKemalangan orang benar banyak, tetapi Yehuwah melepaskan dia dari semuanya itu; Ia melindungi segala tulangnya, tidak satupun yang patah.\nKemalangan akan mematikan orang fasik, dan siapa yang membenci orang benar akan menanggung hukuman.\nYehuwah membebaskan jiwa hamba-hamba-Nya, dan semua orang yang berlindung pada-Nya tidak akan menanggung hukuman.`},
 {peran:'Jemaat', teks:`Kemuliaan bagi Sang Bapa, Sang Putra serta Sang Roh Kudus, sekarang dan selalu serta sepanjang segala abad. Amin.`}
]},
{judul:'Doa Penutup', blok:[
 {peran:'Pemimpin', teks:`Kiranya Sang Kristus Allah kita yang benar, yang telah bangkit dari mati, melalui doa permohonan dari Ibu-Nya yang suci dan murni dan segenap orang kudus-Nya, mengasihani dan menyelamatkan kita, karena Dia itu Yang Maha Baik dan Maha Mengasihi manusia.\nMelalui doa-doa dari para Bapa Suci ya Tuhan Yesus Kristus Allah kami, kasihanilah dan selamatkanlah kami.`},
 {peran:'Jemaat', teks:`Amin.`}
]}
];
})();
