"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, createTimeline } from "animejs";

// ─── Static data ────────────────────────────────────────────────────────────
const HERO_HEADLINE = "PHOTOKANO";
const HERO_SUB = "Fotografi Editorial · Jakarta";
const HERO_IMAGE_OVERLAY_LOCATION = "JAKARTA, INDONESIA — 2024";
const HERO_IMAGE_OVERLAY_HEADLINE = "Momen yang tak pernah\nbisa diulang kembali";

// Split headline into individually animatable spans
function SplitText({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className={`hero-char ${className ?? ""}`}
          style={{
            display: "inline-block",
            opacity: 0,
            transform: "translateY(40px)",
            // Keep space width
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imageBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // ── Timeline: orchestrate all hero enter animations ─────────────────────
    const tl = createTimeline({ defaults: { ease: "outQuart" } });

    // 1. Image band scales in (1.04 → 1.0) + fades in
    tl.add(
      ".hero-image-band",
      {
        opacity: [0, 1],
        scale: [1.04, 1],
        duration: 1400,
        ease: "outQuint",
      },
      0
    );

    // 2. Headline characters stagger up
    tl.add(
      ".hero-char",
      {
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 900,
        delay: stagger(45, { start: 200 }),
        ease: "outExpo",
      },
      0
    );

    // 3. Eyebrow slides in from left
    tl.add(
      ".hero-eyebrow",
      {
        opacity: [0, 1],
        translateX: [-24, 0],
        duration: 700,
      },
      400
    );

    // 4. Image overlay text fades up
    tl.add(
      ".hero-overlay-text",
      {
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 700,
        delay: stagger(80),
      },
      800
    );

    return () => {
      // anime.js v4 timelines are automatically cleaned up
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        minHeight: "100vh",
        background: "var(--bone-white)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ── Display Headline Block ──────────────────────────────────────── */}
      <div
        style={{
          padding: "140px 32px 48px",
          flex: "0 0 auto",
        }}
      >
        {/* Eyebrow meta */}
        <div
          className="hero-eyebrow"
          style={{
            opacity: 0,
            fontSize: "12px",
            fontWeight: 400,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--graphite)",
            marginBottom: "20px",
          }}
        >
          {HERO_SUB}
        </div>

        {/* 84px display headline */}
        <h1
          aria-label={HERO_HEADLINE}
          style={{
            fontSize: "clamp(48px, 8.75vw, 84px)",
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "var(--ink-black)",
            overflow: "hidden",
            maxWidth: "100%",
          }}
        >
          <SplitText text={HERO_HEADLINE} />
        </h1>

        {/* Thin rule */}
        <div
          style={{
            marginTop: "32px",
            height: "1px",
            background: "var(--ash)",
            width: "100%",
            opacity: 0.4,
          }}
        />
      </div>

      {/* ── Full-Bleed Hero Image Band ──────────────────────────────────── */}
      <div
        className="hero-image-band"
        style={{
          opacity: 0,
          flex: "1 1 auto",
          position: "relative",
          minHeight: "56vh",
          overflow: "hidden",
        }}
      >
        {/* Editorial photo — warm atmospheric */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              linear-gradient(
                135deg,
                #c4a882 0%,
                #b8956e 20%,
                #8b6e52 40%,
                #6b5240 60%,
                #4a3728 80%,
                #2d2018 100%
              )
            `,
          }}
        >
          {/* Simulated photographic grain overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                radial-gradient(ellipse at 30% 40%, rgba(255,220,160,0.35) 0%, transparent 60%),
                radial-gradient(ellipse at 75% 65%, rgba(180,120,60,0.2) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 20%, rgba(255,240,200,0.15) 0%, transparent 40%)
              `,
            }}
          />
          {/* Dark vignette for text legibility */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
            }}
          />
        </div>

        {/* Bottom-left overlay: location + headline */}
        <div
          ref={overlayRef}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            padding: "32px",
            maxWidth: "640px",
          }}
        >
          <p
            className="hero-overlay-text"
            style={{
              opacity: 0,
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,254,247,0.7)",
              marginBottom: "12px",
            }}
          >
            {HERO_IMAGE_OVERLAY_LOCATION}
          </p>
          <h2
            className="hero-overlay-text"
            style={{
              opacity: 0,
              fontSize: "clamp(24px, 3.5vw, 34px)",
              fontWeight: 300,
              lineHeight: 1.25,
              letterSpacing: "-0.02px",
              color: "var(--bone-white)",
              whiteSpace: "pre-line",
            }}
          >
            {HERO_IMAGE_OVERLAY_HEADLINE}
          </h2>

          {/* Chromatic accent stroke below headline */}
          <div
            className="hero-overlay-text"
            style={{
              opacity: 0,
              marginTop: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "1.5px",
                background: "var(--candy-pink)",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(255,254,247,0.65)",
              }}
            >
              Lihat Portofolio
            </span>
          </div>
        </div>

        {/* Top-right: tag pill */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            right: "32px",
          }}
        >
          <span
            className="tag-pill"
            style={{
              borderRadius: "1440px",
              padding: "7px 14px",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              border: "1px solid rgba(255,254,247,0.4)",
              color: "rgba(255,254,247,0.85)",
              background: "transparent",
              display: "inline-block",
            }}
          >
            Editorial
          </span>
        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: "28px",
          right: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span
          style={{
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,254,247,0.5)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, rgba(255,254,247,0.4), transparent)",
          }}
        />
      </div>
    </section>
  );
}
