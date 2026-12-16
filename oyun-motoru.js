        // ==================== OYUN PANELİ (SAĞ TARAF) ====================
        // Dört küçük oyun: Yılan, XOX, Hafıza, Refleks.
        // Hepsi tek dosyada, harici kütüphane yok.

        let aktifOyun = 'yilan';
        let oyunPanelAcik = false;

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
            } else {
                panel.classList.add('hidden');
                panel.classList.remove('flex');
                if (sekme) sekme.setAttribute('aria-expanded', 'false');
                if (typeof yilanDurdur === 'function') yilanDurdur();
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

        // ---------------- 1. YILAN ----------------
        let yilanDurum = null;
        let yilanZamanlayici = null;

        function yilanBaslat() {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas) return;
            const hucre = 24;
            const adet = canvas.width / hucre; // 11
            yilanDurum = {
                adet: adet,
                hucre: hucre,
                yilan: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
                yon: { x: 1, y: 0 },
                sonrakiYon: { x: 1, y: 0 },
                yem: { x: 8, y: 5 },
                skor: 0,
                bitti: false
            };
            yilanCiz();
            yilanSkorYaz();
            clearInterval(yilanZamanlayici);
            yilanZamanlayici = setInterval(yilanAdim, 130);
        }

        function yilanDurdur() {
            clearInterval(yilanZamanlayici);
            yilanZamanlayici = null;
        }

        function yilanSkorYaz() {
            const el = document.getElementById('oyun-skor');
            if (!el || !yilanDurum) return;
            el.textContent = yilanDurum.bitti
                ? 'Oyun bitti — skor: ' + yilanDurum.skor
                : 'Skor: ' + yilanDurum.skor;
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
            // 180 derece dönüşü engelle
            if (yeni.x === -y.x && yeni.y === -y.y) return;
            yilanDurum.sonrakiYon = yeni;
        }

        function yilanAdim() {
            if (!yilanDurum || yilanDurum.bitti) return;
            const d = yilanDurum;
            d.yon = d.sonrakiYon;
            const bas = { x: d.yilan[0].x + d.yon.x, y: d.yilan[0].y + d.yon.y };

            // Duvar veya kendine çarpma
            if (bas.x < 0 || bas.y < 0 || bas.x >= d.adet || bas.y >= d.adet ||
                d.yilan.some(p => p.x === bas.x && p.y === bas.y)) {
                d.bitti = true;
                yilanDurdur();
                yilanCiz();
                yilanSkorYaz();
                return;
            }

            d.yilan.unshift(bas);

            if (bas.x === d.yem.x && bas.y === d.yem.y) {
                d.skor += 10;
                // yeni yem
                let yeni;
                let sayac = 0;
                do {
                    yeni = {
                        x: Math.floor(Math.random() * d.adet),
                        y: Math.floor(Math.random() * d.adet)
                    };
                    sayac++;
                } while (d.yilan.some(p => p.x === yeni.x && p.y === yeni.y) && sayac < 200);
                d.yem = yeni;
            } else {
                d.yilan.pop();
            }

            yilanCiz();
            yilanSkorYaz();
        }

        function yilanCiz() {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas || !yilanDurum) return;
            const ctx = canvas.getContext('2d');
            const d = yilanDurum;
            const h = d.hucre;

            ctx.fillStyle = '#0d2117';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // ızgara
            ctx.strokeStyle = 'rgba(241, 246, 241, 0.06)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= d.adet; i++) {
                ctx.beginPath(); ctx.moveTo(i * h, 0); ctx.lineTo(i * h, canvas.height); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, i * h); ctx.lineTo(canvas.width, i * h); ctx.stroke();
            }

            // yem
            ctx.fillStyle = '#F2610E';
            ctx.beginPath();
            ctx.arc(d.yem.x * h + h / 2, d.yem.y * h + h / 2, h / 2 - 3, 0, Math.PI * 2);
            ctx.fill();

            // yılan
            d.yilan.forEach((p, i) => {
                ctx.fillStyle = i === 0 ? '#FDFCF6' : '#6B9870';
                const pad = i === 0 ? 1.5 : 2.5;
                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(p.x * h + pad, p.y * h + pad, h - pad * 2, h - pad * 2, 5);
                } else {
                    ctx.rect(p.x * h + pad, p.y * h + pad, h - pad * 2, h - pad * 2);
                }
                ctx.fill();
            });

            if (d.bitti) {
                ctx.fillStyle = 'rgba(13, 33, 23, 0.82)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#FDFCF6';
                ctx.font = 'bold 17px "Plus Jakarta Sans", sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Oyun Bitti', canvas.width / 2, canvas.height / 2 - 8);
                ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
                ctx.fillStyle = '#CFAB5E';
                ctx.fillText('Skor: ' + d.skor, canvas.width / 2, canvas.height / 2 + 16);
            }
        }

        document.addEventListener('keydown', (e) => {
            if (!oyunPanelAcik || aktifOyun !== 'yilan') return;
            const harita = { ArrowUp: 'yukari', ArrowDown: 'asagi', ArrowLeft: 'sol', ArrowRight: 'sag' };
            if (harita[e.key]) {
                e.preventDefault();
                yilanYon(harita[e.key]);
            }
        });

        // Dokunmatik kaydırma
        (function yilanKaydirma() {
            const canvas = document.getElementById('yilan-canvas');
            if (!canvas) return;
            let basX = 0, basY = 0;
            canvas.addEventListener('touchstart', (e) => {
                basX = e.touches[0].clientX; basY = e.touches[0].clientY;
            }, { passive: true });
            canvas.addEventListener('touchend', (e) => {
                const dx = e.changedTouches[0].clientX - basX;
                const dy = e.changedTouches[0].clientY - basY;
                if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
                if (Math.abs(dx) > Math.abs(dy)) yilanYon(dx > 0 ? 'sag' : 'sol');
                else yilanYon(dy > 0 ? 'asagi' : 'yukari');
            }, { passive: true });
        })();

        // ---------------- 2. XOX ----------------
        let xoxTahta = ['', '', '', '', '', '', '', '', ''];
        let xoxBitti = false;

        function xoxYenile() {
            xoxTahta = ['', '', '', '', '', '', '', '', ''];
            xoxBitti = false;
            const kok = document.getElementById('xox-tahta');
            if (!kok) return;
            kok.innerHTML = '';
            for (let i = 0; i < 9; i++) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'xox-hucre h-16 rounded-xl bg-academic-100 dark:bg-academic-800 text-academic-900 dark:text-cream-100 text-2xl font-extrabold flex items-center justify-center transition-colors hover:bg-academic-200 dark:hover:bg-academic-700';
                b.dataset.index = i;
                b.setAttribute('aria-label', 'Kare ' + (i + 1) + ': boş');
                b.onclick = () => xoxOyna(i);
                kok.appendChild(b);
            }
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

        function xoxOyna(i) {
            if (xoxBitti || xoxTahta[i]) return;
            xoxTahta[i] = 'X';
            xoxHucreYaz(i, 'X');

            let sonuc = xoxKazanan(xoxTahta);
            if (sonuc) return xoxBitir(sonuc);

            // Bilgisayar: kazan ya da engelle, yoksa rastgele
            const bos = xoxTahta.map((v, idx) => v ? null : idx).filter(v => v !== null);
            let hamle = null;
            for (const aday of ['O', 'X']) {
                for (const idx of bos) {
                    const kopya = xoxTahta.slice();
                    kopya[idx] = aday;
                    if (xoxKazanan(kopya) === aday) { hamle = idx; break; }
                }
                if (hamle !== null) break;
            }
            if (hamle === null) {
                hamle = bos.includes(4) ? 4 : bos[Math.floor(Math.random() * bos.length)];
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
            if (!skor) return;
            if (sonuc === 'X') skor.textContent = 'Kazandın! 🎉';
            else if (sonuc === 'O') skor.textContent = 'Bilgisayar kazandı';
            else skor.textContent = 'Berabere';
        }

        // ---------------- 3. HAFIZA ----------------
        const HAFIZA_SEMBOLLER = ['🍀', '🌙', '⭐', '🔥', '💧', '🍃', '☀️', '❄️'];
        let hafizaAcik = [];
        let hafizaEslesen = 0;
        let hafizaKilit = false;
        let hafizaHamle = 0;

        function hafizaYenile() {
            const kok = document.getElementById('hafiza-tahta');
            if (!kok) return;
            const deste = HAFIZA_SEMBOLLER.concat(HAFIZA_SEMBOLLER).sort(() => Math.random() - 0.5);
            hafizaAcik = [];
            hafizaEslesen = 0;
            hafizaKilit = false;
            hafizaHamle = 0;
            kok.innerHTML = '';
            deste.forEach((sembol, i) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'hafiza-kart h-14 rounded-xl bg-academic-800 dark:bg-academic-700 text-transparent text-xl font-bold flex items-center justify-center transition-all hover:scale-105';
                b.dataset.sembol = sembol;
                b.dataset.acik = '0';
                b.setAttribute('aria-label', 'Kapalı kart');
                b.onclick = () => hafizaKartAc(b);
                kok.appendChild(b);
            });
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Eşleşen: 0 / 8';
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
                const [a, b] = hafizaAcik;
                if (a.dataset.sembol === b.dataset.sembol) {
                    hafizaEslesen++;
                    hafizaAcik = [];
                    const skor = document.getElementById('oyun-skor');
                    if (skor) skor.textContent = hafizaEslesen === 8
                        ? 'Tebrikler! ' + hafizaHamle + ' hamlede bitirdin'
                        : 'Eşleşen: ' + hafizaEslesen + ' / 8';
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
                    }, 700);
                }
            }
        }

        // ---------------- 4. REFLEKS ----------------
        let reaksiyonDurum = 'bekliyor'; // bekliyor | hazir | yesil | sonuc
        let reaksiyonZaman = 0;
        let reaksiyonZamanlayici = null;

        function reaksiyonSifirla() {
            clearTimeout(reaksiyonZamanlayici);
            reaksiyonDurum = 'bekliyor';
            const kutu = document.getElementById('reaksiyon-kutu');
            const metin = document.getElementById('reaksiyon-metin');
            if (!kutu || !metin) return;
            kutu.className = 'w-full h-40 rounded-xl bg-academic-200 dark:bg-academic-800 text-academic-800 dark:text-academic-200 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
            metin.textContent = 'Başlamak için tıkla';
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = '';
        }

        function reaksiyonTikla() {
            const kutu = document.getElementById('reaksiyon-kutu');
            const metin = document.getElementById('reaksiyon-metin');
            if (!kutu || !metin) return;

            if (reaksiyonDurum === 'bekliyor') {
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
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = '';
                return;
            }

            if (reaksiyonDurum === 'yesil') {
                const sure = Math.round(performance.now() - reaksiyonZaman);
                reaksiyonDurum = 'sonuc';
                kutu.className = 'w-full h-40 rounded-xl bg-academic-900 text-cream-100 font-bold text-sm transition-colors flex flex-col items-center justify-center gap-2';
                metin.textContent = sure + ' ms — tekrar tıkla';
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = 'Tepki süresi: ' + sure + ' ms';
                return;
            }

            // sonuc -> yeniden başlat
            reaksiyonSifirla();
            reaksiyonTikla();
        }

