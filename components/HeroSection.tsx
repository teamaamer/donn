"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t, isHe } = useLanguage();
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Slow zoom-in on hero image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/donnhero.png"
          alt="EL DON Premium Grooming"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Centered content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        {/* Tag line */}
        <motion.p
          className="text-[10px] tracking-[0.55em] uppercase font-light mb-6"
          style={{ color: "#C8A96A", fontFamily: "var(--font-inter)" }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("hero_tag")}
        </motion.p>

        {/* Main heading */}
        <motion.h1
          className="text-[clamp(3rem,8.5vw,7.5rem)] font-bold uppercase leading-none tracking-tight text-white mb-9"
          style={{
            fontFamily: isHe ? "var(--font-inter)" : "var(--font-cormorant)",
            letterSpacing: isHe ? "0.02em" : "0.04em",
          }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {isHe ? (
            <>
              <span style={{ color: "#C8A96A" }}>EL DON</span>
              <br />
              {t("hero_heading")}
            </>
          ) : (
            <>
              What&apos;s Your
              <br />
              <span style={{ color: "#C8A96A" }}>Style</span>
            </>
          )}
        </motion.h1>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="#products">
            <motion.span
              className="inline-block px-12 py-4 text-[11px] tracking-[0.4em] uppercase font-semibold cursor-pointer"
              style={{
                background: ctaHovered ? "#fff" : "#C8A96A",
                color: "#000",
                fontFamily: "var(--font-inter)",
                transition: "background 0.22s ease",
              }}
              onHoverStart={() => setCtaHovered(true)}
              onHoverEnd={() => setCtaHovered(false)}
              whileTap={{ scale: 0.97 }}
            >
              {t("hero_cta")}
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
