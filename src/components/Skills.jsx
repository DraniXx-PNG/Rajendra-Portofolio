import { motion } from "framer-motion";

import {
  SiUnity,
  SiBlender,
  SiGithub,
  SiGit,
} from "react-icons/si";

import {
  TbBox,
  TbTexture,
  TbTopologyStar3,
  TbCode,
} from "react-icons/tb";


const SKILLS = [
  {
    category: "GAME DEVELOPMENT",
    items: [
      ["UNITY", SiUnity],
      ["C#", TbCode],
    ],
  },

  {
    category: "3D ART",
    items: [
      ["BLENDER", SiBlender],
      ["HARD SURFACE MODELING", TbBox],
      ["UV UNWRAPPING", TbTexture],
    ],
  },

  {
    category: "PROGRAMMING",
    items: [
      ["C#", TbCode],
      ["SHADER GRAPH", TbTopologyStar3],
    ],
  },

  {
    category: "TOOLS",
    items: [
      ["GIT", SiGit],
      ["GITHUB", SiGithub],
      ["UNITY", SiUnity],
      ["BLENDER", SiBlender],
    ],
  },
];


function SkillIcon({ Icon }) {
  return (
    <span
      className="
        inline-flex
        h-8
        w-8
        shrink-0
        items-center
        justify-center
        border
        border-white/10
        bg-white/[0.02]
        text-ego-magenta
        transition-all
        duration-300
        group-hover:border-ego-magenta/40
        group-hover:bg-ego-magenta/[0.06]
        group-hover:shadow-[0_0_18px_rgba(255,0,111,0.12)]
      "
      aria-hidden="true"
    >
      <Icon size={16} />
    </span>
  );
}


export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* SECTION HEADER */}

        <p className="section-label mb-3">
          02 — SKILLS
        </p>

        <h2
          className="
            font-display
            text-[clamp(2.2rem,5.5vw,3.8rem)]
            leading-[0.9]
            mb-14
            text-ink-primary
          "
        >
          SKILLS
        </h2>


        {/* SKILL GROUPS */}

        <div className="grid sm:grid-cols-2 gap-x-14 gap-y-12">

          {SKILLS.map((group, index) => (

            <motion.div
              key={group.category}

              initial={{
                opacity: 0,
                y: 20,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
                margin: "-60px",
              }}

              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}

              className="
                border-t
                border-white/10
                pt-5
              "
            >

              <p
                className="
                  font-mono-label
                  text-[10px]
                  text-ink-faint
                  mb-5
                "
              >
                {group.category}
              </p>


              <div className="flex flex-wrap gap-x-7 gap-y-4">

                {group.items.map(([name, Icon]) => (

                  <div
                    key={`${group.category}-${name}`}
                    className="
                      group
                      flex
                      items-center
                      gap-2.5
                      text-ink-primary
                      cursor-default
                    "
                  >

                    <SkillIcon Icon={Icon} />

                    <span
                      className="
                        font-mono-label
                        text-[11px]
                        transition-colors
                        duration-300
                        group-hover:text-ego-magenta
                      "
                    >
                      {name}
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}
