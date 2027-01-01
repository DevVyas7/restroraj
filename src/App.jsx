import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/shared/Header';
import { Footer } from './components/shared/Footer';
import { BackToTop } from './components/shared/BackToTop';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Demo } from './pages/Demo';
import { Privacy } from './pages/Privacy';
import { Pricing } from './pages/Pricing';
import { Businesses } from './pages/Businesses';
import { PendingReview } from './pages/PendingReview';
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
          <Route path="*" element={<PendingReview title="Page Not Found" />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
