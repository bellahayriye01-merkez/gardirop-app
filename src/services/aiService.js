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
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        style: 'Casual',
        primaryColors: extractedColors, // Dinamik olarak çıkarılan renkler
        recommendations: [
          {
            type: 'Aksesuar',
            item: 'Minimalist Gümüş Saat',
            reason: 'Beyaz tişörtün sadeliğini tamamlar ve günlük kullanıma uygundur.'
          },
          {
            type: 'Ayakkabı',
            item: 'Beyaz Sneaker',
            reason: 'Günlük (casual) tarzın en temel parçasıdır, konforlu bir görünüm sağlar.'
          },
          {
            type: 'Çanta',
            item: 'Kanvas Sırt Çantası',
            reason: 'Hem pratik hem de fazla resmi durmayan, casual tarza mükemmel uyan bir detaydır.'
          }
        ]
      });
    }, 2000); // 2 saniyelik sahte analiz süresi
  });
};
