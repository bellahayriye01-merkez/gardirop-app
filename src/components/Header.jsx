import React from 'react';
import { Shirt } from 'lucide-react';

const Header = ({ activeTab = 'stil', setActiveTab }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <Shirt className="logo-icon" size={28} />
          <h1 className="logo-text">Bugün Ne Giysem?</h1>
        </div>
        <nav className="nav-menu">
          <a 
            href="#" 
            className={`nav-link ${activeTab === 'stil' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); if (setActiveTab) setActiveTab('stil'); }}
          >
            Stil Danışmanı
          </a>
          <a 
            href="#" 
            className={`nav-link ${activeTab === 'galeri' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); if (setActiveTab) setActiveTab('galeri'); }}
          >
            Kombinlerim
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
