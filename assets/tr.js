/* Favicon GOI + pemuat berkas terjemahan hasil workflow (data/tr/). */
(function () {
  const l = document.createElement('link');
  l.rel = 'icon'; l.type = 'image/png'; l.href = 'assets/logo-goi.png';
  document.head.appendChild(l);
  const a = document.createElement('link');
  a.rel = 'apple-touch-icon'; a.href = 'assets/logo-goi.png';
  document.head.appendChild(a);
})();
const TR = (() => {
  const mem = {};
  async function get(u) {
    if (mem[u] !== undefined) return mem[u];
    try { const r = await fetch(u); mem[u] = r.ok ? await r.json() : null; }
    catch (e) { mem[u] = null; }
    return mem[u];
  }
  return {
    hari: d => get('data/tr/' + d + '.json'),
    bulan: ym => get('data/tr/bulan-' + ym + '.json'),
    perayaan: () => get('data/tr/perayaan.json'),
    pustaka: () => get('data/tr/pustaka.json'),
    meta: () => get('data/tr/meta.json')
  };
})();
