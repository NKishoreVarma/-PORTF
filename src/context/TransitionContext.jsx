import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PORTFOLIO } from '../data/portfolioData';

const TransitionContext = createContext(null);

function getPageNameFromPath(pathname) {
  const path = (pathname || '').toLowerCase();
  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').replace(/\/$/, '');
    const match = PORTFOLIO.projects.find((p) => p.slug === slug);
    return match ? match.title : 'Case Study';
  }
  if (path.includes('work')) return 'Work';
  if (path.includes('about')) return 'About';
  if (path.includes('contact')) return 'Contact';
  return 'Home';
}

function updateRouteMeta(pathname) {
  const path = (pathname || '').toLowerCase();
  let meta = PORTFOLIO.seo.home;

  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').replace(/\/$/, '');
    const project = PORTFOLIO.projects.find((p) => p.slug === slug);
    if (project) {
      meta = {
        title: `${project.title} Case Study — ${PORTFOLIO.profile.name}`,
        description: project.description,
        canonical: `${PORTFOLIO.profile.domain}/work/${project.slug}`,
      };
    } else {
      meta = PORTFOLIO.seo.work;
    }
  } else if (path.includes('work')) {
    meta = PORTFOLIO.seo.work;
  } else if (path.includes('about')) {
    meta = PORTFOLIO.seo.about;
  } else if (path.includes('contact')) {
    meta = PORTFOLIO.seo.contact;
  }

  document.title = meta.title;

  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) descTag.setAttribute('content', meta.description);

  const canonicalTag = document.querySelector('link[rel="canonical"]');
  if (canonicalTag && meta.canonical) canonicalTag.setAttribute('href', meta.canonical);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', meta.description);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl && meta.canonical) ogUrl.setAttribute('content', meta.canonical);
}

