# Gardırop - Dijital Stil Asistanı
**Akademik Proje Dokümantasyonu & Mimari Özeti**

Gardırop, kullanıcıların yüklediği kıyafet fotoğraflarını analiz ederek "Casual" ve "Smart-Casual" tarzında aksesuar ve tamamlayıcı parça önerileri sunan yapay zeka destekli bir stil asistanıdır.

## 🏗 Sistem Mimarisi (Architecture Flow)

Projenin modüler yapısı aşağıdaki teknik akış şemasına göre kurgulanmıştır:

```text
  [Kullanıcı Arayüzü - React/Vite]
           (Frontend)
               │
               ▼
 ┌───────────────────────────┐       1. Fotoğraf Yüklenir
 │     LandingPage.jsx       │ ──────────────────────────────┐
 └─────────────┬─────────────┘                               │
               │                                             │
               │ 2. Analiz İsteği                            │
               ▼                                             ▼
 ┌───────────────────────────┐                 ┌───────────────────────────┐
 │   services/aiService.js   │                 │ services/databaseService  │
 ├───────────────────────────┤                 ├───────────────────────────┤
 │ - ColorThief (Renk)       │                 │ - Supabase Storage (URL)  │
 │ - AI Prompt Engineering   │                 │ - Supabase DB (Insert)    │
 └─────────────┬─────────────┘                 └─────────────┬─────────────┘
               │                                             │
               │ 3. Yapay Zeka JSON Döner                    │
               ▼                                             │
      [AI Model API (Mock)]                                  │
      (Örn: GPT-4 Vision)                                    │
                                                             │
               ┌─────────────────────────────────────────────┘
               │ 4. Analiz ve URL Kaydedilir
               ▼
   [Supabase PostgreSQL DB]
 ┌───────────────────────────┐
 │ 1. outfits tablosu        │
 │ 2. recommendations tablosu│
 └─────────────┬─────────────┘
               │
               │ 5. Geçmiş Kombinler Çekilir
               ▼
 ┌───────────────────────────┐
 │       Gallery.jsx         │
 │   (Kombinlerim Ekranı)    │
 └───────────────────────────┘
```

## 🛠 Teknik Çözümleme (Bileşenler)

1. **Frontend (Kullanıcı Arayüzü)**
   - **React & Vite**: Hızlı derleme ve component (bileşen) tabanlı modüler mimari.
   - **Modern UI**: CSS Değişkenleri, Flexbox/Grid yapısı ve `lucide-react` kullanılarak oluşturulan minimalist, "beyaz ve antrasit" ağırlıklı premium tasarım.

2. **Service Layer (Servis Katmanı)**
   - `aiService.js`: Gerçek bir yapay zeka modelinin (Vision API) entegre edilebileceği, `colorthief` kütüphanesi yardımıyla görseldeki baskın renkleri (HEX) algılayan akıllı katman.
   - `databaseService.js`: Veritabanı ve dosya yükleme operasyonlarını UI'dan izole eden merkezi köprü.

3. **Backend & Storage (Supabase)**
   - **Storage**: Kullanıcının görselleri `clothing-images` bucket'ında public URL ile saklanır.
   - **Database**: Relational (İlişkisel) veri yapısı kullanılarak her kombin (`outfits`), kendisine ait olan önerilere (`recommendations`) foreign key ile bağlanmıştır.

## 🚀 Kurulum & Çalıştırma

1. Proje dizinine gidin: `cd Gardirop`
2. Bağımlılıkları yükleyin: `npm install`
3. Supabase Key'lerinizi `.env` içerisine ekleyin.
4. Geliştirme sunucusunu başlatın: `npm run dev`

---
*Not: Bu proje "Yapay zeka modellerinin seçimi ve API entegrasyonu" konulu akademik çalışma için modüler bir prototip olarak tasarlanmıştır.*
