"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { useLanguage, productTranslationKey, categoryTranslationKey } from "@/context/LanguageContext";

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-6% 0px" });
  const [hovered, setHovered] = useState(false);
  const { t, isHe } = useLanguage();

  const nameKey = productTranslationKey[product.id];
  const catKey = categoryTranslationKey[product.category];
  const displayName = nameKey ? t(nameKey) : product.name;
  const displayCat = catKey ? t(catKey) : product.category;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.09,
      }}
      /* Fixed card width drives the flex layout — 4 per row on desktop */
      className="product-card-width"
      style={{ flexShrink: 0 }}
    >
      <Link href={`/products/${product.id}`}>
        <motion.article
          className="cursor-pointer w-full"
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          style={{ textAlign: isHe ? "right" : "left" }}
        >
          {/* Square image container — identical for every card */}
          <motion.div
            className="relative overflow-hidden mb-4"
            style={{
              width: "100%",
              aspectRatio: "1 / 1",
              background: "#f5f4f2",
              boxShadow: hovered
                ? "0 16px 44px rgba(0,0,0,0.13)"
                : "0 2px 8px rgba(0,0,0,0.05)",
              transition: "box-shadow 0.4s ease",
            }}
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Image — zooms slightly on hover */}
            <div
              className="absolute inset-0"
              style={{
                transition: "transform 0.65s ease",
                transform: hovered ? "scale(1.07)" : "scale(1)",
              }}
            >
              <Image
                src={product.image}
                alt={displayName}
                fill
                sizes="270px"
                className="object-contain"
                style={{ padding: "12%" }}
              />
            </div>

            {/* Gold bottom line slides in on hover */}
            <motion.div
              className="absolute bottom-0 inset-x-0"
              style={{
                height: "2px",
                background: "#C8A96A",
                transformOrigin: isHe ? "right" : "left",
              }}
              animate={{ scaleX: hovered ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* Text block */}
          <div style={{ padding: "0 2px" }}>
            {/* Name + Price on same row */}
            <div
              className="flex items-start justify-between gap-3"
              style={{ flexDirection: isHe ? "row-reverse" : "row" }}
            >
              <h3
                className="text-[0.875rem] font-semibold leading-snug flex-1 min-w-0"
                style={{ color: "#0a0a0a", fontFamily: "var(--font-inter)" }}
              >
                {displayName}
              </h3>
              <span
                className="text-[0.875rem] font-semibold flex-shrink-0"
                style={{ color: "#0a0a0a", fontFamily: "var(--font-inter)" }}
              >
                ${product.price}
              </span>
            </div>

            {/* Category */}
            <p
              className="mt-1 text-[10px] tracking-[0.2em] uppercase font-light"
              style={{ color: "#b0b0b0", fontFamily: "var(--font-inter)" }}
            >
              {displayCat}
            </p>

            {/* View label — fades in on hover */}
            <motion.p
              className="mt-2 text-[10px] tracking-[0.3em] uppercase font-semibold"
              style={{ color: "#C8A96A", fontFamily: "var(--font-inter)" }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {t("view_product")} →
            </motion.p>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
}

export default function ProductGrid() {
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-8% 0px" });
  const { t, isHe } = useLanguage();

  return (
    <section
      id="products"
      style={{ background: "#fff", paddingTop: "96px", paddingBottom: "120px" }}
    >
      {/*
        Centered container:
        max-width: 1280px
        margin: 0 auto
        padding: 0 32px
      */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* Section header — inside the same container */}
        <div
          ref={titleRef}
          style={{
            marginBottom: "56px",
            textAlign: isHe ? "right" : "left",
          }}
        >
          <motion.p
            style={{
              color: "#C8A96A",
              fontFamily: "var(--font-inter)",
              fontSize: "10px",
              letterSpacing: "0.55em",
              textTransform: "uppercase",
              fontWeight: 300,
              marginBottom: "12px",
            }}
            animate={{ opacity: isTitleInView ? 1 : 0, y: isTitleInView ? 0 : 14 }}
            transition={{ duration: 0.7 }}
          >
            {t("collection_label")}
          </motion.p>

          <motion.h2
            style={{
              color: "#000",
              fontFamily: isHe ? "var(--font-inter)" : "var(--font-cormorant)",
              fontSize: "clamp(1.9rem, 3.5vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
            animate={{ opacity: isTitleInView ? 1 : 0, y: isTitleInView ? 0 : 20 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            {t("collection_title")}
          </motion.h2>

          <motion.div
            style={{
              marginTop: "20px",
              height: "2px",
              width: "48px",
              background: "#C8A96A",
              transformOrigin: isHe ? "right" : "left",
              marginLeft: isHe ? "auto" : 0,
            }}
            animate={{ scaleX: isTitleInView ? 1 : 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
          />
        </div>

        {/*
          Flex-wrap with justify-content center:
          — rows fill left-to-right naturally
          — last row centers instead of left-aligning
          — each card is fixed width so columns stay consistent
        */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "48px 36px",
          }}
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
