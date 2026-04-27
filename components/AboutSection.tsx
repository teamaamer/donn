"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const stats = [
    { value: "100%", label: "Natural Ingredients" },
    { value: "No", label: "Harsh Chemicals" },
    { value: "6+", label: "Premium Products" },
    { value: "∞", label: "Confidence Delivered" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-40 lg:py-64 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Ambient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,169,110,0.07) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          {/* Text */}
          <div>
            <motion.span
              className="block text-[10px] tracking-[0.55em] uppercase mb-6 font-light"
              style={{ color: "#c9a96e", fontFamily: "var(--font-inter)" }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.8 }}
            >
              About EL DON
            </motion.span>

            <motion.h2
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-tight text-white mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Grooming is
              <br />
              <em>an art form.</em>
            </motion.h2>

            <motion.div
              className="h-px w-16 mb-8"
              style={{ background: "linear-gradient(90deg, #c9a96e, transparent)", transformOrigin: "left" }}
              animate={{ scaleX: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />

            <motion.p
              className="text-[0.95rem] leading-relaxed font-light mb-6"
              style={{ color: "rgba(250,250,248,0.5)", fontFamily: "var(--font-inter)" }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 1, delay: 0.25 }}
            >
              EL DON was born from a simple belief: that a man who takes care of himself
              takes on the world differently. We craft premium grooming products that
              perform as beautifully as they look.
            </motion.p>

            <motion.p
              className="text-[0.95rem] leading-relaxed font-light"
              style={{ color: "rgba(250,250,248,0.35)", fontFamily: "var(--font-inter)" }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 1, delay: 0.35 }}
            >
              Every formula is developed with premium natural ingredients, meticulously
              tested, and housed in packaging worthy of a shelf-top display. No compromises.
              No shortcuts.
            </motion.p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="relative p-8 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(201,169,110,0.12)",
                }}
                animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.1 }}
              >
                <p
                  className="text-4xl lg:text-5xl font-light mb-2"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#c9a96e" }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[10px] tracking-[0.3em] uppercase font-light"
                  style={{ color: "rgba(250,250,248,0.4)", fontFamily: "var(--font-inter)" }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