export function TransitionProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isTransitioningRef = useRef(false);
  const initialLoadHandledRef = useRef(false);

  const collapseLoaderInU = useCallback(() => {
    return new Promise((resolve) => {
      const loader = document.querySelector('.loading-container');
      const loaderScreen = document.querySelector('.loading-screen');
      if (!loader || !loaderScreen) {
        document.body.classList.remove('is-loading');
        document.body.classList.add('hero-reveal');
        return resolve();
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        loader.style.display = 'none';
        loader.style.pointerEvents = 'none';
        document.body.classList.remove('is-loading');
        document.body.classList.add('hero-reveal');
        return resolve();
      }

      const duration = 740;
      const screenHeight = loaderScreen.offsetHeight || window.innerHeight;
      const screenWidth = loaderScreen.offsetWidth || window.innerWidth;
      const depth = Math.min(screenWidth * 0.3, screenHeight * 0.4);
      const samples = 28;
      let startTime = null;

      const heroScaleEl = document.querySelector('.home-header .hero-scale');
      const activeWord = loader.querySelector('.loading-word.active');

      const step = (now) => {
        if (startTime === null) startTime = now;
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const curveFactor = Math.sin(t * Math.PI);
        const currentDepth = depth * (0.35 + 0.65 * curveFactor);
        const edge = screenHeight + currentDepth - eased * (screenHeight + currentDepth * 2.7);

        const points = [];
        for (let i = 0; i <= samples; i++) {
          const x = i / samples;
          const y = edge + currentDepth * 4 * x * (1 - x);
          points.push(`${(x * 100).toFixed(2)}% ${y.toFixed(1)}px`);
        }
        points.push('100% 0%', '0% 0%');
        loaderScreen.style.clipPath = `polygon(${points.join(', ')})`;

        if (activeWord && t > 0.08) {
          activeWord.style.opacity = Math.max(0, 1 - (t - 0.08) * 3.5).toFixed(3);
        }

        if (heroScaleEl) {
          const liftY = (1 - eased) * 110;
          const scaleVal = 0.91 + eased * 0.09;
          heroScaleEl.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scaleVal.toFixed(4)})`;
        }

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          if (heroScaleEl) heroScaleEl.style.transform = '';
          loaderScreen.style.clipPath = '';
          loader.style.display = 'none';
          loader.style.pointerEvents = 'none';
          document.body.classList.remove('is-loading');
          document.body.classList.add('hero-reveal');
          if (activeWord) {
            activeWord.classList.remove('active');
            activeWord.style.opacity = '0';
          }
          resolve();
        }
      };

      requestAnimationFrame(step);
    });
  }, []);

  const coverScreenInU = useCallback((pageName) => {
    return new Promise((resolve) => {
      const loader = document.querySelector('.loading-container');
      const loaderScreen = document.querySelector('.loading-screen');
      if (!loader || !loaderScreen) return resolve();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return resolve();
      }

      loader.style.display = 'block';
      loader.style.pointerEvents = 'all';
      document.body.classList.add('is-loading');

      const allWords = loader.querySelectorAll('.loading-word');
      let targetWord = null;
      allWords.forEach((word) => {
        word.classList.remove('active');
        word.style.opacity = '0';
        if (!word.dataset.greeting && word.textContent.trim().toLowerCase() === pageName.toLowerCase()) {
          targetWord = word;
        }
      });

      if (!targetWord) {
        const dynamicWord = loader.querySelector('.loading-word[data-dynamic="true"]');
        if (dynamicWord) {
          const textNode = dynamicWord.querySelector('.loading-word-label');
          if (textNode) textNode.textContent = pageName;
          targetWord = dynamicWord;
        }
      }

      if (targetWord) {
        targetWord.classList.add('active');
      }

      const duration = 540;
      const screenHeight = loaderScreen.offsetHeight || window.innerHeight;
      const screenWidth = loaderScreen.offsetWidth || window.innerWidth;
      const depth = Math.min(screenWidth * 0.3, screenHeight * 0.4);
      const samples = 28;
      let startTime = null;

      const step = (now) => {
        if (startTime === null) startTime = now;
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const curveFactor = Math.sin(t * Math.PI);
        const currentDepth = depth * (0.35 + 0.65 * curveFactor);
        const edge = screenHeight + currentDepth - eased * (screenHeight + currentDepth * 2.7);

        const points = [];
        for (let i = 0; i <= samples; i++) {
          const x = i / samples;
          const y = edge - currentDepth * 4 * x * (1 - x);
          points.push(`${(x * 100).toFixed(2)}% ${y.toFixed(1)}px`);
        }
        points.push('100% 100%', '0% 100%');
        loaderScreen.style.clipPath = `polygon(${points.join(', ')})`;

        if (targetWord) {
          targetWord.style.opacity = t < 0.2 ? '0' : Math.min(1, (t - 0.2) / 0.45).toFixed(3);
        }

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          loaderScreen.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
          if (targetWord) targetWord.style.opacity = '1';
          resolve();
        }
      };

      requestAnimationFrame(step);
    });
  }, []);

  const runWelcomeSequence = useCallback(() => {
    const loader = document.querySelector('.loading-container');
    const loaderScreen = document.querySelector('.loading-screen');
    if (!loader || !loaderScreen) {
      document.body.classList.add('hero-reveal');
      return Promise.resolve();
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      loader.style.display = 'none';
      document.body.classList.add('hero-reveal');
      return Promise.resolve();
    }

    loader.style.display = 'block';
    loader.style.pointerEvents = 'all';
    loaderScreen.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    document.body.classList.add('is-loading');

    const greetingWords = Array.from(loader.querySelectorAll('.loading-word[data-greeting="true"]'));
    let chain = Promise.resolve();

    greetingWords.forEach((word, index) => {
      const isLast = index === greetingWords.length - 1;
      chain = chain.then(
        () =>
          new Promise((resolve) => {
            word.classList.add('active');
            word.style.transition = 'opacity 0.1s ease';
            word.style.opacity = '1';

            setTimeout(() => {
              if (isLast) {
                resolve();
              } else {
                word.style.opacity = '0';
                setTimeout(() => {
                  word.classList.remove('active');
                  resolve();
                }, 40);
              }
            }, isLast ? 240 : 105);
          })
      );
    });

    return chain.then(() => {
      document.body.classList.add('hero-reveal');
      return collapseLoaderInU();
    });
  }, [collapseLoaderInU]);

  useEffect(() => {
    updateRouteMeta(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (initialLoadHandledRef.current) return;
    initialLoadHandledRef.current = true;

    const isHome = location.pathname === '/' || location.pathname === '/index.html';
    if (isHome) {
      runWelcomeSequence();
    } else {
      document.body.classList.add('hero-reveal');
      collapseLoaderInU();
    }
  }, [location.pathname, runWelcomeSequence, collapseLoaderInU]);

  const navigateTo = useCallback(
    (to, pageName) => {
      if (location.pathname === to || isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      const label = pageName || getPageNameFromPath(to);

      coverScreenInU(label).then(() => {
        navigate(to);
        window.scrollTo(0, 0);
        setTimeout(() => {
          collapseLoaderInU().then(() => {
            isTransitioningRef.current = false;
          });
        }, 60);
      });
    },
    [location.pathname, navigate, coverScreenInU, collapseLoaderInU]
  );

  return (
    <TransitionContext.Provider value={{ navigateTo }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  return useContext(TransitionContext);
}
