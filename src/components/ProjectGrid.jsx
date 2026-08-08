import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ProjectFilter from "./ProjectFilter.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects, CATEGORIES } from "../data/projects.js";

export default function ProjectGrid() {
  const [active, setActive] = useState("ALL");

  const filtered = useMemo(() => {
    if (active === "ALL") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === active
    );
  }, [active]);

  return (
    <section
      id="work"
      className="relative py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-label mb-3">
              03 — WORK
            </p>

            <h2 className="font-display text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[0.9] text-ink-primary">
              SELECTED WORK
            </h2>
          </div>

          <ProjectFilter
            categories={CATEGORIES}
            active={active}
            onChange={setActive}
          />
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={{
                ...project,
                number: String(index + 1).padStart(2, "0"),
              }}
              index={index}
            />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-ink-faint font-mono-label text-sm mt-10">
            NO PROJECTS IN THIS CATEGORY YET.
          </p>
        )}

      </div>
    </section>
  );
}