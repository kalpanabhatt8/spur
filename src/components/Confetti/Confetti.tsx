import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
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
    if (!canvas || !context) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDoneRef.current();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const pieces: Piece[] = Array.from({ length: 150 }, () => {
      const fromLeft = Math.random() < 0.5;
      return {
        x: window.innerWidth * (fromLeft ? 0.12 + Math.random() * 0.22 : 0.66 + Math.random() * 0.22),
        y: window.innerHeight * (0.28 + Math.random() * 0.12),
        w: 6 + Math.random() * 5,
        h: 9 + Math.random() * 7,
        vx: (fromLeft ? 1 : -1) * (2 + Math.random() * 7),
        vy: -(7 + Math.random() * 8),
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.28,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: Math.random() < 0.35 ? 4 : 1.5,
      };
    });

    const started = performance.now();
    let frame = 0;

    function tick(now: number) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      context!.clearRect(0, 0, width, height);
      const elapsed = (now - started) / 1000;

      for (const piece of pieces) {
        piece.vy += 0.18;
        piece.vx *= 0.992;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rot += piece.spin;
        const fade = Math.max(0, 1 - Math.max(0, elapsed - 1.5) / 1);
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

  return createPortal(<canvas ref={canvasRef} className="confetti" aria-hidden="true" />, document.body);
}
