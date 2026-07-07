import { Settings, User } from "lucide-react";
import type { CSSProperties } from "react";

const navTextButtonStyle: CSSProperties = {
  fontSize: 14,
  color: "#111111",
  padding: "8px 14px",
  background: "none",
  border: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
};

const iconButtonStyle: CSSProperties = {
  padding: 8,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  color: "#111",
};

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      {/* two overlapping diamonds suggesting layered painter's palettes */}
      <path d="M12 2 L22 10 L12 18 L2 10 Z" fill="#4ECDC4" />
      <path d="M16 8 L26 16 L16 24 L6 16 Z" fill="#4ECDC4" opacity="0.85" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <nav
      className="font-heading"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 50,
        background: "transparent",
        padding: "18px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Logo />
        <span style={{ fontSize: 18, fontWeight: 600, color: "#111111" }}>
          Drew Smith Art
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <button style={navTextButtonStyle}>Get Started</button>
        <button style={navTextButtonStyle}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#4ECDC4",
              display: "inline-block",
              marginRight: 6,
            }}
          />
          Commission a piece
        </button>
        <button style={navTextButtonStyle}>Originals</button>
        <button style={navTextButtonStyle}>Contact</button>
        <button style={navTextButtonStyle}>About</button>
        <button style={navTextButtonStyle}>Gallery</button>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <button style={iconButtonStyle} aria-label="Account">
          <User size={20} />
        </button>
        <button style={iconButtonStyle} aria-label="Settings">
          <Settings size={20} />
        </button>
      </div>
    </nav>
  );
}
