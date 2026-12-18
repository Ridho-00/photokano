"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { animate, stagger } from "animejs";

// ─── Portfolio Data ──────────────────────────────────────────────────────────
const CATEGORIES = ["Semua", "Pernikahan", "Portrait", "Street", "Komersial"];

interface PortfolioItem {
  id: number;
  frame: string;
  title: string;
  body: string;
  category: string;
  image: string;
  alt: string;
  location: string;
  film: string;
  year: string;
  accentColor?: string; // chromatic card variant
  tag?: string;
  tagAccent?: boolean;
}

const PORTFOLIO: PortfolioItem[] = [
  {
    id: 1,
    frame: "01",
    title: "Ritual Sebelum Akad",
    body: "Detik-detik tenang sebelum janji suci diucapkan — rias pengantin, tangan bergetar, tatapan penuh harap.",
    category: "Pernikahan",
    image: "/images/ritual-akad.jpg",
    alt: "Detail tangan pengantin dengan kebaya renda putih dan untaian melati dalam cahaya pagi yang lembut",
    location: "Menteng, Jakarta",
    film: "35mm · Portra 400",
    year: "2024",
    tag: "FEATURED",
    tagAccent: true,
  },
  {
    id: 2,
    frame: "02",
    title: "Wajah Kota Tua",
    body: "Lorong-lorong sempit Kota Tua Jakarta menyimpan ribuan cerita di setiap sudutnya.",
    category: "Street",
    image: "/images/kota-tua.jpg",
    alt: "Pesepeda melintasi bayangan sore di depan fasad bangunan kolonial Kota Tua Jakarta",
    location: "Kota Tua, Jakarta",
    film: "35mm · Tri-X 400",
    year: "2024",
    accentColor: "#101731", // Navy Ink inverted card
    tag: "STREET",
  },
  {
    id: 3,
    frame: "03",
    title: "Cahaya Senja Dermaga",
    body: "Nelayan pulang membawa hasil tangkapan, siluet mereka tercetak sempurna di langit jingga.",
    category: "Street",
    image: "/images/senja-dermaga.jpg",
    alt: "Siluet tiang kapal Phinisi dan nelayan berjalan di dermaga kayu Sunda Kelapa saat senja",
    location: "Sunda Kelapa, Jakarta",
    film: "35mm · Cinestill 800T",
    year: "2024",
  },
  {
    id: 4,
    frame: "04",
    title: "Intimate Portrait",
    body: "Sesi potret pribadi yang merayakan keunikan dan kepercayaan diri tanpa filter apapun.",
    category: "Portrait",
    image: "/images/intimate-portrait.jpg",
    alt: "Potret editorial seorang perempuan di samping tirai linen dengan cahaya jendela alami",
    location: "Kemang, Jakarta",
    film: "120mm · Portra 400",
    year: "2024",
    accentColor: "#ffacea", // Candy Pink card
    tag: "PORTRAIT",
  },
  {
    id: 5,
    frame: "05",
    title: "Produk Artisanal",
    body: "Visual brand untuk produk lokal — kopi spesialti, kerajinan tangan, dan kuliner nusantara.",
    category: "Komersial",
    image: "/images/produk-artisanal.jpg",
    alt: "Seduhan kopi artisanal dengan dripper keramik hitam dan cahaya matahari pagi di atas meja kayu jati",
    location: "Senopati, Jakarta",
    film: "120mm · Gold 200",
    year: "2024",
  },
  {
    id: 6,
    frame: "06",
    title: "Tarian Topeng Betawi",
    body: "Keanggunan gerakan dalam setiap detail kostum dan ekspresi yang autentik dari penari.",
    category: "Portrait",
    image: "/images/topeng-betawi.jpg",
    alt: "Potret dokumenter belakang panggung penari Topeng Betawi memegang topeng kayu merah",
    location: "Setu Babakan, Jakarta",
    film: "35mm · Portra 800",
    year: "2024",
    accentColor: "#a5ebd6", // Mint Wash card
    tag: "BUDAYA",
  },
];

