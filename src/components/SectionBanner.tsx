import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/banner-1.png", alt: "Early Morning Arrival — Drew Smith" },
  { src: "/banner-2.png", alt: "Winter Residents — Drew Smith" },
  { src: "/banner-3.png", alt: "Between Light and Shadow — Drew Smith" },
];

const H2_WORDS = ["Painted", "in", "open", "air."];

const jellyScaleX = [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1];
const jellyScaleY = [1, 0.75, 1.25, 0.85, 1.05, 0.95, 1];

export default function SectionBanner() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((s) => (s + 1) % SLIDES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [activeSlide]);

  return (
    <section
      data-section="three"
      style={{
        background: "#F2F2F0",
        minHeight: "100vh",
        padding: "80px 64px 80px",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 520,
          marginBottom: 40,
          position: "relative",
          zIndex: 10,
        }}
      >
        <motion.div
          className="font-heading"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: 2.5,
            color: "rgba(0,0,0,0.45)",
            marginBottom: 20,
          }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          QUICK DRAW BY DREW SMITH
        </motion.div>

        <h2
          className="font-heading"
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: -2.5,
            color: "#111111",
            margin: 0,
          }}
        >
          {H2_WORDS.map((word, i) => (
            <motion.span
              key={i}
              style={{ display: "inline-block", marginRight: "0.2em" }}
              initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.07 }}
              viewport={{ once: true }}
            >
              {word}
            </motion.span>
          ))}
        </h2>
      </div>

      <motion.div
        className="font-heading"
        style={{
          position: "absolute",
          top: 120,
          right: 180,
          zIndex: 10,
          background: "#111111",
          borderRadius: 9999,
          padding: "10px 22px",
          fontSize: 16,
          fontWeight: 600,
          color: "#FFFFFF",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, scaleX: jellyScaleX, scaleY: jellyScaleY }}
        transition={{ duration: 0.8, delay: 0.65 }}
        viewport={{ once: true }}
      >
        @drewsmith
        <span
          style={{
            position: "absolute",
            bottom: -9,
            right: 24,
            width: 0,
            height: 0,
            borderLeft: "8px solid transparent",
            borderRight: "4px solid transparent",
            borderTop: "10px solid #111111",
          }}
        />
      </motion.div>

      <motion.div
        style={{
          width: "100%",
          borderRadius: 24,
          overflow: "hidden",
          height: 600,
          background: "#111111",
          position: "relative",
        }}
        initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        viewport={{ once: true, margin: "-60px" }}
      >
        {SLIDES.map((slide, i) => (
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            draggable={false}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
            initial={false}
            animate={{
              opacity: i === activeSlide ? 1 : 0,
              scale: i === activeSlide ? 1 : 1.04,
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        ))}

        {/* Slide dots */}
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            zIndex: 10,
            display: "flex",
            gap: 5,
          }}
        >
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                height: 6,
                width: i === activeSlide ? 18 : 6,
                background:
                  i === activeSlide
                    ? "rgba(255,255,255,0.95)"
                    : "rgba(255,255,255,0.45)",
                borderRadius: 9999,
                border: "none",
                padding: 0,
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        {/* Watch CTA with pulsing rings */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: 28,
            display: "inline-block",
          }}
        >
          <motion.span
            style={{
              position: "absolute",
              inset: -8,
              borderRadius: 9999,
              border: "2px solid rgba(255,255,255,0.40)",
              pointerEvents: "none",
            }}
            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.span
            style={{
              position: "absolute",
              inset: -4,
              borderRadius: 9999,
              border: "2px solid rgba(255,255,255,0.25)",
              pointerEvents: "none",
            }}
            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.5,
            }}
          />
          <motion.button
            className="font-heading"
            style={{
              position: "relative",
              zIndex: 2,
              background: "#FFFFFF",
              color: "#111111",
              fontSize: 15,
              fontWeight: 600,
              padding: "12px 28px",
              borderRadius: 9999,
              border: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Watch
          </motion.button>
        </div>

        {/* Prev / next controls */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            right: 28,
            display: "flex",
            gap: 10,
          }}
        >
          <motion.button
            aria-label="Previous slide"
            onClick={() =>
              setActiveSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)
            }
            style={{
              width: 44,
              height: 44,
              background: "rgba(255,255,255,0.90)",
              borderRadius: "50%",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.08, background: "#FFFFFF" }}
            transition={{ duration: 0.2 }}
          >
            <ChevronLeft size={20} color="#111111" />
          </motion.button>
          <motion.button
            aria-label="Next slide"
            onClick={() => setActiveSlide((s) => (s + 1) % SLIDES.length)}
            style={{
              width: 44,
              height: 44,
              background: "rgba(255,255,255,0.90)",
              borderRadius: "50%",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.08, background: "#FFFFFF" }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight size={20} color="#111111" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
