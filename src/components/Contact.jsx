import { motion } from "framer-motion";

const LINKS = [
  { label: "EMAIL", value: "rajendraghasia28@gmail.com", href: "mailto:rajendraghasia28@gmail.com" },
  { label: "GITHUB", value: "DraniXx-PNG", href: "https://github.com/DraniXx-PNG" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden">
      <div
        className="absolute right-0 top-0 w-[40vw] h-[40vw] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,0,111,0.10), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <p className="section-label mb-4">04 — CONTACT</p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display leading-[0.9] text-ink-primary text-[clamp(2rem,7vw,5rem)] mb-16"
        >
         CONTACT
        </motion.h2>

        <div className="flex flex-col">
          {LINKS.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.label !== "EMAIL" ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex items-center justify-between py-5 border-t border-white/10 last:border-b hover:bg-white/[0.02] transition-colors px-2"
            >
              <span className="font-mono-label text-[11px] text-ink-faint w-32 flex-shrink-0">
                {String(i + 1).padStart(2, "0")} {l.label}
              </span>
              <span className="font-display text-lg md:text-2xl text-ink-secondary group-hover:text-ego-magenta transition-colors">
                {l.value}
              </span>
              <span className="font-mono-label text-[11px] text-ink-faint group-hover:text-ink-primary transition-colors">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
