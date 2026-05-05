"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
import type { Product } from "@/lib/products";
import Navbar from "@/components/Navbar";
import FrameScrubber from "@/components/FrameScrubber";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { getProductContent } from "@/lib/productContent";

const NAVBAR_H = 88;
const GOLD = "var(--gold)";

function HeroSection({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const tagline = lc.tagline ?? product.tagline;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "250vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: `${NAVBAR_H}px`,
          height: `calc(100vh - ${NAVBAR_H}px)`,
          overflow: "hidden",
        }}
      >
        {product.frames ? (
          <FrameScrubber
            dir={product.frames.dir}
            count={product.frames.count}
            width={product.frames.width}
            height={product.frames.height}
            scrollProgress={scrollYProgress}
          />
        ) : product.video ? (
          <div className="absolute inset-0">
            <video muted playsInline autoPlay loop className="w-full h-full object-cover">
              <source src={product.video} type="video/mp4" />
            </video>
          </div>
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
            {tagline}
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

function StatementSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-20% 0px", once: false });
  const { lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const statement = lc.statement ?? product.statement;
  const description = lc.description ?? product.description;

  return (
    <div
      ref={ref}
      className="relative flex items-center"
      style={{ minHeight: "85vh", background: "var(--white)", padding: "100px 64px" }}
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
            color: "var(--black)",
            fontStyle: "italic",
          }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          "{statement}"
        </motion.h2>
        <motion.p
          className="mt-8 text-sm font-light leading-relaxed"
          style={{ color: "rgba(0,0,0,0.45)", fontFamily: "var(--font-inter)", maxWidth: "480px" }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 14 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {description}
        </motion.p>
      </div>
    </div>
  );
}

function BenefitsSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-15% 0px", once: true });
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const benefits = lc.benefits ?? product.benefits;

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        minHeight: "100vh",
        background: "var(--grey-soft)",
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
        {t("key_benefits")}
      </motion.p>
      <motion.h3
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
          fontWeight: 700,
          color: "var(--black)",
          marginBottom: "60px",
        }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 24 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        {t("why_it_works")}
      </motion.h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "560px" }}>
        {benefits.map((benefit, i) => (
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

function ScrollVideoSection({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isTextInView = useInView(textRef, { once: false });
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const usage = lc.usage ?? product.usage;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  if (!product.frames && !product.video) return <div ref={containerRef} />;

  return (
    <div ref={containerRef} style={{ height: "200vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: `calc(100vh - ${NAVBAR_H}px)`,
          overflow: "hidden",
        }}
      >
        {product.frames ? (
          <FrameScrubber
            dir={product.frames.dir}
            count={product.frames.count}
            width={product.frames.width}
            height={product.frames.height}
            scrollProgress={scrollYProgress}
          />
        ) : (
          <video muted playsInline autoPlay loop className="w-full h-full object-cover">
            <source src={product.video} type="video/mp4" />
          </video>
        )}

        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)" }}
        />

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
              {t("how_to_use")}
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
              {usage}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HighlightsSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-15% 0px", once: true });
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const usage = lc.usage ?? product.usage;

  return (
    <div
      ref={ref}
      style={{
        minHeight: "60vh",
        background: "var(--white)",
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
        {t("product_details")}
      </motion.p>
      <motion.h3
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
          fontWeight: 700,
          color: "var(--black)",
          marginBottom: "52px",
        }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
        transition={{ duration: 0.85, delay: 0.1 }}
      >
        {t("the_specs")}
      </motion.h3>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", maxWidth: "480px" }}>
        {product.highlights.map((h, i) => (
          <motion.div
            key={h.label}
            style={{
              background: "var(--grey-soft)",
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

      {!product.video && (
        <motion.div
          className="mt-16"
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <p className="text-[10px] tracking-[0.45em] uppercase mb-4 font-light" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
            {t("how_to_use")}
          </p>
          <p
            className="text-sm font-light leading-relaxed"
            style={{ color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-inter)", maxWidth: "480px", lineHeight: 1.9 }}
          >
            {usage}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function HowToUseSection({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-10% 0px", once: true });
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const usage = lc.usage ?? product.usage;

  const steps = usage
    .split(/\.\s+/)
    .map((s) => s.replace(/\.$/, "").trim())
    .filter(Boolean);

  return (
    <div
      ref={ref}
      style={{
        minHeight: "80vh",
        background: "#0a0a0a",
        padding: "100px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 55% 45% at 20% 50%, ${GOLD}09 0%, transparent 70%)` }}
      />
      <div className="relative z-10" style={{ maxWidth: "680px" }}>
        <motion.p
          className="text-[10px] tracking-[0.55em] uppercase mb-4 font-light"
          style={{ color: GOLD, fontFamily: "var(--font-inter)" }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.7 }}
        >
          {t("how_to_use")}
        </motion.p>
        <motion.h3
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(1.8rem, 3vw, 3rem)",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "12px",
            lineHeight: 1.1,
          }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 24 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          {product.name}
        </motion.h3>
        <motion.p
          className="text-sm font-light mb-14"
          style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-inter)" }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {t("how_to_use_sub")}
        </motion.p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-6"
              style={{
                paddingBottom: i < steps.length - 1 ? "32px" : "0",
                borderBottom: i < steps.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                marginBottom: i < steps.length - 1 ? "32px" : "0",
              }}
              animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : -20 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.08 }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: `1px solid ${GOLD}40`,
                  background: `${GOLD}0D`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", fontWeight: 600, color: GOLD, lineHeight: 1 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div style={{ paddingTop: "10px" }}>
                <p className="text-[10px] tracking-[0.4em] uppercase mb-1.5 font-light" style={{ color: GOLD, fontFamily: "var(--font-inter)", opacity: 0.7 }}>
                  {t("step")} {i + 1}
                </p>
                <p className="text-sm font-light leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-inter)", lineHeight: 1.8 }}>
                  {step}.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AddToCartButton({
  product,
  variantId,
  qty,
}: {
  product: Product;
  variantId?: string;
  qty: number;
}) {
  const { addToCart, isLoading } = useCart();
  const [added, setAdded] = useState(false);
  const { t } = useLanguage();

  const handleAdd = async () => {
    if (variantId) {
      await addToCart(variantId, qty);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <motion.button
      onClick={handleAdd}
      disabled={isLoading}
      className={`cart-btn mb-3${added ? " cart-btn--added" : ""}`}
      whileTap={{ scale: 0.98 }}
    >
      <AnimatePresence mode="wait">
        {added ? (
          <motion.span key="done" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Check size={13} />
            {t("added_to_cart")}
          </motion.span>
        ) : (
          <motion.span key="add" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <ShoppingBag size={13} strokeWidth={1.8} />
            {isLoading ? "Adding…" : t("add_to_cart")}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function StickyPanel({ product, variantId }: { product: Product; variantId?: string }) {
  const [qty, setQty] = useState(1);
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const tagline = lc.tagline ?? product.tagline;
  const benefits = lc.benefits ?? product.benefits;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "24px 32px",
        borderLeft: "1px solid rgba(0,0,0,0.08)",
        overflow: "hidden",
        background: "var(--white)",
      }}
    >
      <div
        className="relative w-full flex-shrink-0 mb-4"
        style={{ height: "160px", background: "var(--grey-soft)", borderRadius: "4px", overflow: "hidden" }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill sizes="440px"
          className="object-contain"
          style={{ padding: "8%" }}
          priority
        />
      </div>

      <p className="text-[9px] tracking-[0.5em] uppercase mb-1 font-medium" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
        {product.category}
      </p>
      <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.9rem", fontWeight: 700, color: "var(--black)", lineHeight: 1, marginBottom: "4px" }}>
        {product.name}
      </h2>
      <p className="italic mb-3" style={{ color: "rgba(0,0,0,0.4)", fontFamily: "var(--font-cormorant)", fontSize: "0.9rem" }}>
        {tagline}
      </p>

      <div className="flex items-baseline gap-2 mb-3">
        <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.9rem", fontWeight: 700, color: "var(--black)", lineHeight: 1 }}>
          ${product.price}
        </span>
        <span className="text-[9px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.3)", fontFamily: "var(--font-inter)" }}>
          {product.highlights.find(h => h.label === "Size")?.value ?? ""}
        </span>
      </div>

      <div className="mb-3" style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

      <div className="flex flex-col gap-2 mb-3">
        {benefits.slice(0, 3).map((b) => (
          <div key={b} className="flex items-center gap-3">
            <div
              className="flex-shrink-0 flex items-center justify-center rounded-full"
              style={{ width: "14px", height: "14px", background: `${GOLD}18`, border: `1px solid ${GOLD}55` }}
            >
              <Check size={7} style={{ color: GOLD }} />
            </div>
            <span className="text-[11px] font-light" style={{ color: "rgba(0,0,0,0.55)", fontFamily: "var(--font-inter)" }}>
              {b}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-3" style={{ height: "1px", background: "rgba(0,0,0,0.07)" }} />

      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>
          {t("quantity")}
        </span>
        <div className="flex items-center" style={{ border: "1px solid rgba(0,0,0,0.12)", borderRadius: "2px" }}>
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="flex items-center justify-center transition-colors hover:bg-black/5"
            style={{ width: "32px", height: "32px", color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
          >
            −
          </button>
          <span className="flex items-center justify-center text-sm" style={{ width: "32px", color: "var(--black)", fontFamily: "var(--font-inter)" }}>
            {qty}
          </span>
          <button
            onClick={() => setQty(qty + 1)}
            className="flex items-center justify-center transition-colors hover:bg-black/5"
            style={{ width: "32px", height: "32px", color: "rgba(0,0,0,0.5)", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
          >
            +
          </button>
        </div>
      </div>

      <AddToCartButton product={product} variantId={variantId} qty={qty} />

      <Link href="/#products" className="back-link">
        <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.3em] uppercase font-light" style={{ fontFamily: "var(--font-inter)" }}>
          <ArrowLeft size={10} />
          {t("back_to_products")}
        </div>
      </Link>
    </div>
  );
}

function MobilePanel({ product, variantId }: { product: Product; variantId?: string }) {
  const [qty, setQty] = useState(1);
  const { addToCart, isLoading } = useCart();
  const [added, setAdded] = useState(false);
  const { t, lang } = useLanguage();
  const lc = lang !== "en" ? getProductContent(product.id, lang) : {};
  const tagline = lc.tagline ?? product.tagline;
  const benefits = lc.benefits ?? product.benefits;

  const handleAdd = async () => {
    if (variantId) await addToCart(variantId, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div style={{ background: "var(--white)", padding: "32px 20px 40px" }}>
      <Link href="/#products">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase font-light mb-8" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>
          <ArrowLeft size={10} />
          {t("back")}
        </div>
      </Link>

      <div className="relative w-full mb-7" style={{ aspectRatio: "1/1", background: "var(--grey-soft)", borderRadius: "4px", overflow: "hidden" }}>
        <Image src={product.image} alt={product.name} fill sizes="100vw" className="object-contain" style={{ padding: "10%" }} priority />
      </div>

      <p className="text-[9px] tracking-[0.5em] uppercase mb-2 font-medium" style={{ color: GOLD, fontFamily: "var(--font-inter)" }}>
        {product.category}
      </p>
      <h2 style={{ fontFamily: "var(--font-cormorant)", fontSize: "2.2rem", fontWeight: 700, color: "var(--black)", lineHeight: 1, marginBottom: "8px" }}>
        {product.name}
      </h2>
      <p className="text-sm italic mb-5" style={{ color: "rgba(0,0,0,0.4)", fontFamily: "var(--font-cormorant)" }}>
        {tagline}
      </p>

      <div className="flex items-baseline gap-2 mb-5">
        <span style={{ fontFamily: "var(--font-cormorant)", fontSize: "2rem", fontWeight: 700, color: "var(--black)" }}>
          ${product.price}
        </span>
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(0,0,0,0.07)" }} />

      <div className="flex flex-col gap-2.5 mb-6">
        {benefits.slice(0, 3).map((b) => (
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
        <span className="text-[10px] tracking-[0.3em] uppercase font-light" style={{ color: "rgba(0,0,0,0.35)", fontFamily: "var(--font-inter)" }}>{t("quantity")}</span>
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
        disabled={isLoading}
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

export default function ProductPageClient({
  product,
  variantId,
}: {
  product: Product;
  variantId?: string;
}) {
  const router = useRouter();

  if (!product) {
    if (typeof window !== "undefined") router.push("/");
    return null;
  }

  return (
    <div style={{ background: "var(--white)", minHeight: "100vh" }}>
      <Navbar />

      <div className="hidden lg:flex items-start" style={{ paddingTop: `${NAVBAR_H}px` }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <HeroSection product={product} />
          <StatementSection product={product} />
          <BenefitsSection product={product} />
          <ScrollVideoSection product={product} />
          <HowToUseSection product={product} />
          <HighlightsSection product={product} />
        </div>

        <div
          style={{
            width: "440px",
            flexShrink: 0,
            position: "sticky",
            top: `${NAVBAR_H}px`,
            height: `calc(100vh - ${NAVBAR_H}px)`,
            overflow: "hidden",
          }}
        >
          <StickyPanel product={product} variantId={variantId} />
        </div>
      </div>

      <div className="lg:hidden" style={{ paddingTop: `${NAVBAR_H}px` }}>
        <MobilePanel product={product} variantId={variantId} />
        <HeroSection product={product} />
        <StatementSection product={product} />
        <BenefitsSection product={product} />
        <ScrollVideoSection product={product} />
        <HowToUseSection product={product} />
        <HighlightsSection product={product} />
      </div>
    </div>
  );
}
