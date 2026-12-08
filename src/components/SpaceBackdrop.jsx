import React, { useEffect, useRef } from 'react';

export default function SpaceBackdrop() {
  const canvasRef = useRef(null);
  const nebulaRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    const starPalette = [
      '255, 255, 255',
      '226, 232, 240',
      '147, 197, 253',
      '253, 230, 138',
      '253, 164, 175',
    ];

    const count = w < 768 ? 95 : 175;
    const stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.15 + Math.random() * 0.85,
      size: 0.45 + Math.random() * 1.15,
      alpha: 0.18 + Math.random() * 0.55,
      twinkleSpeed: 0.8 + Math.random() * 2.2,
      twinkleOffset: Math.random() * Math.PI * 2,
      color: starPalette[i % starPalette.length],
    }));

    let scrollY = window.scrollY || 0;
    let pointerX = 0;
    let pointerY = 0;
    let curPX = 0;
    let curPY = 0;
    let rafId = null;

    const onScroll = () => {
      scrollY = window.scrollY || 0;
      if (nebulaRef.current && !reduceMotion) {
        const shift = Math.min(180, scrollY * 0.045);
        nebulaRef.current.style.transform = `translate3d(0, ${-shift.toFixed(1)}px, 0) scale(1.06)`;
      }
    };

    const onMouseMove = (e) => {
      if (reduceMotion) return;
      pointerX = (e.clientX / w - 0.5) * 2;
      pointerY = (e.clientY / h - 0.5) * 2;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const draw = (now) => {
      const t = now * 0.001;
      curPX += (pointerX - curPX) * 0.04;
      curPY += (pointerY - curPY) * 0.04;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const scrollFactor = (scrollY * 0.04) % h;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let sx = s.x * w - curPX * 14 * s.depth;
        let sy = (s.y * h - scrollFactor * s.depth - curPY * 10 * s.depth) % h;
        if (sy < 0) sy += h;
        if (sx < 0) sx += w;
        if (sx > w) sx -= w;

        const twinkle = reduceMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = s.alpha * twinkle;

        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (reduceMotion) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="space-backdrop" aria-hidden="true">
      <div className="space-void-gradient" />
      <div ref={nebulaRef} className="space-nebula-veil">
        <img src="/assets/nebula-veil.jpg" alt="" />
      </div>
      <canvas ref={canvasRef} className="space-stars-canvas" />
      <div className="space-grain-overlay" />
    </div>
  );
}
