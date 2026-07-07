import { ChevronDown, ChevronUp } from "lucide-react";
import { useState, type CSSProperties } from "react";

function ArrowButton({
  direction,
}: {
  direction: "up" | "down";
}) {
  const [hovered, setHovered] = useState(false);

  const style: CSSProperties = {
    width: 36,
    height: 36,
    border: "1.5px solid rgba(0,0,0,0.15)",
    borderRadius: 8,
    background: hovered ? "rgba(0,0,0,0.05)" : "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#111",
    transition: "background 0.2s ease",
  };

  const scrollBy = () =>
    window.scrollBy({
      top: direction === "up" ? -window.innerHeight : window.innerHeight,
      behavior: "smooth",
    });

  return (
    <button
      style={style}
      onClick={scrollBy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={direction === "up" ? "Scroll up" : "Scroll down"}
    >
      {direction === "up" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
    </button>
  );
}

export default function ScrollIndicator() {
  return (
    <div
      style={{
        position: "fixed",
        right: 24,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <ArrowButton direction="up" />
      <ArrowButton direction="down" />
    </div>
  );
}
