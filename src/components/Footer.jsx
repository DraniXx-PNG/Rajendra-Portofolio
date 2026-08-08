export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 md:px-10 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-display text-sm text-ink-secondary">RAJENDRA GHASIA DEMARCO</span>
        <span className="font-mono-label text-[10px] text-ink-faint">
          GAME DEVELOPER — © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
