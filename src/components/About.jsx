import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <p className="section-label mb-3">01 — PROFILE</p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[0.9] text-ink-primary"
          >
            RAJENDRA GHASIA DEMARCO
            <br />
            <span className="text-ego-magenta">GAME DEVELOPER</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 text-ink-secondary leading-relaxed max-w-md"
          >
            I build games by combining visual creation with programming and gameplay
            systems — moving between disciplines rather than staying in one lane.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="panel p-8 grid sm:grid-cols-2 gap-8 h-fit"
        >
          <div>
            <p className="font-mono-label text-[9px] text-ink-faint mb-2">ROLE</p>
            <p className="font-mono-label text-[12px] text-ink-primary">GAME DEVELOPER</p>
          </div>
          <div>
            <p className="font-mono-label text-[9px] text-ink-faint mb-2">FOCUS</p>
            <p className="font-mono-label text-[12px] text-ink-primary leading-relaxed">
              GAME DEVELOPMENT
              <br />
              3D ART
              <br />
              PROGRAMMING
            </p>
          </div>
          <div>
            <p className="font-mono-label text-[9px] text-ink-faint mb-2">TOOLS</p>
            <p className="font-mono-label text-[12px] text-ink-primary leading-relaxed">
              UNITY
              <br />
              BLENDER
            </p>
          </div>
          <div>
            <p className="font-mono-label text-[9px] text-ink-faint mb-2">STATUS</p>
            <p className="font-mono-label text-[12px] text-ego-magenta flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-ego-magenta rounded-full inline-block" />
              ACTIVE
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
