import { motion } from "framer-motion";

const NUMBERS = [
  { v: "07", top: "10%", left: "84%", size: "clamp(2.5rem,6vw,5rem)", o: 0.05, rot: -6 },
  { v: "21", top: "70%", left: "6%", size: "clamp(2rem,4vw,3.5rem)", o: 0.06, rot: 4 },
  { v: "43", top: "38%", left: "92%", size: "clamp(1.5rem,3vw,2.5rem)", o: 0.05, rot: -3 },
];

/**
 * A few large, near-invisible numbers integrated into the composition —
 * fragments of a flow state, not statistics or UI data.
 */
export default function FloatingNumbers({ items = NUMBERS }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {items.map((n, i) => (
        <motion.span
          key={i}
          className="floating-number"
          style={{
            top: n.top,
            left: n.left,
            fontSize: n.size,
            opacity: n.o,
            transform: `rotate(${n.rot}deg)`,
          }}
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 9 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {n.v}
        </motion.span>
      ))}
    </div>
  );
}
