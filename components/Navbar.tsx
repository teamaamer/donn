"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, X, Menu } from "lucide-react";
import { useLanguage, type Lang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { cart, openCart } = useCart();

  const navLinks = [
    { label: t("nav_home"), href: "/" },
    { label: t("nav_products"), href: "#products" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "#0a0a0a",
          borderBottom: "1px solid rgba(200,169,106,0.2)",
          height: "88px",
        }}
      >
        {/* 3-zone grid: logo | nav | actions */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 48px",
            height: "100%",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
          }}
        >
          {/* ZONE 1 — Logo (left-aligned) */}
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <Link href="/">
              <motion.div
                whileHover={{ opacity: 0.85 }}
                transition={{ duration: 0.2 }}
                style={{ position: "relative", height: "72px", width: "180px" }}
              >
                <Image
                  src="/images/donnlogo.jpg"
                  alt="EL DON"
                  fill
                  sizes="180px"
                  className="object-contain"
                  style={{ objectPosition: "left center" }}
                  priority
                />
              </motion.div>
            </Link>
          </div>

          {/* ZONE 2 — Nav links (truly centered) */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                <motion.span
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    fontFamily: "var(--font-inter)",
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                  whileHover={{ color: "#C8A96A" }}
                  transition={{ duration: 0.18 }}
                >
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </nav>

          {/* ZONE 3 — Cart + Language (right-aligned) */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "24px",
            }}
          >
            {/* Cart icon */}
            <motion.button
              aria-label="Cart"
              onClick={openCart}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
              style={{ display: "flex", alignItems: "center", position: "relative", background: "none", border: "none", cursor: "pointer" }}
            >
              <ShoppingBag
                size={24}
                strokeWidth={1.6}
                style={{ color: "rgba(255,255,255,0.85)" }}
              />
              {cart && cart.totalQuantity > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-8px",
                  background: "#C8A96A",
                  color: "#000",
                  fontFamily: "var(--font-inter)",
                  fontSize: "9px",
                  fontWeight: 700,
                  borderRadius: "100px",
                  minWidth: "16px",
                  height: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 4px",
                  lineHeight: 1,
                }}>
                  {cart.totalQuantity > 9 ? "9+" : cart.totalQuantity}
                </span>
              )}
            </motion.button>

            {/* EN / HE / AR switcher */}
            <div
              className="hidden md:flex items-center"
              style={{
                border: "1px solid rgba(200,169,106,0.4)",
                borderRadius: "100px",
                padding: "3px",
                gap: "2px",
              }}
            >
              {(["en", "he", "ar"] as Lang[]).map((l) => (
                <motion.button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    padding: "6px 11px",
                    borderRadius: "100px",
                    background: lang === l ? "#C8A96A" : "transparent",
                    color: lang === l ? "#000" : "rgba(255,255,255,0.55)",
                    transition: "background 0.22s, color 0.22s",
                    cursor: "pointer",
                    border: "none",
                    lineHeight: 1,
                  }}
                  whileTap={{ scale: 0.94 }}
                >
                  {l.toUpperCase()}
                </motion.button>
              ))}
            </div>

            {/* Hamburger (mobile only) */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}
            >
              {menuOpen
                ? <X size={22} style={{ color: "#fff" }} />
                : <Menu size={22} style={{ color: "#fff" }} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              top: "88px",
              left: 0,
              right: 0,
              zIndex: 40,
              padding: "0 16px",
            }}
            className="md:hidden"
          >
            <div
              style={{
                background: "#111",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
                border: "1px solid rgba(200,169,106,0.15)",
              }}
            >
              {navLinks.map((link, i) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "16px 28px",
                    fontSize: "11px",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.8)",
                    fontFamily: "var(--font-inter)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              {/* Language in mobile */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px 28px",
                }}
              >
                <span
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  Lang
                </span>
                {(["en", "he", "ar"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setMenuOpen(false); }}
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      padding: "6px 11px",
                      borderRadius: "100px",
                      background: lang === l ? "#C8A96A" : "rgba(255,255,255,0.08)",
                      color: lang === l ? "#000" : "rgba(255,255,255,0.6)",
                      border: "none",
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
