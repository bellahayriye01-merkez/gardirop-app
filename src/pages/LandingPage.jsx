import React, { useState } from 'react';
import UploadArea from '../components/UploadArea';
import { analyzeOutfit } from '../services/aiService';
import { uploadImageToBucket, saveOutfitAndRecommendations } from '../services/databaseService';

const LandingPage = () => {
  const [analysisState, setAnalysisState] = useState('idle'); // idle, uploading, analyzing, complete
  const [results, setResults] = useState(null);

  const handleImageUpload = async (file, url, category, season) => {
    try {
      setAnalysisState('uploading');
      
      let publicUrl = url;
      if (file) {
        try {
          publicUrl = await uploadImageToBucket(file);
        } catch (uploadErr) {
          console.warn("Storage yüklemesi başarısız, lokal URL ile devam ediliyor:", uploadErr);
        }
      }

      setAnalysisState('analyzing');
      const aiResults = await analyzeOutfit(publicUrl);
      aiResults.category = category;
      aiResults.season = season;
      setResults(aiResults);

      await saveOutfitAndRecommendations(publicUrl, aiResults);
      
      setAnalysisState('complete');
    } catch (error) {
      console.error("İşlem Hatası:", error);
      setAnalysisState('idle');
      alert("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div className="landing-page page-fade-in">
      <div className="hero-text">
        <h2>Kişisel Stil Asistanınız</h2>
        <p>Gardırobunuzu dijitalleştirin, yapay zeka ile mükemmel kombinleri keşfedin.</p>
      </div>
      
      <UploadArea onImageUpload={handleImageUpload} />
      
      <div className="analysis-status-container" style={{ textAlign: 'center', marginTop: '32px' }}>
        {(analysisState === 'uploading' || analysisState === 'analyzing') && (
          <div className="loading-state page-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div className="spinner"></div>
            <p style={{ fontWeight: 500, color: 'var(--accent)' }}>
              {analysisState === 'uploading' ? 'Görseliniz buluta aktarılıyor...' : 'Yapay zeka stilinizi çözümlüyor...'}
            </p>
          </div>
        )}

        {analysisState === 'complete' && results && (
          <div className="results-section page-fade-in" style={{ marginTop: '48px', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>Stil Analizi Tamamlandı</h3>
            <div className="recommendations-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {results.recommendations.map((rec, index) => (
                <div key={index} className="gallery-card" style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)', border: '1px solid var(--border)' }}>
                  {rec.image && (
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                      <img src={rec.image} alt={rec.item} style={{ width: '1000%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ padding: '24px' }}>
                    <span className="tag-btn active" style={{ fontSize: '0.7rem', padding: '4px 10px', height: 'auto', marginBottom: '12px', display: 'inline-block' }}>{rec.type}</span>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>{rec.item}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{rec.reason}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button className="btn-primary" onClick={() => setAnalysisState('idle')}>Başka Bir Kıyafet Analiz Et</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
