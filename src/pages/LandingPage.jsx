import React, { useState } from 'react';
import UploadArea from '../components/UploadArea';
import { analyzeOutfit } from '../services/aiService';
import { uploadImageToBucket, saveOutfitAndRecommendations } from '../services/databaseService';

const LandingPage = () => {
  const [analysisState, setAnalysisState] = useState('idle'); // idle, uploading, analyzing, complete
  const [results, setResults] = useState(null);

  const handleImageUpload = async (file, url) => {
    try {
      setAnalysisState('uploading');
      // 1. Supabase Storage'a yükle
      let publicUrl = url;
      if (file) {
        try {
          publicUrl = await uploadImageToBucket(file);
        } catch (uploadErr) {
          console.warn("Storage yüklemesi başarısız, lokal URL ile devam ediliyor:", uploadErr);
        }
      }

      setAnalysisState('analyzing');
      // 2. AI Analizi
      const aiResults = await analyzeOutfit(publicUrl);
      setResults(aiResults);

      // 3. Veritabanına kaydet
      await saveOutfitAndRecommendations(publicUrl, aiResults);
      
      setAnalysisState('complete');
    } catch (error) {
      console.error("İşlem Hatası:", error);
      setAnalysisState('idle');
    }
  };

  return (
    <div className="landing-page">
      <main className="main-content">
        <section className="hero-section">
          <div className="hero-text">
            <h2>Bugün Ne Giysem?</h2>
            <p>Kıyafetinizi yükleyin veya bir fotoğraf linki ekleyin, yapay zeka destekli stil danışmanınız size en uygun casual aksesuarları önersin.</p>
          </div>
          
          <UploadArea onImageUpload={handleImageUpload} />
          
          {analysisState === 'uploading' && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Fotoğrafınız yükleniyor...</p>
            </div>
          )}

          {analysisState === 'analyzing' && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Yapay Zeka tarzınızı analiz ediyor...</p>
            </div>
          )}

          {analysisState === 'complete' && results && (
            <div className="results-section">
              <h3>Stil Önerileri</h3>
              <div className="recommendations-grid">
                {results.recommendations.map((rec, index) => (
                  <div key={index} className="recommendation-card">
                    <div className="card-header">
                      <span className="rec-type">{rec.type}</span>
                    </div>
                    {rec.image && <div className="rec-image-container"><img src={rec.image} alt={rec.item} className="rec-image" /></div>}
                    <h4>{rec.item}</h4>
                    <p>{rec.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
