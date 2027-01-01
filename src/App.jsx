import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Demo } from './pages/Demo';
import { Privacy } from './pages/Privacy';
import { Pricing } from './pages/Pricing';
import { Businesses } from './pages/Businesses';
import { PendingReview } from './pages/PendingReview';
import { PreviewOptionB } from './pages/PreviewOptionB';
import { PreviewOptionAC } from './pages/PreviewOptionAC';
import { PreviewHeroOptions } from './pages/PreviewHeroOptions';
import { PreviewOfflineOptions } from './pages/PreviewOfflineOptions';
import { PreviewTreeOptions } from './pages/PreviewTreeOptions';
import { PreviewSetupOptions } from './pages/PreviewSetupOptions';
import { PreviewMenuOptions } from './pages/PreviewMenuOptions';
import { PreviewFeaturesStory } from './pages/PreviewFeaturesStory';
import { PreviewBusinessOptions } from './pages/PreviewBusinessOptions';
import { PreviewHybridDesigns } from './pages/PreviewHybridDesigns';
import { PreviewOneApp } from './pages/PreviewOneApp';
import { PreviewWhoItsFor } from './pages/PreviewWhoItsFor';
import { PreviewWhoItsForV2 } from './pages/PreviewWhoItsForV2';
import { StandaloneWhoItsForDemo } from './pages/StandaloneWhoItsForDemo';
import { StandaloneOneAppDemo } from './pages/StandaloneOneAppDemo';
import { StandaloneBriefDemo } from './pages/StandaloneBriefDemo';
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
      <AppShell />
    </BrowserRouter>
  );
}

function AppShell() {
  const { pathname, search, hash } = useLocation();
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return <Navigate to={`${pathname.replace(/\/+$/, '')}${search}${hash}`} replace />;
  }
  if (pathname === '/demo-who-its-for') {
    return <StandaloneWhoItsForDemo />;
  }
  if (pathname === '/demo-one-app') {
    return <StandaloneOneAppDemo />;
  }
  if (pathname === '/demo-brief') {
    return <StandaloneBriefDemo />;
  }

  return (
    <div className="app-shell">
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/restaurants" element={<Navigate to="/businesses?type=restaurants" replace />} />
          <Route path="/cafes" element={<Navigate to="/businesses?type=cafes" replace />} />
          <Route path="/qsr" element={<Navigate to="/businesses?type=qsr" replace />} />
          <Route path="/tiffin" element={<Navigate to="/businesses?type=tiffin" replace />} />
          <Route path="/multi-branch" element={<Navigate to="/businesses?type=multi-branch" replace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/preview-option-b" element={<PreviewOptionB />} />
          <Route path="/preview-option-ac" element={<PreviewOptionAC />} />
          <Route path="/preview-hero-options" element={<PreviewHeroOptions />} />
          <Route path="/preview-offline-options" element={<PreviewOfflineOptions />} />
          <Route path="/preview-tree-options" element={<PreviewTreeOptions />} />
          <Route path="/preview-setup-options" element={<PreviewSetupOptions />} />
          <Route path="/preview-menu-options" element={<PreviewMenuOptions />} />
          <Route path="/preview-features-story" element={<PreviewFeaturesStory />} />
          <Route path="/preview-business-options" element={<PreviewBusinessOptions />} />
          <Route path="/preview-hybrid-designs" element={<PreviewHybridDesigns />} />
          <Route path="/preview-oneapp" element={<PreviewOneApp />} />
          <Route path="/preview-who-its-for" element={<PreviewWhoItsFor />} />
          <Route path="/preview-who-its-for-v2" element={<PreviewWhoItsForV2 />} />
          <Route path="*" element={<PendingReview title="Page Not Found" />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
