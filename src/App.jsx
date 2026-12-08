import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { usePortfolioEffects } from './hooks/usePortfolioEffects';
import Navbar from './components/Navbar';
import DrawerMenu from './components/DrawerMenu';
import PageLoader from './components/PageLoader';
import CosmicCursor from './components/CosmicCursor';
import SpaceBackdrop from './components/SpaceBackdrop';
import Footer from './components/Footer';

import Home from './pages/Home';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  useSmoothScroll();
  usePortfolioEffects();

  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hamburgerRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle('nav-active', isMenuOpen);
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const path = location.pathname.toLowerCase();
  const isContactPage = path.includes('contact');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <CosmicCursor />
      <PageLoader />
      <SpaceBackdrop />

      <div className="main-shell">
        <DrawerMenu
          isOpen={isMenuOpen}
          onClose={closeMenu}
          returnFocusRef={hamburgerRef}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className={`main-wrap ${isContactPage ? 'is-dark-route' : ''}`}
          inert={isMenuOpen ? '' : undefined}
        >
          <Navbar
            isMenuOpen={isMenuOpen}
            onToggleMenu={toggleMenu}
            hamburgerRef={hamburgerRef}
          />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {!isContactPage && <Footer />}
      </div>
    </>
  );
}
