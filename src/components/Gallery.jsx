import React, { useState, useEffect } from 'react';
import { fetchUserGardrobe } from '../services/databaseService';
import { Shirt, ChevronDown, ChevronUp, X } from 'lucide-react';

const Gallery = () => {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);

  useEffect(() => {
    const loadGardrobe = async () => {
      setLoading(true);
      const data = await fetchUserGardrobe();
      setOutfits(data || []);
      setLoading(false);
    };

    loadGardrobe();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="gallery-loading">
        <div className="spinner"></div>
        <p>Gardırobunuz yükleniyor...</p>
      </div>
    );
  }

  if (outfits.length === 0) {
    return (
      <div className="gallery-empty">
        <Shirt size={48} className="empty-icon" />
        <h3>Henüz Kıyafet Yüklemediniz</h3>
        <p>Yukarıdaki alandan ilk kıyafetinizi yükleyerek dijital gardırobunuzu oluşturmaya başlayın.</p>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <h3 className="gallery-title">Geçmiş Kombinlerim</h3>
      <div className="gallery-grid">
        {outfits.map((outfit) => (
          <div key={outfit.id} className="gallery-card" onClick={() => setSelectedOutfit(outfit)}>
            <div className="gallery-image-wrapper">
              <img src={outfit.image_url} alt="Kombin" className="gallery-image" />
              <div className="gallery-style-badge">{outfit.detected_style}</div>
            </div>
            
            <div className="gallery-card-content">
              <div className="color-palette">
                {outfit.primary_colors?.map((color, idx) => (
                  <span 
                    key={idx} 
                    className="color-swatch" 
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
              
              <button 
                className="expand-btn" 
                onClick={(e) => { e.stopPropagation(); toggleExpand(outfit.id); }}
              >
                <span>AI Önerileri ({outfit.recommendations?.length || 0})</span>
                {expandedId === outfit.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {expandedId === outfit.id && outfit.recommendations && (
                <div className="gallery-recommendations">
                  {outfit.recommendations.map((rec) => (
                    <div key={rec.id} className="gallery-rec-item">
                      <span className="rec-type-mini">{rec.item_type}</span>
                      <strong>{rec.item_name}</strong>
                      <p>{rec.reason}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedOutfit && (
        <div className="modal-overlay" onClick={() => setSelectedOutfit(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedOutfit(null)}>
              <X size={24} />
            </button>
            <div className="modal-body">
              <div className="modal-image-col">
                <img src={selectedOutfit.image_url} alt="Kombin Detay" className="modal-image" />
              </div>
              <div className="modal-info-col">
                <div className="modal-header">
                  <h3>Kombin Analizi</h3>
                  <span className="gallery-style-badge static-badge">{selectedOutfit.detected_style}</span>
                </div>
                
                <div className="modal-section">
                  <h4>Baskın Renkler</h4>
                  <div className="color-palette modal-palette">
                    {selectedOutfit.primary_colors?.map((color, idx) => (
                      <div key={idx} className="color-swatch-wrapper">
                        <span className="color-swatch" style={{ backgroundColor: color }} />
                        <span className="color-hex">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h4>Yapay Zeka Önerileri</h4>
                  <div className="gallery-recommendations modal-recommendations">
                    {selectedOutfit.recommendations?.map((rec) => (
                      <div key={rec.id} className="gallery-rec-item">
                        <span className="rec-type-mini">{rec.item_type}</span>
                        <strong>{rec.item_name}</strong>
                        <p>{rec.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
