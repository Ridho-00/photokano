"use client";

import { useState } from "react";

const SERVICES = [
  {
    num: "01",
    name: "Pernikahan Intim",
    note: "Dokumentasi akad, pemberkatan, hingga resepsi kecil — fokus pada emosi keluarga & detail.",
  },
  {
    num: "02",
    name: "Potret Editorial",
    note: "Sesi personal, musisi, penulis, atau pasangan dengan cahaya alami dan arahan minimal.",
  },
  {
    num: "03",
    name: "Dokumenter & Street",
    note: "Liputan esai visual, arsip budaya, ruang publik, dan narasi kota.",
  },
  {
    num: "04",
    name: "Komersial Artisanal",
    note: "Visual produk lokal, kedai kopi, keramik, fesyen independen, dan ruang arsitektur.",
  },
];

export default function BookingSection() {
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="kontak"
      style={{
        padding: "80px 32px",
        background: "var(--bone-white)",
      }}
    >
      <div style={{ marginBottom: "48px", maxWidth: "760px" }}>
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
          LAYANAN & KONTAK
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
          Mari bicarakan proyek Anda.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "56px",
          alignItems: "start",
        }}
      >
        {/* Left — Service Index */}
        <div style={{ borderTop: "1px solid rgba(170,170,170,0.45)" }}>
          {SERVICES.map((srv) => {
            const active = selectedService === srv.name;
            return (
              <button
                key={srv.num}
                type="button"
                onClick={() => {
                  setSelectedService(srv.name);
                  setSubmitted(false);
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(170,170,170,0.45)",
                  padding: "20px 0",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 400,
                        letterSpacing: "0.1em",
                        color: active ? "var(--magenta-bloom)" : "var(--graphite)",
                      }}
                    >
                      {srv.num}
                    </span>
                    <span
                      style={{
                        fontSize: "20px",
                        fontWeight: 300,
                        letterSpacing: "-0.018px",
                        color: "var(--ink-black)",
                      }}
                    >
                      {srv.name}
                    </span>
                  </div>
                  {active && (
                    <span
                      style={{
                        borderRadius: "1440px",
                        padding: "4px 10px",
                        fontSize: "10px",
                        fontWeight: 400,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        background: "var(--signal-yellow)",
                        color: "var(--ink-black)",
                      }}
                    >
                      Dipilih
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: "var(--graphite)",
                    paddingLeft: "30px",
                  }}
                >
                  {srv.note}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right — Minimalist Inquiry Form */}
        <div>
          {submitted ? (
            <div
              style={{
                background: "var(--mint-wash)",
                padding: "32px",
                color: "var(--ink-black)",
              }}
            >
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "12px",
                }}
              >
                CATATAN TERKIRIM
              </p>
              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: 300,
                  lineHeight: 1.2,
                  marginBottom: "16px",
                }}
              >
                Terima kasih, {name}.
              </h3>
              <p style={{ fontSize: "14px", lineHeight: 1.6, marginBottom: "24px" }}>
                Ringkasan untuk sesi <strong>{selectedService}</strong> telah
                disiapkan. Untuk respons lebih cepat, Anda juga dapat langsung
                menghubungi studio melalui email.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href={`mailto:halo@photokano.id?subject=${encodeURIComponent(
                    `Konsultasi ${selectedService} — ${name}`
                  )}&body=${encodeURIComponent(notes || "Halo PhotoKano, saya ingin berdiskusi tentang sesi foto.")}`}
                  style={{
                    background: "var(--ink-black)",
                    color: "var(--bone-white)",
                    borderRadius: "1440px",
                    padding: "12px 24px",
                    fontSize: "13px",
                    fontWeight: 400,
                    textDecoration: "none",
                  }}
                >
                  Buka di Email
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setNotes("");
                  }}
                  style={{
                    background: "transparent",
                    color: "var(--ink-black)",
                    border: "1px solid var(--ink-black)",
                    borderRadius: "1440px",
                    padding: "12px 24px",
                    fontSize: "13px",
                    fontWeight: 400,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Kirim Catatan Lain
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <div>
                <label
                  htmlFor="booking-name"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--graphite)",
                    marginBottom: "8px",
                  }}
                >
                  Nama Lengkap
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--ash)",
                    padding: "12px 0",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "var(--ink-black)",
                    fontFamily: "inherit",
                    outline: "none",
                    borderRadius: 0,
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--graphite)",
                    marginBottom: "8px",
                  }}
                >
                  Alamat Email
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--ash)",
                    padding: "12px 0",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "var(--ink-black)",
                    fontFamily: "inherit",
                    outline: "none",
                    borderRadius: 0,
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--graphite)",
                    marginBottom: "8px",
                  }}
                >
                  Cerita Singkat & Perkiraan Tanggal ({selectedService})
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Lokasi, suasana yang diinginkan, atau pertanyaan..."
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--ash)",
                    padding: "12px 0",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "var(--ink-black)",
                    fontFamily: "inherit",
                    outline: "none",
                    resize: "vertical",
                    borderRadius: 0,
                  }}
                />
              </div>

              <div style={{ paddingTop: "8px" }}>
                <button
                  type="submit"
                  id="booking-submit-btn"
                  style={{
                    background: "var(--ink-black)",
                    color: "var(--bone-white)",
                    border: "none",
                    borderRadius: "1440px",
                    padding: "14px 28px",
                    fontSize: "14px",
                    fontWeight: 400,
                    letterSpacing: "-0.018px",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Kirim Permintaan
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
