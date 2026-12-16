        // ------------------ ANA SAYFA SAĞ: ORB / HALKA ANİMASYONU ------------------
        // Sağ tarafta çerçevesiz, şeffaf zeminde dönen halkalar ve nefes alan küre.
        (function initHeroOrb() {
            const canvas = document.getElementById('hero-orb-canvas');
            const heroPage = document.getElementById('page-hero');
            if (!canvas || !heroPage) return;

            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            let width = 0, height = 0, rafId = null, lastTime = 0, t = 0;
            let heroGorunur = true;
            let imlecX = 0, imlecY = 0, hedefX = 0, hedefY = 0;

            function boyutAyarla() {
                const oran = Math.min(window.devicePixelRatio || 1, 2);
                width = canvas.clientWidth || 320;
                height = canvas.clientHeight || 320;
                canvas.width = Math.floor(width * oran);
                canvas.height = Math.floor(height * oran);
                ctx.setTransform(oran, 0, 0, oran, 0, 0);
            }

            function halka(cx, cy, r, baslangic, bitis, renk, kalinlik) {
                ctx.strokeStyle = renk;
                ctx.lineWidth = kalinlik;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.arc(cx, cy, r, baslangic, bitis);
                ctx.stroke();
            }

            function ciz(now) {
                rafId = requestAnimationFrame(ciz);
                if (!heroGorunur || document.hidden) return;

                const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
                lastTime = now;
                t += dt;

                imlecX += (hedefX - imlecX) * 0.06;
                imlecY += (hedefY - imlecY) * 0.06;

                ctx.clearRect(0, 0, width, height);

                const cx = width / 2 + imlecX * 10;
                const cy = height / 2 + imlecY * 10;
                const kucuk = Math.min(width, height);
                const tabanR = kucuk * 0.30;

                // 1) Dışarı doğru nefes alan yumuşak ışık
                const nefes = Math.sin(t * 0.9) * 0.5 + 0.5;
                const isik = ctx.createRadialGradient(cx, cy, tabanR * 0.2, cx, cy, tabanR * 1.9);
                isik.addColorStop(0, 'rgba(216, 43, 84, ' + (0.30 + nefes * 0.12).toFixed(3) + ')');
                isik.addColorStop(0.45, 'rgba(184, 139, 88, 0.16)');
                isik.addColorStop(1, 'rgba(69, 18, 30, 0)');
                ctx.fillStyle = isik;
                ctx.beginPath();
                ctx.arc(cx, cy, tabanR * 1.9, 0, Math.PI * 2);
                ctx.fill();

                // 2) Dönen üç halka (farklı hız ve yarıçap)
                halka(cx, cy, tabanR, t * 0.55, t * 0.55 + Math.PI * 1.25, 'rgba(242, 240, 223, 0.55)', 1.6);
                halka(cx, cy, tabanR * 1.18, -t * 0.38, -t * 0.38 + Math.PI * 0.85, 'rgba(184, 139, 88, 0.65)', 1.3);
                halka(cx, cy, tabanR * 1.34, t * 0.26 + 1.2, t * 0.26 + 1.2 + Math.PI * 0.55, 'rgba(216, 43, 84, 0.75)', 2.0);

                // 3) Halkaların uçlarında parlayan noktalar
                const a1 = t * 0.55 + Math.PI * 1.25;
                const a2 = -t * 0.38 + Math.PI * 0.85;
                const a3 = t * 0.26 + 1.2 + Math.PI * 0.55;
                [
                    [tabanR, a1, 'rgba(242, 240, 223, 0.95)', 3.4],
                    [tabanR * 1.18, a2, 'rgba(184, 139, 88, 1)', 3.0],
                    [tabanR * 1.34, a3, 'rgba(216, 43, 84, 1)', 4.2]
                ].forEach(([r, a, renk, boy]) => {
                    const px = cx + Math.cos(a) * r;
                    const py = cy + Math.sin(a) * r;
                    const isilti = ctx.createRadialGradient(px, py, 0, px, py, boy * 4);
                    isilti.addColorStop(0, renk);
                    isilti.addColorStop(1, 'rgba(0,0,0,0)');
                    ctx.fillStyle = isilti;
                    ctx.beginPath();
                    ctx.arc(px, py, boy * 4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = renk;
                    ctx.beginPath();
                    ctx.arc(px, py, boy, 0, Math.PI * 2);
                    ctx.fill();
                });

                // 4) Ortadaki küre (yavaşça dönen çizgisel doku)
                const cekirdek = ctx.createRadialGradient(
                    cx - tabanR * 0.22, cy - tabanR * 0.25, tabanR * 0.05,
                    cx, cy, tabanR * 0.82
                );
                cekirdek.addColorStop(0, 'rgba(242, 240, 223, 0.92)');
                cekirdek.addColorStop(0.35, 'rgba(184, 139, 88, 0.55)');
                cekirdek.addColorStop(0.75, 'rgba(216, 43, 84, 0.28)');
                cekirdek.addColorStop(1, 'rgba(69, 18, 30, 0.0)');
                ctx.fillStyle = cekirdek;
                ctx.beginPath();
                ctx.arc(cx, cy, tabanR * 0.82, 0, Math.PI * 2);
                ctx.fill();

                // Kürenin üzerinde dönen ince eğriler (meridyen hissi)
                ctx.save();
                ctx.beginPath();
                ctx.arc(cx, cy, tabanR * 0.8, 0, Math.PI * 2);
                ctx.clip();
                for (let i = 0; i < 4; i++) {
                    const faz = t * 0.5 + i * (Math.PI / 4);
                    const yari = Math.sin(faz);
                    ctx.strokeStyle = 'rgba(242, 240, 223, ' + (0.10 + Math.abs(yari) * 0.22).toFixed(3) + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.ellipse(cx, cy, tabanR * 0.8 * Math.abs(yari) + 2, tabanR * 0.8, 0, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore();

                // 5) Yörüngede dönen küçük uydular
                for (let i = 0; i < 3; i++) {
                    const yaricap = tabanR * (1.0 + i * 0.17);
                    const aci = t * (0.7 - i * 0.15) + i * 2.1;
                    const px = cx + Math.cos(aci) * yaricap;
                    const py = cy + Math.sin(aci) * yaricap * 0.86;
                    ctx.fillStyle = i === 1 ? 'rgba(216, 43, 84, 0.9)' : 'rgba(242, 240, 223, 0.75)';
                    ctx.beginPath();
                    ctx.arc(px, py, 2.2 - i * 0.4, 0, Math.PI * 2);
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
                hedefX = (e.clientX / window.innerWidth - 0.5) * 2;
                hedefY = (e.clientY / window.innerHeight - 0.5) * 2;
            });
            heroPage.addEventListener('mouseleave', () => { hedefX = 0; hedefY = 0; });

            window.addEventListener('resize', boyutAyarla);
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) durdur();
                else baslat();
            });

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
