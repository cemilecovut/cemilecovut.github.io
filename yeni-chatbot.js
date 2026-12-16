// ------------------ YAPAY ZEKA SOHBET ASİSTANI: BİLGİ TABANI ------------------
// Bu blok Cemile Çövüt'ün portfolyosundaki tüm bilgileri yapılandırılmış hâlde tutar.
// Asistan, gelen soruyu bu kayıtlarla eşleştirip cevap üretir; kayıt bulamazsa
// sorusunu doğrudan Cemile'ye e-posta olarak iletmeyi önerir.
const CEMILE_BILGI = {
    kisi: {
        ad: 'Cemile Çövüt',
        unvan: 'Bilişim Sistemleri ve Teknolojileri Lisans Öğrencisi',
        okul: 'Zonguldak Bülent Ecevit Üniversitesi',
        bolum: 'Bilişim Sistemleri ve Teknolojileri Bölümü',
        sehir: 'Zonguldak, Türkiye',
        email: 'cemilecovut2006@gmail.com',
        telefon: '0545 388 47 25',
        dogum: '2006'
    },
    hakkinda: 'Cemile Çövüt, Zonguldak Bülent Ecevit Üniversitesi Bilişim Sistemleri ve Teknolojileri Bölümü lisans öğrencisidir. Eğitimi boyunca veri tabanı mimarisi, kurumsal bilişim sistemleri, yazılım mühendisliği metodolojileri ve modern web teknolojileri üzerinde uygulamalı çalışmalar yürütmüştür. Akademik hedefi; lisansüstü düzeyde yapay zekâ, veri analitiği ve akıllı karar sistemleri alanlarında araştırma yaparak ulusal ve uluslararası projelere imza atmaktır.',
    ilgiAlanlari: [
        'Veri tabanı ve veri modelleme (RDBMS, SQL sorgu optimizasyonu, veri şemaları)',
        'Yapay zekâ ve veri madenciliği (büyük veri analitiği, tahminleme algoritmaları)',
        'Kurumsal bilişim sistemleri (ERP, CRM, sistem analizi, entegrasyon)',
        'Modern web ve yazılım mimarisi (responsive arayüzler, REST API, mikroservisler)'
    ],
    egitim: [
        'Lisans (devam ediyor): Bilişim Sistemleri ve Teknolojileri — Zonguldak Bülent Ecevit Üniversitesi. Dersler: bilgisayar ağları, veritabanı yönetim sistemleri, nesne yönelimli programlama, algoritma analizi, bilişim hukuku.',
        'Ortaöğretim: Fen ve matematik ağırlıklı lise müfredatı; algoritma temelleri ve ileri matematik altyapısı.',
        'Gelecek hedefi: Yüksek lisans ve doktora — yapay zekâ ve veri bilimi alanında uzmanlaşma.'
    ],
    yetkinlikler: [
        'Python (veri ve analiz) — %85',
        'C# / OOP temelleri — %75',
        'JavaScript (ES6+) — %70',
        'SQL / PostgreSQL / MySQL — %80',
        'Veritabanı E-R modelleme — %85',
        'Sistem analizi ve tasarımı — %75',
        'HTML5 / modern CSS / Tailwind — %90',
        'Git ve GitHub sürüm kontrolü — %80',
        'REST API ve entegrasyon — %70',
        'LaTeX / Overleaf ile akademik dizgi',
        'Akademik literatür inceleme ve kaynakça yönetimi',
        'İstatistiksel veri yorumlama, UML, ERP/CRM mantığı, KVKK farkındalığı, bilişim proje yönetimi'
    ],
    projeler: [
        { ad: 'Öğrenci Bilgi ve Ders Kayıt Otomasyon Sistemi', tur: 'Dönem projesi', teknoloji: 'C#, .NET, MS SQL, OOP, N-Tier mimari', ozet: 'Üniversite öğrenci işleri süreçlerini dijitalleştirmek için geliştirilmiş; ders seçimi, not girişi, devamsızlık takibi ve transkript hesaplama modüllerini barındıran tam teşekküllü bilgi sistemi.' },
        { ad: 'Kütüphane ve Kaynak Takip Veritabanı Mimarisi', tur: 'Veri tabanı dersi', teknoloji: 'PostgreSQL, ERD, UML, saklı yordamlar, trigger', ozet: 'E-R diyagramları çizilerek 3. Normal Form kurallarına göre normalize edilmiş; saklı yordam ve trigger mekanizmalarıyla veri bütünlüğü sağlanmış veritabanı tasarımı.' },
        { ad: 'Bilişim Sistemlerinde Veri Güvenliği ve KVKK Uyum Raporu', tur: 'Seminer / rapor', teknoloji: 'Siber güvenlik, KVKK, risk analizi', ozet: 'Kurumsal bilişim altyapılarındaki siber tehditler, veri sızıntı önleme teknikleri ve 6698 sayılı KVKK kapsamında bilişim departmanlarının alması gereken teknik tedbirlerin analizi.' },
        { ad: 'Modern Akademik Portfolyo ve CV Platformu', tur: 'Kişisel çalışma', teknoloji: 'HTML5, Tailwind CSS, SPA gezinme', ozet: 'Sayfalar arası tek tıkla geçiş ve CV yazdırma fonksiyonlarına sahip, bu açık olduğunuz web sitesi.' },
        { ad: 'Bilişim Sistemlerinde Yapay Zekâ Destekli Karar Mekanizmaları', tur: 'Araştırma projesi', teknoloji: 'Yapay zekâ, karar destek, veri analitiği', ozet: 'Yönetim bilişim sistemleri ve işletme kararlarında makine öğrenimi modellerinin uygulanabilirliği, doğruluk analizleri ve işletme verimliliğine etkisinin incelenmesi.' },
        { ad: 'E-Ticaret ve Stok Yönetim Sistemi Veri Ambarı', tur: 'Vaka analizi', teknoloji: 'Data warehouse, star schema, SQL ETL', ozet: 'Müşteri siparişleri, tedarikçi envanteri ve kargo lojistik verilerini bir araya getiren yıldız şema tabanlı analitik veri modeli tasarımı.' }
    ],
    iletisim: 'Cemile Çövüt ile cemilecovut2006@gmail.com adresinden veya 0545 388 47 25 numarasından iletişime geçebilirsiniz. Akademik iş birlikleri, araştırma projeleri ve staj/kariyer fırsatları için iletişim formunu da kullanabilirsiniz.',
    cv: 'A4 formatında düzenlenmiş akademik CV, sitenin sağ üstündeki "CV Görüntüle" düğmesiyle açılır ve tarayıcıdan PDF olarak kaydedilebilir.'
};

