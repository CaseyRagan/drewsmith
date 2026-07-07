import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  CARD_IMAGES,
  CARD_SIZE,
  CASCADE,
  FAN_SLOTS,
  HERO_ROW_Y,
  INTRO_DELAY,
  INTRO_DURATION,
  TOTAL_DURATION,
  TRAVEL_TO_RIGHT_DURATION,
  clamp,
  hoverEase,
  revealDelayForSlot,
  smoothEase,
} from "../lib/cards";

interface Viewport {
  w: number;
  h: number;
}

const cardShellStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: CARD_SIZE,
  height: CARD_SIZE,
  // offset so x/y describe the card center (equivalent to translate -50%/-50%)
  marginLeft: -CARD_SIZE / 2,
  marginTop: -CARD_SIZE / 2,
  borderRadius: 18,
  overflow: "hidden",
  boxShadow: "0 20px 60px rgba(0,0,0,0.20)",
  cursor: "pointer",
  pointerEvents: "auto",
};

const cardImgStyle: CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

/** One of the six fan cards revealed while the lead card sweeps past it. */
function IntroFanCard({ slotIndex, vp }: { slotIndex: number; vp: Viewport }) {
  const slot = FAN_SLOTS[slotIndex];
  const [hovered, setHovered] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const transition = revealed
    ? { duration: 0.25, ease: hoverEase }
    : {
        delay: revealDelayForSlot(slotIndex),
        duration: slotIndex <= 3 ? 0.06 : 0.18,
        ease: "easeOut" as const,
      };

  return (
    <motion.div
      style={{
        ...cardShellStyle,
        x: vp.w / 2 + slot.x,
        y: HERO_ROW_Y + slot.y,
        rotate: slot.rotate,
        scale: slot.scale,
        zIndex: hovered ? 30 : slot.z,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={transition}
      onAnimationComplete={() => setRevealed(true)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ transition: { duration: 0.2, ease: hoverEase } }}
    >
      <img
        src={CARD_IMAGES[slotIndex].src}
        alt={CARD_IMAGES[slotIndex].alt}
        draggable={false}
        style={cardImgStyle}
      />
    </motion.div>
  );
}

/** The lead card: rises from below, flies to the rightmost slot, then sweeps left. */
function IntroLeadCard({ vp, onDone }: { vp: Viewport; onDone: () => void }) {
  const [hovered, setHovered] = useState(false);
  const slot0 = FAN_SLOTS[0];
  const slot6 = FAN_SLOTS[6];

  return (
    <motion.div
      style={{ ...cardShellStyle, zIndex: hovered ? 30 : slot0.z }}
      initial={{
        x: vp.w / 2,
        y: vp.h / 2 + 180,
        rotate: 0,
        scale: 0.3,
        opacity: 0,
      }}
      animate={{
        x: [vp.w / 2, vp.w / 2, vp.w / 2 + slot6.x, vp.w / 2 + slot0.x],
        y: [
          vp.h / 2 + 180,
          HERO_ROW_Y,
          HERO_ROW_Y + slot6.y,
          HERO_ROW_Y + slot0.y,
        ],
        rotate: [0, 0, slot6.rotate, slot0.rotate],
        scale: [0.3, 1, slot6.scale, slot0.scale],
        opacity: [0, 1, 1, 1],
      }}
      transition={{
        delay: INTRO_DELAY,
        duration: TOTAL_DURATION,
        times: [
          0,
          INTRO_DURATION / TOTAL_DURATION,
          (INTRO_DURATION + TRAVEL_TO_RIGHT_DURATION) / TOTAL_DURATION,
          1,
        ],
        ease: [smoothEase, smoothEase, smoothEase],
      }}
      onAnimationComplete={onDone}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ transition: { duration: 0.2, ease: hoverEase } }}
    >
      <img
        src={CARD_IMAGES[0].src}
        alt={CARD_IMAGES[0].alt}
        draggable={false}
        style={cardImgStyle}
      />
    </motion.div>
  );
}

interface ScrollLinkedCardProps {
  index: number;
  progress: MotionValue<number>;
  vp: Viewport;
  lockProgress: number;
}

