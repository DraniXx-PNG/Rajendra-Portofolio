import { motion } from "framer-motion";
import SafeImage from "./SafeImage.jsx";

const flowNumbers = [
  "07",
  "41",
  "19",
  "88",
  "03",
  "91",
  "24",
  "77",
  "53",
  "16",
  "64",
  "09",
  "35",
  "98",
];

const flowPositions = [
  { top: "2%", left: "-8%", rotate: -12, size: 78 },
  { top: "9%", left: "18%", rotate: 7, size: 52 },
  { top: "1%", left: "48%", rotate: -5, size: 90 },
  { top: "15%", left: "76%", rotate: 13, size: 62 },

  { top: "30%", left: "-12%", rotate: 8, size: 96 },
  { top: "26%", left: "23%", rotate: -8, size: 48 },
  { top: "35%", left: "58%", rotate: 10, size: 70 },
  { top: "28%", left: "84%", rotate: -7, size: 55 },

  { top: "51%", left: "1%", rotate: -13, size: 64 },
  { top: "48%", left: "39%", rotate: 5, size: 98 },
  { top: "54%", left: "71%", rotate: -11, size: 58 },

  { top: "69%", left: "-9%", rotate: 9, size: 74 },
  { top: "74%", left: "25%", rotate: -7, size: 54 },
  { top: "68%", left: "76%", rotate: 11, size: 88 },
];

export default function ProfileFrame({
  src,
  name = "RAJENDRA GHASIA DEMARCO",
  role = "GAME DEVELOPER",
}) {
  return (
    <div className="profile-flow">

      {/* =====================================================
          LIQUID FLOW BACKGROUND
      ===================================================== */}

      <div className="liquid-flow liquid-flow-main" />
      <div className="liquid-flow liquid-flow-secondary" />
      <div className="liquid-flow liquid-flow-soft" />

      {/* =====================================================
          LIQUID FLOW AROUND PORTRAIT
      ===================================================== */}

      <div className="portrait-flow portrait-flow-1" />
      <div className="portrait-flow portrait-flow-2" />
      <div className="portrait-flow portrait-flow-3" />
      <div className="portrait-flow portrait-flow-4" />

      {/* =====================================================
          FLOW NUMBERS
      ===================================================== */}

      <div className="flow-numbers">
        {flowNumbers.map((number, index) => {
          const position = flowPositions[index];

          return (
            <motion.span
              key={`${number}-${index}`}
              className="flow-number"
              initial={{
                opacity: 0,
                scale: 0.94,
              }}
              animate={{
                opacity: [
                  0.06,
                  0.22,
                  0.11,
                  0.26,
                  0.06,
                ],

                scale: [
                  0.94,
                  1,
                  0.97,
                  1.03,
                  0.94,
                ],

                x: [
                  0,
                  7,
                  -4,
                  6,
                  0,
                ],

                y: [
                  0,
                  -6,
                  4,
                  -3,
                  0,
                ],
              }}
              transition={{
                duration: 6 + (index % 4),
                repeat: Infinity,
                delay: index * 0.3,
                ease: "easeInOut",
              }}
              style={{
                top: position.top,
                left: position.left,
                fontSize: `${position.size}px`,
                transform: `rotate(${position.rotate}deg)`,
              }}
            >
              {number}
            </motion.span>
          );
        })}
      </div>

      {/* =====================================================
          LIQUID PARTICLES
      ===================================================== */}

      <span className="liquid-particle liquid-particle-1" />
      <span className="liquid-particle liquid-particle-2" />
      <span className="liquid-particle liquid-particle-3" />
      <span className="liquid-particle liquid-particle-4" />
      <span className="liquid-particle liquid-particle-5" />
      <span className="liquid-particle liquid-particle-6" />

      {/* =====================================================
          PORTRAIT CONTAINER
      ===================================================== */}

      <div className="portrait-shell">

        {/* Soft aura behind portrait */}
        <div className="portrait-glow" />

        {/* Organic liquid edge */}
        <div className="portrait-liquid-edge portrait-liquid-edge-1" />
        <div className="portrait-liquid-edge portrait-liquid-edge-2" />
        <div className="portrait-liquid-edge portrait-liquid-edge-3" />

        {/* =================================================
            PORTRAIT
        ================================================= */}

       <div className="profile-image">

      {/* =================================================
          TECHNICAL PORTRAIT FRAME
      ================================================= */}

      <span className="portrait-corner portrait-corner-tl" />
      <span className="portrait-corner portrait-corner-tr" />
      <span className="portrait-corner portrait-corner-bl" />
      <span className="portrait-corner portrait-corner-br" />

      <span className="portrait-frame-line portrait-frame-line-top" />
      <span className="portrait-frame-line portrait-frame-line-bottom" />

      <span className="portrait-frame-code portrait-frame-code-top">
        01 / IDENTITY
      </span>

      <span className="portrait-frame-code portrait-frame-code-bottom">
        SYS_04
      </span>

      <SafeImage
        src={src}
        alt={`${name} profile artwork`}
        label="PORTRAIT COMING SOON"
        className="w-full h-full object-cover grayscale contrast-125"
      />

      {/* Pink atmosphere */}
      <div className="profile-magenta-light" />

      {/* Dark gradient */}
      <div className="profile-dark-gradient" />

      {/* Scan */}
      <div className="profile-scan" />

      {/* PROFILE INFORMATION */}
      <div className="profile-info">

        <div>

          <p className="profile-index">
            01 / IDENTITY
          </p>

          <p className="profile-name">
            {name}
          </p>

          <p className="profile-role">
            {role}
          </p>

        </div>

        <span className="profile-status" />

      </div>

    </div>

      </div>

      {/* =====================================================
          NUMBERS NEAR PORTRAIT
      ===================================================== */}

      <span className="flow-side-number flow-side-number-1">
        07
      </span>

      <span className="flow-side-number flow-side-number-2">
        91
      </span>

      <span className="flow-side-number flow-side-number-3">
        03
      </span>

    </div>

    
  );
  
}
