import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PORTFOLIO } from '../data/portfolioData';

export function usePortfolioEffects() {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    window.scrollTo(0, 0);

    // 1. Toggle .scrolled on shell wrapper
    const shellEl = document.querySelector('.main-shell');
    const updateScrolled = () => {
      if (shellEl) {
        shellEl.classList.toggle('scrolled', window.scrollY > 60);
      }
    };
    window.addEventListener('scroll', updateScrolled, { passive: true });
    updateScrolled();
    cleanups.push(() => window.removeEventListener('scroll', updateScrolled));

    // 2. Scroll reveal & line-by-line headline reveals
    const revealTargets = document.querySelectorAll('.reveal, .span-lines');
    document.querySelectorAll('.span-lines').forEach((group) => {
      group.querySelectorAll('.span-line-inner').forEach((span, idx) => {
        span.style.transitionDelay = `${idx * 0.11}s`;
      });
    });

    let observer = null;
    if (reduceMotion) {
      revealTargets.forEach((el) => el.classList.add('in-view'));
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      );
      revealTargets.forEach((el) => observer.observe(el));

      const immediateCheck = setTimeout(() => {
        revealTargets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
            el.classList.add('in-view');
          }
        });
      }, 120);
      cleanups.push(() => clearTimeout(immediateCheck));
    } else {
      revealTargets.forEach((el) => el.classList.add('in-view'));
    }

    // 3. Live local time clock
    const timeSpan = document.getElementById('local-time-span');
    if (timeSpan) {
      const updateClock = () => {
        try {
          const formatted = new Intl.DateTimeFormat('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            timeZone: PORTFOLIO.profile.timeZone,
          })
            .format(new Date())
            .toLowerCase();
          timeSpan.textContent = `${formatted} ${PORTFOLIO.profile.timeZoneLabel}`;
        } catch {
          timeSpan.textContent = `${new Date().toLocaleTimeString()} ${PORTFOLIO.profile.timeZoneLabel}`;
        }
      };
      updateClock();
      const clockId = setInterval(updateClock, 15000);
      cleanups.push(() => clearInterval(clockId));
    }

    // 4. Magnetic button interactions (pointer fine devices only)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!reduceMotion && canHover) {
      const buttons = document.querySelectorAll('.btn-click.magnetic');
      buttons.forEach((btn) => {
        const text = btn.querySelector('.btn-text');
        const strength = parseFloat(btn.getAttribute('data-strength')) || 30;
        const strengthText = parseFloat(btn.getAttribute('data-strength-text')) || 15;

        let frame = null;
        let sx = 0;
        let sy = 0;
        let tsx = 0;
        let tsy = 0;
        let tx = 0;
        let ty = 0;
        let ttx = 0;
        let tty = 0;
        let hovering = false;

        const tick = () => {
          sx += (tsx - sx) * 0.2;
          sy += (tsy - sy) * 0.2;
          tx += (ttx - tx) * 0.22;
          ty += (tty - ty) * 0.22;

          btn.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
          if (text) {
            text.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
          }

          if (
            hovering ||
            Math.abs(tsx - sx) > 0.1 ||
            Math.abs(tsy - sy) > 0.1 ||
            Math.abs(ttx - tx) > 0.1 ||
            Math.abs(tty - ty) > 0.1
          ) {
            frame = requestAnimationFrame(tick);
          } else {
            btn.style.transform = '';
            if (text) text.style.transform = '';
            frame = null;
          }
        };

        const start = () => {
          if (frame === null) frame = requestAnimationFrame(tick);
        };

        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          tsx = dx * (strength * 0.45);
          tsy = dy * (strength * 0.45);
          ttx = dx * (strengthText * 0.5);
          tty = dy * (strengthText * 0.5);
          hovering = true;
          start();
        };

        const onLeave = () => {
          hovering = false;
          tsx = 0;
          tsy = 0;
          ttx = 0;
          tty = 0;
          start();
        };

        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
          if (frame) cancelAnimationFrame(frame);
        });
      });
    }

    // 5. Hero name marquee (continuous with scroll direction boost)
    const nameEl = document.querySelector('.home-header .big-name .name-h1');
    if (nameEl && !reduceMotion) {
      let position = 0;
      let direction = -1;
      let speed = 1;
      let boost = 0;
      let lastScrollY = window.scrollY;
      let lastTime = performance.now();
      let marqueeRaf = null;

      const measure = () => {
        const half = nameEl.scrollWidth / 2;
        speed = half > 0 ? half / 26000 : 0.08;
      };
      measure();
      window.addEventListener('resize', measure);

      const onScrollMarquee = () => {
        const y = window.scrollY;
        const delta = Math.abs(y - lastScrollY);
        if (y > lastScrollY + 1) direction = -1;
        else if (y < lastScrollY - 1) direction = 1;
        if (delta > 0) boost = Math.min(5, boost + delta * 0.28);
        lastScrollY = y;
      };
      window.addEventListener('scroll', onScrollMarquee, { passive: true });

      const tickMarquee = (now) => {
        const dt = Math.min(now - lastTime, 48);
        lastTime = now;
        position += direction * speed * (1 + boost) * dt;
        boost *= Math.pow(0.985, dt / 16);
        if (boost < 0.01) boost = 0;

        const half = nameEl.scrollWidth / 2;
        if (half > 0) {
          if (position <= -half) position += half;
          if (position > 0) position -= half;
        }

        nameEl.style.transform = `translate3d(${position.toFixed(2)}px, 0, 0)`;
        marqueeRaf = requestAnimationFrame(tickMarquee);
      };
      marqueeRaf = requestAnimationFrame(tickMarquee);

      cleanups.push(() => {
        window.removeEventListener('resize', measure);
        window.removeEventListener('scroll', onScrollMarquee);
        if (marqueeRaf) cancelAnimationFrame(marqueeRaf);
      });
    }

    // 6. Desktop floating hover preview for project rows
    if (!reduceMotion && canHover && window.innerWidth > 1024) {
      const previewBox = document.querySelector('.floating-preview');
      const viewBadge = document.querySelector('.floating-view-badge');
      const rows = document.querySelectorAll('.work-row-item');
      const previewItems = document.querySelectorAll('.floating-preview-item');

      if (previewBox && rows.length > 0) {
        let mx = 0;
        let my = 0;
        let cx = 0;
        let cy = 0;
        let active = false;
        let rafId = null;

        const renderFollower = () => {
          cx += (mx - cx) * 0.16;
          cy += (my - cy) * 0.16;
          const pos = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          previewBox.style.transform = `${pos} scale(${active ? 1 : 0.8})`;
          if (viewBadge) {
            viewBadge.style.transform = `${pos} scale(${active ? 1 : 0.5})`;
          }

          if (active || Math.abs(mx - cx) > 0.5 || Math.abs(my - cy) > 0.5) {
            rafId = requestAnimationFrame(renderFollower);
          } else {
            rafId = null;
          }
        };

        const onMouseMove = (e) => {
          mx = e.clientX;
          my = e.clientY;
          if (!rafId && active) rafId = requestAnimationFrame(renderFollower);
        };

        document.addEventListener('mousemove', onMouseMove, { passive: true });
        cleanups.push(() => document.removeEventListener('mousemove', onMouseMove));

        rows.forEach((row) => {
          const onEnter = () => {
            const id = row.getAttribute('data-project');
            previewItems.forEach((item) => {
              item.classList.toggle('visible', item.getAttribute('data-project') === id);
            });
            active = true;
            previewBox.classList.add('active');
            if (viewBadge) viewBadge.classList.add('active');
            if (!rafId) rafId = requestAnimationFrame(renderFollower);
          };

          const onLeave = () => {
            active = false;
            previewBox.classList.remove('active');
            if (viewBadge) viewBadge.classList.remove('active');
          };

          row.addEventListener('mouseenter', onEnter);
          row.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            row.removeEventListener('mouseenter', onEnter);
            row.removeEventListener('mouseleave', onLeave);
          });
        });

        cleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
        });
      }
    }

    // 7. Footer overlap & curved divider parallax (desktop/tablet > 720px)
    const footerWrap = document.querySelector('.footer-wrap');
    const footerSpacer = document.querySelector('.footer-spacer');
    const roundedWrap = document.querySelector('.footer-rounded-wrap');
    const footerSection = footerWrap ? footerWrap.querySelector('.footer-section') : null;

    if (footerWrap && footerSpacer && window.innerWidth > 720) {
      let currentP = 0;
      let targetP = 0;
      let footerRaf = null;

      const updateSpacer = () => {
        const footerH = footerSection ? footerSection.offsetHeight : 0;
        footerSpacer.style.height = `${Math.max(window.innerHeight * 0.78, footerH)}px`;
      };

      const renderFooter = () => {
        const diff = targetP - currentP;
        currentP = Math.abs(diff) > 0.001 ? currentP + diff * 0.16 : targetP;

        if (roundedWrap && !reduceMotion) {
          const curveVh = 2.8 + (1 - currentP) * 4.7;
          roundedWrap.style.height = `${curveVh.toFixed(2)}vh`;
        }
        if (footerSection && !reduceMotion) {
          footerSection.style.transform = `translate3d(0, ${((1 - currentP) * 140).toFixed(1)}px, 0)`;
        }

        if (Math.abs(targetP - currentP) > 0.001) {
          footerRaf = requestAnimationFrame(renderFooter);
        } else {
          footerRaf = null;
        }
      };

      const onFooterScroll = () => {
        const rect = footerSpacer.getBoundingClientRect();
        const winH = window.innerHeight;
        const spacerH = rect.height || winH;
        const scrolledInto = winH - rect.top;
        targetP = Math.max(0, Math.min(1, scrolledInto / spacerH));
        footerWrap.classList.toggle('visible', scrolledInto > -40);
        if (!footerRaf) footerRaf = requestAnimationFrame(renderFooter);
      };

      updateSpacer();
      onFooterScroll();
      window.addEventListener('scroll', onFooterScroll, { passive: true });
      window.addEventListener('resize', updateSpacer);

      cleanups.push(() => {
        window.removeEventListener('scroll', onFooterScroll);
        window.removeEventListener('resize', updateSpacer);
        if (footerRaf) cancelAnimationFrame(footerRaf);
      });
    } else if (footerWrap) {
      footerWrap.classList.add('visible');
    }

    return () => {
      if (observer) observer.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [location.pathname]);
}
