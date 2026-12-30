(function() {
    // Buat tombol
    const btn = document.createElement('button');
    btn.id = 'tombol-tema';
    btn.setAttribute('aria-label', 'Ganti mode tampilan');
    document.body.appendChild(btn);

    // Fungsi untuk menerapkan tema
    function terapkanTema(tema) {
        if (tema === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            btn.textContent = 'Mode Terang';
        } else if (tema === 'light') {
            document.body.setAttribute('data-theme', 'light');
            btn.textContent = 'Mode Gelap';
        } else {
            // Auto (mengikuti sistem)
            document.body.removeAttribute('data-theme');
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            btn.textContent = prefersDark ? 'Mode Terang' : 'Mode Gelap';
        }
    }

    // Muat preferensi yang tersimpan
    const temaTersimpan = localStorage.getItem('preferensi-tema-goi');
    terapkanTema(temaTersimpan);

    // Deteksi perubahan tema dari sistem operasi secara real-time
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('preferensi-tema-goi')) {
            terapkanTema('auto');
        }
    });

    // Event klik tombol
    btn.addEventListener('click', () => {
        const isCurrentlyDark = document.body.getAttribute('data-theme') === 'dark' || 
                               (!document.body.hasAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
        
        if (isCurrentlyDark) {
            localStorage.setItem('preferensi-tema-goi', 'light');
            terapkanTema('light');
        } else {
            localStorage.setItem('preferensi-tema-goi', 'dark');
            terapkanTema('dark');
        }
    });
})();
