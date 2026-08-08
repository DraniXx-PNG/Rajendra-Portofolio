export default function ProjectFilter({ categories, active, onChange }) {
  return (
    <div className="flex gap-2">
      {categories
        .filter((cat) => cat === "ALL")
        .map((cat) => (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`font-mono-label text-[11px] px-4 py-2 border transition-colors ${
              active === cat
                ? "bg-ego-magenta border-ego-magenta text-void"
                : "border-white/10 text-ink-secondary hover:border-ego-magenta/50 hover:text-ink-primary"
            }`}
          >
            {cat}
          </button>
        ))}
    </div>
  );
}