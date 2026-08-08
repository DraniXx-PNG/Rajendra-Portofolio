import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Restrained EGO atmosphere: a single slow-drifting magenta wash, a
 * handful of thin diagonal lines, and a very soft cursor-follow glow.
 * Intentionally quiet — this sits behind a game-profile UI, not a
 * technology demo, so nothing here should compete with the content.
 */
export default function AuraBackground({ intensity = 1, showCursorGlow = true }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 30, damping: 22 });
  const springY = useSpring(my, { stiffness: 30, damping: 22 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !showCursorGlow) return;

    const handleMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mx, my, showCursorGlow]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-void" />

      <div
        className="aura-wash"
        style={{
          width: "50vw",
          height: "50vw",
          right: "-14vw",
          top: "-16vw",
          background: "radial-gradient(circle, rgba(255,0,111,0.16), transparent 70%)",
          opacity: intensity,
        }}
      />
      <div
        className="aura-wash"
        style={{
          width: "30vw",
          height: "30vw",
          left: "-8vw",
          bottom: "-10vw",
          background: "radial-gradient(circle, rgba(217,0,99,0.10), transparent 70%)",
          animationDelay: "-8s",
          animationDuration: "30s",
          opacity: intensity,
        }}
      />

      {DIAGONALS.map((d, i) => (
        <span
          key={i}
          className="diagonal-line"
          style={{
            width: d.w,
            top: d.top,
            left: d.left,
            transform: `rotate(${d.rot}deg)`,
            opacity: d.o * intensity,
          }}
        />
      ))}

      {showCursorGlow && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            left: springX,
            top: springY,
            x: "-50%",
            y: "-50%",
            width: 360,
            height: 360,
            background: "radial-gradient(circle, rgba(255,0,111,0.06) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      )}

      <div className="grain" />
    </div>
  );
}

const DIAGONALS = [
  { w: "22vw", top: "14%", left: "4%", rot: -12, o: 0.5 },
  { w: "16vw", top: "58%", left: "68%", rot: -12, o: 0.35 },
  { w: "12vw", top: "80%", left: "12%", rot: -12, o: 0.3 },
];