// ─── Helper: Portfolio Card ──────────────────────────────────────────────────
function PortfolioCard({
  item,
  index,
  onSelect,
}: {
  item: PortfolioItem;
  index: number;
  onSelect: (item: PortfolioItem) => void;
}) {
  const isInverted = item.accentColor === "#101731";
  const hasTint = !!item.accentColor;

  return (
    <article
      className="portfolio-card"
      data-index={index}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Lihat detail foto ${item.title}`}
      style={{
        opacity: 0,
        transform: "translateY(32px)",
        display: "flex",
        flexDirection: "column",
        background: hasTint ? item.accentColor : "transparent",
        borderRadius: 0,
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      {/* Image area */}
      <div
        style={{
          position: "relative",
          aspectRatio: "1 / 1",
          overflow: "hidden",
          borderLeft:
            item.category === "Pernikahan"
              ? "3px solid var(--magenta-bloom)"
              : item.category === "Street"
              ? "3px solid var(--forest-teal)"
              : "none",
        }}
      >
        <div
          className="card-image-inner"
          style={{
            position: "absolute",
            inset: 0,
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Subtle top-right frame number */}
        <span
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.12em",
            color: "rgba(255,254,247,0.85)",
            background: "rgba(0,0,0,0.35)",
            padding: "3px 7px",
          }}
        >
          #{item.frame}
        </span>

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
                background: item.tagAccent ? "var(--signal-yellow)" : "rgba(0,0,0,0.4)",
                border: item.tagAccent ? "none" : "1px solid rgba(255,254,247,0.5)",
                color: item.tagAccent ? "var(--ink-black)" : "rgba(255,254,247,0.95)",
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
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                fontWeight: 400,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: isInverted ? "rgba(255,254,247,0.55)" : "var(--graphite)",
              }}
            >
              {item.category}
            </p>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 400,
                letterSpacing: "0.04em",
                color: isInverted ? "rgba(255,254,247,0.45)" : "var(--ash)",
              }}
            >
              {item.film}
            </span>
          </div>
          <h3
            style={{
              fontSize: "20px",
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
              color: isInverted ? "rgba(255,254,247,0.72)" : "var(--graphite)",
            }}
          >
            {item.body}
          </p>
        </div>

        <p
          style={{
            marginTop: "16px",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: isInverted ? "rgba(255,254,247,0.55)" : "var(--graphite)",
          }}
        >
          {item.location} — {item.year}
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

// ─── Editorial Lightbox ──────────────────────────────────────────────────────
function EditorialLightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  item: PortfolioItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detail foto ${item.title}`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "var(--bone-white)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "24px 32px",
        overflowY: "auto",
      }}
    >
      {/* Top bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(170,170,170,0.35)",
          paddingBottom: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--graphite)",
            }}
          >
            FRAME #{item.frame}
          </span>
          <span style={{ color: "var(--ash)" }}>{"//"}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--ink-black)",
            }}
          >
            {item.category}
          </span>
        </div>

        <button
          onClick={onClose}
          aria-label="Tutup pratinjau"
          style={{
            background: "var(--ink-black)",
            color: "var(--bone-white)",
            border: "none",
            borderRadius: "1440px",
            padding: "10px 22px",
            fontSize: "13px",
            fontWeight: 400,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Tutup
        </button>
      </div>

      {/* Main split */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px",
          alignItems: "center",
          margin: "24px 0",
          flex: 1,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1 / 1",
            maxHeight: "68vh",
            margin: "0 auto",
            overflow: "hidden",
            background: "#f3f1e8",
          }}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <div style={{ maxWidth: "480px" }}>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--graphite)",
              marginBottom: "12px",
            }}
          >
            {item.location} · {item.year}
          </p>
          <h3
            style={{
              fontSize: "clamp(28px, 3.6vw, 44px)",
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "var(--ink-black)",
              marginBottom: "20px",
            }}
          >
            {item.title}
          </h3>
          <p
            style={{
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: 1.6,
              color: "var(--charcoal)",
              marginBottom: "32px",
            }}
          >
            {item.body}
          </p>

          <div
            style={{
              borderTop: "1px solid rgba(170,170,170,0.4)",
              paddingTop: "16px",
              display: "flex",
              justifyContent: "space-between",
              fontSize: "12px",
              color: "var(--graphite)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <span>Media: {item.film}</span>
            <span>Arsip PhotoKano</span>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(170,170,170,0.35)",
          paddingTop: "16px",
        }}
      >
        <span style={{ fontSize: "12px", color: "var(--graphite)" }}>
          Gunakan tombol panah atau ESC untuk navigasi
        </span>
        <div style={{ display: "flex", gap: "8px" }}>
          <ArrowButton
            id="lightbox-prev-btn"
            direction="prev"
            onClick={onPrev}
            disabled={!hasPrev}
          />
          <ArrowButton
            id="lightbox-next-btn"
            direction="next"
            onClick={onNext}
            disabled={!hasNext}
          />
        </div>
      </div>
    </div>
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
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const isAnimating = useRef(false);

  const filtered =
    activeCategory === "Semua"
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / CARDS_PER_PAGE);
  const currentItems = filtered.slice(
    page * CARDS_PER_PAGE,
    (page + 1) * CARDS_PER_PAGE
  );

  // Scroll-triggered entry animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedIn.current) {
          hasAnimatedIn.current = true;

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
          animate(".portfolio-card", {
            opacity: [0, 1],
            translateY: [32, 0],
            duration: 700,
            delay: stagger(100, { start: 250 }),
            ease: "outQuart",
          });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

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

    animate(".portfolio-card", {
      opacity: [1, 0],
      translateX: [0, -60],
      duration: 350,
      ease: "inQuart",
      onComplete: () => {
        setPage((p) => {
          const next = p + 1;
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

  const handleCategoryChange = useCallback(
    (cat: string) => {
      if (cat === activeCategory || isAnimating.current) return;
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

  // Lightbox navigation within filtered items
  const selectedIndex = selectedItem
    ? filtered.findIndex((p) => p.id === selectedItem.id)
    : -1;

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
            PORTOFOLIO {"//"} KONTAK LEMBAR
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
              border:
                activeCategory === cat
                  ? "1px solid var(--ink-black)"
                  : "1px solid var(--ash)",
              background:
                activeCategory === cat ? "var(--ink-black)" : "transparent",
              color:
                activeCategory === cat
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
          <PortfolioCard
            key={`${item.id}-${page}`}
            item={item}
            index={i}
            onSelect={setSelectedItem}
          />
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
                if (i === page || isAnimating.current) return;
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

      {/* ── Lightbox Modal ────────────────────────────────────────────── */}
      {selectedItem && (
        <EditorialLightbox
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < filtered.length - 1}
          onPrev={() => {
            if (selectedIndex > 0) setSelectedItem(filtered[selectedIndex - 1]);
          }}
          onNext={() => {
            if (selectedIndex < filtered.length - 1)
              setSelectedItem(filtered[selectedIndex + 1]);
          }}
        />
      )}
    </section>
  );
}
