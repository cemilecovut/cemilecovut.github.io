        // ------------------ ÇOK DİLLİ DESTEK (i18n) ------------------
        // Desteklenen diller: Türkçe (orijinal), İngilizce, Almanca, Arapça.
        // Çeviriler data-i18n / data-i18n-ph / data-i18n-aria-label / data-i18n-title
        // anahtarları üzerinden uygulanır. Seçim localStorage'da saklanır.
        const CEMILE_CEVIRI = __CEVIRI_JSON__;

        const DESTEKLENEN_DILLER = {
            tr: { ad: 'Türkçe', kisa: 'TR', yon: 'ltr' },
            en: { ad: 'English', kisa: 'EN', yon: 'ltr' },
            de: { ad: 'Deutsch', kisa: 'DE', yon: 'ltr' },
            ar: { ad: 'العربية', kisa: 'AR', yon: 'rtl' }
        };

        let aktifDil = 'tr';

        // Orijinal (Türkçe) metinleri ilk yüklemede hafızaya al
        const orijinalMetinler = new Map();
        function orijinalMetinleriTopla() {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                if (!orijinalMetinler.has(el.dataset.i18n)) {
                    orijinalMetinler.set(el.dataset.i18n, el.innerHTML);
                }
            });
            document.querySelectorAll('[data-i18n-ph]').forEach(el => {
                if (!orijinalMetinler.has('ph:' + el.dataset.i18nPh)) {
                    orijinalMetinler.set('ph:' + el.dataset.i18nPh, el.getAttribute('placeholder') || '');
                }
            });
            document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
                if (!orijinalMetinler.has('aria:' + el.dataset.i18nAriaLabel)) {
                    orijinalMetinler.set('aria:' + el.dataset.i18nAriaLabel, el.getAttribute('aria-label') || '');
                }
            });
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                if (!orijinalMetinler.has('title:' + el.dataset.i18nTitle)) {
                    orijinalMetinler.set('title:' + el.dataset.i18nTitle, el.getAttribute('title') || '');
                }
            });
        }

        function ceviriAl(anahtar) {
            if (aktifDil === 'tr') return null;
            const tablo = CEMILE_CEVIRI[aktifDil];
            if (!tablo) return null;
            return tablo[anahtar] || null;
        }

        function dilUygula(dil) {
            if (!DESTEKLENEN_DILLER[dil]) dil = 'tr';
            aktifDil = dil;

            // Metin düğümleri
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const k = el.dataset.i18n;
                const ceviri = ceviriAl(k);
                el.innerHTML = ceviri !== null ? ceviri : (orijinalMetinler.get(k) || el.innerHTML);
            });

            // Placeholder'lar
            document.querySelectorAll('[data-i18n-ph]').forEach(el => {
                const k = el.dataset.i18nPh;
                const ceviri = ceviriAl(k);
                el.setAttribute('placeholder', ceviri !== null ? ceviri : (orijinalMetinler.get('ph:' + k) || ''));
            });

            // aria-label
            document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
                const k = el.dataset.i18nAriaLabel;
                const ceviri = ceviriAl(k);
                el.setAttribute('aria-label', ceviri !== null ? ceviri : (orijinalMetinler.get('aria:' + k) || ''));
            });

            // title
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const k = el.dataset.i18nTitle;
                const ceviri = ceviriAl(k);
                el.setAttribute('title', ceviri !== null ? ceviri : (orijinalMetinler.get('title:' + k) || ''));
            });

            // Yön (Arapça için sağdan sola)
            const yon = DESTEKLENEN_DILLER[dil].yon;
            document.documentElement.setAttribute('dir', yon);
            document.documentElement.setAttribute('lang', dil);

            // Seçici etiketleri
            const kisa = DESTEKLENEN_DILLER[dil].kisa;
            const masaustu = document.getElementById('lang-current');
            const mobil = document.getElementById('lang-current-mobile');
            if (masaustu) masaustu.textContent = kisa;
            if (mobil) mobil.textContent = kisa;
            document.querySelectorAll('[data-lang-btn]').forEach(btn => {
                const secili = btn.dataset.langBtn === dil;
                btn.classList.toggle('bg-charcoal-50', secili);
                btn.classList.toggle('font-bold', secili);
            });

            // Sayfa başlığı
            const basliklar = {
                tr: 'Cemile Çövüt | Bilişim Sistemleri ve Teknolojileri - Akademik Portfolyo & CV',
                en: 'Cemile Çövüt | Information Systems and Technologies - Academic Portfolio & CV',
                de: 'Cemile Çövüt | Informationssysteme und -technologien - Akademisches Portfolio & CV',
                ar: 'جميلة تشوفوت | نظم المعلومات وتقنياتها - ملف أكاديمي وسيرة ذاتية'
            };
            if (basliklar[dil]) document.title = basliklar[dil];

            try { localStorage.setItem('cemile_lang', dil); } catch (e) {}
        }

        function dilDegistir(dil) {
            dilUygula(dil);
            dilMenuKapat();
        }

        function toggleLangMenu() {
            const menu = document.getElementById('lang-menu');
            const btn = document.querySelector('#lang-switcher-desktop > button');
            if (!menu) return;
            const acik = !menu.classList.contains('hidden');
            if (acik) {
                dilMenuKapat();
            } else {
                menu.classList.remove('hidden');
                if (btn) btn.setAttribute('aria-expanded', 'true');
            }
        }

        function dilMenuKapat() {
            const menu = document.getElementById('lang-menu');
            const btn = document.querySelector('#lang-switcher-desktop > button');
            if (menu) menu.classList.add('hidden');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        }

        function mobilDilDegistir() {
            const sira = ['tr', 'en', 'de', 'ar'];
            const sonraki = sira[(sira.indexOf(aktifDil) + 1) % sira.length];
            dilUygula(sonraki);
            const ad = DESTEKLENEN_DILLER[sonraki].ad;
            if (typeof showToast === 'function') showToast(ad);
        }

        function dilBaslat() {
            orijinalMetinleriTopla();
            let kayitli = 'tr';
            try { kayitli = localStorage.getItem('cemile_lang') || 'tr'; } catch (e) {}
            dilUygula(kayitli);

            // Menü dışına tıklayınca kapat
            document.addEventListener('click', (e) => {
                const sarmal = document.getElementById('lang-switcher-desktop');
                if (sarmal && !sarmal.contains(e.target)) dilMenuKapat();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') dilMenuKapat();
            });
        }

        // Arapça yönü için ek stil
        (function arapcaStilEkle() {
            const st = document.createElement('style');
            st.textContent = 'html[dir="rtl"] .hero-enter, html[dir="rtl"] .page-view { text-align: right; }' +
                'html[dir="rtl"] .font-mono { direction: ltr; unicode-bidi: embed; display: inline-block; }';
            document.head.appendChild(st);
        })();
