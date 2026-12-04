import React from 'react';
import { useLocation } from 'react-router-dom';
import { PORTFOLIO } from '../data/portfolioData';
import { useTransition } from '../context/TransitionContext';

export default function Navbar({ isMenuOpen, onToggleMenu, hamburgerRef }) {
  const { navigateTo } = useTransition();
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  const isDarkHeader = path === '/' || path === '/index.html' || path.includes('contact');

  return (
    <>
      <div className={`btn-hamburger ${isMenuOpen ? 'active' : ''}`}>
        <button
          ref={hamburgerRef}
          type="button"
          className="btn-click magnetic"
          data-strength="25"
          data-strength-text="15"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="site-drawer"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="btn-text">
            <span className="btn-bars" aria-hidden="true" />
          </span>
        </button>
      </div>

      <nav
        aria-label="Primary"
        className={`nav-bar ${isDarkHeader ? 'theme-dark' : ''}`}
      >
        <div className="btn btn-link btn-left-top">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/', 'Home');
            }}
            className="btn-click magnetic"
            data-strength="18"
            data-strength-text="8"
            aria-label={`${PORTFOLIO.profile.name} — Home`}
          >
            <span className="btn-text">
              <span className="credit-mark" aria-hidden="true">©</span>
              <span className="credit-name-wrap">
                <span className="code-by">{PORTFOLIO.profile.creditPrefix}</span>
                <span className="author-first">{PORTFOLIO.profile.firstName}</span>
                <span className="author-last"> {PORTFOLIO.profile.lastName}</span>
              </span>
            </span>
          </a>
        </div>

        <ul className="links-wrap">
          {PORTFOLIO.navLinks.map((item) => {
            const isActive = path.includes(item.path.slice(1));
            return (
              <li
                key={item.path}
                className={`btn btn-link nav-desktop-link ${isActive ? 'active' : ''}`}
              >
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.path, item.pageName);
                  }}
                  className="btn-click magnetic"
                  data-strength="18"
                  data-strength-text="8"
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="btn-text">
                    <span className="btn-text-inner">{item.label}</span>
                  </span>
                </a>
              </li>
            );
          })}

          <li className="btn btn-link nav-mobile-trigger">
            <button
              type="button"
              className="btn-click magnetic"
              data-strength="18"
              data-strength-text="8"
              onClick={onToggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="site-drawer"
            >
              <span className="btn-text">
                <span className="btn-text-inner">Menu</span>
              </span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
