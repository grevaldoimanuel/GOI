/* Mesin situs GOI: data harian dari Orthodox Atlas + lapisan bahasa Indonesia.
   Versi bersih gabungan. Ganti SELURUH isi assets/app.js dengan berkas ini. */
const GOI = (() => {
  const API = 'https://api.orthodoxatlas.org/api/v1';
  const SYS = 'julian';
  const JUR = 'greek';
  const HARI = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const PUASA = {none:'Tidak berpuasa', strict:'Puasa ketat', wine:'Puasa (anggur diizinkan)', oil:'Puasa (minyak diizinkan)', fish:'Puasa (ikan diizinkan)', cheese:'Pekan keju (tanpa daging)', fast:'Berpuasa'};
  const MUSIM = {nativity:'Puasa Natal', 'great-lent':'Puasa Agung Catur Dasa', apostles:'Puasa Para Rasul', dormition:'Puasa Wafatnya Theotokos', cheesefare:'Pekan Keju'};
  const BOOK = {GEN:'Kejadian',EXO:'Keluaran',LEV:'Imamat',NUM:'Bilangan',DEU:'Ulangan',JOS:'Yosua',JDG:'Hakim-hakim',RUT:'Rut','1SA':'1 Samuel','2SA':'2 Samuel','1KI':'1 Raja-raja','2KI':'2 Raja-raja','1CH':'1 Tawarikh','2CH':'2 Tawarikh',EZR:'Ezra',NEH:'Nehemia',TOB:'Tobit',JDT:'Yudit',EST:'Ester','1MA':'1 Makabe','2MA':'2 Makabe',JOB:'Ayub',PSA:'Mazmur',PRO:'Amsal',ECC:'Pengkhotbah',SNG:'Kidung Agung',WIS:'Kebijaksanaan Salomo',SIR:'Sirakh',ISA:'Yesaya',JER:'Yeremia',LAM:'Ratapan',BAR:'Barukh',EZK:'Yehezkiel',DAN:'Daniel',HOS:'Hosea',JOL:'Yoel',AMO:'Amos',OBA:'Obaja',JON:'Yunus',MIC:'Mikha',NAM:'Nahum',HAB:'Habakuk',ZEP:'Zefanya',HAG:'Hagai',ZEC:'Zakharia',MAL:'Maleakhi',MAT:'Matius',MRK:'Markus',LUK:'Lukas',JHN:'Yohanes',ACT:'Kisah Para Rasul',ROM:'Roma','1CO':'1 Korintus','2CO':'2 Korintus',GAL:'Galatia',EPH:'Efesus',PHP:'Filipi',COL:'Kolose','1TH':'1 Tesalonika','2TH':'2 Tesalonika','1TI':'1 Timotius','2TI':'2 Timotius',TIT:'Titus',PHM:'Filemon',HEB:'Ibrani',JAS:'Yakobus','1PE':'1 Petrus','2PE':'2 Petrus','1JN':'1 Yohanes','2JN':'2 Yohanes','3JN':'3 Yohanes',JUD:'Yudas',REV:'Wahyu'};

  async function api(path, params = {}) {
    const u = new URL(API + path);
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) u.searchParams.set(k, v);
    const key = 'goi:' + u.toString();
    const hit = sessionStorage.getItem(key);
    if (hit) return JSON.parse(hit);
    const r = await fetch(u);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    try { sessionStorage.setItem(key, JSON.stringify(j)); } catch (e) {}
    return j;
  }
  const pad = n => String(n).padStart(2, '0');
  function todayISO() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function fmt(iso) { const d = new Date(iso + 'T12:00:00'); return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear(); }
  function qs(n) { return new URLSearchParams(location.search).get(n); }
  const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function md(t) {
    return esc(t).split(/\n{2,}/).map(p => '<p>' + p.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>').replace(/\n/g,'<br>') + '</p>').join('');
  }
  function refID(r) {
    if (!r.canonical_range) return r.reference || '';
    return r.canonical_range.split('|').map(run => {
      const m = run.trim().match(/^([A-Z0-9]+)\s+(\d+):(\d+)-(\d+):(\d+)$/);
      if (!m) return r.reference || run;
      const nama = BOOK[m[1]] || m[1];
      return m[2] === m[4] ? nama + ' ' + m[2] + ':' + m[3] + '-' + m[5] : nama + ' ' + m[2] + ':' + m[3] + '-' + m[4] + ':' + m[5];
    }).join('; ');
  }
  const getDay = d => api('/calendar/day', {date:d, system:SYS, jurisdiction:JUR, lang:'en'});
  const getHymns = d => api('/hymns/day', {date:d, system:SYS, jurisdiction:JUR, lang:'en'});
  function getReadings(d) { const p = d.split('-'); return api('/readings', {year:+p[0], month:+p[1], day:+p[2], system:SYS, jurisdiction:JUR, lang:'en'}); }
  function puasaLabel(day) {
    let s = PUASA[day.fast] || day.fast || '';
    if (day.fast_allowance === 'wine') s += ' (anggur diizinkan)';
    if (day.fast_period && MUSIM[day.fast_period]) s += ' — ' + MUSIM[day.fast_period];
    return s;
  }
  const trHari = () => window.__TRH || null;
  function headerDay(day, date) {
    const T = trHari();
    const judul = (T && T.t) || day.title || 'Hari biasa';
    let lencana = '<span class="lencana">Irama ' + (day.tone || '-') + '</span>';
    if (day.rank === 'great' || day.rank === 'pillar') lencana += '<span class="lencana raya">' + (day.rank === 'pillar' ? 'Paskah — Pesta segala pesta' : 'Hari Raya Agung') + '</span>';
    if (day.fast && day.fast !== 'none') lencana += '<span class="lencana puasa">' + esc(puasaLabel(day)) + '</span>';
    const tglGereja = day.church_day ? day.church_day + ' ' + BULAN[(day.church_month || 1) - 1] + ' (kalender gereja/Julian)' : '';
    return '<h2>' + esc(judul) + '</h2><div><b>' + fmt(date) + '</b>' + (tglGereja ? ' &middot; ' + tglGereja : '') + '</div><div style="margin-top:6px">' + lencana + '</div>';
  }
  function kunciKidung(h) { return h.kind + '|' + (h.slug || (h.origin + '|' + (h.title || ''))); }
  function hymnText(h, day) {
    const T = (typeof TERJ !== 'undefined') ? TERJ : {};
    const K = (typeof KIDUNG !== 'undefined') ? KIDUNG : null;
    if (h.slug && T.hymns && T.hymns[h.slug]) return {text: T.hymns[h.slug], id: true};
    if (h.saint_slug && T.saintHymns && T.saintHymns[h.saint_slug] && T.saintHymns[h.saint_slug][h.kind])
      return {text: T.saintHymns[h.saint_slug][h.kind], id: true};
    const kk = kunciKidung(h);
    if (T.hymns && T.hymns[kk]) return {text: T.hymns[kk], id: true};
    if (T.feastHymns && day) {
      for (const f of (day.feasts || [])) {
        const fh = T.feastHymns[f];
        if (!fh || !fh[h.kind]) continue;
        const milik = (h.feast_slug === f) || (h.slug && h.slug.indexOf(f + '-') === 0);
        if (milik) return {text: fh[h.kind], id: true};
      }
    }
    if (T.feastHymns && day) {
      for (const f of (day.feasts || [])) {
        const fh = T.feastHymns[f];
        if (!fh || !fh[h.kind]) continue;
        const milik = (h.feast_slug === f) || (h.slug && h.slug.indexOf(f + '-') === 0);
        if (milik) return {text: fh[h.kind], id: true};
      }
    }
    if (K && day && day.weekday === 0 && day.tone) {
      if (h.kind === 'troparion' && h.origin === 'octoechos' && K.apolitikion[day.tone])
        return {text: K.apolitikion[day.tone] + '\n\nKemuliaan bagi Sang Bapa, dan Sang Putra, serta Sang Roh Kudus, sekarang dan selalu, serta sepanjang segala abad. Amin.\n\nTheotokion:\n' + K.teotokion[day.tone], id: true};
      if (h.kind === 'kontakion' && h.origin === 'octoechos' && K.kontakion[day.tone])
        return {text: K.kontakion[day.tone], id: true};
    }
    return {text: h.body || '', id: false};
  }
  function hymnCard(h, day) {
    const j = hymnText(h, day);
    const T = trHari();
    const tr = (!j.id && T && T.h) ? T.h[kunciKidung(h)] : null;
    const judul = (tr && tr.t) || h.title || (h.kind === 'troparion' ? 'Apolitikion / Troparion' : h.kind === 'kontakion' ? 'Kontakion' : h.kind);
    const teks = (tr && tr.b) ? tr.b : j.text;
    const nada = h.tone ? '<span class="lencana">Irama ' + h.tone + '</span>' : '';
    const kurasi = location.search.includes('kurasi=1');
    const kk2 = kunciKidung(h);
    const kunci = kurasi ? '<div class="inggris kunci-kurasi" data-kunci="' + esc(kk2) + '">kunci kurasi: ' + esc(kk2) + (h.slug ? ' &middot; slug: ' + esc(h.slug) : '') + '</div>' : '';
    const ket = (j.id || tr) ? kunci : kunci + '<div class="inggris">Teks bahasa Inggris dari sumber; terjemahan otomatis muncul setelah workflow Terjemah Otomatis selesai.</div>';
    return '<h3>' + esc(judul) + ' ' + nada + '</h3><div class="teks">' + esc(teks) + '</div>' + ket;
  }
  function renderHymns(mount, hymns, day, kind) {
    const list = hymns.filter(h => !kind || h.kind === kind);
    mount.innerHTML = list.length ? list.map(h => hymnCard(h, day)).join('') : '<p class="muat">Tidak ada kidung khusus untuk hari ini.</p>';
  }
  function bacaanHTML(canonical) {
    if (!canonical) return '';
    return '<div class="bacaan" data-ref="' + esc(canonical) + '"></div>';
  }
  function readingCard(r) {
    const ref = refID(r);
    const T = trHari();
    const tr = (T && T.dm) ? T.dm[r.canonical_range || ref] : null;
    const M = (typeof TERJ !== 'undefined' && TERJ.readings) ? TERJ.readings : {};
    const ket = M[r.canonical_range] || tr || r.description;
    const jenis = r.type === 'epistle' ? 'Pembacaan Surat Rasuliah' : r.type === 'gospel' ? 'Pembacaan Injil Suci' : r.type;
    return '<h3>' + jenis + (r.set ? ' (set ' + r.set + ')' : '') + '</h3>' +
      '<div class="teks"><b>' + esc(ref) + '</b> <span class="lencana">Alkitab</span>' + (ket ? '<br><span class="rubrik">' + esc(ket) + '</span>' : '') + '</div>' +
      bacaanHTML(r.canonical_range);
  }
  function renderReadings(mount, readings, type) {
    const list = readings.filter(r => r.service === 'liturgy' && (!type || r.type === type));
    mount.innerHTML = list.length ? list.map(readingCard).join('') : '<p class="muat">Tidak ada bacaan Liturgi untuk hari ini (misalnya hari puasa tanpa Liturgi).</p>';
  }
  async function renderSaints(mount, day) {
    const slugs = (day.saints || []).slice(0, 8);
    if (!slugs.length) { mount.innerHTML = '<p class="muat">Tidak ada peringatan orang kudus khusus.</p>'; return; }
    const T = (typeof TERJ !== 'undefined' && TERJ.saints) ? TERJ.saints : {};
    const B = (trHari() && trHari().s) ? trHari().s : {};
    const tgl = window.__TRDATE || '';
    const tautan = s => 'santo.html?slug=' + encodeURIComponent(s) + (tgl ? '&date=' + tgl : '');
    const out = [];
    for (const s of slugs) {
      const tr = B[s];
      if (tr && tr.n) {
        const ringkas = (T[s] && T[s].ringkasan) || (tr.l ? tr.l.split('\n')[0].slice(0, 260) + '…' : '');
        out.push('<div class="santo"><div><b><a href="' + tautan(s) + '">' + esc(tr.n) + '</a></b>' +
          (tr.r ? ' <span class="lencana">' + esc(tr.r) + '</span>' : '') +
          '<div>' + esc(ringkas) + '</div></div></div>');
        continue;
      }
      try {
        const st = await api('/saints/' + s, {lang:'en'});
        const nama = (T[s] && T[s].name) || st.name;
        const ringkas = (T[s] && T[s].ringkasan) || (st.life ? st.life.split('\n')[0].slice(0, 260) + '…' : '');
        out.push('<div class="santo">' + (st.icon_url ? '<img src="' + st.icon_url + '" alt="">' : '') +
          '<div><b><a href="' + tautan(s) + '">' + esc(nama) + '</a></b>' +
          (st.rank_label ? ' <span class="lencana">' + esc(st.rank_label) + '</span>' : '') +
          '<div>' + esc(ringkas) + '</div>' +
          ((T[s] && T[s].ringkasan) ? '' : '<div class="inggris">Ringkasan bahasa Inggris; terjemahan otomatis muncul setelah workflow selesai.</div>') + '</div></div>');
      } catch (e) {}
    }
    mount.innerHTML = out.join('') || '<p class="muat">Data orang kudus belum tersedia.</p>';
  }
  function lineHTML(l) {
    if (l.judul) return '<h3>' + esc(l.judul) + '</h3>';
    if (l.peran === 'Rubrik') return '<div class="rubrik">' + esc(l.teks) + '</div>';
    if (l.peran) return '<div class="teks"><span class="peran">' + esc(l.peran) + ':</span> ' + esc(l.teks) + '</div>';
    return '<div class="teks">' + esc(l.teks) + '</div>';
  }
  async function renderService(mount, serviceId, date) {
    const svc = (typeof TEKS !== 'undefined') ? TEKS.services[serviceId] : null;
    if (!svc) { mount.innerHTML = '<p>Ibadah tidak dikenal.</p>'; return; }
    mount.innerHTML = '<p class="muat">Memuat teks dan bagian harian…</p>';
    let day = null, hymns = {hymns:[]}, readings = {data:[]};
    try {
      const res = await Promise.all([getDay(date), getHymns(date), getReadings(date)]);
      day = res[0]; hymns = res[1]; readings = res[2];
      window.__TRDATE = date;
      window.__TRH = (typeof TR !== 'undefined') ? await TR.hari(date) : null;
    } catch (e) {
      mount.innerHTML = '<p class="muat">Gagal memuat data harian dari API. Periksa koneksi, lalu muat ulang halaman.</p>';
      return;
    }
    const parts = [];
    parts.push('<div class="kartu"><h2>' + esc(svc.judul) + '</h2><div>' + fmt(date) + ' — ' + esc((trHari() && trHari().t) || day.title || '') + '</div>' +
      (svc.pdf ? '<p><a class="tombol" href="' + svc.pdf + '" target="_blank" rel="noopener">Buku ibadah lengkap (PDF)</a></p>' : '') +
      (svc.catatan ? '<div class="catatan">' + esc(svc.catatan) + '</div>' : '') + '</div>');
    for (const p of svc.parts) {
      if (p.blok) { parts.push('<div class="kartu">' + (p.judul ? '<h2>' + esc(p.judul) + '</h2>' : '') + p.blok.map(lineHTML).join('') + '</div>'); continue; }
      if (p.part) { parts.push('<div class="kartu"><h2>' + esc(p.judul || '') + '</h2>' + TEKS.P[p.part].map(lineHTML).join('') + '</div>'); continue; }
      if (p.slot === 'troparia') { parts.push('<div class="kartu"><h2>Apolitikion / Troparion hari ini</h2><div id="slot-trop"></div></div>'); continue; }
      if (p.slot === 'kontakion') { parts.push('<div class="kartu"><h2>Kontakion hari ini</h2><div id="slot-kont"></div></div>'); continue; }
      if (p.slot === 'prokeimenon') {
        const pro = (day.weekday === 0 && typeof KIDUNG !== 'undefined') ? KIDUNG.prokimenon[day.tone] : null;
        parts.push('<div class="kartu"><h2>Prokimenon</h2>' + (pro ? '<div class="teks">' + esc(pro) + '</div>' : '<div class="rubrik">Prokimenon hari biasa mengikuti buku Oktoechos; lihat PDF buku ibadah.</div>') + '</div>');
        continue;
      }
      if (p.slot === 'epistle' || p.slot === 'gospel') { parts.push('<div class="kartu"><h2>' + (p.slot === 'epistle' ? 'Pembacaan Surat Rasuliah' : 'Pembacaan Injil Suci') + '</h2><div id="slot-' + p.slot + '"></div></div>'); continue; }
      if (p.bacaan) { parts.push('<div class="kartu"><h2>' + esc(p.judul || 'Pembacaan Kitab Suci') + '</h2><div class="teks"><b>' + esc(p.bacaan.label || '') + '</b> <span class="lencana">Alkitab</span></div>' + bacaanHTML(p.bacaan.ref) + '</div>'); continue; }
      parts.push('<div class="kartu">' + (p.judul ? '<h2>' + esc(p.judul) + '</h2>' : '') + lineHTML(p) + '</div>');
    }
    mount.innerHTML = parts.join('');
    const st = document.getElementById('slot-trop'); if (st) renderHymns(st, hymns.hymns || [], day, 'troparion');
    const sk = document.getElementById('slot-kont'); if (sk) renderHymns(sk, hymns.hymns || [], day, 'kontakion');
    const se = document.getElementById('slot-epistle'); if (se) renderReadings(se, readings.data || [], 'epistle');
    const sg = document.getElementById('slot-gospel'); if (sg) renderReadings(sg, readings.data || [], 'gospel');
  }
  function nav(aktif) {
    const items = [['index.html','Beranda'],['kalender.html','Kalender'],['liturgi.html','Liturgi & Ibadah'],['perayaan.html','Hari Raya'],['pustaka.html','Pustaka'],['tentang.html','Tentang']];
    return '<header><div class="baris-judul">' +
      '<img class="logo" src="assets/logo-goi.jpg" alt="Logo Gereja Orthodox Indonesia" onerror="this.style.visibility=\'hidden\'">' +
      '<div class="judul-tengah"><div class="judul">Gereja Orthodox Indonesia</div><div class="sub">Yurisdiksi Gereja Orthodox Yunani Sejati (Genuine Greek Orthodox Church) &middot; Kalender Julian</div></div>' +
      '<img class="logo" src="assets/logo-goi.jpg" alt="" onerror="this.style.visibility=\'hidden\'">' +
      '</div></header>' +
      '<nav><button class="tombol-menu" type="button" aria-label="Buka atau tutup menu" onclick="this.parentNode.classList.toggle(\'buka\')">&#9776; Menu</button>' +
      '<div class="tautan">' + items.map(it => '<a href="' + it[0] + '" class="' + (it[0] === aktif ? 'aktif' : '') + '">' + it[1] + '</a>').join('') + '</div></nav>';
  }
  const footer = '<footer>Teks liturgi Indonesia: terjemahan Archimandrit Romo Daniel B.D. Byantoro, sebagaimana diterbitkan <a href="https://gerejaorthodox.id/" target="_blank" rel="noopener">gerejaorthodox.id</a>. Data harian: <a href="https://orthodoxatlas.org/" target="_blank" rel="noopener">Orthodox Atlas API</a> (Ponomar Project, Orthocal, OrthodoxWiki). Teks Alkitab TB: &copy; Lembaga Alkitab Indonesia, via cermin bolls.life. Terjemahan otomatis: DeepL.</footer>';
  /* Alat bantu kurasi: tombol salin semua kunci, hanya aktif dengan ?kurasi=1 */
  if (location.search.includes('kurasi=1')) {
    const pasangTombol = () => {
      if (document.getElementById('salin-kunci')) return;
      const b = document.createElement('button');
      b.id = 'salin-kunci'; b.type = 'button';
      b.textContent = 'Salin semua kunci hari ini';
      b.style.cssText = 'position:fixed;bottom:24px;left:24px;z-index:9999;padding:10px 16px;border:none;border-radius:24px;background:#8b1e1e;color:#fff;font:inherit;font-size:14px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)';
      b.onclick = () => {
        const baris = [];
        document.querySelectorAll('.kunci-kurasi').forEach(d => baris.push('HYMN\t' + d.dataset.kunci));
        document.querySelectorAll('a[href*="santo.html?slug="]').forEach(a => {
          const m = a.getAttribute('href').match(/slug=([^&]+)/);
          if (m) baris.push('SAINT\t' + decodeURIComponent(m[1]));
        });
        const teks = baris.join('\n') || '(tidak ada kunci pada halaman ini)';
        (navigator.clipboard ? navigator.clipboard.writeText(teks) : Promise.reject())
          .then(() => { b.textContent = 'Tersalin (' + baris.length + ' kunci)'; })
          .catch(() => { prompt('Salin manual:', teks); });
      };
      document.body.appendChild(b);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasangTombol);
    else setTimeout(pasangTombol, 800);
  }
  /* Alat bantu kurasi: tombol salin semua kunci, hanya aktif dengan ?kurasi=1 */
  if (location.search.includes('kurasi=1')) {
    const pasangTombol = () => {
      if (document.getElementById('salin-kunci')) return;
      const b = document.createElement('button');
      b.id = 'salin-kunci'; b.type = 'button';
      b.textContent = 'Salin semua kunci hari ini';
      b.style.cssText = 'position:fixed;bottom:24px;left:24px;z-index:9999;padding:10px 16px;border:none;border-radius:24px;background:#8b1e1e;color:#fff;font:inherit;font-size:14px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)';
      b.onclick = () => {
        const baris = [];
        document.querySelectorAll('.kunci-kurasi').forEach(d => baris.push('HYMN\t' + d.dataset.kunci));
        document.querySelectorAll('a[href*="santo.html?slug="]').forEach(a => {
          const m = a.getAttribute('href').match(/slug=([^&]+)/);
          if (m) baris.push('SAINT\t' + decodeURIComponent(m[1]));
        });
        const teks = baris.join('\n') || '(tidak ada kunci pada halaman ini)';
        (navigator.clipboard ? navigator.clipboard.writeText(teks) : Promise.reject())
          .then(() => { b.textContent = 'Tersalin (' + baris.length + ' kunci)'; })
          .catch(() => { prompt('Salin manual:', teks); });
      };
      document.body.appendChild(b);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasangTombol);
    else setTimeout(pasangTombol, 800);
  }
   return {api, todayISO, fmt, qs, esc, md, refID, bacaanHTML, getDay, getHymns, getReadings, headerDay, kunciKidung, renderHymns, renderReadings, renderSaints, renderService, hymnCard, readingCard, nav, footer, HARI, BULAN, PUASA, MUSIM, SYS, JUR};
})();
