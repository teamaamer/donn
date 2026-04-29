"use client";

import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const GOLD = "#C8A96A";

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart, isLoading } = useCart();

  const handleCheckout = () => {
    if (cart?.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={closeCart}
        />
      )}

      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{
          width: "min(440px, 100vw)",
          background: "#0a0a0a",
          borderLeft: "1px solid rgba(200,169,106,0.2)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 28px",
            borderBottom: "1px solid rgba(200,169,106,0.15)",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "9px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 300,
                marginBottom: "4px",
              }}
            >
              EL DON
            </p>
            <h2
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1,
              }}
            >
              Your Cart
              {cart && cart.totalQuantity > 0 && (
                <span
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.4)",
                    marginLeft: "10px",
                  }}
                >
                  {cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"}
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              color: "rgba(255,255,255,0.5)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 0" }}>
          {!cart || cart.lines.edges.length === 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                padding: "48px 28px",
                textAlign: "center",
              }}
            >
              <ShoppingBag size={48} style={{ color: "rgba(200,169,106,0.3)", marginBottom: "20px" }} />
              <p
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.4rem",
                  fontWeight: 600,
                  color: "#fff",
                  marginBottom: "8px",
                }}
              >
                Your cart is empty
              </p>
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: "32px",
                  letterSpacing: "0.05em",
                }}
              >
                Add your first product to get started
              </p>
              <button
                onClick={closeCart}
                style={{
                  background: GOLD,
                  color: "#000",
                  border: "none",
                  padding: "12px 28px",
                  fontFamily: "var(--font-inter)",
                  fontSize: "10px",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div style={{ padding: "0 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {cart.lines.edges.map(({ node: line }) => (
                <div
                  key={line.id}
                  style={{
                    display: "flex",
                    gap: "16px",
                    padding: "16px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(200,169,106,0.12)",
                  }}
                >
                  {line.merchandise.product.featuredImage && (
                    <div
                      style={{
                        position: "relative",
                        width: "72px",
                        height: "72px",
                        flexShrink: 0,
                        background: "#f5f4f2",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={line.merchandise.product.featuredImage.url}
                        alt={line.merchandise.product.title}
                        fill
                        className="object-contain"
                        style={{ padding: "8%" }}
                      />
                    </div>
                  )}

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      href={`/products/${line.merchandise.product.handle}`}
                      onClick={closeCart}
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "#fff",
                        textDecoration: "none",
                        display: "block",
                        marginBottom: "2px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {line.merchandise.product.title}
                    </Link>
                    {line.merchandise.title !== "Default Title" && (
                      <p
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: "10px",
                          color: "rgba(255,255,255,0.35)",
                          marginBottom: "4px",
                        }}
                      >
                        {line.merchandise.title}
                      </p>
                    )}
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "12px",
                        fontWeight: 600,
                        color: GOLD,
                        marginBottom: "12px",
                      }}
                    >
                      {formatPrice(line.cost.totalAmount.amount, line.cost.totalAmount.currencyCode)}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        onClick={() => updateQuantity(line.id, Math.max(1, line.quantity - 1))}
                        disabled={isLoading || line.quantity <= 1}
                        style={{
                          width: "28px",
                          height: "28px",
                          border: "1px solid rgba(200,169,106,0.3)",
                          background: "none",
                          color: "rgba(255,255,255,0.6)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          opacity: line.quantity <= 1 ? 0.4 : 1,
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        style={{
                          width: "28px",
                          textAlign: "center",
                          fontFamily: "var(--font-inter)",
                          fontSize: "13px",
                          color: "#fff",
                        }}
                      >
                        {line.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(line.id, line.quantity + 1)}
                        disabled={isLoading}
                        style={{
                          width: "28px",
                          height: "28px",
                          border: "1px solid rgba(200,169,106,0.3)",
                          background: "none",
                          color: "rgba(255,255,255,0.6)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => removeFromCart(line.id)}
                        disabled={isLoading}
                        style={{
                          marginLeft: "auto",
                          width: "28px",
                          height: "28px",
                          border: "none",
                          background: "none",
                          color: "rgba(255,255,255,0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart && cart.lines.edges.length > 0 && (
          <div
            style={{
              borderTop: "1px solid rgba(200,169,106,0.15)",
              padding: "24px 28px",
              background: "#0a0a0a",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "6px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                Subtotal
              </span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                {formatPrice(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode)}
              </span>
            </div>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "10px",
                color: "rgba(255,255,255,0.25)",
                marginBottom: "20px",
              }}
            >
              Shipping and taxes calculated at checkout
            </p>
            <button
              onClick={handleCheckout}
              style={{
                width: "100%",
                background: GOLD,
                color: "#000",
                border: "none",
                padding: "16px",
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                fontWeight: 700,
                cursor: "pointer",
                marginBottom: "10px",
              }}
            >
              Checkout
            </button>
            <button
              onClick={closeCart}
              style={{
                width: "100%",
                background: "none",
                color: "rgba(255,255,255,0.45)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "12px",
                fontFamily: "var(--font-inter)",
                fontSize: "10px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
