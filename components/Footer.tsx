"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/eldon_barbershop/",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ElDonaz/",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "#",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        background: "#000",
        paddingTop: "64px",
        paddingBottom: "52px",
        width: "100%",
      }}
    >
      {/* Single centered column — everything stacked and centered */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "28px",
          textAlign: "center",
          width: "100%",
          maxWidth: "480px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Logo — centered */}
        <div style={{ position: "relative", width: "140px", height: "70px" }}>
          <Image
            src="/images/donnlogo.jpg"
            alt="EL DON"
            fill
            sizes="140px"
            className="object-contain"
            style={{ objectPosition: "center" }}
          />
        </div>

        {/* Gold divider — centered */}
        <div
          style={{
            width: "48px",
            height: "1px",
            background: "rgba(200,169,106,0.5)",
            margin: "0 auto",
          }}
        />

        {/* Social icons — centered row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "32px",
          }}
        >
          {socialLinks.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgba(255,255,255,0.38)", display: "flex" }}
              whileHover={{ color: "#C8A96A", scale: 1.22 }}
              transition={{ duration: 0.2 }}
            >
              {s.svg}
            </motion.a>
          ))}
        </div>

        {/* Copyright — centered */}
        <p
          style={{
            color: "rgba(255,255,255,0.22)",
            fontFamily: "var(--font-inter)",
            fontSize: "10px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            fontWeight: 300,
            textAlign: "center",
            margin: 0,
          }}
        >
          © {new Date().getFullYear()} EL DON. {t("footer_copy")}
        </p>
      </div>
    </footer>
  );
}