// Eşleştirme sözlüğü: anahtar kelime grupları -> cevap üretici
const SOHBET_KONULARI = [
    {
        ad: 'selamlama',
        anahtar: ['merhaba', 'selam', 'hey', 'slm', 'günaydın', 'iyi akşamlar', 'iyi günler', 'nasılsın', 'naber', 'hello', 'hi'],
        cevap: () => ({
            text: 'Merhaba! Ben Cemile Çövüt’ün portfolyo asistanıyım. Eğitimi, projeleri, teknik yetkinlikleri, iletişim bilgileri ya da Cemile’nin kendisi hakkında ne isterseniz sorabilirsiniz.',
            actions: [
                { label: 'Projeleri Gör', onClick: () => navigateTo('page-projects') },
                { label: 'CV Önizleme', onClick: () => openCvModal() }
            ]
        })
    },
    {
        ad: 'projeler',
        anahtar: ['proje', 'çalışma', 'otomasyon', 'kütüphane', 'kvkk', 'veri ambar', 'veri ambarı', 'yapay zeka', 'yapay zekâ', 'karar mekanizma', 'e-ticaret', 'eticaret', 'stok', 'öğrenci bilgi', 'transkript', 'n-tier', 'star schema', 'seminer', 'rapor'],
        cevap: (q) => {
            // Belirli bir projeden söz ediliyorsa onu detaylandır
            const proje = CEMILE_BILGI.projeler.find(p => {
                const ad = p.ad.toLocaleLowerCase('tr-TR');
                const kelimeler = q.split(/[^a-zçğıöşüâ0-9-]+/).filter(k => k.length > 3);
                return kelimeler.some(k => ad.includes(k) || p.teknoloji.toLocaleLowerCase('tr-TR').includes(k));
            });
            if (proje) {
                return {
                    text: `${proje.ad} (${proje.tur})\n\n${proje.ozet}\n\nKullanılan teknolojiler: ${proje.teknoloji}.`,
                    actions: [{ label: 'Projeler Sayfasına Git', onClick: () => navigateTo('page-projects') }]
                };
            }
            return {
                text: `Cemile’nin ${CEMILE_BILGI.projeler.length} öne çıkan çalışması var:\n\n` +
                    CEMILE_BILGI.projeler.map(p => `• ${p.ad} — ${p.teknoloji}`).join('\n') +
                    '\n\nHangisi hakkında detay isterseniz adını yazmanız yeterli.',
                actions: [{ label: 'Projeler Sayfasına Git', onClick: () => navigateTo('page-projects') }]
            };
        }
    },
    {
        ad: 'yetkinlikler',
        anahtar: ['yetkinlik', 'beceri', 'dil', 'python', 'c#', 'sql', 'postgresql', 'mysql', 'tailwind', 'javascript', 'git', 'github', 'latex', 'erp', 'crm', 'teknik', 'seviye', 'biliyor', 'programlama', 'kod'],
        cevap: () => ({
            text: 'Teknik yetkinlikleri:\n\n' + CEMILE_BILGI.yetkinlikler.map(y => '• ' + y).join('\n'),
            actions: [{ label: 'Yetkinlikleri İncele', onClick: () => navigateTo('page-skills') }]
        })
    },
    {
        ad: 'hakkinda',
        anahtar: ['kim', 'cemile', 'hakkında', 'eğitim', 'üniversite', 'zbeü', 'zonguldak', 'bülent ecevit', 'bölüm', 'hedef', 'yüksek lisans', 'doktora', 'akademik', 'öğrenci', 'okul', 'lise', 'ilgi alan', 'vizyon', 'gelecek'],
        cevap: () => ({
            text: `${CEMILE_BILGI.kisi.ad} — ${CEMILE_BILGI.kisi.unvan}, ${CEMILE_BILGI.kisi.okul}.\n\n${CEMILE_BILGI.hakkinda}\n\nEğitim:\n` + CEMILE_BILGI.egitim.map(e => '• ' + e).join('\n'),
            actions: [
                { label: 'Hakkımda Sayfası', onClick: () => navigateTo('page-about') },
                { label: 'Akademik CV’yi Aç', onClick: () => openCvModal() }
            ]
        })
    },
    {
        ad: 'iletisim',
        anahtar: ['iletişim', 'mail', 'e-posta', 'eposta', 'telefon', 'numara', 'cv', 'özgeçmiş', 'pdf', 'linkedin', 'scholar', 'researchgate', 'staj', 'iş birliği', 'ulaş', 'bağlantı', 'mülakat'],
        cevap: () => ({
            text: CEMILE_BILGI.iletisim + '\n\n' + CEMILE_BILGI.cv,
            actions: [
                { label: 'E-postayı Kopyala', onClick: () => copyToClipboard(CEMILE_BILGI.kisi.email, 'E-posta adresi panoya kopyalandı!') },
                { label: 'İletişime Git', onClick: () => navigateTo('page-contact') },
                { label: 'CV Görüntüle', onClick: () => openCvModal() }
            ]
        })
    },
    {
        ad: 'site',
        anahtar: ['site', 'sayfa', 'menü', 'tasarım', 'tema', 'karanlık', 'koyu', 'açık', 'tema değiştir', 'renk', 'buton', 'nasıl kullan'],
        cevap: () => ({
            text: 'Bu portfolyo tek sayfa üzerinde beş bölümden oluşuyor: Giriş, Hakkımda, Yetkinlikler, Projeler ve İletişim. Üstteki menüden bölümler arasında geçiş yapabilir, sağ üstteki düğmeyle açık/koyu temayı değiştirebilirsiniz.',
            actions: [
                { label: 'Giriş', onClick: () => navigateTo('page-hero') },
                { label: 'İletişim', onClick: () => navigateTo('page-contact') }
            ]
        })
    },
    {
        ad: 'tesekkur',
        anahtar: ['teşekkür', 'sağ ol', 'sağol', 'eyvallah', 'harika', 'süper', 'görüşürüz', 'güle güle', 'bye'],
        cevap: () => ({
            text: 'Rica ederim! Başka bir sorunuz olursa buradayım.',
            actions: [{ label: 'İletişim Formu', onClick: () => navigateTo('page-contact') }]
        })
    }
];

