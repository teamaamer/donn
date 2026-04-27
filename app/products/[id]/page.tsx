"use client";

import { useRef, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ShoppingBag, ChevronDown } from "lucide-react";
import { products, type Product } from "@/lib/products";
import Navbar from "@/components/Navbar";

const NAVBAR_H = 88;
const GOLD = "#C8A96A";

/* ─────────────────────────────────────────────────────────────────────────
   Hero — scroll-driven video (frame by frame) or parallax image
   Container is 200vh; video is sticky and scrubs with scroll.
───────────────────────────────────────────────────────────────────────── */
function HeroSection({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  useEffect(() => {
    let rafId: number;
    return scrollYProgress.on("change", (v) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const vid = videoRef.current;
        if (!vid || !vid.duration) return;
        const t = v * vid.duration;
        const v2 = vid as HTMLVideoElement & { fastSeek?(n: number): void };
        if (v2.fastSeek) v2.fastSeek(t);
        else v2.currentTime = t;
      });
    });
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} style={{ height: "250vh", position: "relative" }}>
      {/* Sticky full-viewport frame */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {product.video ? (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={product.video} type="video/mp4" />
          </video>
        ) : (
          <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
            <Image
              src={product.image}
              alt={product.name}
              fill sizes="65vw"
              className="object-cover"
              style={{ objectPosition: "center 30%" }}
            />
          </motion.div>
        )}

        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.72) 100%)" }}
        />

        <motion.div className="absolute bottom-0 left-0 right-0 p-10 lg:p-16" style={{ opacity: textOpacity }}>
          <motion.p
            className="text-[10px] tracking-[0.55em] uppercase mb-3 font-light"
            style={{ color: GOLD, fontFamily: "var(--font-inter)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            EL DON — {product.category}
          </motion.p>
          <motion.h1
            className="font-bold uppercase leading-none"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              color: "#fff",
              letterSpacing: "0.03em",
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {product.name}
          </motion.h1>
          <motion.p
            className="mt-3 font-light italic"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.9 }}
          >
            {product.tagline}
          </motion.p>
        </motion.div>

        <motion.div
          className="absolute bottom-8 right-10 flex flex-col items-center gap-1"
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[8px] tracking-[0.5em] uppercase" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-inter)" }}>Scroll</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown size={12} style={{ color: GOLD }} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Statement — white background, dark text
───────────────────────────────────────────────────────────────────────── */
function StatementSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-20% 0px", once: false });

  return (
    <div
      ref={ref}
      className="relative flex items-center"
      style={{ minHeight: "85vh", background: "#fff", padding: "100px 64px" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 60% 50% at 40% 50%, ${GOLD}08 0%, transparent 70%)` }}
      />

      <div className="relative z-10 max-w-2xl">
        <motion.div
          className="mb-8 h-px w-12"
          style={{ background: GOLD, transformOrigin: "left" }}
          animate={{ scaleX: isInView ? 1 : 0 }}
          transition={{ duration: 0.7 }}
        />
        <motion.h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 600,
            lineHeight: 1.15,
            color: "#0a0a0a",
            fontStyle: "italic",
          }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          "{product.statement}"
        </motion.h2>
        <motion.p
          className="mt-8 text-sm font-light leading-relaxed"
          style={{ color: "rgba(0,0,0,0.45)", fontFamily: "var(--font-inter)", maxWidth: "480px" }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 14 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {product.description}
        </motion.p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Benefits — light warm grey, dark text
───────────────────────────────────────────────────────────────────────── */
function BenefitsSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-15% 0px", once: true });

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        minHeight: "100vh",
        background: "#f5f4f2",
        padding: "100px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <motion.p
        className="text-[10px] tracking-[0.55em] uppercase mb-4 font-light"
        style={{ color: GOLD, fontFamily: "var(--font-inter)" }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.7 }}
      >
        Key Benefits
      </motion.p>
      <motion.h3
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
          fontWeight: 700,
          color: "#0a0a0a",
          marginBottom: "60px",
        }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 24 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        Why It Works
      </motion.h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "560px" }}>
        {product.benefits.map((benefit, i) => (
          <motion.div
            key={benefit}
            className="flex items-start gap-5"
            animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.06 }}
          >
            <span
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.8rem",
                fontWeight: 300,
                color: GOLD,
                lineHeight: 1,
                opacity: 0.7,
                minWidth: "32px",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div style={{ paddingTop: "4px" }}>
              <p className="text-sm font-light leading-relaxed" style={{ color: "rgba(0,0,0,0.65)", fontFamily: "var(--font-inter)" }}>
                {benefit}
              </p>
              {i < product.benefits.length - 1 && (
                <div className="mt-5 h-px" style={{ background: "rgba(0,0,0,0.07)" }} />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Scroll-driven video — video.currentTime controlled by scroll position
   Container is 300vh tall; video is sticky inside it.
   As you scroll through the container, the video plays frame by frame.
───────────────────────────────────────────────────────────────────────── */
function ScrollVideoSection({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isTextInView = useInView(textRef, { once: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    let rafId: number;
    return scrollYProgress.on("change", (v) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const vid = videoRef.current;
        if (!vid || !vid.duration) return;
        const t = v * vid.duration;
        const v2 = vid as HTMLVideoElement & { fastSeek?(n: number): void };
        if (v2.fastSeek) v2.fastSeek(t);
        else v2.currentTime = t;
      });
    });
  }, [scrollYProgress]);

  // ref must always be attached before useScroll can hydrate — return a
  // zero-height anchor div instead of null so the ref is never orphaned.
  if (!product.video) return <div ref={containerRef} />;

  return (
    <div ref={containerRef} style={{ height: "200vh", position: "relative" }}>
      {/* Sticky viewport — video fills this */}
      <div
        style={{
          position: "sticky",
          top: `${NAVBAR_H}px`,
          height: `calc(100vh - ${NAVBAR_H}px)`,
          overflow: "hidden",
        }}
      >
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src={product.video} type="video/mp4" />
        </video>

        {/* Left gradient so text stays readable */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)" }}
        />

        {/* Usage text */}
        <div
          ref={textRef}
          className="absolute inset-0 flex items-center"
          style={{ padding: "0 64px" }}
        >
          <div>
            <motion.p
              className="text-[10px] tracking-[0.55em] uppercase mb-6 font-light"
              style={{ color: GOLD, fontFamily: "var(--font-inter)" }}
              animate={{ opacity: isTextInView ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              How To Use
            </motion.p>
            <motion.p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.9rem",
                lineHeight: 1.9,
                color: "rgba(255,255,255,0.8)",
                maxWidth: "420px",
                fontWeight: 300,
              }}
              animate={{ opacity: isTextInView ? 1 : 0, y: isTextInView ? 0 : 20 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              {product.usage}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Highlights / specs — white background, dark text
───────────────────────────────────────────────────────────────────────── */
function HighlightsSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-15% 0px", once: true });

  return (
    <div
      ref={ref}
      style={{
        minHeight: "60vh",
        background: "#fff",
        padding: "100px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <motion.p
        className="text-[10px] tracking-[0.55em] uppercase mb-4 font-light"
        style={{ color: GOLD, fontFamily: "var(--font-inter)" }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.7 }}
      >
        Product Details
      </motion.p>
      <motion.h3
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
          fontWeight: 700,
          color: "#0a0a0a",
          marginBottom: "52px",
        }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
        transition={{ duration: 0.85, delay: 0.1 }}
      >
        The Specs
      </motion.h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", maxWidth: "480px" }}>
        {product.highlights.map((h, i) => (
          <motion.div
            key={h.label}
            style={{
              background: "#f5f4f2",
              border: `1px solid rgba(200,169,106,0.28)`,
              padding: "20px 24px",
              borderRadius: "4px",
            }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.08 }}
          >
            <p
              className="text-[9px] tracking-[0.4em] uppercase mb-2 font-light"
              style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}
            >
              {h.label}
            </p>
            <p className="text-base font-medium" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
              {h.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Usage fallback for products with no video */}
      {!product.video && (
        <motion.div
          className="mt-16"
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <p className="text-[10px] tracking-[0.45em] uppercase mb-4 font-light" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
            How To Use
          </p>
          <p
            className="text-sm font-light leading-relaxed"
            style={{ color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-inter)", maxWidth: "480px", lineHeight: 1.9 }}
          >
            {product.usage}
          </p>
        </motion.div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Sticky right panel — light theme
───────────────────────────────────────────────────────────────────────── */
function StickyPanel({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "40px 36px",
        borderLeft: "1px solid rgba(0,0,0,0.08)",
        overflowY: "auto",
        background: "#fafaf8",
      }}
    >
      {/* Product image */}
      <div
        className="relative w-full mb-8 flex-shrink-0"
        style={{ aspectRatio: "1/1", background: "#f0eeea", borderRadius: "4px", overflow: "hidden" }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill sizes="440px"
          className="object-contain"
          style={{ padding: "12%" }}
          priority
        />
        <div
          className="absolute top-0 right-0 w-12 h-12 pointer-events-none"
          style={{ background: `radial-gradient(circle at 100% 0%, ${GOLD}22 0%, transparent 60%)` }}
        />
      </div>

      {/* Category + Name */}
      <p className="text-[9px] tracking-[0.5em] uppercase mb-2 font-medium" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
        {product.category}
      </p>
      <h2
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(1.8rem, 2.5vw, 2.4rem)",
          fontWeight: 700,
          color: "#0a0a0a",
          lineHeight: 1,
          marginBottom: "8px",
        }}
      >
        {product.name}
      </h2>
      <p className="text-sm italic mb-5" style={{ color: "rgba(0,0,0,0.4)", fontFamily: "var(--font-cormorant)", fontSize: "0.95rem" }}>
        {product.tagline}
      </p>

      {/* Price */}
      <div className="flex items-baseline gap-2 mb-6">
        <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "2.2rem", fontWeight: 700, color: "#0a0a0a", lineHeight: 1 }}>
          ${product.price}
        </span>
        <span className="text-[9px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.3)", fontFamily: "var(--font-inter)" }}>
          {product.highlights.find(h => h.label === "Size")?.value ?? ""}
        </span>
      </div>

      <div className="mb-6" style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

      {/* Benefits */}
      <div className="flex flex-col gap-2.5 mb-7">
        {product.benefits.slice(0, 4).map((b) => (
          <div key={b} className="flex items-center gap-3">
            <div
              className="flex-shrink-0 flex items-center justify-center rounded-full"
              style={{ width: "16px", height: "16px", background: `${GOLD}18`, border: `1px solid ${GOLD}55` }}
            >
              <Check size={8} style={{ color: GOLD }} />
            </div>
            <span className="text-[12px] font-light leading-snug" style={{ color: "rgba(0,0,0,0.55)", fontFamily: "var(--font-inter)" }}>
              {b}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-6" style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

      {/* Quantity */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-[10px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>
          Quantity
        </span>
        <div className="flex items-center" style={{ border: "1px solid rgba(0,0,0,0.12)", borderRadius: "2px" }}>
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="flex items-center justify-center transition-colors hover:bg-black/5"
            style={{ width: "36px", height: "36px", color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            −
          </button>
          <span className="flex items-center justify-center text-sm" style={{ width: "36px", color: "#0a0a0a", fontFamily: "var(--font-inter)" }}>
            {qty}
          </span>
          <button
            onClick={() => setQty(qty + 1)}
            className="flex items-center justify-center transition-colors hover:bg-black/5"
            style={{ width: "36px", height: "36px", color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <motion.button
        onClick={handleAdd}
        className="w-full flex items-center justify-center gap-2.5 font-semibold text-[11px] tracking-[0.35em] uppercase mb-4"
        style={{
          height: "52px",
          background: added ? `${GOLD}22` : GOLD,
          color: added ? GOLD : "#000",
          border: `1px solid ${GOLD}`,
          fontFamily: "var(--font-inter)",
          transition: "all 0.35s ease",
          cursor: "pointer",
          borderRadius: "2px",
        }}
        whileHover={{ background: "#0a0a0a", color: GOLD }}
        whileTap={{ scale: 0.98 }}
      >
        <AnimatePresence mode="wait">
          {added ? (
            <motion.span key="done" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Check size={13} />
              Added to Cart
            </motion.span>
          ) : (
            <motion.span key="add" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ShoppingBag size={13} strokeWidth={1.8} />
              Add to Cart — ${product.price * qty}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <Link href="/#products">
        <motion.div
          className="flex items-center justify-center gap-2 text-[10px] tracking-[0.3em] uppercase font-light"
          style={{ color: "rgba(0,0,0,0.3)", fontFamily: "var(--font-inter)", paddingTop: "4px" }}
          whileHover={{ color: "rgba(0,0,0,0.65)" }}
          transition={{ duration: 0.2 }}
        >
          <ArrowLeft size={10} />
          Back to Products
        </motion.div>
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Mobile panel — light theme
───────────────────────────────────────────────────────────────────────── */
function MobilePanel({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 2400); };

  return (
    <div style={{ background: "#fafaf8", padding: "32px 20px 40px" }}>
      <Link href="/#products">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase font-light mb-8" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>
          <ArrowLeft size={10} />
          Back
        </div>
      </Link>

      <div className="relative w-full mb-7" style={{ aspectRatio: "1/1", background: "#f0eeea", borderRadius: "4px", overflow: "hidden" }}>
        <Image src={product.image} alt={product.name} fill sizes="100vw" className="object-contain" style={{ padding: "10%" }} priority />
      </div>

      <p className="text-[9px] tracking-[0.5em] uppercase mb-2 font-medium" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
        {product.category}
      </p>
      <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "2.2rem", fontWeight: 700, color: "#0a0a0a", lineHeight: 1, marginBottom: "8px" }}>
        {product.name}
      </h2>
      <p className="text-sm italic mb-5" style={{ color: "rgba(0,0,0,0.4)", fontFamily: "var(--font-cormorant)" }}>
        {product.tagline}
      </p>

      <div className="flex items-baseline gap-2 mb-5">
        <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "#0a0a0a" }}>
          ${product.price}
        </span>
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(0,0,0,0.07)" }} />

      <div className="flex flex-col gap-2.5 mb-6">
        {product.benefits.slice(0, 3).map((b) => (
          <div key={b} className="flex items-center gap-3">
            <div className="flex-shrink-0 flex items-center justify-center rounded-full" style={{ width: "15px", height: "15px", background: `${GOLD}18`, border: `1px solid ${GOLD}55` }}>
              <Check size={7} style={{ color: GOLD }} />
            </div>
            <span className="text-[12px] font-light" style={{ color: "rgba(0,0,0,0.55)", fontFamily: "var(--font-inter)" }}>
              {b}
            </span>
          </div>
        ))}
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(0,0,0,0.07)" }} />

      <div className="flex items-center justify-between mb-5">
        <span className="text-[10px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>Quantity</span>
        <div className="flex items-center" style={{ border: "1px solid rgba(0,0,0,0.12)" }}>
          {([["−", () => setQty(Math.max(1, qty - 1))], [qty.toString(), null], ["+", () => setQty(qty + 1)]] as [string, (() => void) | null][]).map(([label, fn], i) => (
            <button
              key={i}
              onClick={fn ?? undefined}
              className="flex items-center justify-center"
              style={{ width: "36px", height: "36px", color: "rgba(0,0,0,0.5)", fontFamily: i === 1 ? "var(--font-inter)" : "var(--font-cormorant)", fontSize: i === 1 ? "0.875rem" : "1.2rem", cursor: fn ? "pointer" : "default" }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <motion.button
        onClick={handleAdd}
        className="w-full flex items-center justify-center gap-2 font-semibold text-[11px] tracking-[0.35em] uppercase"
        style={{ height: "50px", background: added ? `${GOLD}22` : GOLD, color: added ? GOLD : "#000", border: `1px solid ${GOLD}`, fontFamily: "var(--font-inter)", transition: "all 0.3s ease", borderRadius: "2px" }}
        whileTap={{ scale: 0.98 }}
      >
        {added ? (
          <span className="flex items-center gap-2"><Check size={13} /> Added</span>
        ) : (
          <span className="flex items-center gap-2"><ShoppingBag size={13} strokeWidth={1.8} /> Add to Cart — ${product.price * qty}</span>
        )}
      </motion.button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Main page
───────────────────────────────────────────────────────────────────────── */
export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    if (typeof window !== "undefined") router.push("/");
    return null;
  }

  return (
    <div style={{ background: "#fafaf8", minHeight: "100vh" }}>
      <Navbar />

      {/* ── DESKTOP: split screen ── */}
      <div className="hidden lg:flex items-start" style={{ paddingTop: `${NAVBAR_H}px` }}>
        {/* Left — scrollable storytelling */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <HeroSection product={product} />
          <StatementSection product={product} />
          <BenefitsSection product={product} />
          <ScrollVideoSection product={product} />
          <HighlightsSection product={product} />
        </div>

        {/* Right — sticky purchase panel */}
        <div
          style={{
            width: "440px",
            flexShrink: 0,
            position: "sticky",
            top: `${NAVBAR_H}px`,
            height: `calc(100vh - ${NAVBAR_H}px)`,
          }}
        >
          <StickyPanel product={product} />
        </div>
      </div>

      {/* ── MOBILE: stacked ── */}
      <div className="lg:hidden" style={{ paddingTop: `${NAVBAR_H}px` }}>
        <MobilePanel product={product} />
        <HeroSection product={product} />
        <StatementSection product={product} />
        <BenefitsSection product={product} />
        <ScrollVideoSection product={product} />
        <HighlightsSection product={product} />
      </div>
    </div>
  );
}
