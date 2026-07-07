import { motion } from "framer-motion";
import { useState, type CSSProperties } from "react";

const HEADLINE_LINES = [["A", "place", "to", "collect"], ["the", "American", "West."]];

const jellyScaleX = [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1];
const jellyScaleY = [1, 0.75, 1.25, 0.85, 1.05, 0.95, 1];

function ChatBubble({
  label,
  background,
  delay,
  position,
  tail,
}: {
  label: string;
  background: string;
  delay: number;
  position: CSSProperties;
  tail: CSSProperties;
}) {
  return (
    <motion.div
      className="font-heading"
      style={{
        position: "absolute",
        zIndex: 20,
        background,
        padding: "8px 18px",
        borderRadius: 9999,
        fontSize: 15,
        fontWeight: 600,
        color: "#FFFFFF",
        ...position,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scaleX: jellyScaleX, scaleY: jellyScaleY }}
      transition={{ duration: 0.8, delay }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: -8,
          width: 0,
          height: 0,
          ...tail,
        }}
      />
    </motion.div>
  );
}

function PrimaryButton({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className="font-heading"
      style={{
        background: hovered ? "#333333" : "#111111",
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: 600,
        padding: "14px 28px",
        borderRadius: 9999,
        border: "none",
        cursor: "pointer",
        transition: "background 0.2s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </button>
  );
}

function SecondaryButton({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className="font-heading"
      style={{
        background: hovered ? "rgba(0,0,0,0.06)" : "transparent",
        color: "#111111",
        fontSize: 15,
        fontWeight: 500,
        padding: "14px 20px",
        borderRadius: 9999,
        border: "none",
        cursor: "pointer",
        transition: "background 0.2s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </button>
  );
}

export default function SectionHero() {
  let globalWordIndex = -1;

  return (
    <section style={{ minHeight: "100vh", overflow: "hidden" }}>
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          paddingTop: 140,
        }}
      >
        <h1
          className="font-heading"
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: -3,
            color: "#111111",
            maxWidth: 1100,
            margin: 0,
          }}
        >
          {HEADLINE_LINES.map((line, lineIndex) => (
            <span key={lineIndex} style={{ display: "block" }}>
              {line.map((word) => {
                globalWordIndex += 1;
                return (
                  <motion.span
                    key={`${lineIndex}-${word}-${globalWordIndex}`}
                    style={{ display: "inline-block", marginRight: "0.25em" }}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: "easeOut",
                      delay: globalWordIndex * 0.08,
                    }}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        {/* Spacer where the Section 1 card fan visually lives in the overlay */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 260,
            marginTop: 40,
          }}
        >
          <ChatBubble
            label="@corwin"
            background="#4D7EFF"
            delay={3.05}
            position={{ left: "calc(50% - 320px)", top: -12 }}
            tail={{
              left: 16,
              borderLeft: "8px solid transparent",
              borderRight: "4px solid transparent",
              borderTop: "10px solid #4D7EFF",
            }}
          />
          <ChatBubble
            label="@jackson"
            background="#3DBF7A"
            delay={3.2}
            position={{ right: "calc(50% - 420px)", top: -20 }}
            tail={{
              right: 16,
              borderLeft: "4px solid transparent",
              borderRight: "8px solid transparent",
              borderTop: "10px solid #3DBF7A",
            }}
          />
        </div>

        <motion.p
          className="font-body"
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: "rgba(0,0,0,0.55)",
            lineHeight: 1.6,
            maxWidth: 480,
            marginTop: 48,
            marginBottom: 0,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.2 }}
        >
          Drew Smith paints the Tetons, the Snake River, and the quiet wetlands
          of the Intermountain West. Discover and acquire original oils painted
          from life in the field.
        </motion.p>

        <motion.div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 28,
            paddingBottom: 80,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.4 }}
        >
          <PrimaryButton label="Collect originals" />
          <SecondaryButton label="Meet Drew" />
        </motion.div>
      </main>
    </section>
  );
}
