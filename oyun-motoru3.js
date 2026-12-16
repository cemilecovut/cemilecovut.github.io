        // ---------- 5. MAYIN TARLASI ----------
        let mayinDurum = null;
        let mayinBayrak = false;
        let mayinSayac = null;

        function mayinYenile() {
            const boyut = 9, mayinSayisi = 12;
            const hucreler = [];
            for (let i = 0; i < boyut * boyut; i++) {
                hucreler.push({ mayin: false, acik: false, bayrak: false, komsu: 0 });
            }
            // mayınları yerleştir
            let konulan = 0;
            while (konulan < mayinSayisi) {
                const i = Math.floor(Math.random() * hucreler.length);
                if (!hucreler[i].mayin) { hucreler[i].mayin = true; konulan++; }
            }
            // komşu sayıları
            for (let y = 0; y < boyut; y++) {
                for (let x = 0; x < boyut; x++) {
                    let sayi = 0;
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            if (!dx && !dy) continue;
                            const nx = x + dx, ny = y + dy;
                            if (nx < 0 || ny < 0 || nx >= boyut || ny >= boyut) continue;
                            if (hucreler[ny * boyut + nx].mayin) sayi++;
                        }
                    }
                    hucreler[y * boyut + x].komsu = sayi;
                }
            }
            mayinDurum = { boyut, hucreler, bitti: false, kazanildi: false, baslangic: Date.now(), mayinSayisi };
            clearInterval(mayinSayac);
            mayinSayac = setInterval(mayinSureYaz, 1000);
            mayinCiz();
            mayinSureYaz();
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = '';
        }

        function mayinSureYaz() {
            const el = document.getElementById('mayin-sure');
            if (el && mayinDurum) {
                el.textContent = Math.floor((Date.now() - mayinDurum.baslangic) / 1000) + ' sn';
            }
        }

        function mayinBayrakModu() {
            mayinBayrak = !mayinBayrak;
            const btn = document.getElementById('mayin-bayrak-btn');
            if (btn) btn.classList.toggle('bg-charcoal-500', mayinBayrak);
            if (btn) btn.classList.toggle('text-cream-50', mayinBayrak);
        }

        function mayinCiz() {
            const kok = document.getElementById('mayin-tahta');
            if (!kok || !mayinDurum) return;
            const b = mayinDurum.boyut;
            kok.style.gridTemplateColumns = 'repeat(' + b + ', minmax(0, 1fr))';
            kok.innerHTML = '';
            mayinDurum.hucreler.forEach((h, i) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                let icerik = '';
                let sinif = 'aspect-square rounded-md text-[11px] font-extrabold flex items-center justify-center transition-colors ';
                if (h.acik) {
                    sinif += h.mayin ? 'bg-charcoal-600 text-cream-50' : 'bg-sage-100 dark:bg-academic-700 text-academic-800 dark:text-cream-100';
                    icerik = h.mayin ? '💣' : (h.komsu ? String(h.komsu) : '');
                } else {
                    sinif += 'bg-academic-300 dark:bg-academic-600 text-academic-800 dark:text-cream-100 hover:bg-academic-400 dark:hover:bg-academic-500';
                    icerik = h.bayrak ? '🚩' : '';
                }
                btn.className = sinif;
                btn.textContent = icerik;
                btn.setAttribute('aria-label', 'Kare ' + (i + 1) + (h.acik ? ' açık' : ' kapalı'));
                btn.onclick = () => mayinAc(i);
                btn.oncontextmenu = (e) => { e.preventDefault(); mayinBayrakKoy(i); };
                kok.appendChild(btn);
            });
            const kalan = document.getElementById('mayin-kalan');
            if (kalan) kalan.textContent = mayinDurum.mayinSayisi - mayinDurum.hucreler.filter(h => h.bayrak).length;
        }

        function mayinBayrakKoy(i) {
            if (!mayinDurum || mayinDurum.bitti) return;
            const h = mayinDurum.hucreler[i];
            if (h.acik) return;
            h.bayrak = !h.bayrak;
            mayinCiz();
        }

        function mayinAc(i) {
            if (!mayinDurum || mayinDurum.bitti) return;
            if (mayinBayrak) { mayinBayrakKoy(i); return; }
            const b = mayinDurum.boyut;
            const hucreler = mayinDurum.hucreler;
            const h = hucreler[i];
            if (h.acik || h.bayrak) return;

            if (h.mayin) {
                mayinDurum.bitti = true;
                clearInterval(mayinSayac);
                hucreler.forEach(x => { if (x.mayin) x.acik = true; });
                mayinCiz();
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = 'Mayına bastın! 💥';
                return;
            }

            // flood fill
            const yigin = [i];
            while (yigin.length) {
                const j = yigin.pop();
                const hj = hucreler[j];
                if (hj.acik || hj.bayrak) continue;
                hj.acik = true;
                if (hj.komsu === 0) {
                    const x = j % b, y = Math.floor(j / b);
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            const nx = x + dx, ny = y + dy;
                            if (nx < 0 || ny < 0 || nx >= b || ny >= b) continue;
                            const nj = ny * b + nx;
                            if (!hucreler[nj].acik && !hucreler[nj].mayin) yigin.push(nj);
                        }
                    }
                }
            }
            mayinCiz();

            const kapali = hucreler.filter(x => !x.acik && !x.mayin).length;
            if (kapali === 0) {
                mayinDurum.bitti = true;
                clearInterval(mayinSayac);
                const skor = document.getElementById('oyun-skor');
                const sure = Math.floor((Date.now() - mayinDurum.baslangic) / 1000);
                if (skor) skor.textContent = 'Temizledin! ' + sure + ' sn';
            }
        }

        // ---------- 6. 2048 ----------
        let birlesTahta = [];
        let birlesSkor = 0;

        function birlesYenile() {
            birlesTahta = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
            birlesSkor = 0;
            birlesYeniKare();
            birlesYeniKare();
            birlesCiz();
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Skor: 0';
        }

        function birlesYeniKare() {
            const bos = birlesTahta.map((v, i) => v === 0 ? i : null).filter(v => v !== null);
            if (!bos.length) return;
            const i = bos[Math.floor(Math.random() * bos.length)];
            birlesTahta[i] = Math.random() < 0.9 ? 2 : 4;
        }

        function birlesRenk(v) {
            const harita = {
                0: 'bg-academic-200 dark:bg-academic-700 text-transparent',
                2: 'bg-cream-200 text-academic-900',
                4: 'bg-cream-300 text-academic-900',
                8: 'bg-charcoal-300 text-charcoal-950',
                16: 'bg-charcoal-400 text-charcoal-950',
                32: 'bg-charcoal-500 text-cream-50',
                64: 'bg-charcoal-600 text-cream-50',
                128: 'bg-sage-500 text-cream-50',
                256: 'bg-sage-600 text-cream-50',
                512: 'bg-sage-700 text-cream-50',
                1024: 'bg-academic-700 text-cream-50',
                2048: 'bg-academic-900 text-cream-100'
            };
            return harita[v] || 'bg-academic-900 text-cream-100';
        }

        function birlesCiz() {
            const kok = document.getElementById('birles-tahta');
            if (!kok) return;
            kok.innerHTML = '';
            birlesTahta.forEach(v => {
                const d = document.createElement('div');
                d.className = 'aspect-square rounded-lg flex items-center justify-center font-extrabold text-sm sm:text-base transition-all ' + birlesRenk(v);
                d.textContent = v ? String(v) : '';
                kok.appendChild(d);
            });
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'Skor: ' + birlesSkor;
        }

        function birlesHareket(yon) {
            if (!birlesTahta.length) return;
            const onceki = birlesTahta.slice();
            const satirlar = [];
            for (let i = 0; i < 4; i++) satirlar.push([0,1,2,3].map(j => i * 4 + j));

            function kaydir(dizi) {
                const dolu = dizi.map(i => birlesTahta[i]).filter(v => v !== 0);
                const sonuc = [];
                for (let i = 0; i < dolu.length; i++) {
                    if (dolu[i] === dolu[i + 1]) {
                        sonuc.push(dolu[i] * 2);
                        birlesSkor += dolu[i] * 2;
                        i++;
                    } else {
                        sonuc.push(dolu[i]);
                    }
                }
                while (sonuc.length < 4) sonuc.push(0);
                dizi.forEach((idx, k) => { birlesTahta[idx] = sonuc[k]; });
            }

            if (yon === 'sol') satirlar.forEach(kaydir);
            else if (yon === 'yukari' || yon === 'asagi') {
                // dikey: sütunları satır gibi işle
                for (let x = 0; x < 4; x++) {
                    const sutun = [0,1,2,3].map(y => y * 4 + x);
                    if (yon === 'yukari') kaydir(sutun);
                    else {
                        const ters = sutun.slice().reverse();
                        kaydir(ters);
                    }
                }
            }

            // sağa kaydırma için özel işlem
            if (yon === 'sag') {
                for (let y = 0; y < 4; y++) {
                    const idx = [y*4, y*4+1, y*4+2, y*4+3];
                    const dolu = idx.map(i => birlesTahta[i]).filter(v => v !== 0);
                    const sonuc = [];
                    for (let i = dolu.length - 1; i >= 0; i--) {
                        if (i > 0 && dolu[i] === dolu[i - 1]) {
                            sonuc.unshift(dolu[i] * 2);
                            birlesSkor += dolu[i] * 2;
                            i--;
                        } else sonuc.unshift(dolu[i]);
                    }
                    while (sonuc.length < 4) sonuc.unshift(0);
                    idx.forEach((ix, k) => { birlesTahta[ix] = sonuc[k]; });
                }
            }

            const degisti = birlesTahta.some((v, i) => v !== onceki[i]);
            if (degisti) {
                birlesYeniKare();
                birlesCiz();
                if (birlesTahta.includes(2048)) {
                    const skor = document.getElementById('oyun-skor');
                    if (skor) skor.textContent = '2048! Kazandın 🎉 Skor: ' + birlesSkor;
                }
            } else {
                birlesCiz();
            }
        }

        // ---------- 7. SIMON (DİZİ) ----------
        let simonDizi = [];
        let simonSira = 0;
        let simonOynuyor = false;
        let simonKilit = false;
        let simonRekor = 0;

        function simonBaslat() {
            simonDizi = [];
            simonSira = 0;
            simonKilit = false;
            simonRekor = 0;
            simonYeniAdim();
        }

        function simonYeniAdim() {
            simonDizi.push(Math.floor(Math.random() * 4));
            simonSira = 0;
            simonGoster();
        }

        function simonGoster() {
            simonOynuyor = true;
            simonKilit = true;
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = 'İzle... (uzunluk ' + simonDizi.length + ')';
            let i = 0;
            const adim = () => {
                if (i >= simonDizi.length) {
                    simonOynuyor = false;
                    simonKilit = false;
                    if (skor) skor.textContent = 'Sıra sende!';
                    return;
                }
                const renk = simonDizi[i];
                const btn = document.querySelector('[data-simon="' + renk + '"]');
                if (btn) {
                    btn.classList.add('opacity-100', 'scale-95', 'ring-4', 'ring-cream-100');
                    setTimeout(() => btn.classList.remove('opacity-100', 'scale-95', 'ring-4', 'ring-cream-100'), 380);
                }
                i++;
                setTimeout(adim, 600);
            };
            setTimeout(adim, 400);
        }

        function simonTikla(renk) {
            if (simonKilit || simonOynuyor) return;
            const btn = document.querySelector('[data-simon="' + renk + '"]');
            if (btn) {
                btn.classList.add('opacity-100', 'scale-95');
                setTimeout(() => btn.classList.remove('opacity-100', 'scale-95'), 200);
            }
            if (simonDizi[simonSira] === renk) {
                simonSira++;
                if (simonSira === simonDizi.length) {
                    simonRekor = simonDizi.length;
                    setTimeout(simonYeniAdim, 700);
                }
            } else {
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = 'Yanlış! Uzunluk: ' + simonRekor;
                simonDizi = [];
                simonSira = 0;
            }
        }

        // ---------- 8. KELİME (WORDLE) ----------
        const KELIME_LISTESI = [
            'KİTAP','KALEM','DENİZ','BULUT','GÜNEŞ','YILDIZ','ORMAN','ÇİÇEK','KUŞAK','TAVAN',
            'MASAL','ŞİİRİ','BİLGİ','SİSTEM','VERİM','KODLAMA','EKRAN','FARE','KLAVYE','PROJE',
            'BİLİM','SANAT','MÜZİK','RESİM','ŞEHİR','YOLCU','BAHAR','KIŞIN','YAZIN','GÜZÜN'
        ];
        let kelimeHedef = '';
        let kelimeDeneme = 0;
        let kelimeBitti = false;

        function kelimeYenile() {
            kelimeHedef = KELIME_LISTESI[Math.floor(Math.random() * KELIME_LISTESI.length)];
            kelimeDeneme = 0;
            kelimeBitti = false;
            const izgara = document.getElementById('kelime-izgara');
            if (izgara) {
                izgara.innerHTML = '';
                for (let i = 0; i < 6; i++) {
                    const satir = document.createElement('div');
                    satir.className = 'flex gap-1.5';
                    for (let j = 0; j < 5; j++) {
                        const k = document.createElement('div');
                        k.className = 'w-9 h-9 rounded-md bg-academic-100 dark:bg-academic-800 border border-academic-300 dark:border-academic-600 text-academic-900 dark:text-cream-100 font-extrabold flex items-center justify-center text-sm';
                        satir.appendChild(k);
                    }
                    izgara.appendChild(satir);
                }
            }
            const skor = document.getElementById('oyun-skor');
            if (skor) skor.textContent = '6 deneme hakkın var';
        }

        function kelimeTahmin() {
            if (kelimeBitti) { kelimeYenile(); return; }
            const girdi = document.getElementById('kelime-giris');
            if (!girdi) return;
            const tahmin = (girdi.value || '').toUpperCase().trim();
            if (tahmin.length !== 5) {
                const skor = document.getElementById('oyun-skor');
                if (skor) skor.textContent = '5 harfli bir kelime yaz';
                return;
            }
            const izgara = document.getElementById('kelime-izgara');
            const satir = izgara.children[kelimeDeneme];
            if (!satir) return;

            const hedefHarfler = kelimeHedef.split('');
            const kalan = hedefHarfler.slice();
            for (let i = 0; i < 5; i++) {
                const hucre = satir.children[i];
                const harf = tahmin[i];
                hucre.textContent = harf;
                if (hedefHarfler[i] === harf) {
                    hucre.className = 'w-9 h-9 rounded-md bg-sage-600 text-cream-50 font-extrabold flex items-center justify-center text-sm';
                    kalan[i] = null;
                } else if (kalan.includes(harf)) {
                    hucre.className = 'w-9 h-9 rounded-md bg-charcoal-400 text-cream-50 font-extrabold flex items-center justify-center text-sm';
                    kalan[kalan.indexOf(harf)] = null;
                } else {
                    hucre.className = 'w-9 h-9 rounded-md bg-academic-300 dark:bg-academic-700 text-academic-700 dark:text-academic-300 font-extrabold flex items-center justify-center text-sm';
                }
            }
            kelimeDeneme++;
            girdi.value = '';
            const skor = document.getElementById('oyun-skor');
            if (tahmin === kelimeHedef) {
                kelimeBitti = true;
                if (skor) skor.textContent = 'Bildin! 🎉 (' + kelimeDeneme + '. deneme)';
            } else if (kelimeDeneme >= 6) {
                kelimeBitti = true;
                if (skor) skor.textContent = 'Bilemedin. Cevap: ' + kelimeHedef;
            } else if (skor) {
                skor.textContent = (6 - kelimeDeneme) + ' deneme kaldı';
            }
        }

        document.addEventListener('keydown', (e) => {
            if (!oyunPanelAcik) return;
            if (aktifOyun === 'birles') {
                const harita = { ArrowUp: 'yukari', ArrowDown: 'asagi', ArrowLeft: 'sol', ArrowRight: 'sag' };
                if (harita[e.key]) {
                    e.preventDefault();
                    birlesHareket(harita[e.key]);
                }
            }
            if (aktifOyun === 'kelime' && e.key === 'Enter') {
                e.preventDefault();
                kelimeTahmin();
            }
        });

