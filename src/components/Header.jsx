import React from 'react';
import { Shirt } from 'lucide-react';

const Header = ({ activeTab = 'stil', setActiveTab }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section" onClick={() => setActiveTab('stil')} style={{ cursor: 'pointer' }}>
          <Shirt className="logo-icon" size={32} />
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
            className={`nav-link ${activeTab === 'kombinler' ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); if (setActiveTab) setActiveTab('kombinler'); }}
          >
            Kombinlerim
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
