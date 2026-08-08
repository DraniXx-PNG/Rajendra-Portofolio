import { motion } from "framer-motion";
import SafeImage from "./SafeImage.jsx";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.06,
      }}
      className="
        group
        relative
        overflow-hidden
        border
        border-white/10
        bg-[#080808]
        transition-all
        duration-300
        hover:border-ego-magenta/40
        hover:shadow-[0_0_25px_rgba(255,0,111,0.08)]
      "
    >

      {/* IMAGE */}
      <div className="relative aspect-[16/10] overflow-hidden">

        <SafeImage
          src={project.heroImage}
          alt={project.title}
          className="
            h-full
            w-full
            object-cover
            grayscale-[0.3]
            transition-all
            duration-500
            group-hover:grayscale-0
            group-hover:scale-[1.03]
          "
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

        <span
          className="
            absolute
            top-4
            left-4
            font-display
            text-4xl
            text-white/20
          "
        >
          {project.number}
        </span>

      </div>

      {/* CONTENT */}
      <div className="border-t border-white/10 p-5">

        {/* TITLE + CATEGORY */}
        <div className="flex items-start justify-between gap-3">

          <h3
            className="
              font-display
              text-2xl
              leading-none
              text-ink-primary
              transition-colors
              group-hover:text-ego-magenta
            "
          >
            {project.title}

            {project.status && (
              <span className="block">
                ({project.status})
              </span>
            )}
          </h3>

          <span
            className="
              font-mono-label
              text-[9px]
              tracking-[0.25em]
              text-white/30
              whitespace-nowrap
            "
          >
            {project.category}
          </span>

        </div>

        {/* TAG */}
        <div className="mt-4 flex flex-wrap gap-3">

          {project.tags.map((tag) => (
            <span
              key={tag}
              className="
                font-mono-label
                text-[10px]
                tracking-[0.2em]
                text-ink-secondary
              "
            >
              {tag}
            </span>
          ))}

        </div>

        {/* OVERVIEW */}
        <p
          className="
            mt-5
            text-sm
            leading-6
            text-ink-secondary
            overflow-hidden
            [display:-webkit-box]
            [-webkit-line-clamp:3]
            [-webkit-box-orient:vertical]
          "
        >
          {project.overview}
        </p>

        {/* VIEW PROJECT */}
        {project.link && (
          <div className="mt-5">

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                font-mono-label
                text-[10px]
                tracking-[0.2em]
                text-ink-secondary
                transition-colors
                hover:text-ego-magenta
              "
            >
              VIEW PROJECT

              <span
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              >
                →
              </span>

            </a>

          </div>
        )}

      </div>
    </motion.div>
  );
}