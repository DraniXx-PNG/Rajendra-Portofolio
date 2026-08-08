
import { motion } from "framer-motion";
import { useEffect, useState } from "react";


const roles = [
  "GAME DEVELOPER",
  "3D ARTIST",
  "PROGRAMMER",
];

const taglines = [
  "SEE THE VISION.",
  "BUILD THE SYSTEM.",
  "REFINE THE DETAILS.",
  "SOLVE THE PROBLEM.",
  "CREATE THE EXPERIENCE.",
  "DELIVER THE RESULT.",
];

const auraNumbers = [
  "07", "19", "03", "88", "41",
  "24", "91", "16", "53", "02",
  "77", "35", "64", "11", "98",
  "46", "28", "73", "09", "57",
];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const positions = [
    ["5%", "15%", "-12deg"],
    ["14%", "40%", "8deg"],
    ["3%", "72%", "-5deg"],
    ["18%", "86%", "12deg"],
    ["25%", "8%", "-8deg"],
    ["32%", "22%", "7deg"],
    ["38%", "78%", "-10deg"],
    ["45%", "5%", "15deg"],
    ["48%", "92%", "-7deg"],
    ["55%", "13%", "5deg"],
    ["62%", "82%", "-12deg"],
    ["68%", "3%", "8deg"],
    ["73%", "25%", "-6deg"],
    ["77%", "91%", "10deg"],
    ["82%", "12%", "-8deg"],
    ["87%", "72%", "5deg"],
    ["91%", "35%", "-12deg"],
    ["94%", "8%", "7deg"],
    ["22%", "62%", "-15deg"],
    ["70%", "55%", "11deg"],
  ];

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: "#050505",
        color: "#f2f2f2",
        padding: "90px 40px",
      }}
    >

      {/* =====================================================
          BACKGROUND EGO AURA
      ===================================================== */}

      <div
        style={{
          position: "absolute",
          width: "700px",
          height: "700px",
          left: "-250px",
          top: "50%",
          transform: "translateY(-50%)",
          background:
            "radial-gradient(circle, rgba(255,0,111,0.30) 0%, rgba(255,0,111,0.12) 30%, transparent 70%)",
          filter: "blur(35px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "700px",
          right: "-200px",
          top: "5%",
          background:
            "radial-gradient(circle, rgba(157,0,255,0.20) 0%, rgba(255,0,111,0.10) 35%, transparent 70%)",
          filter: "blur(45px)",
          pointerEvents: "none",
        }}
      />

      {/* =====================================================
          RANDOM EGO NUMBERS
      ===================================================== */}

      {auraNumbers.map((number, index) => {
        const [top, left, rotate] = positions[index];

        return (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.05, 0.16, 0.05],
              scale: [0.98, 1.03, 0.98],
            }}
            transition={{
              duration: 3 + (index % 4),
              repeat: Infinity,
              delay: index * 0.08,
            }}
            style={{
              position: "absolute",
              top,
              left,
              fontSize: index % 3 === 0 ? "90px" : "55px",
              fontWeight: 900,
              lineHeight: 1,
              color: "transparent",
              WebkitTextStroke: "2px rgba(255,0,111,0.32)",
              transform: `rotate(${rotate})`,
              userSelect: "none",
              pointerEvents: "none",
              fontFamily: "Arial Black, Arial, sans-serif",
              zIndex: 0,
            }}
          >
            {number}
          </motion.span>
        );
      })}

      {/* =====================================================
          EGO ENERGY STREAKS
      ===================================================== */}

      <motion.div
        animate={{
          opacity: [0.15, 0.8, 0.15],
          scaleX: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          width: "400px",
          height: "3px",
          background:
            "linear-gradient(90deg, transparent, #ff006f, transparent)",
          top: "25%",
          left: "-80px",
          transform: "rotate(-18deg)",
          filter: "blur(1px)",
          boxShadow: "0 0 20px #ff006f",
          pointerEvents: "none",
        }}
      />

      <motion.div
        animate={{
          opacity: [0.1, 0.7, 0.1],
          scaleX: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          width: "500px",
          height: "2px",
          background:
            "linear-gradient(90deg, transparent, #ff006f, transparent)",
          top: "68%",
          right: "-150px",
          transform: "rotate(-22deg)",
          boxShadow: "0 0 15px #ff006f",
          pointerEvents: "none",
        }}
      />

      <motion.div
        animate={{
          opacity: [0.1, 0.6, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        style={{
          position: "absolute",
          width: "300px",
          height: "2px",
          background:
            "linear-gradient(90deg, transparent, #9d00ff, transparent)",
          top: "80%",
          left: "10%",
          transform: "rotate(15deg)",
          boxShadow: "0 0 15px #9d00ff",
          pointerEvents: "none",
        }}
      />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >

        {/* =================================================
            TOP LABEL
        ================================================= */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "50px",
          }}
        >
          <span
            style={{
              color: "#ff006f",
              fontSize: "11px",
              letterSpacing: "0.3em",
              fontWeight: 700,
            }}
          >
            ─ 01 — PROFILE
          </span>

          <span
            style={{
              color: "#555",
              fontSize: "10px",
              letterSpacing: "0.2em",
            }}
          >
            GAME DEVELOPER / PORTFOLIO
          </span>
        </motion.div>

        {/* =================================================
            GRID
        ================================================= */}

          <div
            style={{
            minWidth: 0,
            maxWidth: "900px",
            margin: "0 auto",
            }}
          >


          {/* =================================================
              INFORMATION
          ================================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
            }}
            style={{
              minWidth: 0,
            }}
          >

            {/* TITLE */}

            <div
              style={{
                borderBottom:
                  "1px solid rgba(255,255,255,0.15)",
                paddingBottom: "25px",
              }}
            >

              <p
                style={{
                  color: "#555",
                  fontSize: "10px",
                  letterSpacing: "0.25em",
                  marginBottom: "15px",
                }}
              >
               Game Developer
              </p>

              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(55px, 7vw, 100px)",
                  lineHeight: 0.82,
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                }}
              >
                RAJENDRA GHASIA
                <br />

                <span
                  style={{
                    color: "#ff006f",
                    textShadow:
                      "0 0 30px rgba(255,0,111,0.3)",
                  }}
                >
                DEMARCO
                </span>
              </h1>

              <div
                style={{
                  marginTop: "30px",
                  height: "30px",
                }}
              >
                <motion.p
                  key={taglines[taglineIndex]}
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  style={{
                    margin: 0,
                    fontSize: "20px",
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                  }}
                >
                  {taglines[taglineIndex]}
                </motion.p>
              </div>

            </div>

            {/* DISCIPLINES */}

            <div
              style={{
                padding: "25px 0",
                borderBottom:
                  "1px solid rgba(255,255,255,0.15)",
              }}
            >

              <p
                style={{
                  color: "#555",
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                }}
              >
                DISCIPLINES
              </p>

              {roles.map((role, index) => (
                <div
                  key={role}
                  style={{
                    display: "flex",
                    gap: "18px",
                    alignItems: "center",
                    padding: "7px 0",
                  }}
                >
                  <span
                    style={{
                      color: "#ff006f",
                      fontSize: "9px",
                      fontWeight: 700,
                    }}
                  >
                    0{index + 1}
                  </span>

                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.16em",
                      fontWeight: 700,
                    }}
                  >
                    {role}
                  </span>
                </div>
              ))}

            </div>

            {/* PROFILE */}

            <div
              style={{
                padding: "25px 0",
                borderBottom:
                  "1px solid rgba(255,255,255,0.15)",
              }}
            >

              <p
                style={{
                  color: "#555",
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                }}
              >
                PROFILE
              </p>

              <p
                style={{
                  maxWidth: "550px",
                  color: "#999",
                  fontSize: "15px",
                  lineHeight: 1.7,
                }}
              >
              Nice to meet you I am a programmer, 3D artist, and VFX artist who combines code, visuals, and gameplay to transform ideas into interactive experiences.
              </p>

            </div>

            {/* METADATA */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "30px",
                padding: "25px 0",
                borderBottom:
                  "1px solid rgba(255,255,255,0.15)",
              }}
            >

              <div>
                <p
                  style={{
                    color: "#555",
                    fontSize: "8px",
                    letterSpacing: "0.2em",
                  }}
                >
                  PRIMARY
                </p>

                <p
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.15em",
                    fontWeight: 700,
                  }}
                >
                  GAME DEVELOPMENT
                </p>
              </div>

              <div>
                <p
                  style={{
                    color: "#555",
                    fontSize: "8px",
                    letterSpacing: "0.2em",
                  }}
                >
                  SPECIALIZATION
                </p>

                <p
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.15em",
                    fontWeight: 700,
                  }}
                >
                  GAME / 3D / CODE
                </p>
              </div>

            </div>

            {/* BUTTONS */}

            <div
              style={{
                display: "flex",
                gap: "30px",
                marginTop: "30px",
                alignItems: "center",
              }}
            >

              <a
                href="#work"
                style={{
                  padding: "14px 28px",
                  background: "#ff006f",
                  color: "#050505",
                  textDecoration: "none",
                  fontSize: "10px",
                  fontWeight: 900,
                  letterSpacing: "0.15em",
                }}
              >
                SELECTED WORK
              </a>

              <a
                href="#contact"
                style={{
                  color: "#999",
                  textDecoration: "none",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                }}
              >
                CONTACT →
              </a>

            </div>

          </motion.div>

        </div>

        {/* =====================================================
            BOTTOM
        ===================================================== */}

        <div
          style={{
            marginTop: "70px",
            paddingTop: "15px",
            borderTop:
              "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            justifyContent: "space-between",
            color: "#444",
            fontSize: "8px",
            letterSpacing: "0.2em",
          }}
        >
          <span>
            RAJENDRA GHASIA DEMARCO
          </span>

          <span>
            01 / PROFILE
          </span>
        </div>

      </div>

      {/* =====================================================
          RESPONSIVE
      ===================================================== */}

      <style>{`
        @media (max-width: 900px) {
          section {
            padding: 70px 25px !important;
          }

          section > div {
            max-width: 100%;
          }
        }

        @media (max-width: 768px) {
          section {
            padding: 60px 20px !important;
          }

        }

        @media (max-width: 500px) {
          section {
            padding: 50px 15px !important;
          }
        }
      `}</style>

    </section>
  );
}

