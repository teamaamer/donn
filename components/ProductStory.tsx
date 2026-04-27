"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";

interface StoryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  type: "clay" | "gel" | "mask" | "oil";
  accent: string;
  bgDark: string;
}

const stories: StoryItem[] = [
  {
    id: "clay",
    name: "Clay Pomade",
    tagline: "Strong hold. Natural finish.",
    description: "Medium-strong hold with a matte finish that keeps your style in place all day without the stiffness.",
    type: "clay",
    accent: "#c9a96e",
    bgDark: "#0f0c09",
  },
  {
    id: "gel",
    name: "Sculpting Gel",
    tagline: "Control. Shine. Precision.",
    description: "Superior hold with a clean, high-gloss finish. Define every strand with surgical precision.",
    type: "gel",
    accent: "#7ec8e3",
    bgDark: "#080c10",
  },
  {
    id: "mask",
    name: "Mint Face Mask",
    tagline: "Clean. Refresh. Restore.",
    description: "Deep-cleansing kaolin clay with peppermint extract. Purify pores and awaken the skin.",
    type: "mask",
    accent: "#6fcf97",
    bgDark: "#07100b",
  },
  {
    id: "oil",
    name: "Nourishing Hair Oil",
    tagline: "Nourish. Strengthen. Protect.",
    description: "Argan and jojoba oil complex. Eliminate frizz, restore shine, and fortify every strand.",
    type: "oil",
    accent: "#e2b96e",
    bgDark: "#100d06",
  },
];

