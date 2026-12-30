/* Terjemahan manual (kurasi) GOI.
   Lapisan ini MENANG atas terjemahan otomatis (data/tr/) dan atas teks Inggris.
   Kunci hymns: slug API, atau kunci bentuk "kind|origin|title" untuk kidung Oktoechos tanpa slug.
   Tambahkan entri baru di bawah ini tanpa mengubah kode lain. */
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
    'nativity-theotokos': {title: 'Kelahiran Sang Theotokos'}
  },
  hymns: {
    /* Oktoechos — Rabu (Salib), kunci menurut judul API, nada tetap */
    'troparion|octoechos|Troparion for Wednesday (Tone 1)': `Ya Tuhan, selamatkanlah umat-Mu dan berkatilah warisan-Mu; karuniakanlah kemenangan kepada umat-Mu yang beriman atas musuh, dan dengan kuasa salib-Mu peliharalah milik-Mu.`,
    'kontakion|octoechos|Kontakion for Wednesday (Tone 4)': `Ya Engkau yang dengan kehendak-Mu sendiri diangkat di atas salib, limpahkanlah kasih karunia-Mu kepada umat baru yang menyebut nama-Mu, ya Kristus Allah kami; kuatkanlah dengan kuasa-Mu umat yang beriman kepada-Mu, dan karuniakanlah kemenangan atas segala musuh; semoga pertolongan-Mu menjadi naungan damai dan tanda kemenangan yang tak terkalahkan.`,
    /* Menaion — Nabi Daniel dan Tiga Pemuda (17 Desember Julian) */
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael-troparion': `Agunglah karya iman! Di dalam sumber api, seperti di air yang menyegarkan, ketiga pemuda kudus bersukacita; dan Nabi Daniel terbukti menjadi gembala singa-singa seperti terhadap domba. Oleh doa mereka, ya Kristus Allah, selamatkanlah jiwa kami.`,
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael-kontakion': `Diterangi oleh Roh, hatimu yang murni menjadi wadah nubuat yang sangat mulia: sebab engkau melihat perkara yang jauh seolah-olah hadir di depan mata, dan ketika dilemparkan ke dalam lubang, engkau menjinakkan singa-singa. Karena itu kami menghormatimu, ya Nabi Daniel yang terberkati dan mulia.`
  },
  saints: {
    'dionysius-of-zakynthos': {
      name: 'Js. Dionisius dari Zakynthos',
      ringkasan: `Bapa suci kami Dionisius lahir pada 1547 di pulau Zakynthos; sesudah pendidikan imamat ia menjadi rahib pada 1568, kemudian Uskup Agung Aegina dan Poros pada 1577, dan sesudah setahun meletakkan jabatan itu ia menjadi pengasuh sebuah biara di Zakynthos hingga tertidur dalam Tuhan pada 17 Desember 1622. Tubuhnya utuh dan mengeluarkan harum bunga dan kemenyan; ia diperingati pada 17 Desember dan pada 24 Agustus, peringatan pemindahan relikwinya.`
    },
    'the-holy-prophet-daniel-and-the-three-children-ananias-azarias-and-misael': {
      name: 'Nabi Kudus Daniel beserta Tiga Pemuda: Ananias, Azarias, dan Misael'
    }
  }
};
