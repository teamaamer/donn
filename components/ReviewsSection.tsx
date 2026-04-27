"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Marcus A.",
    initials: "MA",
    rating: 5,
    product: "Clay Pomade",
    text: "Finally a pomade that actually holds without making my hair feel like cardboard. The matte finish is perfect — looks natural all day.",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "James K.",
    initials: "JK",
    rating: 5,
    product: "Mint Face Mask",
    text: "My skin feels completely different after using this. The mint sensation is incredible and my pores look smaller. Game changer.",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Daniel R.",
    initials: "DR",
    rating: 5,
    product: "Hair Oil",
    text: "Used it once and my hair feels transformed. The frizz is gone and it has this beautiful natural sheen without feeling greasy. Worth every penny.",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Omar S.",
    initials: "OS",
    rating: 5,
    product: "Sculpting Gel",
    text: "The hold is incredible and it washes out so cleanly. I've tried every gel on the market and nothing comes close to EL DON.",
    date: "1 week ago",
  },
  {
    id: 5,
    name: "Luca M.",
    initials: "LM",
    rating: 5,
    product: "Clay Pomade",
    text: "The packaging alone made me feel like I was buying something special. The product delivers on that promise — elite quality.",
    date: "5 days ago",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          fill={i < count ? "#c9a96e" : "transparent"}
          stroke={i < count ? "#c9a96e" : "#d4c9b8"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: (typeof reviews)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      className="relative p-8 rounded-2xl flex flex-col gap-5"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
      }}
    >
      {/* Top */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-medium tracking-wider"
            style={{ background: "linear-gradient(135deg, #1a1410, #2a2218)", color: "#c9a96e" }}
          >
            {review.initials}
          </div>
          <div>
            <p
              className="text-sm font-light tracking-wide"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "1rem" }}
            >
              {review.name}
            </p>
            <p
              className="text-[10px] tracking-[0.2em] uppercase font-light"
              style={{ color: "#c9a96e", fontFamily: "var(--font-inter)" }}
            >
              {review.product}
            </p>
          </div>
        </div>
        <StarRating count={review.rating} />
      </div>

      {/* Divider */}
      <div
        className="h-px w-full opacity-40"
        style={{ background: "linear-gradient(90deg, rgba(201,169,110,0.3), transparent)" }}
      />

      {/* Text */}
      <p
        className="text-[0.9rem] leading-relaxed font-light"
        style={{ color: "#3a3630", fontFamily: "var(--font-inter)" }}
      >
        "{review.text}"
      </p>

      <p
        className="text-[9px] tracking-[0.3em] uppercase font-light mt-auto"
        style={{ color: "#b0a898" }}
      >
        {review.date}
      </p>

      {/* Gold accent corner */}
      <div
        className="absolute top-0 right-0 w-16 h-16 rounded-2xl opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 100% 0%, #c9a96e 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

export default function ReviewsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-10% 0px" });

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section
      className="py-32 lg:py-48 px-6 lg:px-12"
      style={{ background: "#f4f3f0" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <motion.span
              className="block text-[10px] tracking-[0.55em] uppercase mb-5 font-light"
              style={{ color: "#c9a96e", fontFamily: "var(--font-inter)" }}
              animate={{ opacity: isTitleInView ? 1 : 0, y: isTitleInView ? 0 : 20 }}
              transition={{ duration: 0.8 }}
            >
              Client Reviews
            </motion.span>
            <motion.h2
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-tight"
              style={{ fontFamily: "var(--font-cormorant)", color: "#0a0a0a" }}
              animate={{ opacity: isTitleInView ? 1 : 0, y: isTitleInView ? 0 : 30 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              What they're
              <br />
              <em>saying.</em>
            </motion.h2>
          </div>

          {/* Average rating */}
          <motion.div
            className="flex items-center gap-4"
            animate={{ opacity: isTitleInView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span
              className="text-5xl font-light"
              style={{ fontFamily: "var(--font-cormorant)", color: "#0a0a0a" }}
            >
              {avgRating}
            </span>
            <div className="flex flex-col gap-2">
              <StarRating count={5} />
              <p
                className="text-[9px] tracking-[0.3em] uppercase font-light"
                style={{ color: "#8a8680", fontFamily: "var(--font-inter)" }}
              >
                {reviews.length} reviews
              </p>
            </div>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
