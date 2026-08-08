import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getProjectBySlug } from "../data/projects.js";
import SafeImage from "../components/SafeImage.jsx";
import AuraBackground from "../components/AuraBackground.jsx";

/* =========================================================
   CONTENT BLOCK
========================================================= */

function Block({ index, label, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="relative mb-20 md:mb-28"
    >
      {/* Technical index */}
      <div className="flex items-center gap-4 mb-6">
        <span className="font-mono-label text-[10px] text-ego-magenta">
          {index}
        </span>

        <div className="h-px w-10 bg-ego-magenta/50" />

        <span className="font-mono-label text-[10px] text-ink-faint">
          {label}
        </span>
      </div>

      {children}
    </motion.section>
  );
}


/* =========================================================
   ANGULAR IMAGE FRAME
========================================================= */

function ImageFrame({ src, alt, label, number }) {
  if (!src) return null;

  return (
    <div className="relative group">

      {/* Large background number */}
      {number && (
        <span
          className="
            absolute
            -left-5
            -top-8
            z-0
            select-none
            pointer-events-none
            font-display
            text-[80px]
            leading-none
            text-transparent
            [-webkit-text-stroke:1px_rgba(255,0,111,0.12)]
          "
        >
          {number}
        </span>
      )}

      {/* Image */}
      <div
        className="
          relative
          z-10
          overflow-hidden
          border
          border-white/10
          bg-[#080808]
          p-[6px]
          transition-all
          duration-500
          group-hover:border-ego-magenta/40
          group-hover:shadow-[0_0_35px_rgba(255,0,111,0.08)]
        "
      >

        {/* Angular inner frame */}
        <div
          className="
            pointer-events-none
            absolute
            inset-2
            z-20
            border
            border-white/[0.08]
            [clip-path:polygon(0_0,96%_0,100%_4%,100%_100%,4%_100%,0_96%)]
          "
        />

        <SafeImage
          src={src}
          alt={alt}
          className="
            relative
            z-10
            block
            w-full
            object-cover
            aspect-video
            grayscale
            contrast-[1.08]
            transition-all
            duration-700
            group-hover:grayscale-0
            group-hover:scale-[1.01]
          "
        />

        {/* Corner accents */}

        <span className="absolute left-0 top-0 z-30 h-7 w-7 border-l-2 border-t-2 border-ego-magenta" />

        <span className="absolute right-0 top-0 z-30 h-7 w-7 border-r-2 border-t border-white/50" />

        <span className="absolute bottom-0 left-0 z-30 h-7 w-7 border-b-2 border-l border-white/50" />

        <span className="absolute bottom-0 right-0 z-30 h-7 w-7 border-b border-r-2 border-ego-magenta" />

        {/* Image label */}

        {label && (
          <div
            className="
              absolute
              bottom-3
              left-3
              z-30
              bg-black/80
              px-3
              py-1.5
              backdrop-blur-sm
            "
          >
            <span className="font-mono-label text-[9px] text-white/70">
              {label}
            </span>
          </div>
        )}
      </div>

      {/* Technical line */}

      <div className="mt-2 flex items-center justify-between">
        <span className="h-px w-12 bg-ego-magenta/40" />

        <span className="font-mono-label text-[8px] text-white/20">
          VISUAL DATA // {number || "00"}
        </span>
      </div>
    </div>
  );
}


/* =========================================================
   CONTRIBUTION LIST
========================================================= */

function ContributionList({ contribution }) {
  if (!contribution) return null;

  /*
    Mendukung:
    - Array
    - String dengan newline
    - String biasa
  */

  const items = Array.isArray(contribution)
    ? contribution
    : contribution
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

  return (
    <div className="max-w-3xl">

      {items.map((item, index) => (
        <div
          key={index}
          className="
            group
            relative
            flex
            items-start
            gap-4
            border-b
            border-white/[0.07]
            py-5
            transition-colors
            duration-300
            hover:border-ego-magenta/30
          "
        >

          {/* Number */}

          <span
            className="
              shrink-0
              pt-1
              font-mono-label
              text-[9px]
              text-ego-magenta/60
              transition-colors
              group-hover:text-ego-magenta
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>


          {/* Marker */}

          <span
            className="
              mt-[5px]
              h-2
              w-2
              shrink-0
              border
              border-ego-magenta/60
              rotate-45
              transition-all
              duration-300
              group-hover:bg-ego-magenta
              group-hover:shadow-[0_0_10px_rgba(255,0,111,.5)]
            "
          />


          {/* Text */}

          <p
            className="
              font-mono-label
              text-[11px]
              leading-relaxed
              text-ink-secondary
              transition-colors
              duration-300
              group-hover:text-ink-primary
            "
          >
            {item}
          </p>

        </div>
      ))}

    </div>
  );
}


/* =========================================================
   PROJECT DETAIL
========================================================= */

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <article className="relative min-h-screen overflow-hidden">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <AuraBackground
        intensity={0.35}
        showCursorGlow={false}
      />


      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="
          relative
          min-h-[72vh]
          flex
          items-end
          overflow-hidden
          px-6
          pb-16
          pt-32
          md:px-10
        "
      >

        {/* Large project number */}

        <div
          className="
            pointer-events-none
            absolute
            right-[-4%]
            top-[12%]
            select-none
            font-display
            text-[clamp(9rem,25vw,22rem)]
            leading-none
            text-transparent
            opacity-30
            [-webkit-text-stroke:1px_rgba(255,0,111,0.10)]
          "
        >
          {project.number}
        </div>


        {/* Diagonal technical line */}

        <div
          className="
            pointer-events-none
            absolute
            left-[-10%]
            top-[28%]
            h-px
            w-[70%]
            rotate-[-12deg]
            bg-gradient-to-r
            from-transparent
            via-ego-magenta/40
            to-transparent
          "
        />


        <div className="relative z-10 mx-auto w-full max-w-5xl">

          {/* Back */}

          <Link
            to="/#work"
            className="
              hover-line
              font-mono-label
              text-[10px]
              text-ink-secondary
              transition-colors
              hover:text-ink-primary
            "
          >
            ← BACK TO WORK
          </Link>


          {/* Project ID */}

          <div className="mt-10 flex items-center gap-3">

            <span className="font-mono-label text-[10px] text-ego-magenta">
              {project.number}
            </span>

            <span className="h-px w-8 bg-ego-magenta" />

            <span className="font-mono-label text-[10px] text-ink-faint">
              PROJECT FILE
            </span>

          </div>


          {/* Title */}

          <h1
            className="
              mt-4
              max-w-4xl
              font-display
              text-[clamp(3rem,9vw,7rem)]
              leading-[0.82]
              tracking-[-0.05em]
              text-ink-primary
            "
          >
            {project.title}
          </h1>


          {/* Category */}

          <div className="mt-6 flex items-center gap-3">

            <span className="h-2 w-2 bg-ego-magenta shadow-[0_0_10px_rgba(255,0,111,.6)]" />

            <p className="font-mono-label text-[10px] text-ego-magenta">
              {project.category}
            </p>

          </div>


          {/* =================================================
              INFORMATION PANEL
          ================================================= */}

          <div
            className="
              relative
              mt-12
              grid
              max-w-4xl
              overflow-hidden
              border
              border-white/10
              bg-[#080808]/90
              sm:grid-cols-3
            "
          >

            {/* Angular cut */}

            <div
              className="
                pointer-events-none
                absolute
                right-0
                top-0
                h-5
                w-5
                border-r
                border-t
                border-ego-magenta
              "
            />

            {/* ROLE */}

            <div className="border-b border-white/10 p-5 sm:border-b-0 sm:border-r">

              <p className="font-mono-label text-[8px] tracking-[0.3em] text-white/30">
                ROLE
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-primary">
                {project.role}
              </p>

            </div>


            {/* TOOLS */}

            <div className="border-b border-white/10 p-5 sm:border-b-0 sm:border-r">

              <p className="font-mono-label text-[8px] tracking-[0.3em] text-white/30">
                TOOLS
              </p>

              <div className="mt-3 flex flex-wrap gap-2">

                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="
                      border
                      border-white/10
                      px-2
                      py-1
                      font-mono-label
                      text-[8px]
                      text-ink-secondary
                    "
                  >
                    {tool}
                  </span>
                ))}

              </div>

            </div>


            {/* CATEGORY */}

            <div className="p-5">

              <p className="font-mono-label text-[8px] tracking-[0.3em] text-white/30">
                CLASSIFICATION
              </p>

              <p className="mt-3 font-mono-label text-[10px] text-ego-magenta">
                {project.category}
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <section className="relative mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">


        {/* ===================================================
            OVERVIEW
        =================================================== */}

        <Block
          index="01"
          label="OVERVIEW"
        >

          <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">

            <div>

              <h2
                className="
                  font-display
                  text-3xl
                  leading-none
                  text-ink-primary
                "
              >
                PROJECT
                <br />
                OVERVIEW
              </h2>

            </div>


            <div>

              <p className="max-w-2xl text-sm leading-7 text-ink-secondary">
                {project.overview}
              </p>

            </div>

          </div>


          {/* Hero image */}

          <div className="mt-12">

            <ImageFrame
              src={project.heroImage}
              alt={`${project.title} render`}
              label="PRIMARY RENDER"
              number="01"
            />

          </div>

        </Block>


        {/* ===================================================
            CONTRIBUTION
        =================================================== */}

        <Block
          index="02"
          label="CONTRIBUTION"
        >

          <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">

            <div>

              <h2
                className="
                  font-display
                  text-3xl
                  leading-none
                  text-ink-primary
                "
              >
                MY
                <br />
                CONTRIBUTION
              </h2>

            </div>


            <ContributionList
              contribution={project.contribution}
            />

          </div>

        </Block>


        {/* ===================================================
            3D ASSET ANALYSIS
        =================================================== */}

        {project.type === "3d" && (
          <Block
            index="03"
            label="ASSET ANALYSIS"
          >

            <div className="grid gap-8 md:grid-cols-2">

              <ImageFrame
                src={project.wireframeImage}
                alt={`${project.title} wireframe`}
                label="WIREFRAME"
                number="02"
              />

              <ImageFrame
                src={project.topologyImage}
                alt={`${project.title} final version`}
                label="FINAL VERSION"
                number="03"
              />

            </div>


            {/* Unity */}

            {project.engineImage && (
              <div className="mt-10">

                <ImageFrame
                  src={project.engineImage}
                  alt={`${project.title} in Unity`}
                  label="IN ENGINE // UNITY"
                  number="04"
                />

              </div>
            )}

          </Block>
        )}


        {/* ===================================================
            DEVELOPMENT
        =================================================== */}

        {project.type === "dev" && (
          <Block
            index="03"
            label="IMPLEMENTATION"
          >

            <div className="grid gap-8 md:grid-cols-2">

              {project.systemsImage && (
                <ImageFrame
                  src={project.systemsImage}
                  alt={`${project.title} systems`}
                  label="SYSTEM"
                  number="02"
                />
              )}

            </div>

          </Block>
        )}


        {/* ===================================================
            PROCESS
        =================================================== */}

        {project.process && (
          <Block
            index="04"
            label="PROCESS"
          >

            <div className="max-w-3xl border-l border-ego-magenta/40 pl-6">

              <p className="text-sm leading-7 text-ink-secondary">
                {project.process}
              </p>

            </div>

          </Block>
        )}


        {/* ===================================================
            RESULT
        =================================================== */}

        {project.result && (
          <Block
            index="05"
            label="RESULT"
          >

            <div
              className="
                relative
                max-w-3xl
                border
                border-white/10
                bg-[#080808]
                p-7
              "
            >

              <span
                className="
                  absolute
                  left-0
                  top-0
                  h-6
                  w-6
                  border-l-2
                  border-t-2
                  border-ego-magenta
                "
              />

              <p className="font-display text-xl leading-relaxed text-ink-primary">
                {project.result}
              </p>

            </div>

          </Block>
        )}


        {/* ===================================================
            FOOTER
        =================================================== */}

        <div className="mt-20">

          <div className="mb-10 h-px bg-gradient-to-r from-ego-magenta/50 via-white/10 to-transparent" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="font-mono-label text-[9px] text-white/30">
                END OF PROJECT FILE
              </p>

              <p className="mt-2 font-display text-xl text-ink-primary">
                {project.number} // {project.title}
              </p>

            </div>


            <Link
              to="/#work"
              className="
                group
                relative
                inline-flex
                items-center
                justify-center
                overflow-hidden
                border
                border-ego-magenta
                px-7
                py-3
                font-mono-label
                text-[10px]
                text-ego-magenta
                transition-all
                duration-300
                hover:bg-ego-magenta
                hover:text-black
              "
            >
              ← BACK TO ALL WORK
            </Link>

          </div>

        </div>

      </section>

    </article>
  );
}