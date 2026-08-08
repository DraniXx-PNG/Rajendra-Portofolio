import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "WORK", num: "01", id: "work" },
  { label: "SKILLS", num: "02", id: "skills" },
  { label: "ABOUT", num: "03", id: "about" },
  { label: "CONTACT", num: "04", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        scrolled ? "bg-void/90 backdrop-blur-sm border-white/10" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <Link to="/" className="font-display text-lg tracking-tight text-ink-primary">
          RAJENDRA GHASIA DEMARCO
        </Link>

        <ul className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => goTo(l.id)}
                className="hover-line flex items-center gap-2 font-mono-label text-[11px] text-ink-secondary hover:text-ink-primary transition-colors"
              >
                <span className="text-ego-magenta">{l.num}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 w-7 h-7 justify-center items-end"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6, width: 22 } : { rotate: 0, y: 0, width: 22 }}
            className="h-[1px] bg-ink-primary block"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-[1px] w-4 bg-ink-primary block"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6, width: 22 } : { rotate: 0, y: 0, width: 16 }}
            className="h-[1px] bg-ink-primary block"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-void border-b border-white/10"
          >
            <ul className="flex flex-col px-6 py-6 gap-6">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => goTo(l.id)}
                    className="font-display text-2xl text-ink-primary flex items-baseline gap-3"
                  >
                    <span className="font-mono-label text-xs text-ego-magenta">{l.num}</span>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
