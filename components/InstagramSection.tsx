"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const GOLD = "#C8A96A";
const INSTAGRAM_URL = "https://www.instagram.com/eldon_barbershop/";

const posts = [
  { src: "/images/products/claywax.png", alt: "Clay Wax" },
  { src: "/images/products/irongel.png", alt: "Iron Gel" },
  { src: "/images/products/goldgum.png", alt: "Gold Gum" },
  { src: "/images/products/hairoil.png", alt: "Hair Oil" },
  { src: "/images/products/facemask.png", alt: "Face Mask" },
  { src: "/images/products/beardwash.png", alt: "Beard Wash" },
  { src: "/images/products/tayugm.png", alt: "Tayger Gum" },
  { src: "/images/products/shampoo.png", alt: "Shampoo" },
  { src: "/images/products/facecream.png", alt: "Face Cream" },
];

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export default function InstagramSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-5% 0px", once: true });
  const { t } = useLanguage();

  return (
    <section
      ref={ref}
      style={{
        background: "#0a0a0a",
        paddingTop: "100px",
        paddingBottom: "100px",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "64px" }}>
          <motion.div
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.7 }}
            style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}
          >
            <div style={{ color: GOLD }}><InstagramIcon /></div>
            <span style={{ fontFamily: "var(--font-inter)", fontSize: "11px", letterSpacing: "0.45em", textTransform: "uppercase", color: GOLD, fontWeight: 500 }}>
              Instagram
            </span>
          </motion.div>

          <motion.h2
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: "12px" }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 24 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            {t("instagram_title")}
          </motion.h2>

          <motion.p
            style={{ fontFamily: "var(--font-inter)", fontSize: "13px", color: "rgba(255,255,255,0.35)", fontWeight: 300, letterSpacing: "0.02em" }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {t("instagram_sub")}
          </motion.p>
        </div>

        {/* 3×3 Grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "4px", marginBottom: "52px" }}
          className="sm:gap-2 md:gap-3"
        >
          {posts.map((post, i) => (
            <motion.a
              key={post.src}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", display: "block", cursor: "pointer", background: "#111" }}
              animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
              whileHover="hovered"
            >
              <motion.div
                className="absolute inset-0"
                variants={{ hovered: { scale: 1.07 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 640px) 33vw, 400px"
                  className="object-cover"
                  style={{ objectPosition: "center" }}
                />
              </motion.div>

              <motion.div
                className="absolute inset-0"
                style={{ background: "rgba(0,0,0,0)" }}
                variants={{ hovered: { background: "rgba(0,0,0,0.42)" } }}
                transition={{ duration: 0.3 }}
              />

              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{ opacity: 0, color: "#fff" }}
                variants={{ hovered: { opacity: 1 } }}
                transition={{ duration: 0.25 }}
              >
                <HeartIcon />
              </motion.div>
            </motion.a>
          ))}
        </div>

        {/* Handle + CTA */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
          <motion.p
            style={{ fontFamily: "var(--font-inter)", fontSize: "13px", color: "rgba(255,255,255,0.25)", fontWeight: 300, letterSpacing: "0.06em" }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {t("instagram_handle")}
          </motion.p>

          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 36px",
              border: `1px solid ${GOLD}`,
              color: GOLD,
              fontFamily: "var(--font-inter)",
              fontSize: "11px",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              fontWeight: 600,
              textDecoration: "none",
              borderRadius: "2px",
              transition: "background 0.28s, color 0.28s",
            }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 12 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            whileHover={{ background: GOLD, color: "#000" }}
            whileTap={{ scale: 0.97 }}
          >
            <InstagramIcon />
            {t("instagram_cta")}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
