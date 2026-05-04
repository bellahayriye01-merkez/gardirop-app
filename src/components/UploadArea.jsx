import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

const UploadArea = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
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
        onClick={handleAreaClick}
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
            <p>Günlük (Casual) tarzınızı analiz etmek için bir kıyafet fotoğrafı ekleyin.</p>
            <button className="btn-primary">Fotoğraf Seç</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadArea;
