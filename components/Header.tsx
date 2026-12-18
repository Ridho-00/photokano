"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { num: "01", label: "Beranda", href: "#hero" },
  { num: "02", label: "Karya Pilihan", href: "#portofolio" },
  { num: "03", label: "Pendekatan", href: "#pendekatan" },
  { num: "04", label: "Layanan & Kontak", href: "#kontak" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "transparent",
          backgroundImage:
            "linear-gradient(to bottom, rgba(255,254,247,0.88) 0%, transparent 100%)",
        }}
      >
        {/* Left — Eyebrow copy */}
        <div
          style={{
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#000000",
            lineHeight: 1.5,
          }}
        >
          <span>FOTOGRAFI EDITORIAL</span>
          <span style={{ color: "#aaaaaa", margin: "0 8px" }}>{"//"}</span>
          <span>JAKARTA</span>
        </div>

        {/* Centre — Circular Logo Mark */}
        <a
          href="#hero"
          aria-label="PhotoKano Beranda"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "1.5px solid #000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.05em",
            color: "#000000",
            background: "transparent",
            textDecoration: "none",
          }}
        >
          PK
        </a>

        {/* Right — Pill Menu Button */}
        <button
          id="header-menu-btn"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{
            background: "#000000",
            color: "#fffef7",
            border: "none",
            borderRadius: "1440px",
            padding: "10px 22px",
            fontSize: "14px",
            fontWeight: 400,
            letterSpacing: "-0.018px",
            cursor: "pointer",
            lineHeight: 1,
            fontFamily: "inherit",
            transition: "opacity 0.2s ease",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.opacity = "0.75")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.opacity = "1")
          }
        >
          {menuOpen ? "Tutup" : "Menu"}
        </button>
      </header>

      {/* Full-screen Editorial Menu Overlay */}
      {menuOpen && (
        <nav
          aria-label="Navigasi utama"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 45,
            background: "var(--bone-white)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "112px 32px 40px",
            overflowY: "auto",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "24px",
                  padding: "18px 0",
                  borderBottom: "1px solid rgba(170,170,170,0.35)",
                  textDecoration: "none",
                  color: "var(--ink-black)",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    color: "var(--graphite)",
                  }}
                >
                  {item.num}
                </span>
                <span
                  style={{
                    fontSize: "clamp(32px, 5vw, 54px)",
                    fontWeight: 300,
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
              paddingTop: "32px",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--graphite)",
            }}
          >
            <span>Kemang Selatan, Jakarta</span>
            <span>halo@photokano.id</span>
            <span>Selasa – Minggu · 09.00 – 18.00 WIB</span>
          </div>
        </nav>
      )}
    </>
  );
}
