        // ==================== OYUN PANELİ (SAĞ TARAF, SÜRÜKLENEBİLİR) ====================
        // Dört oyun: Yılan, XOX, Hafıza, Refleks.
        // Panel başlığından tutup fareyle veya parmakla taşınabilir.

        let aktifOyun = 'yilan';
        let oyunPanelAcik = false;

        // ---------- Panel aç / kapa ----------
        function oyunPaneliAcKapa() {
            const panel = document.getElementById('oyun-panel');
            const sekme = document.getElementById('oyun-sekme');
            if (!panel) return;
            oyunPanelAcik = !oyunPanelAcik;
            if (oyunPanelAcik) {
                panel.classList.remove('hidden');
                panel.classList.add('flex');
                if (sekme) sekme.setAttribute('aria-expanded', 'true');
                oyunSec(aktifOyun);
                oyunKonumUygula();
            } else {
                panel.classList.add('hidden');
                panel.classList.remove('flex');
                if (sekme) sekme.setAttribute('aria-expanded', 'false');
                if (typeof yilanDuraklat === 'function' && yilanCalisiyor) yilanDuraklat();
            }
        }

        function oyunSec(ad) {
            aktifOyun = ad;
            ['yilan', 'xox', 'hafiza', 'reaksiyon'].forEach(o => {
                const el = document.getElementById('oyun-' + o);
                if (el) el.classList.toggle('hidden', o !== ad);
            });
            document.querySelectorAll('[data-oyun-btn]').forEach(btn => {
                const secili = btn.dataset.oyunBtn === ad;
                btn.classList.toggle('bg-academic-900', secili);
                btn.classList.toggle('text-cream-100', secili);
                btn.classList.toggle('text-academic-700', !secili);
                btn.classList.toggle('dark:text-academic-300', !secili);
            });
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = '';
            if (ad === 'xox') xoxYenile();
            if (ad === 'hafiza') hafizaYenile();
            if (ad === 'reaksiyon') reaksiyonSifirla();
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }

        // ---------- Sürükleme (fare + dokunma) ----------
        let oyunKonum = null; // { x, y } — sol üst köşe, px

        function oyunKonumUygula() {
            const w = document.getElementById('oyun-widget');
            if (!w) return;
            if (!oyunKonum) {
                w.style.left = '';
                w.style.top = '50%';
                w.style.transform = 'translateY(-50%)';
                return;
            }
            w.style.transform = 'none';
            w.style.left = oyunKonum.x + 'px';
            w.style.top = oyunKonum.y + 'px';
        }

        function oyunKonumSifirla() {
            oyunKonum = null;
            try { localStorage.removeItem('cemile_oyun_konum'); } catch (e) {}
            oyunKonumUygula();
            const canli = document.getElementById('a11y-live');
            if (canli) canli.textContent = 'Panel sağ kenara geri alındı';
        }

        function oyunSurukleBaslat(e) {
            const w = document.getElementById('oyun-widget');
            if (!w) return;
            const dokunma = e.type === 'touchstart';
            const nokta = dokunma ? e.touches[0] : e;
            const kutu = w.getBoundingClientRect();
            const farkX = nokta.clientX - kutu.left;
            const farkY = nokta.clientY - kutu.top;

            // Mevcut konumu sabitle
            oyunKonum = { x: kutu.left, y: kutu.top };
            w.style.transform = 'none';
            w.style.left = kutu.left + 'px';
            w.style.top = kutu.top + 'px';
            document.body.style.userSelect = 'none';

            function tasi(ev) {
                const n = ev.type === 'touchmove' ? ev.touches[0] : ev;
                const genislik = w.offsetWidth;
                const yukseklik = w.offsetHeight;
                let x = n.clientX - farkX;
                let y = n.clientY - farkY;
                // Ekran dışına çıkmasın
                x = Math.max(-genislik + 48, Math.min(window.innerWidth - 48, x));
                y = Math.max(0, Math.min(window.innerHeight - 48, y));
                oyunKonum = { x: x, y: y };
                w.style.left = x + 'px';
                w.style.top = y + 'px';
                if (ev.cancelable) ev.preventDefault();
            }

            function birak() {
                document.body.style.userSelect = '';
                document.removeEventListener('mousemove', tasi);
                document.removeEventListener('mouseup', birak);
                document.removeEventListener('touchmove', tasi);
                document.removeEventListener('touchend', birak);
                try {
                    localStorage.setItem('cemile_oyun_konum', JSON.stringify(oyunKonum));
                } catch (err) {}
            }

            document.addEventListener('mousemove', tasi);
            document.addEventListener('mouseup', birak);
            document.addEventListener('touchmove', tasi, { passive: false });
            document.addEventListener('touchend', birak);
            if (e.cancelable) e.preventDefault();
        }

        function oyunKonumYukle() {
            try {
                const kayit = localStorage.getItem('cemile_oyun_konum');
                if (kayit) oyunKonum = JSON.parse(kayit);
            } catch (e) {}
            oyunKonumUygula();
        }

        // ---------- 1. YILAN ----------
        let yilanDurum = null;
        let yilanZamanlayici = null;
        let yilanCalisiyor = false;

        function yilanRekorOku() {
            let r = 0;
            try { r = parseInt(localStorage.getItem('cemile_yilan_rekor') || '0', 10) || 0; } catch (e) {}
            return r;
        }

        function yilanRekorYaz(skor) {
            const rekor = yilanRekorOku();
            if (skor > rekor) {
                try { localStorage.setItem('cemile_yilan_rekor', String(skor)); } catch (e) {}
                const el = document.getElementById('yilan-rekor');
                if (el) el.textContent = skor;
                return true;
            }
            return false;
        }

        function yilanBaslat() {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas) return;
            const hucre = 24;
            const adet = Math.floor(canvas.width / hucre);
            const orta = Math.floor(adet / 2);
            yilanDurum = {
                adet: adet,
                hucre: hucre,
                yilan: [{ x: orta, y: orta }, { x: orta - 1, y: orta }, { x: orta - 2, y: orta }],
                yon: { x: 1, y: 0 },
                sonrakiYon: { x: 1, y: 0 },
                yem: null,
                skor: 0,
                bitti: false,
                duraklatildi: false,
                seviye: 1
            };
            yilanYemKoy();
            yilanCiz();
            yilanHudYaz();
            clearInterval(yilanZamanlayici);
            yilanZamanlayici = setInterval(yilanAdim, 145);
            yilanCalisiyor = true;
            const btn = document.getElementById('yilan-duraklat-btn');
            if (btn) btn.innerHTML = '<span data-i18n="t266">Duraklat</span>';
        }

        function yilanDurdur() {
            clearInterval(yilanZamanlayici);
            yilanZamanlayici = null;
            yilanCalisiyor = false;
        }

        function yilanDuraklat() {
            if (!yilanDurum || yilanDurum.bitti) return;
            yilanDurum.duraklatildi = !yilanDurum.duraklatildi;
            const btn = document.getElementById('yilan-duraklat-btn');
            if (yilanDurum.duraklatildi) {
                clearInterval(yilanZamanlayici);
                yilanZamanlayici = null;
                if (btn) btn.innerHTML = '<span data-i18n="t265">Devam</span>';
            } else {
                yilanZamanlayici = setInterval(yilanAdim, Math.max(60, 145 - (yilanDurum.seviye - 1) * 10));
                if (btn) btn.innerHTML = '<span data-i18n="t266">Duraklat</span>';
            }
            yilanCiz();
        }

        function yilanYemKoy() {
            const d = yilanDurum;
            let yeni;
            let sayac = 0;
            do {
                yeni = {
                    x: Math.floor(Math.random() * d.adet),
                    y: Math.floor(Math.random() * d.adet)
                };
                sayac++;
            } while (d.yilan.some(p => p.x === yeni.x && p.y === yeni.y) && sayac < 300);
            d.yem = yeni;
        }

        function yilanHudYaz() {
            const skor = document.getElementById('oyun-skor');
            const rekor = document.getElementById('yilan-rekor');
            const seviye = document.getElementById('yilan-seviye');
            if (rekor) rekor.textContent = yilanRekorOku();
            if (seviye && yilanDurum) seviye.textContent = yilanDurum.seviye;
            if (!skor || !yilanDurum) return;
            if (yilanDurum.bitti) {
                const yeniRekor = yilanDurum.skor > 0 && yilanDurum.skor >= yilanRekorOku();
                skor.textContent = 'Oyun bitti — skor: ' + yilanDurum.skor + (yeniRekor ? '  (yeni rekor!)' : '');
            } else {
                skor.textContent = 'Skor: ' + yilanDurum.skor;
            }
        }

        function yilanYon(yon) {
            if (!yilanDurum || yilanDurum.bitti) return;
            const y = yilanDurum.yon;
            const harita = {
                yukari: { x: 0, y: -1 },
                asagi: { x: 0, y: 1 },
                sol: { x: -1, y: 0 },
                sag: { x: 1, y: 0 }
            };
            const yeni = harita[yon];
            if (!yeni) return;
            if (yeni.x === -y.x && yeni.y === -y.y) return;
            yilanDurum.sonrakiYon = yeni;
        }

        // Fareyle yön: yılanın başına göre fare konumundan yön çıkar
        function yilanFareYon(e) {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas || !yilanDurum || yilanDurum.bitti) return;
            const kutu = canvas.getBoundingClientRect();
            const n = e.touches ? e.touches[0] : e;
            const x = (n.clientX - kutu.left) / kutu.width * canvas.width;
            const y = (n.clientY - kutu.top) / kutu.height * canvas.height;
            const bas = yilanDurum.yilan[0];
            const basX = bas.x * yilanDurum.hucre + yilanDurum.hucre / 2;
            const basY = bas.y * yilanDurum.hucre + yilanDurum.hucre / 2;
            const dx = x - basX;
            const dy = y - basY;
            if (Math.abs(dx) > Math.abs(dy)) yilanYon(dx > 0 ? 'sag' : 'sol');
            else yilanYon(dy > 0 ? 'asagi' : 'yukari');
        }

        function yilanAdim() {
            if (!yilanDurum || yilanDurum.bitti || yilanDurum.duraklatildi) return;
            const d = yilanDurum;
            d.yon = d.sonrakiYon;
            const bas = { x: d.yilan[0].x + d.yon.x, y: d.yilan[0].y + d.yon.y };

            if (bas.x < 0 || bas.y < 0 || bas.x >= d.adet || bas.y >= d.adet ||
                d.yilan.some(p => p.x === bas.x && p.y === bas.y)) {
                d.bitti = true;
                yilanDurdur();
                yilanRekorYaz(d.skor);
                yilanCiz();
                yilanHudYaz();
                return;
            }

            d.yilan.unshift(bas);

            if (bas.x === d.yem.x && bas.y === d.yem.y) {
                d.skor += 10;
                // her 50 puanda seviye artar, hızlanır
                const yeniSeviye = Math.floor(d.skor / 50) + 1;
                if (yeniSeviye > d.seviye) {
                    d.seviye = yeniSeviye;
                    clearInterval(yilanZamanlayici);
                    yilanZamanlayici = setInterval(yilanAdim, Math.max(60, 145 - (d.seviye - 1) * 12));
                }
                yilanYemKoy();
            } else {
                d.yilan.pop();
            }

            yilanCiz();
            yilanHudYaz();
        }

        function yilanCiz() {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas || !yilanDurum) return;
            const ctx = canvas.getContext('2d');
            const d = yilanDurum;
            const h = d.hucre;

            ctx.fillStyle = '#0d2117';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.strokeStyle = 'rgba(241, 246, 241, 0.05)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= d.adet; i++) {
                ctx.beginPath(); ctx.moveTo(i * h, 0); ctx.lineTo(i * h, canvas.height); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, i * h); ctx.lineTo(canvas.width, i * h); ctx.stroke();
            }

            // yem: nabız atan turuncu daire
            const t = Date.now() / 300;
            const nabiz = 1 + Math.sin(t) * 0.15;
            ctx.fillStyle = '#F2610E';
            ctx.shadowColor = 'rgba(242, 97, 14, 0.7)';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(d.yem.x * h + h / 2, d.yem.y * h + h / 2, (h / 2 - 4) * nabiz, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // yılan gövdesi
            d.yilan.forEach((p, i) => {
                if (i === 0) ctx.fillStyle = '#FDFCF6';
                else {
                    const oran = i / Math.max(1, d.yilan.length);
                    const r = Math.round(253 - oran * 145);
                    const g = Math.round(252 - oran * 100);
                    const b = Math.round(246 - oran * 134);
                    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                }
                const pad = i === 0 ? 1.5 : 2.5;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(p.x * h + pad, p.y * h + pad, h - pad * 2, h - pad * 2, 6);
                else ctx.rect(p.x * h + pad, p.y * h + pad, h - pad * 2, h - pad * 2);
                ctx.fill();
            });

            // baş üzerinde göz
            const bas = d.yilan[0];
            if (bas && !d.bitti) {
                ctx.fillStyle = '#1C3322';
                const gx = bas.x * h + h / 2 + d.yon.x * 3;
                const gy = bas.y * h + h / 2 + d.yon.y * 3;
                ctx.beginPath();
                ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
                ctx.fill();
            }

            if (d.bitti) {
                ctx.fillStyle = 'rgba(13, 33, 23, 0.85)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.textAlign = 'center';
                ctx.fillStyle = '#FDFCF6';
                ctx.font = 'bold 19px "Plus Jakarta Sans", sans-serif';
                ctx.fillText('Oyun Bitti', canvas.width / 2, canvas.height / 2 - 10);
                ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
                ctx.fillStyle = '#CFAB5E';
                ctx.fillText('Skor: ' + d.skor, canvas.width / 2, canvas.height / 2 + 16);
            } else if (d.duraklatildi) {
                ctx.fillStyle = 'rgba(13, 33, 23, 0.7)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.textAlign = 'center';
                ctx.fillStyle = '#FDFCF6';
                ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
                ctx.fillText('Duraklatıldı', canvas.width / 2, canvas.height / 2);
            }
        }

        document.addEventListener('keydown', (e) => {
            if (!oyunPanelAcik || aktifOyun !== 'yilan') return;
            const harita = { ArrowUp: 'yukari', ArrowDown: 'asagi', ArrowLeft: 'sol', ArrowRight: 'sag' };
            if (harita[e.key]) {
                e.preventDefault();
                yilanYon(harita[e.key]);
            }
            if (e.key === ' ') {
                e.preventDefault();
                yilanDuraklat();
            }
        });

        // ---------- 2. XOX ----------
        let xoxTahta = ['', '', '', '', '', '', '', '', ''];
        let xoxBitti = false;
        let xoxZorluk = 'zor'; // kolay | zor
        let xoxSkor = { kazandi: 0, berabere: 0, kaybetti: 0 };

        function xoxSkorYaz() {
            const k = document.getElementById('xox-kazandi');
            const b = document.getElementById('xox-berabere');
            const c = document.getElementById('xox-kaybetti');
            if (k) k.textContent = xoxSkor.kazandi;
            if (b) b.textContent = xoxSkor.berabere;
            if (c) c.textContent = xoxSkor.kaybetti;
        }

        function xoxZorlukDegistir() {
            xoxZorluk = xoxZorluk === 'zor' ? 'kolay' : 'zor';
            const btn = document.getElementById('xox-zorluk-btn');
            if (btn) btn.innerHTML = '<span>' + (xoxZorluk === 'zor' ? 'Zor' : 'Kolay') + '</span>';
            xoxYenile();
        }

        function xoxYenile() {
            xoxTahta = ['', '', '', '', '', '', '', '', ''];
            xoxBitti = false;
            const kok = document.getElementById('xox-tahta');
            if (!kok) return;
            kok.innerHTML = '';
            for (let i = 0; i < 9; i++) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'xox-hucre h-[72px] rounded-xl bg-academic-100 dark:bg-academic-800 text-academic-900 dark:text-cream-100 text-2xl font-extrabold flex items-center justify-center transition-all hover:bg-academic-200 dark:hover:bg-academic-700 active:scale-95';
                b.dataset.index = i;
                b.setAttribute('aria-label', 'Kare ' + (i + 1) + ': boş');
                b.onclick = () => xoxOyna(i);
                kok.appendChild(b);
            }
            xoxSkorYaz();
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Sıra sende (X)';
        }

        function xoxKazanan(t) {
            const c = [
                [0,1,2],[3,4,5],[6,7,8],
                [0,3,6],[1,4,7],[2,5,8],
                [0,4,8],[2,4,6]
            ];
            for (const [a,b,d] of c) {
                if (t[a] && t[a] === t[b] && t[a] === t[d]) return t[a];
            }
            return t.includes('') ? null : 'berabere';
        }

        function xoxHucreYaz(i, isaret) {
            const b = document.querySelector('.xox-hucre[data-index="' + i + '"]');
            if (!b) return;
            b.textContent = isaret;
            b.setAttribute('aria-label', 'Kare ' + (i + 1) + ': ' + isaret);
            b.classList.toggle('text-charcoal-600', isaret === 'X');
            b.classList.toggle('text-sage-600', isaret === 'O');
        }

        // Minimax: zor modda bilgisayar yenilmez
        function xoxMinimax(t, derinlik, sira) {
            const sonuc = xoxKazanan(t);
            if (sonuc === 'O') return 10 - derinlik;
            if (sonuc === 'X') return derinlik - 10;
            if (sonuc === 'berabere') return 0;

            const bos = t.map((v, i) => v ? null : i).filter(v => v !== null);
            if (sira === 'O') {
                let enIyi = -Infinity;
                for (const i of bos) {
                    t[i] = 'O';
                    enIyi = Math.max(enIyi, xoxMinimax(t, derinlik + 1, 'X'));
                    t[i] = '';
                }
                return enIyi;
            } else {
                let enIyi = Infinity;
                for (const i of bos) {
                    t[i] = 'X';
                    enIyi = Math.min(enIyi, xoxMinimax(t, derinlik + 1, 'O'));
                    t[i] = '';
                }
                return enIyi;
            }
        }

        function xoxEnIyiHamle() {
            const bos = xoxTahta.map((v, i) => v ? null : i).filter(v => v !== null);
            let enIyiDeger = -Infinity;
            let enIyiHamle = bos[0];
            for (const i of bos) {
                xoxTahta[i] = 'O';
                const deger = xoxMinimax(xoxTahta, 0, 'X');
                xoxTahta[i] = '';
                if (deger > enIyiDeger) {
                    enIyiDeger = deger;
                    enIyiHamle = i;
                }
            }
            return enIyiHamle;
        }

        function xoxOyna(i) {
            if (xoxBitti || xoxTahta[i]) return;
            xoxTahta[i] = 'X';
            xoxHucreYaz(i, 'X');

            let sonuc = xoxKazanan(xoxTahta);
            if (sonuc) return xoxBitir(sonuc);

            let hamle;
            if (xoxZorluk === 'zor') {
                hamle = xoxEnIyiHamle();
            } else {
                const bos = xoxTahta.map((v, idx) => v ? null : idx).filter(v => v !== null);
                hamle = bos[Math.floor(Math.random() * bos.length)];
            }
            xoxTahta[hamle] = 'O';
            xoxHucreYaz(hamle, 'O');

            sonuc = xoxKazanan(xoxTahta);
            if (sonuc) return xoxBitir(sonuc);

            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Sıra sende (X)';
        }

        function xoxBitir(sonuc) {
            xoxBitti = true;
            const skor = document.getElementById('oyun-skor');
            if (sonuc === 'X') { xoxSkor.kazandi++; }
            else if (sonuc === 'O') { xoxSkor.kaybetti++; }
            else { xoxSkor.berabere++; }
            xoxSkorYaz();
            if (!skor) return;
            if (sonuc === 'X') skor.textContent = 'Kazandın! 🎉';
            else if (sonuc === 'O') skor.textContent = 'Bilgisayar kazandı';
            else skor.textContent = 'Berabere';
        }

        // ---------- 3. HAFIZA ----------
        const HAFIZA_SEMBOLLER = ['🍀', '🌙', '⭐', '🔥', '💧', '🍃', '☀️', '❄️'];
        let hafizaAcik = [];
        let hafizaEslesen = 0;
        let hafizaKilit = false;
        let hafizaHamle = 0;
        let hafizaBaslangic = 0;
        let hafizaSayac = null;

        function hafizaYenile() {
            const kok = document.getElementById('hafiza-tahta');
            if (!kok) return;
            const deste = HAFIZA_SEMBOLLER.concat(HAFIZA_SEMBOLLER).sort(() => Math.random() - 0.5);
            hafizaAcik = [];
            hafizaEslesen = 0;
            hafizaKilit = false;
            hafizaHamle = 0;
            hafizaBaslangic = Date.now();
            clearInterval(hafizaSayac);
            hafizaSayac = setInterval(hafizaSureYaz, 1000);
            kok.innerHTML = '';
            deste.forEach((sembol) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'hafiza-kart h-16 rounded-xl bg-academic-800 dark:bg-academic-700 text-transparent text-xl font-bold flex items-center justify-center transition-all hover:scale-105 active:scale-95';
                b.dataset.sembol = sembol;
                b.dataset.acik = '0';
                b.setAttribute('aria-label', 'Kapalı kart');
                b.onclick = () => hafizaKartAc(b);
                kok.appendChild(b);
            });
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Eşleşen: 0 / 8';
            hafizaSureYaz();
        }

        function hafizaSureYaz() {
            const el = document.getElementById('hafiza-sure');
            const hamle = document.getElementById('hafiza-hamle');
            if (hamle) hamle.textContent = hafizaHamle;
            if (el && hafizaBaslangic) {
                el.textContent = Math.floor((Date.now() - hafizaBaslangic) / 1000) + ' sn';
            }
        }

        function hafizaKartAc(kart) {
            if (hafizaKilit || kart.dataset.acik === '1') return;
            kart.dataset.acik = '1';
            kart.textContent = kart.dataset.sembol;
            kart.classList.remove('text-transparent');
            kart.classList.add('bg-cream-200', 'dark:bg-academic-600');
            kart.setAttribute('aria-label', 'Açık kart: ' + kart.dataset.sembol);
            hafizaAcik.push(kart);

            if (hafizaAcik.length === 2) {
                hafizaHamle++;
                hafizaSureYaz();
                const [a, b] = hafizaAcik;
                if (a.dataset.sembol === b.dataset.sembol) {
                    hafizaEslesen++;
                    hafizaAcik = [];
                    const skor = document.getElementById('oyun-skor');
                    if (hafizaEslesen === 8) {
                        clearInterval(hafizaSayac);
                        const sure = Math.floor((Date.now() - hafizaBaslangic) / 1000);
                        if (skor) skor.textContent = 'Tebrikler! ' + hafizaHamle + ' hamle, ' + sure + ' sn';
                    } else if (skor) {
                        skor.textContent = 'Eşleşen: ' + hafizaEslesen + ' / 8';
                    }
                } else {
                    hafizaKilit = true;
                    setTimeout(() => {
                        [a, b].forEach(k => {
                            k.dataset.acik = '0';
                            k.textContent = '';
                            k.classList.add('text-transparent');
                            k.classList.remove('bg-cream-200', 'dark:bg-academic-600');
                            k.setAttribute('aria-label', 'Kapalı kart');
                        });
                        hafizaAcik = [];
                        hafizaKilit = false;
                    }, 650);
                }
            }
        }

        // ---------- 4. REFLEKS ----------
        let reaksiyonDurum = 'bekliyor';
        let reaksiyonZaman = 0;
        let reaksiyonZamanlayici = null;
        let reaksiyonGecmis = [];

        function reaksiyonSifirla() {
            clearTimeout(reaksiyonZamanlayici);
            reaksiyonDurum = 'bekliyor';
            const kutu = document.getElementById('reaksiyon-kutu');
            const metin = document.getElementById('reaksiyon-metin');
            if (!kutu || !metin) return;
            kutu.className = 'w-full h-40 rounded-xl bg-academic-200 dark:bg-academic-800 text-academic-800 dark:text-academic-200 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
            metin.textContent = 'Başlamak için tıkla';
            reaksiyonHudYaz();
        }

        function reaksiyonHudYaz() {
            const rekor = document.getElementById('reaksiyon-rekor');
            const gecmis = document.getElementById('reaksiyon-gecmis');
            if (rekor) {
                const en = reaksiyonGecmis.length ? Math.min.apply(null, reaksiyonGecmis) : null;
                rekor.textContent = en !== null ? en + ' ms' : '—';
            }
            if (gecmis) {
                gecmis.textContent = reaksiyonGecmis.length
                    ? reaksiyonGecmis.slice(-5).join(' · ') + ' ms'
                    : '—';
            }
        }

        function reaksiyonTikla() {
            const kutu = document.getElementById('reaksiyon-kutu');
            const metin = document.getElementById('reaksiyon-metin');
            if (!kutu || !metin) return;

            if (reaksiyonDurum === 'bekliyor' || reaksiyonDurum === 'sonuc') {
                reaksiyonDurum = 'hazir';
                kutu.className = 'w-full h-40 rounded-xl bg-charcoal-600 text-cream-50 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
                metin.textContent = 'Bekle... yeşil olunca tıkla';
                const gecikme = 1200 + Math.random() * 2500;
                reaksiyonZamanlayici = setTimeout(() => {
                    reaksiyonDurum = 'yesil';
                    reaksiyonZaman = performance.now();
                    kutu.className = 'w-full h-40 rounded-xl bg-sage-500 text-cream-50 font-bold text-lg transition-colors flex flex-col items-center justify-center gap-2';
                    metin.textContent = 'TIKLA!';
                }, gecikme);
                return;
            }

            if (reaksiyonDurum === 'hazir') {
                clearTimeout(reaksiyonZamanlayici);
                reaksiyonDurum = 'sonuc';
                kutu.className = 'w-full h-40 rounded-xl bg-charcoal-800 text-cream-50 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
                metin.textContent = 'Çok erken! Tekrar dene';
                return;
            }

            if (reaksiyonDurum === 'yesil') {
                const sure = Math.round(performance.now() - reaksiyonZaman);
                reaksiyonDurum = 'sonuc';
                reaksiyonGecmis.push(sure);
                if (reaksiyonGecmis.length > 10) reaksiyonGecmis.shift();
                kutu.className = 'w-full h-40 rounded-xl bg-academic-900 text-cream-100 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
                metin.textContent = sure + ' ms — tekrar tıkla';
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = 'Tepki süresi: ' + sure + ' ms';
                reaksiyonHudYaz();
                return;
            }
        }

