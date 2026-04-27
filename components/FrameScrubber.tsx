"use client";

import { useEffect, useRef, useCallback } from "react";
import { MotionValue } from "framer-motion";

interface Props {
  dir: string;
  count: number;
  width: number;
  height: number;
  scrollProgress: MotionValue<number>;
}

function pad(n: number) {
  return String(n).padStart(4, "0");
}

export default function FrameScrubber({ dir, count, width, height, scrollProgress }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const currentIndexRef = useRef(-1);
  const rafRef = useRef<number>(0);

  const draw = useCallback((idx: number) => {
    if (idx === currentIndexRef.current) return;
    const img = framesRef.current[idx];
    if (!img || !loadedRef.current[idx]) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;

    // Sync buffer to display size
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    // Contain: fit the whole frame inside the viewport, centred, no cropping
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.min(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);

    currentIndexRef.current = idx;
  }, []);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    const loaded: boolean[] = new Array(count).fill(false);
    framesRef.current = imgs;
    loadedRef.current = loaded;
    currentIndexRef.current = -1;

    for (let i = 0; i < count; i++) {
      const img = new Image();
      img.src = `${dir}/frame_${pad(i + 1)}.jpg`;
      const idx = i;
      img.onload = () => {
        loaded[idx] = true;
        if (idx === 0) draw(0);
      };
      imgs.push(img);
    }

    return () => cancelAnimationFrame(rafRef.current);
  }, [dir, count, draw]);

  useEffect(() => {
    return scrollProgress.on("change", (v) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const idx = Math.min(Math.round(v * (count - 1)), count - 1);
        draw(Math.max(0, idx));
      });
    });
  }, [scrollProgress, count, draw]);

  // Keep unused props from causing TS errors — they're passed by parent but sizing is CSS-driven
  void width; void height;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        background: "#fff",
      }}
    />
  );
}
