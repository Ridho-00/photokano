"use client";

export default function Header() {
  return (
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
        // Subtle fade from canvas for readability over images
        backgroundImage:
          "linear-gradient(to bottom, rgba(255,254,247,0.85) 0%, transparent 100%)",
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
        <span style={{ color: "#aaaaaa", margin: "0 8px" }}>//</span>
        <span>JAKARTA</span>
      </div>

      {/* Centre — Circular Logo Mark */}
      <div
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
        }}
        aria-label="PhotoKano Logo"
      >
        PK
      </div>

      {/* Right — Pill Menu Button */}
      <button
        id="header-menu-btn"
        aria-label="Open menu"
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
        Menu
      </button>
    </header>
  );
}
