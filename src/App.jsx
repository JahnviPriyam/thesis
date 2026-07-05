import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DashboardSection from './components/DashboardSection';
import NotFoundPage from './components/NotFoundPage';

// Simple client-side 404 — checks if path isn't root
const is404 = window.location.pathname !== '/' && window.location.pathname !== '/index.html';

export default function App() {
  if (is404) return <NotFoundPage />;

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <HeroSection />
        <DashboardSection />
      </main>
    </>
  );
}
