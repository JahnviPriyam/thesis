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
  const [watchlist, setWatchlist] = useState(() => JSON.parse(localStorage.getItem('watchlist') || '[]'));
  const [analyzeTarget, setAnalyzeTarget] = useState(null);

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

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
          <HeroSection onResearchComplete={setResearchData} analyzeTarget={analyzeTarget} onAnalyzeTargetClear={() => setAnalyzeTarget(null)} />
          <DashboardSection data={researchData} watchlist={watchlist} setWatchlist={setWatchlist} />
          {!researchData && <HowItWorksSection />}
        </div>
        {activeTab === 'Watchlist' && <WatchlistSection watchlist={watchlist} researchData={researchData} setWatchlist={setWatchlist} onQuickAnalyze={(ticker) => { setAnalyzeTarget(ticker); setActiveTab('Research'); }} />}
        {activeTab === 'Markets' && <MarketsSection researchData={researchData} />}
        {activeTab === 'How it works' && <HowItWorksSection />}
      </main>
    </>
  );
}