// Soru -> cevap üretici. Önce en çok anahtar kelime eşleşen konu seçilir.
function getAssistantReply(rawText) {
    const q = rawText.toLocaleLowerCase('tr-TR').trim();
    const qNormal = q.replace(/[.,!?;:()"']/g, ' ');

    let enIyi = null;
    let enIyiPuan = 0;
    for (const konu of SOHBET_KONULARI) {
        let puan = 0;
        for (const k of konu.anahtar) {
            if (qNormal.includes(k)) puan += k.length > 4 ? 2 : 1;
        }
        if (puan > enIyiPuan) {
            enIyiPuan = puan;
            enIyi = konu;
        }
    }

    if (enIyi && enIyiPuan > 0) {
        return enIyi.cevap(qNormal);
    }

    // Eşleşme yok: bilinen bir konu değilse soruyu Cemile'ye iletmeyi öner
    const konuSatiri = encodeURIComponent('[Portfolyo Asistanı] ' + rawText);
    return {
        text: 'Bu sorunun cevabı portfolyodaki bilgiler arasında yok. Dilerseniz sorunuzu doğrudan Cemile’ye iletebilirim; aşağıdaki “E-posta ile Sor” düğmesine bastığınızda sorunuz hazır konu satırıyla e-posta taslağınıza aktarılır. Ya da şunlardan birini sorabilirsiniz: projeleri, yetkinlikleri, eğitimi, iletişim bilgileri.',
        actions: [
            { label: 'E-posta ile Sor', onClick: () => { window.location.href = `mailto:${CEMILE_BILGI.kisi.email}?subject=${konuSatiri}&body=${encodeURIComponent('Merhaba Cemile,\n\n')}`; } },
            { label: 'Hakkımda', onClick: () => navigateTo('page-about') },
            { label: 'Projeler', onClick: () => navigateTo('page-projects') },
            { label: 'İletişim', onClick: () => navigateTo('page-contact') }
        ]
    };
}
