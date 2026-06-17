import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Contact } from './pages/Contact';
import { EnquireModal } from './components/EnquireModal';

// Helper component that resets page coordinate scroll on history navigation changes
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white overflow-x-hidden select-none">
          {/* Header element shared across all screens */}
          <Header />

          {/* Core render routes */}
          <div className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>

          {/* Footer element shared across all screens */}
          <Footer />

          {/* Mobile bottom CTA action utility bar */}
          <MobileStickyBar />

          {/* Global Enquire Modal Popup form */}
          <EnquireModal />
        </div>
      </Router>
    </AppProvider>
  );
}
