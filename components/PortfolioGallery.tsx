"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { animate, stagger, createTimeline } from "animejs";

// ─── Portfolio Data ──────────────────────────────────────────────────────────
const CATEGORIES = ["Semua", "Pernikahan", "Portrait", "Street", "Komersial"];

interface PortfolioItem {
  id: number;
  title: string;
  body: string;
  category: string;
  accentColor?: string; // chromatic card variant
  gradient: string; // simulated photo
  tag?: string;
  tagAccent?: boolean;
}

const PORTFOLIO: PortfolioItem[] = [
  {
    id: 1,
    title: "Ritual Sebelum Akad",
    body: "Detik-detik tenang sebelum janji suci diucapkan — rias pengantin, tangan bergetar, tatapan penuh harap.",
    category: "Pernikahan",
    gradient: "linear-gradient(135deg, #c9b49a 0%, #a08060 50%, #6b4f38 100%)",
    tag: "FEATURED",
    tagAccent: true,
  },
  {
    id: 2,
    title: "Wajah Kota Tua",
    body: "Lorong-lorong sempit Kota Tua Jakarta menyimpan ribuan cerita di setiap sudutnya.",
    category: "Street",
    accentColor: "#101731", // Navy Ink inverted card
    gradient: "linear-gradient(135deg, #2c3e50 0%, #1a252f 50%, #0d1520 100%)",
    tag: "STREET",
  },
  {
    id: 3,
    title: "Cahaya Senja Dermaga",
    body: "Nelayan pulang membawa hasil tangkapan, siluet mereka tercetak sempurna di langit jingga.",
    category: "Street",
    gradient: "linear-gradient(135deg, #f4a261 0%, #e76f51 40%, #c1440e 100%)",
  },
  {
    id: 4,
    title: "Intimate Portrait",
    body: "Sesi potret pribadi yang merayakan keunikan dan kepercayaan diri tanpa filter apapun.",
    category: "Portrait",
    accentColor: "#ffacea", // Candy Pink card
    gradient: "linear-gradient(135deg, #ffacea 0%, #e888c8 50%, #c55faa 100%)",
    tag: "PORTRAIT",
  },
  {
    id: 5,
    title: "Produk Artisanal",
    body: "Visual brand untuk produk lokal — kopi spesialti, kerajinan tangan, dan kuliner nusantara.",
    category: "Komersial",
    gradient: "linear-gradient(135deg, #8fbc8f 0%, #5a9a5a 50%, #2d6a2d 100%)",
  },
  {
    id: 6,
    title: "Tarian Topeng Betawi",
    body: "Keanggunan gerakan dalam setiap detail kostum dan ekspresi yang autentik dari penari.",
    category: "Portrait",
    accentColor: "#a5ebd6", // Mint Wash card
    gradient: "linear-gradient(135deg, #a5ebd6 0%, #6fcfb8 50%, #3aad94 100%)",
    tag: "BUDAYA",
  },
];

// ─── Helper: Portfolio Card ──────────────────────────────────────────────────
function PortfolioCard({ item, index }: { item: PortfolioItem; index: number }) {
  const isInverted = item.accentColor === "#101731";
  const hasTint = !!item.accentColor;

  return (
    <article
      className="portfolio-card"
      data-index={index}
      style={{
        opacity: 0,
        transform: "translateY(32px)",
        display: "flex",
        flexDirection: "column",
        background: hasTint ? item.accentColor : "transparent",
        borderRadius: 0,
        overflow: "hidden",
      }}
    >
      {/* Image area */}
      <div
        style={{
          position: "relative",
          aspectRatio: "1 / 1",
          overflow: "hidden",
          borderLeft: item.category === "Pernikahan"
            ? "3px solid var(--magenta-bloom)"
            : item.category === "Street"
            ? "3px solid var(--forest-teal)"
            : "none",
        }}
      >
        {/* Simulated editorial photo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: item.gradient,
            transition: "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
          className="card-image-inner"
        />

        {/* Tag pill on image */}
        {item.tag && (
          <div
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
            }}
          >
            <span
              style={{
                borderRadius: "1440px",
                padding: "5px 10px",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                background: item.tagAccent ? "var(--signal-yellow)" : "transparent",
                border: item.tagAccent ? "none" : "1px solid rgba(255,254,247,0.5)",
                color: item.tagAccent ? "var(--ink-black)" : "rgba(255,254,247,0.9)",
                display: "inline-block",
              }}
            >
              {item.tag}
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div
        style={{
          padding: "20px 0",
          paddingLeft: hasTint ? "24px" : "0",
          paddingRight: hasTint ? "24px" : "0",
          paddingBottom: hasTint ? "24px" : "0",
          flex: 1,
        }}
      >
        <p
          style={{
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: isInverted ? "rgba(255,254,247,0.5)" : "var(--graphite)",
            marginBottom: "8px",
          }}
        >
          {item.category}
        </p>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 300,
            lineHeight: 1.3,
            letterSpacing: "-0.018px",
            color: isInverted ? "var(--bone-white)" : "var(--ink-black)",
            marginBottom: "10px",
          }}
        >
          {item.title}
        </h3>
        <p
          className="line-clamp-3"
          style={{
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: 1.55,
            color: isInverted ? "rgba(255,254,247,0.65)" : "var(--graphite)",
          }}
        >
          {item.body}
        </p>
      </div>
    </article>
  );
}

