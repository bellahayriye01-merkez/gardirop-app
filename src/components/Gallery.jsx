import React, { useState, useEffect } from 'react';
import { fetchUserGardrobe, saveCombination, fetchCombinations, deleteOutfit, toggleFavorite } from '../services/databaseService';
import { Shirt, Plus, X, Save, Layers, List, Wand2, Sparkles, Trash2, Heart, Sun, Snowflake, Leaf, CloudRain, Infinity } from 'lucide-react';

const Gallery = () => {
  const [view, setView] = useState('builder'); // 'builder' or 'saved'
  const [items, setItems] = useState([]);
  const [savedCombinations, setSavedCombinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Hepsi');
  
  // Builder State
  const [selectedItems, setSelectedItems] = useState([]);
  const [tags, setTags] = useState([]);
  const [season, setSeason] = useState('Dört Mevsim');
  const [isMagicSuggestion, setIsMagicSuggestion] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // id of item to delete

  const categories = ['Üst Giyim', 'Alt Giyim', 'Ayakkabı', 'Aksesuar', 'Diğer'];
  const tagOptions = ['Gündelik', 'Şık', 'Spor', 'Ofis', 'Gece'];
  const seasonFilters = [
    { name: 'Hepsi', icon: <Infinity size={20} />, label: 'Tümü' },
    { name: 'İlkbahar/Yaz', icon: <Sun size={20} />, label: 'Yazlık' },
    { name: 'Sonbahar/Kış', icon: <Snowflake size={20} />, label: 'Kışlık' },
    { name: 'Dört Mevsim', icon: <CloudRain size={20} />, label: 'Her Zaman' }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [wardrobeData, combinationsData] = await Promise.all([
      fetchUserGardrobe(),
      fetchCombinations()
    ]);
    setItems(wardrobeData || []);
    setSavedCombinations(combinationsData || []);
    setLoading(false);
  };

  const toggleItem = (item) => {
    setIsMagicSuggestion(false);
    if (selectedItems.find(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleDelete = async (id) => {
    const success = await deleteOutfit(id);
    if (success) {
      setDeleteConfirm(null);
      loadData();
      setSelectedItems(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleFavorite = async (e, item) => {
    e.stopPropagation();
    const success = await toggleFavorite(item.id, item.is_favorite);
    if (success) {
      loadData();
    }
  };

  const toggleTag = (tag) => {
    if (tags.includes(tag)) {
      setTags(tags.filter(t => t !== tag));
    } else {
      setTags([...tags, tag]);
    }
  };

  const handleMagicWizard = () => {
    const tops = items.filter(i => i.category === 'Üst Giyim');
    const bottoms = items.filter(i => i.category === 'Alt Giyim');
    const shoes = items.filter(i => i.category === 'Ayakkabı');

    if (tops.length === 0 || bottoms.length === 0 || shoes.length === 0) {
      alert('Sihirbaz için her kategoriden (Üst, Alt, Ayakkabı) en az bir ürün yüklemelisiniz!');
      return;
    }

    const randomTop = tops[Math.floor(Math.random() * tops.length)];
    const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
    const randomShoe = shoes[Math.floor(Math.random() * shoes.length)];

    const wizardSelection = [randomTop, randomBottom, randomShoe];
    setSelectedItems(wizardSelection);

    const seasons = wizardSelection.map(i => i.season || 'Dört Mevsim');
    const uniqueSeasons = [...new Set(seasons.filter(s => s !== 'Dört Mevsim'))];
    
    if (uniqueSeasons.length <= 1) {
      setIsMagicSuggestion(true);
      if (uniqueSeasons.length === 1) setSeason(uniqueSeasons[0]);
    } else {
      setIsMagicSuggestion(false);
    }
  };

  const handleSave = async () => {
    if (selectedItems.length === 0) return;
    
    const combinationData = {
      items: selectedItems.map(i => i.id),
      tags: isMagicSuggestion ? [...new Set([...tags, 'Günün Önerisi'])] : tags,
      season
    };

    const result = await saveCombination(combinationData);
    if (result) {
      alert('Kombin başarıyla kaydedildi!');
      setSelectedItems([]);
      setTags([]);
      setIsMagicSuggestion(false);
      loadData();
      setView('saved');
    }
  };

  // Filtering Logic
  const filteredItems = items.filter(item => {
    if (activeFilter === 'Hepsi') return true;
    return item.season === activeFilter;
  });

  if (loading) {
    return (
      <div className="gallery-loading">
        <div className="spinner"></div>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="gallery-container page-fade-in">
      {/* Deletion Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay page-fade-in" style={{ zIndex: 1000 }}>
          <div className="modal-content" style={{ maxWidth: '400px', textAlign: 'center', padding: '32px' }}>
            <div style={{ color: '#FF4757', marginBottom: '16px' }}><Trash2 size={48} /></div>
            <h3 style={{ marginBottom: '12px', fontWeight: 700 }}>Emin misiniz?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Bu kıyafet gardırobunuzdan kalıcı olarak silinecektir.</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-secondary" style={{ flex: 1, border: '1px solid var(--border)' }} onClick={() => setDeleteConfirm(null)}>İptal</button>
              <button className="btn-primary" style={{ flex: 1, background: '#FF4757', boxShadow: '0 4px 14px rgba(255, 71, 87, 0.4)' }} onClick={() => handleDelete(deleteConfirm)}>Sil</button>
            </div>
          </div>
        </div>
      )}

      <div className="view-toggle" style={{ display: 'flex', gap: '16px', marginBottom: '24px', justifyContent: 'center' }}>
        <button 
          className={`btn-primary ${view === 'builder' ? '' : 'btn-secondary'}`}
          style={view !== 'builder' ? { background: 'white', color: 'var(--text-main)', boxShadow: 'none', border: '1px solid var(--border)' } : {}}
          onClick={() => setView('builder')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Kombin Oluştur
          </div>
        </button>
        <button 
          className={`btn-primary ${view === 'saved' ? '' : 'btn-secondary'}`}
          style={view !== 'saved' ? { background: 'white', color: 'var(--text-main)', boxShadow: 'none', border: '1px solid var(--border)' } : {}}
          onClick={() => setView('saved')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <List size={18} /> Kayıtlı Kombinler
          </div>
        </button>
      </div>

      {/* Seasonal Filter Bar */}
      <div className="seasonal-filter-bar" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px' }}>
        {seasonFilters.map(filter => (
          <button 
            key={filter.name}
            className={`filter-icon-btn ${activeFilter === filter.name ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.name)}
            title={filter.label}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              border: '1px solid var(--border)',
              background: activeFilter === filter.name ? 'var(--accent)' : 'white',
              color: activeFilter === filter.name ? 'white' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: activeFilter === filter.name ? 'var(--shadow-float)' : 'var(--shadow-soft)'
            }}
          >
            {filter.icon}
          </button>
        ))}
      </div>

      {view === 'builder' ? (
        <div className="builder-layout page-fade-in">
          <aside className="builder-sidebar">
            <h4 style={{ marginBottom: '16px', fontWeight: 700 }}>Gardırobum</h4>
            {categories.map(cat => {
              const categoryItems = filteredItems.filter(i => i.category === cat || (!i.category && cat === 'Diğer'));
              if (categoryItems.length === 0) return null;
              
              return (
                <div key={cat} className="sidebar-section page-fade-in" key={`${cat}-${activeFilter}`}>
                  <h4>{cat}</h4>
                  <div className="sidebar-items">
                    {categoryItems.map(item => (
                      <div 
                        key={item.id} 
                        className={`sidebar-item-card ${selectedItems.find(si => si.id === item.id) ? 'selected' : ''} page-fade-in`}
                        onClick={() => toggleItem(item)}
                      >
                        <img src={item.image_url} alt={cat} />
                        
                        <div className="card-actions">
                          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <button 
                              className={`action-btn favorite ${item.is_favorite ? 'active' : ''}`} 
                              onClick={(e) => handleFavorite(e, item)}
                            >
                              <Heart size={16} fill={item.is_favorite ? 'currentColor' : 'none'} />
                            </button>
                            <button 
                              className="action-btn delete" 
                              onClick={(e) => { e.stopPropagation(); setDeleteConfirm(item.id); }}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>

                        <div className="item-season-badge" style={{ position: 'absolute', bottom: '4px', right: '4px', fontSize: '10px', background: 'rgba(255,255,255,0.8)', padding: '2px 4px', borderRadius: '4px' }}>
                          {item.season?.substring(0,1) || 'D'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </aside>

          <main className="builder-stage">
            {isMagicSuggestion && (
              <div className="magic-badge page-fade-in" style={{ position: 'absolute', top: '20px', background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: 'white', padding: '8px 16px', borderRadius: 'var(--radius-full)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(255, 165, 0, 0.3)', zIndex: 5 }}>
                <Sparkles size={18} /> Günün Önerisi!
              </div>
            )}

            {selectedItems.length > 0 ? (
              <div className="stage-items">
                {selectedItems.map(item => (
                  <div key={item.id} className="stage-item">
                    <img src={item.image_url} alt="Kombin Parçası" />
                    <button className="remove-item" onClick={() => toggleItem(item)}>
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-stage" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Layers size={64} style={{ marginBottom: '20px', opacity: 0.15 }} />
                <p style={{ fontWeight: 500 }}>Parçaları seçin veya sihirbazı kullanın.</p>
              </div>
            )}

            <button 
              className="btn-primary" 
              onClick={handleMagicWizard}
              style={{ position: 'absolute', bottom: '20px', background: 'linear-gradient(135deg, #6366F1, #A855F7)', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Wand2 size={18} /> Stil Sihirbazı
            </button>
          </main>

          <aside className="builder-controls">
            <div className="control-panel" style={{ border: 'none', boxShadow: 'none', padding: 0 }}>
              <h4 style={{ marginBottom: '24px', fontWeight: 700 }}>Kombin Detayları</h4>
              
              <div className="control-section" style={{ marginBottom: '32px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>Stil Etiketleri</label>
                <div className="tag-group">
                  {tagOptions.map(tag => (
                    <button 
                      key={tag} 
                      className={`tag-btn ${tags.includes(tag) ? 'active' : ''}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                  {isMagicSuggestion && <span className="tag-btn active" style={{ background: '#FFA500', borderColor: '#FFA500' }}>Günün Önerisi</span>}
                </div>
              </div>

              <div className="control-section" style={{ marginBottom: '32px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>Mevsim Tercihi</label>
                <select className="season-select" value={season} onChange={(e) => setSeason(e.target.value)}>
                  <option>Dört Mevsim</option>
                  <option>İlkbahar / Yaz</option>
                  <option>Sonbahar / Kış</option>
                  <option>Sadece Yaz</option>
                  <option>Sadece Kış</option>
                </select>
              </div>

              <button 
                className="btn-primary" 
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', height: '54px' }}
                onClick={handleSave}
                disabled={selectedItems.length === 0}
              >
                <Save size={20} /> Kombini Gardıroba Kaydet
              </button>
            </div>
          </aside>
        </div>
      ) : (
        <div className="saved-combinations page-fade-in">
          {savedCombinations.length > 0 ? (
            <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {savedCombinations.map(comb => (
                <div key={comb.id} className="gallery-card" style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)', border: '1px solid var(--border)' }}>
                  <div className="combination-preview" style={{ display: 'flex', gap: '8px', padding: '16px', background: '#fcfcfc', borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
                    {comb.items.map(itemId => {
                      const item = items.find(i => i.id === itemId);
                      return item ? (
                        <img key={itemId} src={item.image_url} style={{ height: '140px', width: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }} alt="Item" />
                      ) : null;
                    })}
                  </div>
                  <div className="gallery-card-content" style={{ padding: '20px' }}>
                    <div className="tag-group" style={{ marginBottom: '12px' }}>
                      {comb.tags?.map(tag => (
                        <span key={tag} className="tag-btn active" style={{ fontSize: '0.75rem', padding: '4px 10px', height: 'auto', cursor: 'default', background: tag === 'Günün Önerisi' ? '#FFA500' : 'var(--accent)', borderColor: tag === 'Günün Önerisi' ? '#FFA500' : 'var(--accent)' }}>{tag}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{comb.season}</p>
                      <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{new Date(comb.created_at).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="gallery-empty" style={{ padding: '80px 0', textAlign: 'center' }}>
              <Shirt size={64} style={{ marginBottom: '24px', opacity: 0.1 }} />
              <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>Henüz Kombin Kaydetmediniz</h3>
              <p style={{ color: 'var(--text-muted)' }}>Kombin oluşturucuya giderek ilk setinizi hazırlayın.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Gallery;
