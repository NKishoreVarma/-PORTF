import React, { useEffect, useRef } from 'react';

export default function CosmicCursor() {
  const canvasRef = useRef(null);
  const coreRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !canHover) return undefined;

    const canvas = canvasRef.current;
    const core = coreRef.current;
    const ring = ringRef.current;
    if (!canvas || !core || !ring) return undefined;

    document.body.classList.add('has-cosmic-cursor');
    const ctx = canvas.getContext('2d');

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = -100;
    let my = -100;
    let lastMx = -100;
    let lastMy = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let rafId = null;

    const trail = [];
    const sparks = [];
    const maxTrail = 20;

    const interactiveSelector =
      'a, button, input, textarea, [role="button"], [role="tab"], .work-row-link, .work-tile-card, .skill-tag';

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        rx = mx;
        ry = my;
        lastMx = mx;
        lastMy = my;
        visible = true;
      }

      const speed = Math.hypot(mx - lastMx, my - lastMy);
      lastMx = mx;
      lastMy = my;

      const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
      hoveringInteractive = Boolean(target);

      trail.push({ x: mx, y: my, life: 1 });
      if (trail.length > maxTrail) trail.shift();

      if (speed > 6 && sparks.length < 32) {
        sparks.push({
          x: mx + (Math.random() - 0.5) * 6,
          y: my + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.25,
          life: 1,
          size: 0.7 + Math.random() * 1.2,
          color: Math.random() > 0.45 ? '147, 197, 253' : '253, 224, 71',
        });
      }

      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onLeave = () => {
      visible = false;
      hoveringInteractive = false;
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    const render = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (visible) {
        core.style.opacity = '1';
        ring.style.opacity = '1';
        core.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${pressed ? 0.72 : 1})`;

        const ringScale = pressed ? 0.8 : hoveringInteractive ? 1.55 : 1;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ring.classList.toggle('is-hovering', hoveringInteractive);
      } else {
        core.style.opacity = '0';
        ring.style.opacity = '0';
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Tapered silky quadratic ribbon trail
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.055;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length - 1; i++) {
          const p0 = trail[i];
          const p1 = trail[i + 1];
          const midX = (p0.x + p1.x) * 0.5;
          const midY = (p0.y + p1.y) * 0.5;
          const prevMidX = i === 1 ? trail[0].x : (trail[i - 1].x + p0.x) * 0.5;
          const prevMidY = i === 1 ? trail[0].y : (trail[i - 1].y + p0.y) * 0.5;
          const t = i / trail.length;
          const alpha = Math.max(0, p1.life * 0.28 * t);
          const hue = 42 + (1 - t) * 165;

          ctx.strokeStyle = `hsla(${hue.toFixed(0)}, 90%, 72%, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, 2.8 * t * p1.life);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
          ctx.stroke();
        }
      }

      // Micro stardust sparkles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.035;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${sp.color}, ${(sp.life * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fill();
      }

      if (trail.length === 0 && sparks.length === 0 && Math.abs(mx - rx) < 0.25 && Math.abs(my - ry) < 0.25) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(render);
    };

    return () => {
      document.body.classList.remove('has-cosmic-cursor');
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cosmic-trail-canvas" aria-hidden="true" />
      <div ref={coreRef} className="cosmic-cursor-core" aria-hidden="true" />
      <div ref={ringRef} className="cosmic-cursor-ring" aria-hidden="true" />
    </>
  );
}
