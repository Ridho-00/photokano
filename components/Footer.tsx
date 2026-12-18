// Server Component
const LINKS: Record<string, { label: string; href: string }[]> = {
  Layanan: [
    { label: "Fotografi Pernikahan", href: "#kontak" },
    { label: "Portrait Session", href: "#kontak" },
    { label: "Street Photography", href: "#portofolio" },
    { label: "Komersial & Produk", href: "#kontak" },
  ],
  Studio: [
    { label: "Pendekatan Kami", href: "#pendekatan" },
    { label: "Karya Pilihan", href: "#portofolio" },
    { label: "Format & Peralatan", href: "#pendekatan" },
    { label: "Beranda", href: "#hero" },
  ],
  Klien: [
    { label: "Mulai Konsultasi", href: "#kontak" },
    { label: "Daftar Layanan", href: "#kontak" },
    { label: "Galeri Portofolio", href: "#portofolio" },
  ],
  Kontak: [
    { label: "Formulir Proyek", href: "#kontak" },
    { label: "halo@photokano.id", href: "mailto:halo@photokano.id" },
    { label: "Kemang, Jakarta Selatan", href: "#kontak" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      style={{
        background: "var(--bone-white)",
        borderTop: "1px solid var(--ash)",
        padding: "64px 32px 40px",
      }}
    >
      {/* Top bar — brand + tagline */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          marginBottom: "56px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "var(--ink-black)",
            }}
          >
            PHOTOKANO
          </p>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--graphite)",
              marginTop: "8px",
            }}
          >
            Fotografi Editorial · Jakarta
          </p>
        </div>

        {/* CTA pill */}
        <a
          href="#kontak"
          id="footer-cta-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "var(--ink-black)",
            color: "var(--bone-white)",
            borderRadius: "1440px",
            padding: "14px 28px",
            fontSize: "14px",
            fontWeight: 400,
            letterSpacing: "-0.018px",
            textDecoration: "none",
            fontFamily: "inherit",
          }}
        >
          Mulai Proyek
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
            <polyline points="5,2 10,7 5,12" />
          </svg>
        </a>
      </div>

      {/* Link columns */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "40px",
          marginBottom: "56px",
        }}
      >
        {Object.entries(LINKS).map(([section, items]) => (
          <div key={section}>
            <p
              style={{
                fontSize: "11px",
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--graphite)",
                marginBottom: "16px",
              }}
            >
              {section}
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {items.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontSize: "14px",
                      fontWeight: 400,
                      color: "var(--ink-black)",
                      textDecoration: "none",
                      lineHeight: 1.4,
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Hairline + copyright */}
      <div
        style={{
          borderTop: "1px solid var(--ash)",
          paddingTop: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
          opacity: 0.5,
        }}
      >
        <p
          style={{
            fontSize: "12px",
            fontWeight: 400,
            color: "var(--graphite)",
            letterSpacing: "-0.018px",
          }}
        >
          © {year} PhotoKano. Hak cipta dilindungi.
        </p>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 400,
            color: "var(--graphite)",
          }}
        >
          Jakarta, Indonesia
        </p>
      </div>
    </footer>
  );
}
