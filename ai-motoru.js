        // ------------------ YEREL SOHBET MOTORU ------------------
        // Gerçek yapay zekâ (Gemini vb.) burada; yoksa aşağıdaki yerel motor devreye girer.
        // API anahtarı boşsa asistan, portfolyodaki bilgi tabanıyla cevap verir.
        const AI_API_KEY = '';           // ör. 'AIza...' — boşsa yerel motor çalışır
        const AI_MODEL = 'gemini-2.0-flash';
        const AI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/' + AI_MODEL + ':generateContent';

        // Sohbet geçmişi: son 12 mesaj bağlam olarak modele gönderilir
        const sohbetGecmisi = [];

        function aiAktifMi() {
            return typeof AI_API_KEY === 'string' && AI_API_KEY.trim().length > 10;
        }

        function bilgiTabaniMetni() {
            return [
                'AD: ' + CEMILE_BILGI.kisi.ad,
                'UNVAN: ' + CEMILE_BILGI.kisi.unvan,
                'OKUL: ' + CEMILE_BILGI.kisi.okul,
                'BOLUM: ' + CEMILE_BILGI.kisi.bolum,
                'SEHIR: ' + CEMILE_BILGI.kisi.sehir,
                'E-POSTA: ' + CEMILE_BILGI.kisi.email,
                'TELEFON: ' + CEMILE_BILGI.kisi.telefon,
                'HAKKINDA: ' + CEMILE_BILGI.hakkinda,
                'ILGI ALANLARI: ' + CEMILE_BILGI.ilgiAlanlari.join(' | '),
                'EGITIM: ' + CEMILE_BILGI.egitim.join(' | '),
                'YETKINLIKLER: ' + CEMILE_BILGI.yetkinlikler.join(' | '),
                'PROJELER: ' + CEMILE_BILGI.projeler.map(p => p.ad + ' (' + p.tur + ', ' + p.teknoloji + '): ' + p.ozet).join(' | '),
                'ILETISIM: ' + CEMILE_BILGI.iletisim,
                'CV: ' + CEMILE_BILGI.cv
            ].join('\n');
        }

        function sistemYonergesi() {
            return 'Sen Cemile Çövüt adlı öğrencinin kişisel web sitesindeki yapay zekâ asistanısın. ' +
                'Adın "Cemile AI Asistan". Türkçe, kısa ve doğal cevap ver (en fazla 4-5 cümle). ' +
                'Aşağıdaki bilgi tabanını kullanarak Cemile, eğitimi, projeleri, yetkinlikleri, iletişim bilgileri ve site hakkındaki soruları yanıtla. ' +
                'Selamlama, teşekkür, "napıyorsun", "nasılsın", şaka, genel kültür ve sohbet sorularını da normal bir asistan gibi cevapla. ' +
                'Bilgi tabanında olmayan kişisel bir konuda tahmin yürütme; bilmediğini söyle ve Cemile\'ye e-posta ile sorulabileceğini belirt. ' +
                'Uydurma bilgi verme. Emoji kullanma, markdown başlık kullanma.\n\nBİLGİ TABANI:\n' + bilgiTabaniMetni();
        }

        async function aiCevapAl(soru) {
            sohbetGecmisi.push({ role: 'user', text: soru });
            const gecmis = sohbetGecmisi.slice(-12);

            const body = {
                systemInstruction: { parts: [{ text: sistemYonergesi() }] },
                contents: gecmis.map(m => ({
                    role: m.role === 'user' ? 'user' : 'model',
                    parts: [{ text: m.text }]
                })),
                generationConfig: { temperature: 0.7, maxOutputTokens: 400 }
            };

            const yanit = await fetch(AI_ENDPOINT + '?key=' + encodeURIComponent(AI_API_KEY), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!yanit.ok) throw new Error('API ' + yanit.status);
            const veri = await yanit.json();
            const metin = veri && veri.candidates && veri.candidates[0] &&
                veri.candidates[0].content && veri.candidates[0].content.parts
                ? veri.candidates[0].content.parts.map(p => p.text || '').join('').trim()
                : '';

            if (!metin) throw new Error('Bos cevap');
            sohbetGecmisi.push({ role: 'model', text: metin });
            return metin;
        }
