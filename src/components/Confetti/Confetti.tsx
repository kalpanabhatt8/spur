import { useEffect, useRef } from "react";
import "./Confetti.css";

const colors = ["#0048ef", "#1e7cff", "#48a1ff", "#83c2ff", "#1a7f37", "#9fd9b4"];

type Piece = {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
  color: string;
  radius: number;
};

export function Confetti({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const parent = canvas?.parentElement;
    if (!canvas || !context || !parent) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDoneRef.current();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function measure() {
      const rect = parent!.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    }

    function resize() {
      const { width, height } = measure();
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const { width, height } = measure();

    const pieces: Piece[] = Array.from({ length: 90 }, (_, index) => {
      const fromLeft = index % 2 === 0;
      return {
        x: width * (fromLeft ? 0.08 + Math.random() * 0.28 : 0.64 + Math.random() * 0.28),
        y: height * (0.72 + Math.random() * 0.18),
        w: 6 + Math.random() * 5,
        h: 8 + Math.random() * 6,
        vx: (fromLeft ? 1 : -1) * (0.6 + Math.random() * 2.2),
        vy: -(1.6 + Math.random() * 3.2),
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.22,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: Math.random() < 0.35 ? 4 : 1.5,
      };
    });

    const started = performance.now();
    let frame = 0;

    function tick(now: number) {
      const { width: boxWidth, height: boxHeight } = measure();
      context!.clearRect(0, 0, boxWidth, boxHeight);
      const elapsed = (now - started) / 1000;

      for (const piece of pieces) {
        piece.vy += 0.08;
        piece.vx *= 0.992;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rot += piece.spin;
        const fade = Math.max(0, 1 - Math.max(0, elapsed - 1.4) / 1);
        context!.save();
        context!.globalAlpha = fade;
        context!.translate(piece.x, piece.y);
        context!.rotate(piece.rot);
        context!.fillStyle = piece.color;
        context!.beginPath();
        context!.roundRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h, piece.radius);
        context!.fill();
        context!.restore();
      }

      if (elapsed < 2.6) frame = requestAnimationFrame(tick);
      else onDoneRef.current();
    }

    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}
