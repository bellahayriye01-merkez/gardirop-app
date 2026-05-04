-- Gardirop Supabase Veritabanı Şeması
-- Bu dosya uygulamanın veritabanı tablolarını oluşturmak için kullanılacaktır.

-- 1. Yüklenen Kıyafetler (Outfits) Tablosu
-- Kullanıcıların yüklediği her bir kıyafet fotoğrafı ve analiz sonucunun temel bilgileri
CREATE TABLE outfits (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    -- user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Prototip aşamasında kapalı
    image_url TEXT NOT NULL, -- Supabase Storage'daki dosya URL'si
    detected_style VARCHAR(50) NOT NULL, -- Örn: 'Casual', 'Smart-Casual'
    primary_colors TEXT[], -- AI tarafından tespit edilen renklerin HEX kodları
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. AI Önerileri (Recommendations) Tablosu
-- Her bir kıyafet analizine karşılık AI'ın ürettiği aksesuar vb. önerileri
CREATE TABLE recommendations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    outfit_id UUID REFERENCES outfits(id) ON DELETE CASCADE,
    item_type VARCHAR(50) NOT NULL, -- Örn: 'Aksesuar', 'Ayakkabı', 'Çanta'
    item_name VARCHAR(100) NOT NULL, -- Örn: 'Minimalist Gümüş Saat'
    reason TEXT NOT NULL, -- AI'ın bu parçayı neden önerdiğine dair açıklama
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Güvenlik (Row Level Security - RLS) Politikaları
-- Prototip (Test) aşamasında olduğumuz için herkesin okuma/yazma yapabilmesine izin veriyoruz.

ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON outfits FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON outfits FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read access for all users" ON recommendations FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON recommendations FOR INSERT WITH CHECK (true);
