import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { QuickInquiryModal } from './components/layout/QuickInquiryModal';
import { SearchModal } from './components/layout/SearchModal';
import { CookieNotice } from './components/layout/CookieNotice';
import { HomePage } from './pages/HomePage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { DomainLandingPage } from './pages/DomainLandingPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ContactPage } from './pages/ContactPage';
import { InfoGenericPage } from './pages/InfoGenericPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
};

export const App: React.FC = () => (
  <BrowserRouter>
    <ScrollManager />
    <div className="mx-app-shell">
      <Header />
      <main id="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solution/:slug" element={<SolutionDetailPage />} />
          <Route path="/solution/:slug/*" element={<SolutionDetailPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/product/:slug/*" element={<ProductDetailPage />} />
          <Route path="/video-surveillance/*" element={<DomainLandingPage domain="video-surveillance" />} />
          <Route path="/access-control/*" element={<DomainLandingPage domain="access-control" />} />
          <Route path="/time-attendance/*" element={<DomainLandingPage domain="time-attendance" />} />
          <Route path="/telecom/*" element={<DomainLandingPage domain="telecom" />} />
          <Route path="/industry/:slug/*" element={<IndustryDetailPage />} />
          <Route path="/case-studies/:slug/*" element={<CaseStudyDetailPage />} />
          <Route path="/resources/case-studies/*" element={<CaseStudyDetailPage />} />
          <Route path="/contact-us/*" element={<ContactPage />} />
          <Route path="*" element={<InfoGenericPage />} />
        </Routes>
      </main>
      <Footer />
      <QuickInquiryModal />
      <SearchModal />
      <CookieNotice />
    </div>
  </BrowserRouter>
);

export default App;
