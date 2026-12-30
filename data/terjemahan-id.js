/* Terjemahan manual (kurasi) GOI — Batch 8.
   Lapisan ini MENANG atas terjemahan otomatis (data/tr/) dan atas teks Inggris.
   Kunci hymns: slug API, atau kunci bentuk "kind|origin|title" untuk kidung Oktoechos tanpa slug.
   saintHymns: kidung origin "saint", dikunci per slug orang kudus (h.saint_slug).
   feastHymns: kidung hari raya, dicocokkan lewat feast_slug / awalan slug kidung.
   readings: kunci = canonical_range.
   saints: name = nama peringatan; ringkasan = sinaksarion kurasi;
           troparion/kontakion = teks Indonesia untuk HALAMAN SANTO (santo.html).
   CATATAN SUMBER:
     - nativity   : kutipan teks buku GOI (lampiran Natal, Senja Agung, Purna Bujana).
     - theophany  : terjemahan kurasi dari teks Inggris yang Kakak kirim (lampiran tak memuat Teofani).
     - basil      : kurasi dari redaksi kalender Serbia (crkvenikalendar) yang tampil di API.
     - john       : troparion DAN kontakion kini terverifikasi terhadap teks Inggris API
                    (dikirim 2027-01-20 dari santo.html). Batch 7 pernah keliru pada troparion
                    (mengarang frasa dari redaksi lain); batch 8 memperbaikinya setia pada API. */
