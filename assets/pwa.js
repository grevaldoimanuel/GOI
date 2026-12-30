/* Penanganan PWA: pendaftaran service worker + tombol "Pasang di Ponsel". */
(function () {
  if (!('serviceWorker' in navigator)) return;

  /* Pendaftaran - hanya di produksi (github.io) */
  if (location.hostname === 'grevaldoimanuel.github.io' || location.hostname === 'localhost') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/GOI/sw.js', { scope: '/GOI/' })
        .catch(err => console.warn('SW gagal:', err));
    });
  }

  /* Tangkap event pemasangan */
  let promptEvent = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    promptEvent = e;
    tunjukkanTombol();
  });

  /* Buat tombol hanya bila didukung */
  function tunjukkanTombol() {
    if (document.getElementById('tombol-pasang')) return;
    const btn = document.createElement('button');
    btn.id = 'tombol-pasang';
    btn.type = 'button';
    btn.textContent = 'Pasang di Ponsel';
    btn.setAttribute('aria-label', 'Pasang aplikasi di layar utama');
    btn.style.cssText = 'position:fixed;bottom:24px;left:24px;z-index:9999;padding:12px 20px;border-radius:30px;border:2px solid #b8860b;background:#1d2430;color:#fff;font:inherit;font-size:14px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:all .3s';
    btn.onmouseenter = () => { btn.style.background = '#b8860b'; btn.style.color = '#111'; };
    btn.onmouseleave = () => { btn.style.background = '#1d2430'; btn.style.color = '#fff'; };
    btn.addEventListener('click', async () => {
      if (!promptEvent) return;
      promptEvent.prompt();
      await promptEvent.userChoice;
      promptEvent = null;
      btn.remove();
    });
    document.body.appendChild(btn);
  }

  /* Petunjuk iOS (tidak ada beforeinstallprompt di Safari) */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (isIOS && !isStandalone && !sessionStorage.getItem('pwa-ios-hint')) {
    const box = document.createElement('div');
    box.id = 'pwa-ios-hint';
    box.innerHTML = '<div style="max-width:320px;margin:20px auto;padding:16px;background:#fdf6e3;border-left:4px solid #b8860b;border-radius:8px;font-family:inherit;font-size:.9rem;line-height:1.5;position:relative">Untuk memasang sebagai aplikasi: ketuk <b>tombol bagikan</b> di Safari <span style="font-size:1.2em;vertical-align:middle">↗</span>, lalu pilih <b>Tambahkan ke Layar Utama</b>.<button style="position:absolute;top:6px;right:8px;border:none;background:none;font-size:1.2rem;cursor:pointer;color:#6b7280" aria-label="Tutup">×</button></div>';
    box.querySelector('button').onclick = () => { box.remove(); sessionStorage.setItem('pwa-ios-hint', '1'); };
    document.body.insertBefore(box, document.body.firstChild);
  }
})();
