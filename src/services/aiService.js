/**
 * AI Service for Gardirop Application
 * Bu dosya, görüntü işleme modellerinin (örneğin OpenAI GPT-4 Vision API)
 * entegrasyonu için oluşturulmuş modüler bir servistir.
 */
// Görselden renk paleti çıkaran yardımcı fonksiyon (Canvas API ile)
const extractColors = (imageUrl) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous'; // CORS sorunlarını önlemek için
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0, img.width, img.height);
        
        // Piksel rengini HEX olarak almak için
        const getHexAt = (x, y) => {
          const pixel = ctx.getImageData(x, y, 1, 1).data;
          const r = pixel[0].toString(16).padStart(2, '0');
          const g = pixel[1].toString(16).padStart(2, '0');
          const b = pixel[2].toString(16).padStart(2, '0');
          return `#${r}${g}${b}`;
        };

        // Görselden 3 farklı stratejik nokta seçiyoruz (Orta, Sol üst, Sağ alt)
        const colors = [
          getHexAt(Math.floor(img.width / 2), Math.floor(img.height / 2)),
          getHexAt(Math.floor(img.width * 0.25), Math.floor(img.height * 0.25)),
          getHexAt(Math.floor(img.width * 0.75), Math.floor(img.height * 0.75))
        ];
        
        resolve(colors);
      } catch (err) {
        console.warn("Renk analizi başarısız, varsayılan dönülüyor.", err);
        resolve(['#ffffff', '#000000', '#cccccc']);
      }
    };
    
    img.onerror = () => {
      console.warn("Görsel yüklenemediği için varsayılan renk dönülüyor.");
      resolve(['#ffffff', '#000000', '#cccccc']);
    };
    
    img.src = imageUrl;
  });
};

export const analyzeOutfit = async (imageUrl) => {
  // Geliştirilecek Gerçek API Entegrasyonu Adımları (Akademik Raporlama İçin):
  
  // 1. GÖRSEL HAZIRLIĞI: 
  // Gelen görsel (imageUrl) base64 formatına çevrilir veya doğrudan public bir URL ise API'ye iletilir.
  
  // 2. SİSTEM PROMPTU (System Prompt):
  // AI modeline bir "Stil Danışmanı" karakteri yüklenir.
  /*
    Örnek Prompt: 
    "Sen profesyonel bir stil danışmanısın. Amacın, kullanıcıların yüklediği 
    kıyafet fotoğraflarını inceleyerek 'Casual' (Günlük) veya 'Smart-Casual' tarzında 
    tamamlayıcı parçalar önermektir. Görseldeki kıyafetin türünü, 2 ana rengini belirle ve 
    bu kombini tamamlayacak 1 aksesuar, 1 ayakkabı ve 1 çanta öner. Sonucu JSON formatında dön."
  */
  
  // 3. API ÇAĞRISI (Fetch / Axios):
  // Belirlenen modelin (örn: gpt-4-vision-preview) uç noktasına (endpoint) istek atılır.

  // 4. JSON PARSE VE HATA YÖNETİMİ:
  // API'den dönen yapısal (structured) veri parse edilir, hata varsa kullanıcıya gösterilmek üzere yakalanır.

  // --- MOCK VERİ (Gerçek API Bağlanana Kadar Kullanılacak) ---
  console.log(`[AI Servisi] ${imageUrl} adresindeki görsel analiz ediliyor...`);
  
  // 1. Görüntü İşleme: ColorThief ile görselden gerçek renk analizi yapıyoruz.
  const extractedColors = await extractColors(imageUrl);
  
  // Olası öneri havuzları (her seferinde farklı gelmesi için)
  const accessories = [
    { item: 'Minimalist Gümüş Saat', reason: 'Kombininize zarif ve işlevsel bir detay ekler.', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60' },
    { item: 'Klasik Güneş Gözlüğü', reason: 'Özellikle güneşli günlerde tarzınıza gizemli bir hava katar.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60' },
    { item: 'Deri Bileklik', reason: 'Casual görünümünüze hafif ve karakteristik bir dokunuş yapar.', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&auto=format&fit=crop&q=60' }
  ];

  const shoes = [
    { item: 'Beyaz Sneaker', reason: 'Günlük (casual) tarzın en temel parçasıdır, konforlu bir görünüm sağlar.', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60' },
    { item: 'Siyah Loafer', reason: 'Smart-casual bir dokunuş katarak görünümü anında şıklaştırır.', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60' },
    { item: 'Bej Süet Bot', reason: 'Tarzınızı sıcak ve sofistike tutar, günlük kullanıma çok uygundur.', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&auto=format&fit=crop&q=60' }
  ];

  const bags = [
    { item: 'Kanvas Sırt Çantası', reason: 'Hem pratik hem de fazla resmi durmayan, casual tarza mükemmel uyan bir detaydır.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60' },
    { item: 'Deri Postacı Çantası', reason: 'Klasik bir duruş sergilerken günlük kullanım için idealdir.', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60' },
    { item: 'Bez Çanta (Tote)', reason: 'Zahmetsiz, rahat ve doğa dostu bir tarz sunar.', image: 'https://images.unsplash.com/photo-1597633244018-052445cda8dc?w=500&auto=format&fit=crop&q=60' }
  ];

  const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        style: 'Casual',
        primaryColors: extractedColors, // Dinamik olarak çıkarılan renkler
        recommendations: [
          {
            type: 'Aksesuar',
            ...getRandomItem(accessories)
          },
          {
            type: 'Ayakkabı',
            ...getRandomItem(shoes)
          },
          {
            type: 'Çanta',
            ...getRandomItem(bags)
          }
        ]
      });
    }, 2000); // 2 saniyelik sahte analiz süresi
  });
};
