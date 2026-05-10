import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import Gallery from './components/Gallery';
import Header from './components/Header';

function App() {
  const [activeTab, setActiveTab] = useState('stil');

  return (
    <div className="app-wrapper">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="page-fade-in" key={activeTab}>
        {activeTab === 'stil' ? <LandingPage /> : <Gallery />}
      </main>
    </div>
  );
}

export default App;
