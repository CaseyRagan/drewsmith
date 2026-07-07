import { motion, useInView } from "framer-motion";
import { useRef, useState, type CSSProperties } from "react";

const H2_LINES: { words: string[]; color: string }[] = [
  { words: ["Showcase,", "sell"], color: "#111111" },
  { words: ["&", "collect", "landscapes"], color: "#C0392B" },
  { words: ["of", "the", "open", "West."], color: "#111111" },
];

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

function OutlineButton({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className="font-heading"
      style={{
        background: hovered ? "rgba(0,0,0,0.05)" : "transparent",
        color: "#111111",
        fontSize: 15,
        fontWeight: 500,
        padding: "14px 20px",
        borderRadius: 9999,
        border: "1.5px solid rgba(0,0,0,0.15)",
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

function FloatingTag({
  label,
  background,
  delay,
  inView,
  position,
  tail,
}: {
  label: string;
  background: string;
  delay: number;
  inView: boolean;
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
        borderRadius: 9999,
        padding: "9px 20px",
        fontSize: 15,
        fontWeight: 600,
        color: "#FFFFFF",
        ...position,
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: -9,
          width: 0,
          height: 0,
          ...tail,
        }}
      />
    </motion.div>
  );
}

const wordReveal = {
  initial: { opacity: 0, filter: "blur(10px)", y: 20 },
  whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
};

export default function SectionMarketplace() {
  const sectionRef = useRef<HTMLElement>(null);
  const tagsInView = useInView(sectionRef, { amount: 0.95 });

  let globalWordIndex = -1;

  return (
    <section
      ref={sectionRef}
      data-section="two"
      style={{
        background: "#F2F2F0",
        minHeight: "calc(100vh - 30px)",
        padding: "80px 64px 0",
        display: "flex",
        alignItems: "flex-start",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Left text column; the right side is intentionally empty so the
          global overlay can drop the cards into the cascade ladder. */}
      <div style={{ width: 520, paddingTop: 32 }}>
        <motion.div
          className="font-heading"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: 2.5,
            color: "rgba(0,0,0,0.45)",
            marginBottom: 20,
          }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-80px" }}
        >
          ORIGINAL OIL PAINTINGS
        </motion.div>

        <h2
          className="font-heading"
          style={{
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            margin: 0,
          }}
        >
          {H2_LINES.map((line, lineIndex) => (
            <span key={lineIndex} style={{ display: "block", color: line.color }}>
              {line.words.map((word) => {
                globalWordIndex += 1;
                return (
                  <motion.span
                    key={`${lineIndex}-${globalWordIndex}`}
                    style={{ display: "inline-block", marginRight: "0.25em" }}
                    initial={wordReveal.initial}
                    whileInView={wordReveal.whileInView}
                    transition={{
                      duration: 0.5,
                      ease: "easeOut",
                      delay: globalWordIndex * 0.06,
                    }}
                    viewport={{ once: true, margin: "-80px" }}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h2>

        <motion.p
          className="font-body"
          style={{
            marginTop: 28,
            marginBottom: 0,
            fontSize: 15,
            fontWeight: 400,
            color: "rgba(0,0,0,0.55)",
            lineHeight: 1.65,
            maxWidth: 340,
          }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          A living marketplace where painter and collector seamlessly meet.
          Drew Smith Art brings the rivers, ranchlands and big skies of the
          West straight to your walls.
        </motion.p>

        <motion.div
          style={{ display: "flex", marginTop: 48, gap: 12 }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <PrimaryButton label="Collect originals" />
          <OutlineButton label="Meet Drew" />
        </motion.div>
      </div>

      <FloatingTag
        label="@teton"
        background="#C0392B"
        delay={0}
        inView={tagsInView}
        position={{ top: 260, left: "calc(40% + 340px)" }}
        tail={{
          left: "50%",
          transform: "translateX(-50%)",
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderTop: "10px solid #C0392B",
        }}
      />
      <FloatingTag
        label="@snakeriver"
        background="#111111"
        delay={0.15}
        inView={tagsInView}
        position={{ top: 430, left: "calc(40% + 680px)" }}
        tail={{
          left: 20,
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderTop: "10px solid #111111",
        }}
      />
    </section>
  );
}
