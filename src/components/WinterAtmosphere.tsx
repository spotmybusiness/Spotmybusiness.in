"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotSpeed: number;
}

function CornerCrystal({
  className,
  size = 64,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* 6-fold minimal architectural ice crystal */}
      <g
        stroke="var(--winter-frost-stroke)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="32" y1="6" x2="32" y2="58" />
        <line x1="9.5" y1="19" x2="54.5" y2="45" />
        <line x1="54.5" y1="19" x2="9.5" y2="45" />
        {/* Delicate outer chevrons */}
        <path d="M27 12L32 17L37 12" />
        <path d="M27 52L32 47L37 52" />
        <path d="M13 24L19.5 24.5L16.5 18" />
        <path d="M51 40L44.5 39.5L47.5 46" />
        <path d="M47.5 18L44.5 24.5L51 24" />
        <path d="M16.5 46L19.5 39.5L13 40" />
        {/* Center hexagon */}
        <polygon points="32,25 38,28.5 38,35.5 32,39 26,35.5 26,28.5" />
      </g>
      <circle cx="32" cy="32" r="1.5" fill="var(--winter-snow-fill)" opacity="0.45" />
    </svg>
  );
}

export default function WinterAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = width < 768 ? 22 : 40;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      speedY: 0.35 + Math.random() * 0.65,
      driftAmp: 0.2 + Math.random() * 0.45,
      driftSpeed: 0.004 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.2 + Math.random() * 0.42,
      isCrystal: i % 8 === 0,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.008,
    }));

    const drawCrystal = (x: number, y: number, r: number, rot: number, alpha: number, isLight: boolean) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = isLight
        ? `rgba(138, 172, 206, ${alpha * 0.9})`
        : `rgba(232, 244, 255, ${alpha})`;
      ctx.lineWidth = 0.9;
      const arm = r * 1.85;
      for (let k = 0; k < 3; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === "light";

      for (const f of flakes) {
        if (!reducedMotion) {
          f.y += f.speedY;
          f.x += Math.sin(tick * f.driftSpeed + f.phase) * f.driftAmp;
          f.rotation += f.rotSpeed;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rotation, f.opacity, isLight);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          if (isLight) {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(f.opacity + 0.35, 0.95)})`;
            ctx.fill();
            ctx.lineWidth = 0.85;
            ctx.strokeStyle = `rgba(116, 152, 192, ${Math.min(f.opacity + 0.15, 0.7)})`;
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(240, 247, 255, ${f.opacity})`;
            ctx.fill();
          }
        }
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let animationId = 0;
    let tick = 0;

    const loop = () => {
      if (document.visibilityState === "visible") {
        tick += 1;
        drawFrame(tick);
      }
      animationId = window.requestAnimationFrame(loop);
    };

    animationId = window.requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden select-none print:hidden"
    >
      {/* Gentle full-viewport snowfall */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Subtle chilled frost vignette & minimal corner crystal flakes */}
      <div className="absolute top-16 -left-10 h-44 w-44 rounded-full bg-sky-200/[0.04] blur-3xl" />
      <div className="absolute top-16 -right-10 h-44 w-44 rounded-full bg-sky-200/[0.04] blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-sky-200/[0.04] blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-sky-200/[0.04] blur-3xl" />

      {/* Top-left chilling corner flakes */}
      <div className="winter-corner-flake absolute top-20 left-2 md:left-5 flex items-start gap-1">
        <CornerCrystal size={54} className="opacity-85" />
        <CornerCrystal size={26} className="mt-8 -ml-3 opacity-60" />
      </div>

      {/* Top-right chilling corner flakes */}
      <div className="winter-corner-flake absolute top-20 right-2 md:right-5 flex items-start gap-1">
        <CornerCrystal size={26} className="mt-8 -mr-3 opacity-60" />
        <CornerCrystal size={54} className="opacity-85" />
      </div>

      {/* Bottom-left chilling corner flakes */}
      <div className="winter-corner-flake absolute bottom-3 left-2 md:bottom-5 md:left-5 flex items-end gap-1">
        <CornerCrystal size={52} className="opacity-80" />
        <CornerCrystal size={24} className="mb-8 -ml-3 opacity-55" />
      </div>

      {/* Bottom-right chilling corner flakes (tucked gently beside quick-contact bar) */}
      <div className="winter-corner-flake hidden sm:flex absolute bottom-4 right-24 md:right-28 items-end">
        <CornerCrystal size={38} className="opacity-65" />
      </div>
    </div>
  );
}