function StorySection({ story, index }: { story: StoryItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px", once: false });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 25 });

  const productY = useTransform(smooth, [0, 1], [60, -60]);
  const lidY = useTransform(smooth, [0.2, 0.7], [0, -100]);
  const lidOpacity = useTransform(smooth, [0.15, 0.5], [1, 0]);
  const particleOpacity = useTransform(smooth, [0.3, 0.5, 0.85], [0, 1, 0]);

  const isRight = index % 2 === 1;

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: story.bgDark }}
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        style={{
          background: `radial-gradient(ellipse 50% 50% at ${isRight ? "65%" : "35%"} 50%, ${story.accent}18 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-32 w-full grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text side */}
        <motion.div
          className={`${isRight ? "lg:order-2" : ""} z-10`}
          animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : (isRight ? 50 : -50) }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="text-[10px] tracking-[0.55em] uppercase font-light mb-6 block"
            style={{ color: story.accent, fontFamily: "var(--font-inter)" }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            EL DON — {String(index + 1).padStart(2, "0")}
          </motion.span>

          <motion.h2
            className="text-[clamp(2.2rem,5vw,4rem)] font-light leading-tight text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {story.name}
          </motion.h2>

          <motion.div
            className="h-px w-16 mb-6"
            animate={{ scaleX: isInView ? 1 : 0, opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ transformOrigin: "left", background: `linear-gradient(90deg, ${story.accent}, transparent)` }}
          />

          <motion.p
            className="text-[clamp(1.1rem,2vw,1.5rem)] font-light italic mb-5"
            style={{ color: story.accent, fontFamily: "var(--font-cormorant)" }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 1, delay: 0.25 }}
          >
            "{story.tagline}"
          </motion.p>

          <motion.p
            className="text-[0.875rem] leading-relaxed font-light max-w-sm"
            style={{ color: "rgba(250,250,248,0.5)", fontFamily: "var(--font-inter)" }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 1, delay: 0.35 }}
          >
            {story.description}
          </motion.p>

          <motion.button
            className="mt-10 px-8 py-3 text-[10px] tracking-[0.35em] uppercase font-light border story-btn"
            style={{
              "--btn-border": `${story.accent}40`,
              "--btn-border-hover": story.accent,
              "--btn-bg-hover": `${story.accent}10`,
              borderColor: `${story.accent}40`,
              color: story.accent,
              fontFamily: "var(--font-inter)",
              transition: "background-color 0.3s ease, border-color 0.3s ease",
            } as React.CSSProperties}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            Explore Product
          </motion.button>
        </motion.div>

        {/* Product visual side */}
        <motion.div
          className={`${isRight ? "lg:order-1" : ""} flex items-center justify-center z-10`}
          style={{ y: productY }}
        >
          <div className="relative">
            {story.type === "oil" ? (
              <OilBottle story={story} lidY={lidY} lidOpacity={lidOpacity} particleOpacity={particleOpacity} isInView={isInView} />
            ) : (
              <JarProduct story={story} lidY={lidY} lidOpacity={lidOpacity} particleOpacity={particleOpacity} isInView={isInView} />
            )}
          </div>
        </motion.div>
      </div>

      {/* Separator line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-10"
        style={{ background: `linear-gradient(90deg, transparent, ${story.accent}, transparent)` }}
      />
    </div>
  );
}

function JarProduct({
  story,
  lidY,
  lidOpacity,
  particleOpacity,
  isInView,
}: {
  story: StoryItem;
  lidY: any;
  lidOpacity: any;
  particleOpacity: any;
  isInView: boolean;
}) {
  const particles =
    story.type === "mask"
      ? ["🌿", "✦", "🌿", "✦", "🌿"]
      : ["✦", "·", "✦", "·", "✦"];

  return (
    <div className="relative flex flex-col items-center">
      {/* Particles */}
      <motion.div
        className="absolute -inset-16 pointer-events-none"
        style={{ opacity: particleOpacity }}
      >
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute text-sm select-none"
            style={{
              color: story.accent,
              left: `${15 + i * 18}%`,
              top: `${20 + (i % 3) * 25}%`,
              opacity: 0.6,
              fontSize: story.type === "mask" ? "1rem" : "0.5rem",
            }}
            animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          >
            {p}
          </motion.span>
        ))}
      </motion.div>

      {/* Lid */}
      <motion.div style={{ y: lidY, opacity: lidOpacity }}>
        <div
          className="w-40 h-12 lg:w-52 lg:h-16 rounded-t-full relative"
          style={{
            background: `linear-gradient(180deg, #2a2520 0%, #1a1410 100%)`,
            boxShadow: `0 -2px 20px rgba(0,0,0,0.6), inset 0 1px 0 ${story.accent}40`,
          }}
        >
          <div
            className="absolute inset-x-0 top-0 h-0.5 rounded-full mx-4"
            style={{ background: `linear-gradient(90deg, transparent, ${story.accent}, ${story.accent}dd, ${story.accent}, transparent)` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-[7px] tracking-[0.55em] uppercase font-light"
              style={{ color: story.accent, fontFamily: "var(--font-inter)" }}
            >
              EL DON
            </span>
          </div>
        </div>
      </motion.div>

      {/* Jar */}
      <motion.div
        animate={{ y: isInView ? [0, -8, 0] : 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-44 h-40 lg:w-56 lg:h-52 rounded-2xl relative overflow-hidden"
          style={{
            background: `linear-gradient(160deg, #1e1a16 0%, #0f0c09 60%, #1a1612 100%)`,
            boxShadow: `0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px ${story.accent}25, inset 0 1px 0 rgba(255,255,255,0.04)`,
          }}
        >
          <div
            className="absolute top-0 left-0 w-1/3 h-full opacity-15"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.2) 0%, transparent 100%)" }}
          />
          <div
            className="absolute inset-x-0 bottom-10 h-0.5"
            style={{ background: `linear-gradient(90deg, transparent, ${story.accent}80, ${story.accent}cc, ${story.accent}80, transparent)` }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span
              className="text-[clamp(0.9rem,2vw,1.3rem)] tracking-[0.4em] uppercase font-light text-white"
              style={{ fontFamily: "var(--font-cormorant)", opacity: 0.95 }}
            >
              EL DON
            </span>
            <div
              className="h-px w-12"
              style={{ background: `linear-gradient(90deg, transparent, ${story.accent}, transparent)` }}
            />
            <span
              className="text-[7px] tracking-[0.4em] uppercase font-light"
              style={{ color: story.accent, fontFamily: "var(--font-inter)" }}
            >
              {story.name}
            </span>
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-16 opacity-20"
            style={{ background: `linear-gradient(0deg, ${story.accent}30 0%, transparent 100%)` }}
          />
        </div>

        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-xl opacity-50"
          style={{ background: "rgba(0,0,0,0.9)" }}
        />
      </motion.div>
    </div>
  );
}

function OilBottle({
  story,
  lidY,
  lidOpacity,
  particleOpacity,
  isInView,
}: {
  story: StoryItem;
  lidY: any;
  lidOpacity: any;
  particleOpacity: any;
  isInView: boolean;
}) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Oil drop */}
      <motion.div
        className="absolute -top-8 left-1/2 -translate-x-1/2"
        style={{ opacity: particleOpacity }}
        animate={{ y: [0, 40, 80], opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeIn", delay: 1 }}
      >
        <div
          className="w-2 h-4 rounded-full"
          style={{
            background: `linear-gradient(180deg, ${story.accent}cc, ${story.accent})`,
            boxShadow: `0 0 8px ${story.accent}60`,
          }}
        />
      </motion.div>

      {/* Pump head — auto-presses */}
      <motion.div
        style={{ y: lidY }}
        animate={{ y: isInView ? [0, 6, 0] : 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="flex flex-col items-center">
          {/* Pump nozzle */}
          <div
            className="w-20 h-2 rounded-full"
            style={{
              background: `linear-gradient(90deg, #1a1a1a, #2a2520)`,
              boxShadow: `inset 0 1px 0 ${story.accent}30`,
            }}
          />
          <div
            className="w-3 h-10"
            style={{ background: "linear-gradient(180deg, #1a1a1a, #2a2520)" }}
          />
        </div>
      </motion.div>

      {/* Bottle body */}
      <motion.div
        animate={{ y: isInView ? [0, -6, 0] : 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-36 h-64 lg:w-44 lg:h-80 rounded-2xl relative overflow-hidden"
          style={{
            background: "linear-gradient(160deg, #1e1a16 0%, #0f0c09 60%, #1a1612 100%)",
            boxShadow: `0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px ${story.accent}25, inset 0 1px 0 rgba(255,255,255,0.04)`,
          }}
        >
          <div
            className="absolute top-0 left-0 w-1/3 h-full opacity-15"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.2) 0%, transparent 100%)" }}
          />
          <div
            className="absolute inset-x-0"
            style={{ top: "35%", height: "1px", background: `linear-gradient(90deg, transparent, ${story.accent}80, ${story.accent}cc, ${story.accent}80, transparent)` }}
          />
          <div
            className="absolute inset-x-0"
            style={{ top: "65%", height: "1px", background: `linear-gradient(90deg, transparent, ${story.accent}40, transparent)` }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span
              className="text-[1.1rem] tracking-[0.4em] uppercase font-light text-white"
              style={{ fontFamily: "var(--font-cormorant)", opacity: 0.95 }}
            >
              EL DON
            </span>
            <div className="h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${story.accent}, transparent)` }} />
            <span
              className="text-[7px] tracking-[0.4em] uppercase"
              style={{ color: story.accent, fontFamily: "var(--font-inter)" }}
            >
              Hair Oil
            </span>
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-16 opacity-20"
            style={{ background: `linear-gradient(0deg, ${story.accent}30 0%, transparent 100%)` }}
          />
        </div>

        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-xl opacity-50"
          style={{ background: "rgba(0,0,0,0.9)" }}
        />
      </motion.div>
    </div>
  );
}

export default function ProductStory() {
  return (
    <section id="story">
      {stories.map((story, index) => (
        <StorySection key={story.id} story={story} index={index} />
      ))}
    </section>
  );
}
