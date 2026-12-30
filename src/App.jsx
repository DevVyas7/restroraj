import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Demo } from './pages/Demo';
import { Privacy } from './pages/Privacy';
import { Pricing } from './pages/Pricing';
import { Download } from './pages/Download';
import { Restaurants } from './pages/Restaurants';
import { Cafes } from './pages/Cafes';
import { QSR } from './pages/QSR';
import { Tiffin } from './pages/Tiffin';
import { MultiBranch } from './pages/MultiBranch';
import { Terms } from './pages/Terms';
import { Refunds } from './pages/Refunds';
import { PendingReview } from './pages/PendingReview';
import { PreviewOptionB } from './pages/PreviewOptionB';
import { PreviewOptionAC } from './pages/PreviewOptionAC';
import { PreviewHeroOptions } from './pages/PreviewHeroOptions';
import { PreviewOfflineOptions } from './pages/PreviewOfflineOptions';
import { PreviewTreeOptions } from './pages/PreviewTreeOptions';
import { PreviewSetupOptions } from './pages/PreviewSetupOptions';
import { PreviewMenuOptions } from './pages/PreviewMenuOptions';
import { PreviewFeaturesStory } from './pages/PreviewFeaturesStory';
import './styles/mobile-side-by-side.css';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };
      if (!scrollToHash()) {
        const timer = window.setTimeout(scrollToHash, 60);
        return () => window.clearTimeout(timer);
      }
      return undefined;
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Header />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/cafes" element={<Cafes />} />
            <Route path="/qsr" element={<QSR />} />
            <Route path="/tiffin" element={<Tiffin />} />
            <Route path="/multi-branch" element={<MultiBranch />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/download" element={<Download />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refunds" element={<Refunds />} />
            <Route path="/preview-option-b" element={<PreviewOptionB />} />
            <Route path="/preview-option-ac" element={<PreviewOptionAC />} />
            <Route path="/preview-hero-options" element={<PreviewHeroOptions />} />
            <Route path="/preview-offline-options" element={<PreviewOfflineOptions />} />
            <Route path="/preview-tree-options" element={<PreviewTreeOptions />} />
            <Route path="/preview-setup-options" element={<PreviewSetupOptions />} />
            <Route path="/preview-menu-options" element={<PreviewMenuOptions />} />
            <Route path="/preview-features-story" element={<PreviewFeaturesStory />} />
            <Route path="*" element={<PendingReview title="Page Not Found" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
