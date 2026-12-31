import React, { useEffect, useRef, useState } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface DigitalPortraitCanvasProps {
  src: string;
  alt: string;
}

interface SampleDot {
  x: number;
  y: number;
  luma: number;
  r: number;
  g: number;
  b: number;
  seed: number;
}

/**
 * Adaptive CRT halftone pixel-decode portrait (reference video 00:05.0 -> 00:07.0).
 * - Desktop: Full dot-matrix decode + interactive hover ripple & scanline bar.
 * - Tablet: Lighter dot density, no hover loop.
 * - Mobile: Fast lightweight decode sweep (stops RAF cleanly after resolve to save battery).
 * - Reduced motion: Renders crisp <img> immediately with zero canvas work.
 * - Explicit width/height matching actual 480x600 file prevents CLS.
 */
export const DigitalPortraitCanvas: React.FC<DigitalPortraitCanvasProps> = ({ src, alt }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inView, setInView] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showResolved, setShowResolved] = useState(false);
  const { isMobile, isCoarsePointer, reducedMotion, canHover } = useDeviceCapabilities();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let rafId = 0;
    let disposed = false;
    let hasResolved = false;
    const pointer = { x: -999, y: -999, active: false };
    let dots: SampleDot[] = [];
    let width = 320;
    let height = 400;
    let revealStart = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const step = isMobile ? 10 : isCoarsePointer ? 8 : 6;
    const revealDuration = isMobile ? 1.15 : 1.65;
    const allowPointerLoop = canHover && !isMobile;

    const sampleImage = () => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect || rect.width < 40) return;
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgAspect > boxAspect) {
        sw = img.naturalHeight * boxAspect;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / boxAspect;
        sy = (img.naturalHeight - sh) * 0.14;
      }
      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
      const data = offCtx.getImageData(0, 0, width, height).data;

      const nextDots: SampleDot[] = [];
      for (let y = Math.floor(step / 2); y < height; y += step) {
        for (let x = Math.floor(step / 2); x < width; x += step) {
          const i = (y * width + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          nextDots.push({ x, y, luma, r, g, b, seed: Math.random() });
        }
      }
      dots = nextDots;
    };

    const drawFrame = (now: number) => {
      if (disposed) return;
      if (!revealStart) revealStart = now;
      const elapsed = (now - revealStart) / 1000;
      const reveal = Math.min(1, elapsed / revealDuration);

      if (reveal > 0.7 && !hasResolved) {
        hasResolved = true;
        setShowResolved(true);
      }

      ctx.clearRect(0, 0, width, height);
      const matrixAlpha = reveal < 0.7 ? 1 : Math.max(0.22, 1 - (reveal - 0.7) * 2.6);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const normY = d.y / height;
        const threshold = reveal * 1.25 - 0.12;
        if (normY > threshold && d.seed > 0.15) continue;

        let dx = 0;
        let dy = 0;
        let boost = 0;
        if (allowPointerLoop && pointer.active) {
          const px = d.x - pointer.x;
          const py = d.y - pointer.y;
          const dist = Math.hypot(px, py);
          if (dist < 68) {
            const f = (68 - dist) / 68;
            boost = f;
            dx = (Math.sin(now * 0.03 + d.y * 0.25) * 6 + (px / (dist || 1)) * 5) * f;
            dy = (py / (dist || 1)) * 3 * f;
          }
        }

        if (reveal >= 1 && boost < 0.05) continue;

        const isEdgeLine = Math.abs(normY - threshold) < 0.06 && reveal < 0.96;
        const size = Math.max(
          1,
          (1.25 + (1 - d.luma * 0.35) * (isMobile ? 2.6 : 2.1) + boost * 1.2) *
            (isEdgeLine ? 1.25 : 1)
        );

        if (boost > 0.12 || isEdgeLine) {
          const alpha = Math.min(0.92, (boost * 0.8 + (isEdgeLine ? 0.65 : 0)) * matrixAlpha + 0.2);
          ctx.fillStyle = `rgba(216, 180, 254, ${alpha})`;
        } else {
          const vr = Math.min(255, Math.round(d.r * 0.55 + 130 * d.luma));
          const vg = Math.min(255, Math.round(d.g * 0.42 + 88 * d.luma));
          const vb = Math.min(255, Math.round(d.b * 0.68 + 185 * d.luma));
          ctx.fillStyle = `rgba(${vr}, ${vg}, ${vb}, ${matrixAlpha * 0.82})`;
        }
        ctx.fillRect(d.x + dx - size / 2, d.y + dy - size / 2, size, size);
      }

      if (reveal < 0.98) {
        const scanY = reveal * height;
        const grad = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 10);
        grad.addColorStop(0, 'rgba(139, 92, 246, 0)');
        grad.addColorStop(0.7, 'rgba(196, 181, 253, 0.52)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 22, width, 32);
      }

      // Stop RAF once settled on mobile/touch devices (huge battery & GPU win)
      if (reveal < 1 || allowPointerLoop) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    img.onload = () => {
      if (disposed) return;
      setImgLoaded(true);
      sampleImage();
      rafId = requestAnimationFrame(drawFrame);
    };

    const handleMove = (e: PointerEvent) => {
      if (!allowPointerLoop || e.pointerType === 'touch') return;
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect) return;
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) sampleImage();
    };

    const el = wrapperRef.current;
    if (allowPointerLoop) {
      el?.addEventListener('pointermove', handleMove, { passive: true });
      el?.addEventListener('pointerleave', handleLeave);
    }
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (allowPointerLoop) {
        el?.removeEventListener('pointermove', handleMove);
        el?.removeEventListener('pointerleave', handleLeave);
      }
      window.removeEventListener('resize', onResize);
    };
  }, [inView, reducedMotion, src, isMobile, isCoarsePointer, canHover]);

  return (
    <div
      ref={wrapperRef}
      className="group relative mx-auto aspect-[4/5] w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[340px] overflow-hidden rounded-[4px] border border-[#a78bfa]/35 bg-[#07040e] shadow-[0_0_70px_rgba(124,58,237,0.22),0_24px_70px_rgba(0,0,0,0.85)]"
    >
      <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 z-30 h-3 w-3 border-l border-t border-[#c4b5fd]/75" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 z-30 h-3 w-3 border-r border-t border-[#c4b5fd]/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 z-30 h-3 w-3 border-b border-l border-[#c4b5fd]/75" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 z-30 h-3 w-3 border-b border-r border-[#c4b5fd]/75" />

      <img
        src={src}
        alt={alt}
        width={480}
        height={600}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover object-top transition-all duration-1000 ease-out ${
          reducedMotion || showResolved
            ? 'opacity-100 brightness-[0.92] contrast-[1.06] saturate-[0.88]'
            : imgLoaded
            ? 'opacity-20 blur-[1px]'
            : 'opacity-0'
        }`}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_38%,rgba(139,92,246,0.08)_0%,rgba(28,12,56,0.42)_78%,rgba(5,3,10,0.84)_100%)]"
      />

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      )}

      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-55"
      />

      {!isMobile && (
        <div
          aria-hidden="true"
          className="cinema-scan-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-transparent via-[#c4b5fd]/14 to-transparent"
        />
      )}

      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between bg-gradient-to-t from-[#05030a]/90 via-[#05030a]/45 to-transparent px-3.5 pb-3 pt-10 font-mono-label text-[9px] uppercase tracking-[0.22em] text-[#d8b4fe]/90">
        <span>ID // PRAPTI_G</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c084fc] shadow-[0_0_8px_#c084fc]" />
          <span>{showResolved || reducedMotion ? 'VERIFIED' : 'DECODING'}</span>
        </span>
      </div>
    </div>
  );
};