/** A card whose pose is driven entirely by clamped scroll progress. */
function ScrollLinkedCard({
  index,
  progress,
  vp,
  lockProgress,
}: ScrollLinkedCardProps) {
  const [hovered, setHovered] = useState(false);
  const slot = FAN_SLOTS[index];
  const cascade = CASCADE[index];

  const clamped = useTransform(progress, (v) => Math.min(v, lockProgress));

  const lp = Math.max(lockProgress, 0.05);
  const p1 = lp * 0.33;
  const p2 = lp * 0.66;

  const s1Cx = vp.w / 2 + slot.x; // Section 1 fan center x
  const s1Cy = HERO_ROW_Y + slot.y; // Section 1 fan center y
  const stackCx = vp.w / 2; // mid-transition stack center x
  const stackCy = vp.h / 2; // mid-transition stack center y
  const cascadeLeftRef = vp.w * 0.4;
  const s2Cx = cascadeLeftRef + cascade.left + CARD_SIZE / 2; // Section 2 ladder center x
  const s2Cy = cascade.top + CARD_SIZE / 2; // Section 2 ladder center y

  const x = useTransform(clamped, [0, p1, p2, lp], [s1Cx, stackCx, stackCx, s2Cx]);
  const y = useTransform(clamped, [0, p1, p2, lp], [s1Cy, stackCy, s2Cy, s2Cy]);
  const rotate = useTransform(clamped, [0, p1, lp], [slot.rotate, 0, cascade.rotate]);
  const scaleX = useTransform(clamped, [0, p1, lp], [slot.scale, 1, 1]);
  const scaleY = useTransform(clamped, [0, p1, lp], [slot.scale, 1, 1]);

  return (
    <motion.div
      style={{
        ...cardShellStyle,
        x,
        y,
        rotate,
        scaleX,
        scaleY,
        zIndex: hovered ? 30 : cascade.z,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ transition: { duration: 0.2, ease: hoverEase } }}
    >
      <img
        src={CARD_IMAGES[index].src}
        alt={CARD_IMAGES[index].alt}
        draggable={false}
        style={cardImgStyle}
      />
    </motion.div>
  );
}

/**
 * Global overlay that owns the seven artwork cards across the whole page.
 * Plays the choreographed intro in Section 1, then hands the cards over to a
 * scroll-linked mode that gathers them into a stack, slides them down, fans
 * them into Section 2's cascade ladder, and finally locks them in place.
 */
export default function ScrollCards({
  containerRef,
}: {
  containerRef: RefObject<HTMLDivElement>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [vp, setVp] = useState<Viewport>(() => ({
    w: window.innerWidth,
    h: window.innerHeight,
  }));
  const [lockProgress, setLockProgress] = useState(0.99);
  const [scrollableHeight, setScrollableHeight] = useState(1);
  const [introDone, setIntroDone] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const lockProgressRef = useRef(lockProgress);
  lockProgressRef.current = lockProgress;

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const sectionTwo = container.querySelector<HTMLElement>(
      '[data-section="two"]'
    );
    if (!sectionTwo) return;

    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const scrollable = container.scrollHeight - window.innerHeight;
    const sectionTwoTop =
      sectionTwo.getBoundingClientRect().top + window.scrollY;

    setScrollableHeight(scrollable);
    setLockProgress(clamp((sectionTwoTop - containerTop) / scrollable, 0.05, 0.99));
    setVp({ w: window.innerWidth, h: window.innerHeight });
  }, [containerRef]);

  useEffect(() => {
    measure();
    const settle = setTimeout(measure, 300); // re-measure after layout settles
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(settle);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIsLocked(v >= lockProgressRef.current);
  });

  if (!introDone) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {[1, 2, 3, 4, 5, 6].map((slotIndex) => (
          <IntroFanCard key={slotIndex} slotIndex={slotIndex} vp={vp} />
        ))}
        <IntroLeadCard vp={vp} onDone={() => setIntroDone(true)} />
      </div>
    );
  }

  const wrapperStyle: CSSProperties = isLocked
    ? {
        position: "absolute",
        top: lockProgress * scrollableHeight,
        left: 0,
        width: "100%",
        height: vp.h,
        zIndex: 5,
        pointerEvents: "none",
      }
    : { position: "fixed", inset: 0, zIndex: 5, pointerEvents: "none" };

  return (
    <div style={wrapperStyle}>
      {CARD_IMAGES.map((_, i) => (
        <ScrollLinkedCard
          key={i}
          index={i}
          progress={scrollYProgress}
          vp={vp}
          lockProgress={lockProgress}
        />
      ))}
    </div>
  );
}
