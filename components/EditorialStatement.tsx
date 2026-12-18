import Image from "next/image";

const SPECS = [
  { label: "Format", value: "35mm Film & Medium Format" },
  { label: "Cahaya", value: "Alami, Tanpa Flash Berlebihan" },
  { label: "Basis", value: "Jakarta Selatan · Tersedia untuk Luar Kota" },
];

export default function EditorialStatement() {
  return (
    <section
      id="pendekatan"
      style={{
        padding: "80px 32px",
        background: "var(--bone-white)",
      }}
    >
      {/* Section Header */}
      <div style={{ marginBottom: "48px", maxWidth: "880px" }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 400,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--graphite)",
            marginBottom: "16px",
          }}
        >
          PENDEKATAN {"//"} FILOSOFI
        </p>
        <h2
          style={{
            fontSize: "clamp(34px, 4.8vw, 54px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "var(--ink-black)",
          }}
        >
          Kami memotret apa yang terjadi di antara pose.
        </h2>
      </div>

      {/* Two-Column Editorial Spread */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "48px",
          alignItems: "start",
        }}
      >
        {/* Left — Documentary Photograph */}
        <div>
          <div
            style={{
              position: "relative",
              aspectRatio: "4 / 3",
              overflow: "hidden",
              borderLeft: "3px solid var(--forest-teal)",
              background: "#f3f1e8",
            }}
          >
            <Image
              src="/images/seni-tangan.jpg"
              alt="Tangan fotografer memegang kamera rangefinder film 35mm di bawah cahaya alami sore"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <p
            style={{
              marginTop: "12px",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--graphite)",
            }}
          >
            35MM RANGEFINDER · CAHAYA ALAMI · JAKARTA SELATAN
          </p>
        </div>

        {/* Right — Quiet Editorial Copy + Hairline Specs */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: 1.65,
                color: "var(--ink-black)",
              }}
            >
              PhotoKano bekerja seperti pengamat yang tenang. Tidak ada arahan
              yang kaku, tidak ada pencahayaan buatan yang memutus suasana. Kami
              membiarkan cahaya matahari, tekstur ruang, dan gestur kecil
              berbicara apa adanya.
            </p>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: 1.65,
                color: "var(--graphite)",
              }}
            >
              Setiap sesi dikurasi secara personal — mulai dari pemetaan cahaya
              lokasi hingga penyuntingan warna yang terinspirasi dari karakter
              film seluloid, sehingga hasil akhirnya terasa hangat, jujur, dan
              tahan terhadap waktu.
            </p>
          </div>

          {/* Hairline Spec Rows */}
          <div style={{ borderTop: "1px solid rgba(170,170,170,0.45)" }}>
            {SPECS.map((spec) => (
              <div
                key={spec.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "16px",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(170,170,170,0.45)",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--graphite)",
                  }}
                >
                  {spec.label}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 400,
                    color: "var(--ink-black)",
                  }}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Divider */}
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
