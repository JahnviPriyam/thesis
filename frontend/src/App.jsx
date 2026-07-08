import { useState, useEffect } from 'react';
import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DashboardSection from './components/DashboardSection';
import WatchlistSection from './components/WatchlistSection';
import MarketsSection from './components/MarketsSection';
import HowItWorksSection from './components/HowItWorksSection';
import NotFoundPage from './components/NotFoundPage';

const is404 = window.location.pathname !== '/' && window.location.pathname !== '/index.html';

function BackgroundCanvas() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
    }}>
      <div className="aurora-bg" />
      <div className="grid-bg" />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Research');
  const [researchData, setResearchData] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.removeItem('theme');
  }, []);

  if (is404) return <NotFoundPage />;

  return (
    <>
      <BackgroundCanvas />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} />
      <main>
        <div style={{ display: activeTab === 'Research' ? 'block' : 'none' }}>
          <HeroSection onResearchComplete={setResearchData} />
          <DashboardSection data={researchData} />
          {!researchData && <HowItWorksSection />}
        </div>
        {activeTab === 'Watchlist' && <WatchlistSection />}
        {activeTab === 'Markets' && <MarketsSection />}
        {activeTab === 'How it works' && <HowItWorksSection />}
      </main>
    </>
  );
}
