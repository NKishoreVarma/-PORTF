import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { PORTFOLIO } from '../data/portfolioData';
import { useTransition } from '../context/TransitionContext';

export default function DrawerMenu({ isOpen, onClose, returnFocusRef }) {
  const location = useLocation();
  const { navigateTo } = useTransition();
  const closeBtnRef = useRef(null);
  const path = location.pathname.toLowerCase();

  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  const handleRouteClick = (e, to, label) => {
    e.preventDefault();
    onClose();
    navigateTo(to, label);
  };

  const routes = [
    { label: 'Home', path: '/', pageName: 'Home', active: path === '/' || path === '/index.html' },
    ...PORTFOLIO.navLinks.map((item) => ({
      ...item,
      active: path.includes(item.path.slice(1)),
    })),
  ];

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        id="site-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
        inert={!isOpen ? '' : undefined}
        className="drawer-panel theme-dark"
      >
        <div className="drawer-curve-wrap" aria-hidden="true">
          <div className="drawer-curve" />
        </div>

        <div className="drawer-inner">
          <div>
            <div className="drawer-header-row">
              <span className="eyebrow" style={{ marginBottom: 0 }}>Navigation</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="drawer-close-btn"
                onClick={() => {
                  onClose();
                  returnFocusRef?.current?.focus();
                }}
              >
                Close
              </button>
            </div>
            <div className="stripe" />

            <nav aria-label="Drawer">
              <ul className="drawer-nav-list">
                {routes.map((route) => (
                  <li key={route.path} className="drawer-nav-item">
                    <a
                      href={route.path}
                      onClick={(e) => handleRouteClick(e, route.path, route.pageName)}
                      className={`drawer-nav-link ${route.active ? 'active' : ''}`}
                      aria-current={route.active ? 'page' : undefined}
                    >
                      <span>{route.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <div className="stripe" style={{ marginBottom: '1.5rem' }} />
            <span className="eyebrow">Socials</span>
            <ul className="drawer-socials-list">
              {PORTFOLIO.socials.map((social) => (
                <li key={social.label} className="btn btn-link btn-link-external">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-click magnetic"
                  >
                    <span className="btn-text">
                      <span className="btn-text-inner">{social.label}</span>
                    </span>
                  </a>
                </li>
              ))}
              {PORTFOLIO.profile.email && (
                <li className="btn btn-link btn-link-external">
                  <a href={`mailto:${PORTFOLIO.profile.email}`} className="btn-click magnetic">
                    <span className="btn-text">
                      <span className="btn-text-inner">Email</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
}
