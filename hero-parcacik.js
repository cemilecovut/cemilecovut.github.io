        // ------------------ ANA SAYFA: BORDO ZEMİN ÜZERİNDE AKAN PARÇACIK AĞI ------------------
        (function initHeroParticleField() {
            const canvas = document.getElementById('hero-particle-canvas');
            const heroPage = document.getElementById('page-hero');
            if (!canvas || !heroPage) return;

            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const PALET = {
                nokta: 'rgba(242, 240, 223, ',   // kırık beyaz
                cizgi: 'rgba(184, 139, 88, ',    // kraft
                vurgu: 'rgba(216, 43, 84, '      // ahududu pembesi
            };

            let width = 0, height = 0, rafId = null, lastTime = 0;
            let parcalar = [];
            let fareX = -9999, fareY = -9999;
            let hedefFareX = -9999, hedefFareY = -9999;
            let heroGorunur = true;

            function boyutAyarla() {
                const oran = Math.min(window.devicePixelRatio || 1, 2);
                width = canvas.clientWidth || canvas.parentElement.clientWidth;
                height = canvas.clientHeight || canvas.parentElement.clientHeight;
                canvas.width = Math.floor(width * oran);
                canvas.height = Math.floor(height * oran);
                ctx.setTransform(oran, 0, 0, oran, 0, 0);
                parcalariKur();
            }

            function parcalariKur() {
                const yogunluk = reducedMotion ? 12000 : 9000;
                const adet = Math.max(28, Math.min(110, Math.round((width * height) / yogunluk)));
                parcalar = Array.from({ length: adet }, () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.22,
                    vy: (Math.random() - 0.5) * 0.22,
                    r: Math.random() * 1.6 + 0.8,
                    parlaklik: Math.random() * 0.45 + 0.35,
                    pembe: Math.random() < 0.12
                }));
            }

            function ciz(now) {
                rafId = requestAnimationFrame(ciz);
                if (!heroGorunur || document.hidden) return;

                const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
                lastTime = now;

                fareX += (hedefFareX - fareX) * 0.08;
                fareY += (hedefFareY - fareY) * 0.08;

                ctx.clearRect(0, 0, width, height);

                // Parçacıkları hareket ettir
                for (const p of parcalar) {
                    p.x += p.vx * dt * 60;
                    p.y += p.vy * dt * 60;

                    // Fareye hafif çekim
                    if (fareX > -1000) {
                        const dx = fareX - p.x;
                        const dy = fareY - p.y;
                        const d2 = dx * dx + dy * dy;
                        if (d2 < 26000) {
                            const guc = (1 - d2 / 26000) * 0.05;
                            p.x += dx * guc * 0.06;
                            p.y += dy * guc * 0.06;
                        }
                    }

                    // Kenarlardan sarma (ekranı terk etmesin)
                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;
                    if (p.y < -10) p.y = height + 10;
                    if (p.y > height + 10) p.y = -10;
                }

                // Bağlantı çizgileri
                const esik = 118;
                for (let i = 0; i < parcalar.length; i++) {
                    const a = parcalar[i];
                    for (let j = i + 1; j < parcalar.length; j++) {
                        const b = parcalar[j];
                        const dx = a.x - b.x;
                        const dy = a.y - b.y;
                        const d2 = dx * dx + dy * dy;
                        if (d2 > esik * esik) continue;
                        const alfa = (1 - Math.sqrt(d2) / esik) * 0.30;
                        ctx.strokeStyle = PALET.cizgi + alfa.toFixed(3) + ')';
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }

                // Fareye yakın noktalarla bağlantı
                if (fareX > -1000) {
                    for (const p of parcalar) {
                        const dx = p.x - fareX;
                        const dy = p.y - fareY;
                        const d2 = dx * dx + dy * dy;
                        if (d2 > 21000) continue;
                        const alfa = (1 - Math.sqrt(d2) / 145) * 0.45;
                        ctx.strokeStyle = PALET.vurgu + Math.max(alfa, 0).toFixed(3) + ')';
                        ctx.lineWidth = 0.9;
                        ctx.beginPath();
                        ctx.moveTo(fareX, fareY);
                        ctx.lineTo(p.x, p.y);
                        ctx.stroke();
                    }
                }

                // Noktalar
                for (const p of parcalar) {
                    const renk = p.pembe ? PALET.vurgu : PALET.nokta;
                    ctx.fillStyle = renk + p.parlaklik.toFixed(2) + ')';
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            function baslat() {
                if (rafId === null) {
                    lastTime = 0;
                    rafId = requestAnimationFrame(ciz);
                }
            }

            function durdur() {
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }

            heroPage.addEventListener('mousemove', (e) => {
                const r = canvas.getBoundingClientRect();
                hedefFareX = e.clientX - r.left;
                hedefFareY = e.clientY - r.top;
            });
            heroPage.addEventListener('mouseleave', () => {
                hedefFareX = -9999;
                hedefFareY = -9999;
            });

            // Dokunmatik: parmağın olduğu yeri takip et
            heroPage.addEventListener('touchmove', (e) => {
                if (!e.touches || !e.touches[0]) return;
                const r = canvas.getBoundingClientRect();
                hedefFareX = e.touches[0].clientX - r.left;
                hedefFareY = e.touches[0].clientY - r.top;
            }, { passive: true });

            window.addEventListener('resize', boyutAyarla);
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) durdur();
                else baslat();
            });

            // Ana sayfa görünür değilken animasyonu durdur (performans)
            const gozlemci = new MutationObserver(() => {
                const gorunur = !heroPage.classList.contains('hidden');
                if (gorunur === heroGorunur) return;
                heroGorunur = gorunur;
                if (gorunur) baslat();
                else durdur();
            });
            gozlemci.observe(heroPage, { attributes: true, attributeFilter: ['class'] });

            boyutAyarla();
            baslat();
        })();
