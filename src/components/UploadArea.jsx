import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

const UploadArea = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      if (onImageUpload) {
        onImageUpload(file, url);
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (urlInput && urlInput.trim() !== '') {
      setPreviewUrl(urlInput);
      if (onImageUpload) {
        onImageUpload(null, urlInput);
      }
    }
  };

  const handleAreaClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="upload-container">
      <div 
        className={`upload-zone ${isDragging ? 'dragging' : ''} ${previewUrl ? 'has-image' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          style={{ display: 'none' }} 
        />
        
        {previewUrl ? (
          <div className="preview-container">
            <img src={previewUrl} alt="Yüklenen Kıyafet" className="preview-image" />
            <div className="preview-overlay">
              <p>Değiştirmek için tıklayın</p>
            </div>
          </div>
        ) : (
          <div className="upload-placeholder">
            <div className="icon-wrapper">
              <UploadCloud size={48} className="upload-icon" />
            </div>
            <h3>Fotoğraf Yükle veya Sürükle</h3>
            <p>Günlük (Casual) tarzınızı analiz etmek için bir kıyafet fotoğrafı ekleyin veya bir link yapıştırın.</p>
            <button className="btn-primary" onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}>Fotoğraf Seç</button>
            <div className="url-input-container" onClick={(e) => e.stopPropagation()}>
              <input 
                type="url" 
                placeholder="https://ornek.com/fotograf.jpg" 
                className="url-input"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
              />
              <button className="btn-secondary" onClick={handleUrlSubmit}>Ekle</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadArea;