// ─── Carousel Arrow ──────────────────────────────────────────────────────────
function ArrowButton({
  direction,
  onClick,
  disabled,
  id,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
  id: string;
}) {
  return (
    <button
      id={id}
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Sebelumnya" : "Selanjutnya"}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border: "1px solid",
        borderColor: disabled ? "var(--ash)" : "var(--ink-black)",
        background: "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "default" : "pointer",
        transition: "border-color 0.2s",
        opacity: disabled ? 0.35 : 1,
        padding: 0,
        flexShrink: 0,
      }}
    >
      {/* Featherweight chevron — 1px stroke */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: direction === "prev" ? "rotate(180deg)" : "none",
          color: disabled ? "var(--ash)" : "var(--ink-black)",
        }}
      >
        <polyline points="5,2 10,7 5,12" />
      </svg>
    </button>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
const CARDS_PER_PAGE = 3;

export default function PortfolioGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasAnimatedIn = useRef(false);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [page, setPage] = useState(0);
  const isAnimating = useRef(false);

  // Filtered list based on active category
  const filtered = activeCategory === "Semua"
    ? PORTFOLIO
    : PORTFOLIO.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / CARDS_PER_PAGE);
  const currentItems = filtered.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  // ── Scroll-triggered entry animation ────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedIn.current) {
          hasAnimatedIn.current = true;

          // Section title + eyebrow animate in
          animate(".portfolio-eyebrow", {
            opacity: [0, 1],
            translateY: [16, 0],
            duration: 600,
            ease: "outQuart",
          });
          animate(".portfolio-headline", {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 700,
            delay: 120,
            ease: "outQuart",
          });

          // Cards stagger in
          animate(".portfolio-card", {
            opacity: [0, 1],
            translateY: [32, 0],
            duration: 700,
            delay: stagger(100, { start: 250 }),
            ease: "outQuart",
          });
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // ── Re-animate cards when page changes ──────────────────────────────────
  const animateCardsIn = useCallback((direction: "next" | "prev") => {
    const fromX = direction === "next" ? 60 : -60;
    animate(".portfolio-card", {
      opacity: [0, 1],
      translateX: [fromX, 0],
      duration: 500,
      delay: stagger(70),
      ease: "outQuart",
    });
  }, []);

  const goNext = useCallback(() => {
    if (isAnimating.current || page >= totalPages - 1) return;
    isAnimating.current = true;

    // Slide out current cards
    animate(".portfolio-card", {
      opacity: [1, 0],
      translateX: [0, -60],
      duration: 350,
      ease: "inQuart",
      onComplete: () => {
        setPage((p) => {
          const next = p + 1;
          // animate in after React re-renders
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              animateCardsIn("next");
              isAnimating.current = false;
            });
          });
          return next;
        });
      },
    });
  }, [page, totalPages, animateCardsIn]);

  const goPrev = useCallback(() => {
    if (isAnimating.current || page <= 0) return;
    isAnimating.current = true;

    animate(".portfolio-card", {
      opacity: [1, 0],
      translateX: [0, 60],
      duration: 350,
      ease: "inQuart",
      onComplete: () => {
        setPage((p) => {
          const prev = p - 1;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              animateCardsIn("prev");
              isAnimating.current = false;
            });
          });
          return prev;
        });
      },
    });
  }, [page, animateCardsIn]);

  // Reset page when category changes + animate
  const handleCategoryChange = useCallback(
    (cat: string) => {
      if (cat === activeCategory) return;
      isAnimating.current = true;

      animate(".portfolio-card", {
        opacity: [1, 0],
        scale: [1, 0.96],
        duration: 280,
        ease: "inQuad",
        onComplete: () => {
          setActiveCategory(cat);
          setPage(0);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              animate(".portfolio-card", {
                opacity: [0, 1],
                scale: [0.96, 1],
                duration: 500,
                delay: stagger(70),
                ease: "outQuart",
              });
              isAnimating.current = false;
            });
          });
        },
      });
    },
    [activeCategory]
  );

  return (
    <section
      ref={sectionRef}
      id="portofolio"
      style={{
        padding: "80px 32px",
        background: "var(--bone-white)",
      }}
    >
      {/* ── Section Header ─────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "48px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <p
            className="portfolio-eyebrow"
            style={{
              opacity: 0,
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--graphite)",
              marginBottom: "12px",
            }}
          >
            PORTOFOLIO
          </p>
          <h2
            className="portfolio-headline"
            style={{
              opacity: 0,
              fontSize: "clamp(32px, 4.2vw, 54px)",
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: "-0.023px",
              color: "var(--ink-black)",
            }}
          >
            Karya Pilihan
          </h2>
        </div>

        {/* Arrow controls — floated right */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <ArrowButton
            id="portfolio-prev-btn"
            direction="prev"
            onClick={goPrev}
            disabled={page === 0}
          />
          <ArrowButton
            id="portfolio-next-btn"
            direction="next"
            onClick={goNext}
            disabled={page >= totalPages - 1}
          />
        </div>
      </div>

      {/* ── Category Filter Pills ─────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Filter kategori portofolio"
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            id={`portfolio-tab-${cat.toLowerCase()}`}
            aria-selected={activeCategory === cat}
            onClick={() => handleCategoryChange(cat)}
            style={{
              borderRadius: "1440px",
              padding: "8px 16px",
              fontSize: "12px",
              fontWeight: 400,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.2s ease",
              border: activeCategory === cat
                ? "1px solid var(--ink-black)"
                : "1px solid var(--ash)",
              background: activeCategory === cat
                ? "var(--ink-black)"
                : "transparent",
              color: activeCategory === cat
                ? "var(--bone-white)"
                : "var(--ink-black)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── 3-Column Card Grid ────────────────────────────────────────── */}
      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "32px",
        }}
      >
        {currentItems.map((item, i) => (
          <PortfolioCard key={`${item.id}-${page}`} item={item} index={i} />
        ))}
      </div>

      {/* ── Pagination Dots ───────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "40px",
          }}
        >
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              id={`portfolio-page-dot-${i}`}
              aria-label={`Halaman ${i + 1}`}
              onClick={() => {
                const dir = i > page ? "next" : "prev";
                isAnimating.current = true;
                animate(".portfolio-card", {
                  opacity: [1, 0],
                  translateX: [0, dir === "next" ? -40 : 40],
                  duration: 300,
                  ease: "inQuart",
                  onComplete: () => {
                    setPage(i);
                    requestAnimationFrame(() => {
                      requestAnimationFrame(() => {
                        animateCardsIn(dir);
                        isAnimating.current = false;
                      });
                    });
                  },
                });
              }}
              style={{
                width: i === page ? "24px" : "6px",
                height: "6px",
                borderRadius: "1440px",
                background: i === page ? "var(--ink-black)" : "var(--ash)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      )}

      {/* ── Divider ───────────────────────────────────────────────────── */}
      <div
        style={{
          marginTop: "80px",
          height: "1px",
          background: "var(--ash)",
          opacity: 0.3,
        }}
      />
    </section>
  );
}
