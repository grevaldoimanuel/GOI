/* Pembaca ayat Alkitab inline untuk situs GOI.
   Klik -> ambil ayat langsung dari sumber -> tampil di halaman ini, tanpa tab baru.
   Sumber: TB (bolls.life) dan AYT (bible.helloao.org), keduanya terbuka untuk browser.
   Berdiri sendiri: tidak perlu mengubah app.js. */
(() => {
const URUT = ('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ' +
 'ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL ' +
 'MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV').split(' ');
const NO = {}; URUT.forEach((b, i) => NO[b] = i + 1);
const NAMA = {GEN:'Kejadian',EXO:'Keluaran',LEV:'Imamat',NUM:'Bilangan',DEU:'Ulangan',JOS:'Yosua',JDG:'Hakim-hakim',RUT:'Rut',
 '1SA':'1 Samuel','2SA':'2 Samuel','1KI':'1 Raja-raja','2KI':'2 Raja-raja','1CH':'1 Tawarikh','2CH':'2 Tawarikh',EZR:'Ezra',NEH:'Nehemia',
 EST:'Ester',JOB:'Ayub',PSA:'Mazmur',PRO:'Amsal',ECC:'Pengkhotbah',SNG:'Kidung Agung',ISA:'Yesaya',JER:'Yeremia',LAM:'Ratapan',
 EZK:'Yehezkiel',DAN:'Daniel',HOS:'Hosea',JOL:'Yoel',AMO:'Amos',OBA:'Obaja',JON:'Yunus',MIC:'Mikha',NAM:'Nahum',HAB:'Habakuk',
 ZEP:'Zefanya',HAG:'Hagai',ZEC:'Zakharia',MAL:'Maleakhi',MAT:'Matius',MRK:'Markus',LUK:'Lukas',JHN:'Yohanes',ACT:'Kisah Para Rasul',
 ROM:'Roma','1CO':'1 Korintus','2CO':'2 Korintus',GAL:'Galatia',EPH:'Efesus',PHP:'Filipi',COL:'Kolose','1TH':'1 Tesalonika',
 '2TH':'2 Tesalonika','1TI':'1 Timotius','2TI':'2 Timotius',TIT:'Titus',PHM:'Filemon',HEB:'Ibrani',JAS:'Yakobus','1PE':'1 Petrus',
 '2PE':'2 Petrus','1JN':'1 Yohanes','2JN':'2 Yohanes','3JN':'3 Yohanes',JUD:'Yudas',REV:'Wahyu'};
const ALIAS = {}; for (const [k, v] of Object.entries(NAMA)) { ALIAS[v.toLowerCase()] = k; }
Object.assign(ALIAS, {'mzm':'PSA','mazmur':'PSA','yes':'ISA','yoh':'JHN','mat':'MAT','mrk':'MRK','luk':'LUK','ibr':'HEB','yak':'JAS','why':'REV','kej':'GEN','kel':'EXO','bil':'NUM','ulg':'DEU','1 kor':'1CO','2 kor':'2CO'});

const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const tidur = ms => new Promise(r => setTimeout(r, ms));
const SUMBER = {
  TB: {nama:'Terjemahan Baru (TB)',
       hak:'Alkitab Terjemahan Baru © Lembaga Alkitab Indonesia. Teks diambil dari cermin bolls.life; pemakaian di situs ini non-komersial untuk ibadah.',
       url:(b,c)=>`https://bolls.life/get-text/TB/${NO[b]}/${c}/`,
       baca:j=>{const o={}; for (const v of j) o[v.verse]=String(v.text||'').trim(); return o;}},
  AYT:{nama:'Alkitab Yang Terbuka (AYT)',
       hak:'Alkitab Yang Terbuka © YLSA-AYT · lisensi CC BY-NC-SA 4.0 · teks via eBible/HelloAO.',
       url:(b,c)=>`https://bible.helloao.org/api/ind_ayt/${b}/${c}.json`,
       baca:j=>{const o={}; for (const it of (j.chapter&&j.chapter.content)||[]) if (it.type==='verse')
         o[it.number]=(it.content||[]).map(x=>typeof x==='string'?x:(x&&x.text)||'').join('').trim(); return o;}}
};
const KUNCI='goi:ayat:sumber';
const pilihan=()=>{const v=localStorage.getItem(KUNCI); return SUMBER[v]?v:'TB';};
const pilih=s=>{if(SUMBER[s]) localStorage.setItem(KUNCI,s);};
const daftar=()=>Object.entries(SUMBER).map(([id,x])=>({id,nama:x.nama}));

async function pasal(s,b,c){
  const ck=`goi:ayat:${s}:${b}:${c}`;
  try{const h=localStorage.getItem(ck); if(h){const o=JSON.parse(h); if(Date.now()-o.t<30*864e5) return o.v;}}catch(e){}
  let err;
  for(let i=0;i<4;i++){
    try{
      const r=await fetch(SUMBER[s].url(b,c));
      if(r.status===429){await tidur((Number(r.headers.get('retry-after'))||4+i*4)*1000); continue;}
      if(!r.ok) throw new Error('HTTP '+r.status);
      const v=SUMBER[s].baca(await r.json());
      if(!Object.keys(v).length) throw new Error('kosong');
      try{localStorage.setItem(ck,JSON.stringify({t:Date.now(),v}));}catch(e){}
      return v;
    }catch(e){err=e; await tidur(1000*(i+1));}
  }
  throw err||new Error('gagal');
}

/* Ubah rujukan bahasa Indonesia (mis. "Ibrani 11:33-12:2") menjadi bentuk kanonik. */
function dariIndonesia(teks){
  const out=[];
  for(const bag of String(teks).split(';')){
    const t=bag.trim().replace(/\s+/g,' '); if(!t) continue;
    let m=t.match(/^(.+?)\s+(\d+):(\d+)(?:-(\d+)(?::(\d+))?)?$/);
    if(m){
      const b=ALIAS[m[1].toLowerCase()]; if(!b) return null;
      const c1=+m[2], v1=+m[3];
      let c2=c1, v2=v1;
      if(m[4]&&m[5]){c2=+m[4]; v2=+m[5];} else if(m[4]){v2=+m[4];}
      out.push(`${b} ${c1}:${v1}-${c2}:${v2}`); continue;
    }
    m=t.match(/^(.+?)\s+(\d+)$/);
    if(m){const b=ALIAS[m[1].toLowerCase()]; if(!b) return null; out.push(`${b} ${m[2]}:1-${m[2]}:999`); continue;}
    return null;
  }
  return out.length?out.join('|'):null;
}

async function perikop(canonical,s){
  s=SUMBER[s]?s:pilihan();
  if(!canonical) return null;
  const bagian=[];
  for(const run of String(canonical).split('|')){
    const m=run.trim().match(/^([A-Z0-9]{3}) (\d+):(\d+)-(\d+):(\d+)$/);
    if(!m) return null;
    const [,B,c1,v1,c2,v2]=m;
    if(!NO[B]) return {html:`<div class="catatan-ayat">Kitab ${esc(B)} tidak tersedia pada sumber daring ini. Silakan dibacakan dari Alkitab paroki.</div>`, sumber:SUMBER[s].nama, hak:SUMBER[s].hak};
    const baris=[];
    for(let c=+c1;c<=+c2;c++){
      const vv=await pasal(s,B,c);
      const lo=c===+c1?+v1:1, hi=c===+c2?+v2:999;
      const nums=Object.keys(vv).map(Number).sort((a,b)=>a-b).filter(n=>n>=lo&&n<=hi);
      for(const n of nums) baris.push(`<span class="ayat"><sup>${c===+c1?n:c+':'+n}</sup>${esc(vv[n])}</span>`);
    }
    if(!baris.length) return null;
    bagian.push(`<p class="teks">${baris.join(' ')}</p>`);
  }
  return {html:bagian.join(''), sumber:SUMBER[s].nama, hak:SUMBER[s].hak};
}
window.BACA={perikop,pilihan,pilih,daftar,dariIndonesia};

/* ---- tampilan ---- */
const css=`.kotak-ayat{margin:8px 0}.baris-ayat{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.tombol-ayat{font:inherit;font-size:15px;padding:8px 14px;border:none;border-radius:8px;background:#8b1e1e;color:#fff;cursor:pointer}
.tombol-ayat:hover{background:#b8860b}.sumber-ayat{font:inherit;font-size:14px;padding:6px 8px;border:1px solid #c9c2b0;border-radius:8px;background:#fff}
.isi-ayat{background:#fbf9f3;border:1px solid #e3ddcf;border-radius:8px;padding:12px 14px;margin-top:8px}
.isi-ayat .ayat sup{color:#8b1e1e;font-weight:bold;margin-right:3px;font-size:.72em}
.catatan-ayat{background:#fdf6e3;border-left:4px solid #b8860b;padding:8px 12px;font-size:.9rem}
.sumber-teks{color:#6b7280;font-size:.82rem;font-style:italic;margin-top:8px}`;
const gaya=document.createElement('style'); gaya.textContent=css; document.head.appendChild(gaya);

function widget(ref){
  const s=pilihan();
  return `<div class="kotak-ayat" data-ref="${esc(ref)}">
    <div class="baris-ayat">
      <button type="button" class="tombol-ayat">Tampilkan ayat</button>
      <select class="sumber-ayat" title="Pilih terjemahan">${daftar().map(x=>`<option value="${x.id}"${x.id===s?' selected':''}>${x.nama}</option>`).join('')}</select>
    </div><div class="isi-ayat" hidden></div></div>`;
}
async function muat(kotak){
  const isi=kotak.querySelector('.isi-ayat');
  isi.hidden=false; isi.dataset.muat='';
  isi.innerHTML='<p class="muat">Memuat ayat…</p>';
  try{
    const h=await perikop(kotak.dataset.ref);
    isi.innerHTML=h?h.html+`<div class="sumber-teks">${esc(h.sumber)}<br>${esc(h.hak)}</div>`
      :'<div class="catatan-ayat">Ayat belum berhasil dimuat. Periksa koneksi, lalu tutup dan buka kembali.</div>';
  }catch(e){
    isi.innerHTML='<div class="catatan-ayat">Sumber sedang membatasi permintaan. Tunggu beberapa detik, lalu tutup dan buka kembali.</div>';
  }
  isi.dataset.muat='1';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.tombol-ayat'); if(!b) return;
  e.stopPropagation(); e.preventDefault();
  const kotak=b.closest('.kotak-ayat'), isi=kotak.querySelector('.isi-ayat');
  if(!isi.hidden){isi.hidden=true; b.textContent='Tampilkan ayat'; return;}
  b.textContent='Tutup ayat';
  if(isi.dataset.muat){isi.hidden=false; return;}
  muat(kotak);
},true);
document.addEventListener('change',e=>{
  const s=e.target.closest('.sumber-ayat'); if(!s) return;
  e.stopPropagation(); pilih(s.value);
  document.querySelectorAll('.sumber-ayat').forEach(x=>x.value=s.value);
  document.querySelectorAll('.kotak-ayat').forEach(k=>{
    const isi=k.querySelector('.isi-ayat');
    if(!isi.hidden) muat(k); else {isi.dataset.muat=''; k.querySelector('.tombol-ayat').textContent='Tampilkan ayat';}
  });
},true);

/* ---- pasang otomatis: tombol gaya baru maupun tautan SABDA lama ---- */
function pasang(){
  document.querySelectorAll('.bacaan[data-ref]:not([data-ayat])').forEach(k=>{
    k.dataset.ayat='1'; k.innerHTML=widget(k.dataset.ref);
  });
  document.querySelectorAll('a[href*="alkitab.sabda.org"]:not([data-ayat])').forEach(a=>{
    let ref=null;
    try{ref=dariIndonesia(new URL(a.href,location.href).searchParams.get('passage')||'');}catch(e){}
    a.dataset.ayat='1';
    if(!ref) return;
    const w=document.createElement('div'); w.innerHTML=widget(ref);
    a.replaceWith(w.firstChild);
  });
}
pasang();
new MutationObserver(pasang).observe(document.documentElement,{childList:true,subtree:true});
})();
