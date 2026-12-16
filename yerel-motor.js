        function getAssistantReply(rawText) {
            const q = rawText.toLocaleLowerCase('tr-TR').trim();
            // Noktalama temizliği (regex literali kullanmadan: metin içinde tırnak/eğik çizgi sorunu çıkmasın)
            let qNormal = q;
            ['.', ',', '!', '?', ';', ':', '(', ')', '"', "'"].forEach(ch => {
                qNormal = qNormal.split(ch).join(' ');
            });

            // ---------- 1) SOHBET & GENEL SORULAR (her zaman cevap verilir) ----------

            if (/(napıyosun|napıyorsun|ne yapıyorsun|ne yapiyorsun|nasılsın|nasilsin|naber|ne haber|keyifler nasıl|iyi misin)/.test(qNormal)) {
                return {
                    text: 'İyiyim, teşekkür ederim! Burada, Cemile’nin portfolyosunda nöbetteyim: projelerini, yetkinliklerini, eğitimini ve iletişim bilgilerini anlatmak için bekliyorum. Sen nasılsın, ne öğrenmek istersin?',
                    actions: [
                        { label: 'Projeleri Gör', onClick: () => navigateTo('page-projects') },
                        { label: 'Yetkinlikler', onClick: () => navigateTo('page-skills') }
                    ]
                };
            }

            if (/(sen kimsin|kimsin|adın ne|adin ne|sen nesin|ne işe yarıyosun|ne ise yariyorsun|ne yapabiliyorsun|neler yapabilirsin|yardım edebilir misin|ne biliyorsun|nasıl çalışıyorsun|nasil calisiyorsun)/.test(qNormal)) {
                return {
                    text: 'Ben Cemile Çövüt’ün sitesindeki yapay zekâ asistanıyım. Cemile’nin eğitimi, projeleri, teknik yetkinlikleri, iletişim bilgileri ve bu site hakkında soruları yanıtlıyorum; sohbet de edebiliriz. Ne merak ediyorsan yazabilirsin.',
                    actions: [
                        { label: 'Hakkımda', onClick: () => navigateTo('page-about') },
                        { label: 'Projeler', onClick: () => navigateTo('page-projects') }
                    ]
                };
            }

            if (/(saat kaç|saat kac|bugün günlerden|bugun gunlerden|tarih ne|hangi gün|hangi gun)/.test(qNormal)) {
                const simdi = new Date();
                const tarih = simdi.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                const saat = simdi.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
                return {
                    text: 'Şu an bilgisayarının saatine göre ' + tarih + ', saat ' + saat + '. Başka bir konuda yardımcı olabilir miyim?',
                    actions: []
                };
            }

            if (/(şaka|saka|fıkra|fikra|espri|komik bir şey)/.test(qNormal)) {
                return {
                    text: 'Bir programcı neden karanlıkta çalışır? Çünkü ışıklar açılınca bug’lar kaçar! 🙂 Daha ciddi bir şey sormak istersen projelerini ya da yetkinliklerini anlatabilirim.',
                    actions: [{ label: 'Projeler', onClick: () => navigateTo('page-projects') }]
                };
            }

            if (/(teşekkür|tesekkur|sağ ol|sagol|sağol|eyvallah|harika|süper|super|çok iyi|cok iyi|görüşürüz|gorusuruz|güle güle|bye|hoşça kal|hosca kal)/.test(qNormal)) {
                return {
                    text: 'Rica ederim, ne demek! Başka bir sorun olursa buradayım. İyi günler dilerim.',
                    actions: [{ label: 'İletişim Formu', onClick: () => navigateTo('page-contact') }]
                };
            }

            if (/(merhaba|selam|hey|slm|günaydın|gunaydin|iyi akşamlar|iyi aksamlar|iyi günler|iyi gunler|hello|^hi$)/.test(qNormal)) {
                return {
                    text: 'Merhaba! Hoş geldin. Ben Cemile’nin portfolyo asistanıyım: eğitimi, projeleri, teknik yetkinlikleri, iletişim bilgileri ya da Cemile’nin kendisi hakkında ne istersen sorabilirsin.',
                    actions: [
                        { label: 'Projeleri Gör', onClick: () => navigateTo('page-projects') },
                        { label: 'CV Önizleme', onClick: () => openCvModal() }
                    ]
                };
            }

            // ---------- 2) PORTFOLYO KONULARI ----------

            if (/(proje|çalışma|calisma|otomasyon|kütüphane|kutuphane|kvkk|veri ambar|yapay zeka|yapay zekâ|karar mekanizma|e-ticaret|eticaret|stok|öğrenci bilgi|ogrenci bilgi|transkript|n-tier|star schema|seminer|rapor)/.test(qNormal)) {
                // Belirli bir projeden söz ediliyorsa onu detaylandır
                const proje = CEMILE_BILGI.projeler.find(p => {
                    const ad = p.ad.toLocaleLowerCase('tr-TR');
                    const kelimeler = qNormal.split(/[^a-zçğıöşüâ0-9-]+/).filter(k => k.length > 3);
                    return kelimeler.some(k => ad.includes(k) || p.teknoloji.toLocaleLowerCase('tr-TR').includes(k));
                });
                if (proje) {
                    return {
                        text: proje.ad + ' (' + proje.tur + ')\n\n' + proje.ozet + '\n\nKullanılan teknolojiler: ' + proje.teknoloji + '.',
                        actions: [{ label: 'Projeler Sayfasına Git', onClick: () => navigateTo('page-projects') }]
                    };
                }
                return {
                    text: 'Cemile’nin ' + CEMILE_BILGI.projeler.length + ' öne çıkan çalışması var:\n\n' +
                        CEMILE_BILGI.projeler.map(p => '• ' + p.ad + ' — ' + p.teknoloji).join('\n') +
                        '\n\nHangisi hakkında detay isterseniz adını yazmanız yeterli.',
                    actions: [{ label: 'Projeler Sayfasına Git', onClick: () => navigateTo('page-projects') }]
                };
            }

            if (/(yetkinlik|beceri|python|c#|sql|postgresql|mysql|tailwind|javascript|git|github|latex|erp|crm|teknik|seviye|biliyor|programlama|kod|hangi diller|hangi dilleri)/.test(qNormal)) {
                return {
                    text: 'Teknik yetkinlikleri:\n\n' + CEMILE_BILGI.yetkinlikler.map(y => '• ' + y).join('\n'),
                    actions: [{ label: 'Yetkinlikleri İncele', onClick: () => navigateTo('page-skills') }]
                };
            }

            if (/(kim|cemile|hakkında|hakkinda|eğitim|egitim|üniversite|universite|zbeü|zbeu|zonguldak|bülent ecevit|bulent ecevit|bölüm|bolum|hedef|yüksek lisans|yuksek lisans|doktora|akademik|öğrenci|ogrenci|okul|lise|ilgi alan|vizyon|gelecek|kaç yaşında|kac yasinda|nereli|nerede okuyor)/.test(qNormal)) {
                return {
                    text: CEMILE_BILGI.kisi.ad + ' — ' + CEMILE_BILGI.kisi.unvan + ', ' + CEMILE_BILGI.kisi.okul + '.\n\n' + CEMILE_BILGI.hakkinda + '\n\nEğitim:\n' +
                        CEMILE_BILGI.egitim.map(e => '• ' + e).join('\n'),
                    actions: [
                        { label: 'Hakkımda Sayfası', onClick: () => navigateTo('page-about') },
                        { label: 'Akademik CV’yi Aç', onClick: () => openCvModal() }
                    ]
                };
            }

            if (/(iletişim|iletisim|mail|e-posta|eposta|telefon|numara|cv|özgeçmiş|ozgecmis|pdf|linkedin|scholar|researchgate|staj|iş birliği|is birligi|ulaş|ulas|bağlantı|baglanti|mülakat|mulakat)/.test(qNormal)) {
                return {
                    text: CEMILE_BILGI.iletisim + '\n\n' + CEMILE_BILGI.cv,
                    actions: [
                        { label: 'E-postayı Kopyala', onClick: () => copyToClipboard(CEMILE_BILGI.kisi.email, 'E-posta adresi panoya kopyalandı!') },
                        { label: 'İletişime Git', onClick: () => navigateTo('page-contact') },
                        { label: 'CV Görüntüle', onClick: () => openCvModal() }
                    ]
                };
            }

            if (/(site|sayfa|menü|menu|tasarım|tasarim|tema|karanlık|karanlik|koyu|açık tema|acik tema|renk|buton|nasıl kullan|nasil kullan|bu site|web sitesi)/.test(qNormal)) {
                return {
                    text: 'Bu portfolyo tek sayfa üzerinde beş bölümden oluşuyor: Giriş, Hakkımda, Yetkinlikler, Projeler ve İletişim. Üstteki menüden bölümler arasında geçiş yapabilir, sağ üstteki düğmeyle açık/koyu temayı değiştirebilirsiniz.',
                    actions: [
                        { label: 'Giriş', onClick: () => navigateTo('page-hero') },
                        { label: 'İletişim', onClick: () => navigateTo('page-contact') }
                    ]
                };
            }

            // ---------- 3) BİLİNMEYEN SORU: yine de cevap ver ----------

            const konuSatiri = encodeURIComponent('[Portfolyo Asistanı] ' + rawText);
            return {
                text: 'Bunu portfolyodaki bilgilerden kesin olarak cevaplayamıyorum; Cemile’ye sormak en doğrusu olur. Aşağıdaki “E-posta ile Sor” düğmesi sorunuzu hazır e-posta taslağına aktarır. Bu arada şunları sorabilirsin: projeleri, yetkinlikleri, eğitimi, iletişim bilgileri veya “napıyorsun”.',
                actions: [
                    { label: 'E-posta ile Sor', onClick: () => { window.location.href = 'mailto:' + CEMILE_BILGI.kisi.email + '?subject=' + konuSatiri + '&body=' + encodeURIComponent('Merhaba Cemile,\n\n'); } },
                    { label: 'Hakkımda', onClick: () => navigateTo('page-about') },
                    { label: 'Projeler', onClick: () => navigateTo('page-projects') },
                    { label: 'İletişim', onClick: () => navigateTo('page-contact') }
                ]
            };
        }