const TERJ = {
  feasts: {
    pascha: {title: 'Paskah — Kebangkitan Kristus'},
    nativity: {title: 'Kelahiran Kristus (Natal)'},
    theophany: {title: 'Teofani — Pembaptisan Tuhan'},
    presentation: {title: 'Pertemuan Tuhan di Bait Allah'},
    annunciation: {title: 'Kabar Sukacita kepada Theotokos'},
    'palm-sunday': {title: 'Minggu Palma — Masuknya Tuhan ke Yerusalem'},
    ascension: {title: 'Kenaikan Tuhan'},
    pentecost: {title: 'Pentakosta — Turunnya Roh Kudus'},
    transfiguration: {title: 'Transfigurasi — Perubahan Rupa Tuhan'},
    dormition: {title: 'Wafatnya Sang Theotokos'},
    'exaltation-cross': {title: 'Peninggian Salib Kudus'},
    'entry-theotokos': {title: 'Masuknya Theotokos ke Bait Allah'},
    'nativity-theotokos': {title: 'Kelahiran Sang Theotokos'},
    'lazarus-saturday': {title: 'Sabtu Lazarus'},
    'clean-monday': {title: 'Senin Bersih — Awal Puasa Agung Catur Dasa'},
    'holy-thursday': {title: 'Kamis Kudus'},
    'holy-friday': {title: 'Jumat Kudus'},
    'holy-saturday': {title: 'Sabtu Kudus'},
    'all-saints': {title: 'Minggu Semua Orang Kudus'},
    circumcision: {title: 'Sunat Tuhan'},
    'peter-and-paul': {title: 'Rasul Petrus dan Paulus'}
  },
  hymns: {
    'troparion|octoechos|Troparion for Wednesday (Tone 1)': `Ya Tuhan, selamatkanlah umat-Mu dan berkatilah warisan-Mu; karuniakanlah kemenangan kepada umat-Mu yang beriman atas musuh, dan dengan kuasa salib-Mu peliharalah milik-Mu.`,
    'kontakion|octoechos|Kontakion for Wednesday (Tone 4)': `Ya Engkau yang dengan kehendak-Mu sendiri diangkat di atas salib, limpahkanlah kasih karunia-Mu kepada umat baru yang menyebut nama-Mu, ya Kristus Allah kami; kuatkanlah dengan kuasa-Mu umat yang beriman kepada-Mu, dan karuniakanlah kemenangan atas segala musuh; semoga pertolongan-Mu menjadi naungan damai dan tanda kemenangan yang tak terkalahkan.`,
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael-troparion': `Agunglah karya iman! Di dalam sumber api, seperti di air yang menyegarkan, ketiga pemuda kudus bersukacita; dan Nabi Daniel terbukti menjadi gembala singa-singa seperti terhadap domba. Oleh doa mereka, ya Kristus Allah, selamatkanlah jiwa kami.`,
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael-kontakion': `Diterangi oleh Roh, hatimu yang murni menjadi wadah nubuat yang sangat mulia: sebab engkau melihat perkara yang jauh seolah-olah hadir di depan mata, dan ketika dilemparkan ke dalam lubang, engkau menjinakkan singa-singa. Karena itu kami menghormatimu, ya Nabi Daniel yang terberkati dan mulia.`,
    /* Guru Jagad Agung Basilius Agung — Troparion (Irama 1). Kurasi dari redaksi kalender Serbia yang tampil di API. */
    'basil-the-great-troparion': `Telah tersebar ke seluruh bumi pemberitaan-Mu, yang secara ilahi mengajarkan firman melalui suara-Mu; sebab engkau telah menjelaskan hakikat segala yang diciptakan, dan telah memuliakan kelakuan manusia. Wahai imamat kerajaan, bapa yang terhormat, mohonlah kepada Kristus Allah, agar jiwa-jiwa kami diselamatkan.`,
    /* Y.K. Yohanes Pembaptis — Troparion (Irama 2). Terverifikasi teks Inggris API 2027-01-20. */
    'john-the-baptist-troparion': `Dalam kenangan akan orang-orang benar dirayakan dengan kidung pujian, tetapi kesaksian Tuhan sudah cukup bagimu, ya Perintis. Engkau dinyatakan sungguh sebagai yang paling terhormat di antara para nabi, sebab engkau dianggap layak membaptis di aliran Yordan Dia yang mereka nubuatkan. Maka, setelah menderita demi kebenaran dengan penuh sukacita, engkau memberitakan kepada mereka yang di dalam Hades, Allah yang telah menampakkan diri dalam daging, yang menghapus dosa dunia, dan mengaruniakan rahmat yang besar kepada kita.`,
    /* Y.K. Yohanes Pembaptis — Kontakion (Irama 3). Terverifikasi teks Inggris API 2027-01-20. */
    'john-the-baptist-kontakion': `Sungai Yordan gemetar dan surut, dipenuhi ketakutan akan kedatangan-Mu dalam daging, sementara Yohanes mundur dengan gentar ketika ia menggenapi pelayanan seorang nabi. Barisan para malaikat tertakjub, ketika mereka memandang Engkau dalam daging dibaptis di aliran-air. Dan kami, yang tadinya dalam kegelapan, dipenuhi terang seraya memuji Engkau, yang telah menampakkan diri untuk menerangi semua.`
  },
  saintHymns: {
    'our-holy-mother-the-martyr-eugenia-and-those-with-her': {
      troparion: `Domba-Mu, ya Yesus, berseru kepada-Mu dengan suara nyaring: Aku mengasihi-Mu, ya Mempelai-Ku, dan sambil mencari-Mu aku menanggung penderitaan. Dalam baptisan aku disalibkan bersama-Mu supaya aku boleh memerintah bersama-Mu, dan aku mati supaya aku hidup bersama-Mu. Terimalah aku sebagai kurban yang murni, sebab aku mempersembahkan diriku dengan kasih. Oleh doanya, selamatkanlah jiwa kami, ya Engkau yang Maharahim.`,
      kontakion: `Engkau meninggalkan kemuliaan dunia yang sementara untuk mengikuti Kristus, dengan menjaga kemilau jiwamu tetap tak bernoda, ya Martir Eugenia yang diilhami Allah, yang layak bagi segala pujian!`
    },
    'our-holy-father-nicolas-the-soldier': {
      troparion: `Dalam dirimu, ya bapa, ternyata terpelihara gambar Allah, sebab dengan memikul salib engkau mengikuti Kristus, dan dengan teladanmu engkau mengajarkan untuk memandang rendah daging sebagai sesuatu yang fana, tetapi memperhatikan jiwa sebagai sesuatu yang baka; oleh sebab itu bersama para malaikat bersukacitalah juga rohmu, ya bapa kami Nikolas yang kudus.`,
      kontakion: `Setelah mempersenjatai dirimu secara ilahi dengan kemurnian jiwa dan dengan doa yang tak putus-putusnya sebagai tombak yang kaupgang teguh, engkau, ya bapa kami Nikolas, telah menembus barisan-barisan iblis; maka tiada hentinya bersyafaatlah bagi kami semua.`
    },
    /* Basilius Agung — Kontakion (Irama 4). Kurasi dari redaksi kalender Serbia yang tampil di API. */
    'basil-the-great': {
      kontakion: `Engkau telah dinyatakan sebagai landasan yang kokoh bagi Gereja, yang mengaruniakan kepada segenap umat manusia kuasa yang tak dapat dirampas, dan mengukuhkannya dengan ajaran-ajaranmu, ya Basilius yang terhormat, pewahyu hal-hal surgawi.`
    }
  },
  feastHymns: {
    nativity: {
      troparion: `Melalui kelahiran-Mu, ya Kristus, Allah kami, terang pengetahuan-Mu telah menyinari dunia! Dan oleh sebuah bintang, mereka yang menyembah bintang, diajarkan untuk menyembah-Mu, Sang Surya Kebenaran, dan mengenal Engkau, Sang Timur dari tempat tinggi. Ya Tuhan, kemuliaan bagi-Mu!`,
      kontakion: `Hari ini Sang Perawan memberi kelahiran secara nyata kepada Yang Tak Kelihatan, dan bumi mempersembahkan sebuah gua bagi Yang Tak Terhampiri. Para malaikat dan para gembala memuliakan Dia; Orang Majus berjalan bersama sebuah bintang, karena Anak yang baru lahir demi kita, Allah yang kekal.`
    },
    theophany: {
      troparion: `Ya Tuhan, ketika Engkau dibaptis di sungai Yordan, penyembahan kepada Sang Tritunggal telah dinyatakan. Sebab suara Sang Bapa memberi kesaksian tentang Engkau, seraya memanggil-Mu yang terkasih; dan Sang Roh, dalam rupa burung dara, meneguhkan kepastian firman-Nya. Kemuliaan bagi-Mu, ya Kristus Allah kami, yang telah menampakkan diri dan menerangi dunia.`,
      kontakion: `Hari ini Engkau telah menampakkan diri kepada dunia, dan terang-Mu, ya Tuhan, telah membekas pada kami, seraya dengan pengertian yang lebih penuh kami mengidung kepada-Mu: 'Engkau telah datang, Engkau telah dinyatakan, ya Terang yang tak terhampiri.'`
    }
  },
  readings: {
    'JAS 1:1-1:18': 'Rabu pekan ke-31 setelah Pentakosta',
    'MRK 8:30-8:34': 'Rabu pekan ke-31 setelah Pentakosta',
    'HEB 11:33-12:2': 'Nabi Daniel dan Tiga Orang Muda'
  },
  saints: {
    'dionysius-of-zakynthos': {
      name: 'Js. Dionisius dari Zakynthos',
      ringkasan: `Bapa suci kami Dionisius lahir pada 1547 di pulau Zakynthos; sesudah pendidikan imamat ia menjadi rahib pada 1568, kemudian Uskup Agung Aegina dan Poros pada 1577, dan sesudah setahun meletakkan jabatan itu ia menjadi pengasuh sebuah biara di Zakynthos hingga tertidur dalam Tuhan pada 17 Desember 1622. Tubuhnya utuh dan mengeluarkan harum bunga dan kemenyan; ia diperingati pada 17 Desember dan pada 24 Agustus, peringatan pemindahan relikwinya.`
    },
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael': {
      name: 'Nabi Kudus Daniel beserta Tiga Pemuda: Ananias, Azarias, dan Misael'
    },
    'our-holy-mother-the-martyr-eugenia-and-those-with-her': {
      name: 'Bunda Suci kami, Martir Eugenia, dan mereka yang bersamanya',
      ringkasan: `Martir Eugenia berasal dari Roma dan dibesarkan di Aleksandria, tempat ayahnya Filipus menjadi wali negeri Mesir; setelah diam-diam mengenal surat-surat Rasul Paulus, ia dibaptis bersama kedua abdinya, Protus dan Hyakinthus, dan hidup bertapa di sebuah biara sebagai rahib bernama Eugenius. Sesudah rahasianya terbuka di hadapan ayahnya sendiri, seluruh keluarganya dibaptis; di Roma ia melanjutkan hidup kerahiban, dan sesudah bertahan dari air, api, dan sepuluh hari di dalam lubang, ia dipenggal pada hari kelahiran Kristus, sebagaimana telah diberitakan Tuhan sendiri kepadanya.`
    },
    'our-holy-father-nicolas-the-soldier': {
      name: 'Bapa Suci kami Nikolas Sang Prajurit, bekas panglima, rahib skima',
      ringkasan: `Nikolas adalah panglima pasukan di bawah kaisar Bizantium Nikeforus I; pada malam sebelum pertempuran ia menolak godaan putri pemilik penginapan, dan karena itu nyawanya diselamatkan ketika seluruh kawan-kawannya gugur. Sesudah itu ia meninggalkan dunia, bertapa di sebuah gua, dan menjadi rahib skima yang tiada hentinya mendoakan para prajuritnya yang gugur, hingga dikaruniai penglihatan rohani.`
    },
    'the-nativity-of-our-lord-and-god-and-saviour-jesus-christ': {
      name: 'Kelahiran Tuhan dan Allah dan Juruselamat kita Yesus Kristus'
    },
    'anatole-kamensky-of-irkutsk': {
      name: 'Anatolius (Kamensky) dari Irkutsk'
    },
    'joseph-betrothed': {
      name: 'Yusuf Sang Mempelai'
    },
    'magi': {
      name: 'Orang-Orang Majus'
    },
    'the-theophany': {
      name: 'Teofani — Penyataan Tuhan'
    },
    'theophan-the-recluse': {
      name: 'Teofan Sang Pertapa'
    },
    'peter-of-canterbury': {
      name: 'Petrus dari Canterbury'
    },
    'basil-the-great': {
      name: 'Guru Jagad Agung Basilius Agung'
    },
    'the-circumcision-of-our-lord-and-god-and-saviour-jesus-christ': {
      name: 'Sunat Tuhan dan Allah dan Juruselamat kita Yesus Kristus'
    },
    'martyr-theodotos': {
      name: 'Martir Theodotos'
    },
    'st-gregory-bishop-of-nazianzus-374-and-father-of-st-gregory-the-theologian': {
      name: 'Gregorius, Uskup Nazianzus, ayah dari Gregorius Sang Teolog'
    },
    'venerable-theodosius-of-tryglia-abbot': {
      name: 'Teodosius dari Tryglia, Abbas'
    },
    'new-martyr-peter-of-the-peloponnesos': {
      name: 'Martir Baru Petrus dari Peloponnesos'
    },
    'basil-of-ancyra': {
      name: 'Basilius dari Ancyra'
    },
    'telemachus': {
      name: 'Telemakhos'
    },
    'john-the-baptist': {
      name: 'Y.K. Yohanes Pembaptis',
      troparion: `Dalam kenangan akan orang-orang benar dirayakan dengan kidung pujian, tetapi kesaksian Tuhan sudah cukup bagimu, ya Perintis. Engkau dinyatakan sungguh sebagai yang paling terhormat di antara para nabi, sebab engkau dianggap layak membaptis di aliran Yordan Dia yang mereka nubuatkan. Maka, setelah menderita demi kebenaran dengan penuh sukacita, engkau memberitakan kepada mereka yang di dalam Hades, Allah yang telah menampakkan diri dalam daging, yang menghapus dosa dunia, dan mengaruniakan rahmat yang besar kepada kita.`,
      kontakion: `Sungai Yordan gemetar dan surut, dipenuhi ketakutan akan kedatangan-Mu dalam daging, sementara Yohanes mundur dengan gentar ketika ia menggenapi pelayanan seorang nabi. Barisan para malaikat tertakjub, ketika mereka memandang Engkau dalam daging dibaptis di aliran-air. Dan kami, yang tadinya dalam kegelapan, dipenuhi terang seraya memuji Engkau, yang telah menampakkan diri untuk menerangi semua.`
    },
    'athanasius-of-attalia': {
      name: 'Athanasios dari Attalia'
    },
    'cedd-of-lastingham': {
      name: 'Cedd dari Lastingham'
    },
    'caintigern-of-loch-lomond': {
      name: 'Caintigern dari Loch Lomond'
    }
  }
};
