export const CATEGORIES = [
  "ALL",
  "GAME DEVELOPMENT",
  "3D ART",
  "PROGRAMMING",
];

export const projects = [
  // =======================================================
  // 01 — A.A.S.Y.S
  // =======================================================

  {
    id: 1,
    slug: "school-locker",
    number: "01",

    title: "A.A.S.Y.S",
    category: "Game Development",
    type: "Game Development",

    tags: [
      "Programmer",
      "Technical Artist",
    ],

    role: "3D Artist",

    tools: [
      "Blender",
      "Unity",
    ],

    overview:
      "A short game about a spaceship surviving by dodging meteors. The player must keep moving to avoid the meteors.",

    contribution:
      "Hard-surface modeling, topology refinement and Unity integration.",

    process:
      "Blocked out the proportions from reference, refined the hard-surface details, optimized the topology and prepared the asset for use in Unity.",

    result:
      "A clean, modular and game-ready locker asset integrated into the school environment.",

    // =====================================================
    // PROJECT LINK
    // =====================================================

    link: "https://asakanaa.itch.io/a-game-about-surviving-your-spaceship",

    // =====================================================
    // IMAGES
    // =====================================================

    heroImage: "/images/AASYS.webp",

    wireframeImage: "/images/projects/school-locker/wireframe.webp",
    topologyImage: "/images/projects/school-locker/topology.webp",
    engineImage: "/images/projects/school-locker/unity.webp",

    // Optional 3D model
    model: "/models/school-locker.glb",
  },

  // =======================================================
  // 02 — KETURON
  // =======================================================

  {
    id: 2,
    slug: "flowstate",
    number: "02",

    title: "Keturon",
    status: "IN DEVELOPMENT",
    category: "GAME DEVELOPMENT",
    type: "dev",

    tags: [
      "PROGRAMMER",
      "TECHNICAL ARTIST",
      "3D ARTIST",
    ],

    role: "3D Artist / Programmer / Debugger / Technical Artist",

    tools: [
      "Unity",
      "Visual Studio",
      "Blender",
      "GitHub",
      "Figma",
    ],

    overview:
      "A short horror game about a college student who accidentally falls asleep inside a university building on the night of Jumat Kliwon.",

    contribution: [
      "3D modeling dan hard-surface asset creation.",
      "Topology refinement dan optimization.",
      "Asset integration ke Unity.",
      "Debugging dan technical implementation.",
    ],

    process:
      "Prototyped dash timing windows first, then layered a chain-scoring system and feedback on top once the core movement felt right.",

    result:
      "A movement loop where skilled chaining is directly rewarded and clearly readable.",

    // =====================================================
    // PROJECT LINK
    // =====================================================

    link: "https://drive.google.com/drive/folders/1AN6rwpOE8jn7UVfjECzXh2-TQpSyopLl",

    // =====================================================
    // IMAGES
    // =====================================================

    heroImage: "/images/babukturoname.webp",

    systemsImage: "/images/projects/flowstate/systems.webp",
    gameplayImage: "/images/projects/flowstate/gameplay.webp",

    // =====================================================
    // CODE
    // =====================================================

    codeSnippet: `public class DashChain : MonoBehaviour
{
    [SerializeField] float chainWindow = 0.35f;

    float lastDashTime = -999f;
    int chainCount;

    public void OnDash()
    {
        bool inWindow =
            Time.time - lastDashTime <= chainWindow;

        chainCount =
            inWindow ? chainCount + 1 : 1;

        lastDashTime = Time.time;

        FlowMeter.Instance.Add(chainCount);
    }
}`,

    model: "/models/aura-burst-shader.glb",
  },
];

// =========================================================
// FIND PROJECT
// =========================================================

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);