import { supabase } from './supabaseClient';

/**
 * Görseli Supabase Storage 'clothing-images' bucket'ına yükler
 * @param {File} file Yüklenecek dosya
 * @returns {Promise<string>} Yüklenen dosyanın public URL'si
 */
export const uploadImageToBucket = async (file) => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { data, error } = await supabase.storage
      .from('clothing-images')
      .upload(filePath, file);

    if (error) {
      console.error('Storage yükleme hatası:', error);
      throw error;
    }

    // Dosyanın public (genel erişime açık) URL'sini al
    const { data: publicUrlData } = supabase.storage
      .from('clothing-images')
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error('Beklenmeyen upload hatası:', err);
    throw err;
  }
};

/**
 * AI Analizini ve Kıyafet bilgilerini veritabanına kaydeder
 * @param {string} imageUrl Yüklenen görselin public URL'si
 * @param {Object} aiResults AI Servisinden dönen analiz sonuçları
 */
export const saveOutfitAndRecommendations = async (imageUrl, aiResults) => {
  try {
    // 1. Önce Kıyafeti (Outfit) Kaydet
    const { data: outfitData, error: outfitError } = await supabase
      .from('outfits')
      .insert([
        {
          image_url: imageUrl,
          detected_style: aiResults.style,
          category: aiResults.category || 'Diğer',
          season: aiResults.season || 'Dört Mevsim',
          primary_colors: aiResults.primaryColors
        }
      ])
      .select()
      .single();

    if (outfitError) {
      console.error('Kıyafet kaydetme hatası:', outfitError);
      throw outfitError;
    }

    const outfitId = outfitData.id;

    // 2. Ardından AI Önerilerini (Recommendations) Kaydet
    const recommendationsToInsert = aiResults.recommendations.map(rec => ({
      outfit_id: outfitId,
      item_type: rec.type,
      item_name: rec.item,
      reason: rec.reason
    }));

    const { error: recError } = await supabase
      .from('recommendations')
      .insert(recommendationsToInsert);

    if (recError) {
      console.error('Öneri kaydetme hatası:', recError);
      throw recError;
    }

    return true;
  } catch (err) {
    console.error('Veritabanı kayıt işlemi başarısız:', err);
    return false;
  }
};

/**
 * Kullanıcının geçmiş kombinlerini ve önerilerini getirir
 */
export const fetchUserGardrobe = async () => {
  try {
    // Tabloları joinleyerek getir (outfits tablosu ve ona bağlı recommendations)
    const { data, error } = await supabase
      .from('outfits')
      .select(`
        *,
        recommendations (*)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Kombinleri getirme hatası:', error);
      throw error;
    }

    return data;
  } catch (err) {
    console.error('Gardırop yüklenirken hata:', err);
    return [];
  }
};
/**
 * Yeni bir kombin kaydeder
 */
export const saveCombination = async (combinationData) => {
  try {
    const { data, error } = await supabase
      .from('combinations')
      .insert([
        {
          items: combinationData.items, // UUID dizisi
          tags: combinationData.tags,
          season: combinationData.season
        }
      ])
      .select();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Kombin kaydedilemedi:', err);
    return null;
  }
};

/**
 * Tüm kayıtlı kombinleri getirir
 */
export const fetchCombinations = async () => {
  try {
    const { data, error } = await supabase
      .from('combinations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Kombinler yüklenemedi:', err);
    return [];
  }
};

/**
 * Bir kıyafeti siler
 */
export const deleteOutfit = async (id) => {
  try {
    const { error } = await supabase
      .from('outfits')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Silme hatası:', err);
    return false;
  }
};

/**
 * Favori durumunu değiştirir
 */
export const toggleFavorite = async (id, currentState) => {
  try {
    const { error } = await supabase
      .from('outfits')
      .update({ is_favorite: !currentState })
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Favori hatası:', err);
    return false;
  }
};
