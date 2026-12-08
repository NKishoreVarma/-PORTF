import React, { useEffect, useRef } from 'react';

export default function HeroCosmicStage({ portraitSrc }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const blackholeRef = useRef(null);
  const plasmaRef = useRef(null);
  const portraitRigRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const ctx = canvas.getContext('2d');
    let width = stage.clientWidth || window.innerWidth;
    let height = stage.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = stage.clientWidth || window.innerWidth;
      height = stage.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = [
      '255, 255, 255',
      '147, 197, 253',
      '56, 189, 248',
      '253, 224, 71',
      '251, 146, 60',
    ];

    // Fine crisp cosmic dust & tilted orbital accretion motes
    const moteCount = width < 768 ? 80 : 160;
    const motes = Array.from({ length: moteCount }, (_, i) => {
      const isDisk = i < moteCount * 0.7;
      return {
        isDisk,
        angle: Math.random() * Math.PI * 2,
        radius: isDisk ? 150 + Math.random() * 540 : 0,
        yOffset: isDisk ? (Math.random() - 0.5) * 65 : 0,
        speed: (0.0008 + Math.random() * 0.0018) * (Math.random() > 0.12 ? 1 : -0.5),
        x: (Math.random() - 0.5) * 1500,
        y: (Math.random() - 0.5) * 1000,
        z: Math.random() * 880 + 140,
        size: isDisk ? 0.65 + Math.random() * 1.15 : 0.5 + Math.random() * 0.9,
        color: palette[i % palette.length],
        alpha: 0.22 + Math.random() * 0.48,
      };
    });

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let targetHover = 0;
    let curHover = 0;
    let mousePxX = width * 0.5;
    let mousePxY = height * 0.45;
    let rafId = null;

    const onPointerMove = (e) => {
      if (!canHover || reduceMotion) return;
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      targetHover = 1;
      mousePxX = e.clientX - rect.left;
      mousePxY = e.clientY - rect.top;
      stage.classList.add('is-hovered');
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      targetHover = 0;
      stage.classList.remove('is-hovered');
    };

    const heroHeader = stage.closest('.home-header') || stage;
    heroHeader.addEventListener('mousemove', onPointerMove, { passive: true });
    heroHeader.addEventListener('mouseleave', onPointerLeave);

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.44;
      const fov = 680;

      for (let i = 0; i < motes.length; i++) {
        const p = motes[i];
        let px3d = p.x;
        let py3d = p.y;
        let pz3d = p.z;
        if (p.isDisk) {
          const tilt = 0.36;
          const ox = Math.cos(p.angle) * p.radius;
          const oz = Math.sin(p.angle) * p.radius;
          px3d = ox;
          py3d = p.yOffset * Math.cos(tilt) - oz * Math.sin(tilt);
          pz3d = 420 + oz * Math.cos(tilt);
        }
        const scale = fov / Math.max(120, fov + pz3d);
        const sx = cx + px3d * scale;
        const sy = cy + py3d * scale;
        const r = Math.max(0.5, p.size * scale);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * scale).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduceMotion) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', resize);
        heroHeader.removeEventListener('mousemove', onPointerMove);
        heroHeader.removeEventListener('mouseleave', onPointerLeave);
      };
    }

    const startTime = performance.now();
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(heroHeader);

    const animate = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const t = (now - startTime) * 0.001;
      curX += (targetX - curX) * 0.065;
      curY += (targetY - curY) * 0.065;
      curHover += (targetHover - curHover) * 0.055;

      // Subtle zero-gravity floating motion for Kishore's portrait
      const floatY = Math.sin(t * 1.05) * 8;
      const floatX = Math.cos(t * 0.68) * 3.5;
      const floatTilt = Math.sin(t * 0.72) * 1.1;

      // Layer 1: Gargantua deep cosmic parallax
      if (blackholeRef.current) {
        const bx = -curX * 26;
        const by = -curY * 16 + Math.sin(t * 0.5) * 4;
        blackholeRef.current.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0) scale(${(1.06 + curHover * 0.025).toFixed(4)})`;
      }

      // Layer 2: Chromatic solar-plasma wave counter-parallax
      if (plasmaRef.current) {
        const px = curX * 20 + Math.sin(t * 0.42) * 10;
        const py = curY * 14 + Math.cos(t * 0.55) * 6;
        plasmaRef.current.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${(-2 + curX * 1.6).toFixed(2)}deg) scale(1.08)`;
      }

      // Layer 4: Floating 3D Portrait of Kishore
      if (portraitRigRef.current) {
        const tx = curX * 15 + floatX;
        const ty = curY * 8 + floatY;
        const rotY = curX * 5.8 + floatTilt;
        const rotX = -curY * 3.8;
        const sc = 1 + curHover * 0.022;
        portraitRigRef.current.style.transform = `perspective(1150px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      }

      if (haloRef.current) {
        const hx = curX * 20;
        const hy = curY * 14 + floatY * 0.5;
        haloRef.current.style.transform = `translateX(-50%) translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0) scale(${(0.96 + curHover * 0.1).toFixed(3)})`;
        haloRef.current.style.opacity = (0.58 + curHover * 0.28).toFixed(2);
      }

      // Layer 3: Subtle Orbital Accretion Ellipses + 3D Cosmic Dust Motes
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 - curX * 22;
      const cy = height * 0.43 - curY * 16;

      // Subtle atmospheric cursor illumination in hero space
      if (curHover > 0.02) {
        const grad = ctx.createRadialGradient(mousePxX, mousePxY, 0, mousePxX, mousePxY, 210);
        grad.addColorStop(0, `rgba(56, 189, 248, ${(0.09 * curHover).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(245, 158, 11, ${(0.04 * curHover).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Delicate thin orbital rings framing the cosmic core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18 + curX * 0.08);
      for (let ring = 0; ring < 3; ring++) {
        const rx = (width < 768 ? 165 : 260) + ring * (width < 768 ? 55 : 95);
        const ry = rx * (0.28 + curY * 0.04);
        ctx.strokeStyle =
          ring === 1
            ? `rgba(251, 191, 36, ${(0.065 + curHover * 0.035).toFixed(3)})`
            : `rgba(147, 197, 253, ${(0.075 + curHover * 0.04).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, Math.max(24, ry), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      const fov = 680;
      const tilt = 0.36 + curY * 0.12;
      const yaw = curX * 0.18;

      for (let i = 0; i < motes.length; i++) {
        const p = motes[i];
        let px3d;
        let py3d;
        let pz3d;

        if (p.isDisk) {
          p.angle += p.speed * (1 + curHover * 0.5);
          const ox = Math.cos(p.angle) * p.radius;
          const oz = Math.sin(p.angle) * p.radius;
          px3d = ox * Math.cos(yaw) - oz * Math.sin(yaw);
          const rz = ox * Math.sin(yaw) + oz * Math.cos(yaw);
          py3d = p.yOffset * Math.cos(tilt) - rz * Math.sin(tilt);
          pz3d = 420 + rz * Math.cos(tilt) + p.yOffset * Math.sin(tilt);
        } else {
          p.z -= 0.35 + curHover * 0.4;
          if (p.z < 50) p.z = 980;
          px3d = p.x;
          py3d = p.y;
          pz3d = p.z;
        }

        const scale = fov / Math.max(110, fov + pz3d);
        let sx = cx + px3d * scale;
        let sy = cy + py3d * scale;

        if (curHover > 0.05) {
          const dx = mousePxX - sx;
          const dy = mousePxY - sy;
          const dist = Math.hypot(dx, dy);
          if (dist > 4 && dist < 185) {
            const force = (1 - dist / 185) * 14 * curHover;
            sx += (dx / dist) * force - (dy / dist) * force * 0.45;
            sy += (dy / dist) * force + (dx / dist) * force * 0.45;
          }
        }

        const r = Math.max(0.45, p.size * scale);
        const a = Math.min(0.85, p.alpha * scale * (0.9 + curHover * 0.25));

        ctx.fillStyle = `rgba(${p.color}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      heroHeader.removeEventListener('mousemove', onPointerMove);
      heroHeader.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className="hero-cosmic-stage" aria-hidden="true">
      {/* Layer 1: Softly Feathered Black Hole Accretion Backdrop (3D Parallax) */}
      <div ref={blackholeRef} className="hero-cosmic-gargantua">
        <img src="/assets/bg-gargantua.jpg" alt="" />
      </div>

      {/* Layer 2: Cleanly Blended Solar-Plasma Texture Wave (3D Counter-Parallax) */}
      <div ref={plasmaRef} className="hero-cosmic-plasma">
        <img src="/assets/bg-cosmic-plasma.jpg" alt="" />
      </div>

      {/* Soft depth vignette separating Kishore's portrait from bright accretion highlights */}
      <div className="hero-center-vignette" />

      {/* Layer 3: Subtle Orbital Accretion Ellipses + 3D Cosmic Dust */}
      <canvas ref={canvasRef} className="hero-cosmic-canvas" />

      {/* Layer 4: Cosmic Halo + Weightless 3D Floating Portrait */}
      <div className="hero-portrait-stage">
        <div ref={haloRef} className="hero-portrait-halo" />
        <div ref={portraitRigRef} className="hero-portrait-rig">
          <img
            src={portraitSrc}
            alt=""
            className="hero-portrait-img"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}
