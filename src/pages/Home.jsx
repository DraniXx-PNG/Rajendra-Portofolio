import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import ProjectGrid from "../components/ProjectGrid.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white">



      {/* =========================
          HERO
      ========================= */}
      <Hero />


      {/* =========================
          SKILLS
      ========================= */}
      <Skills />

      {/* =========================
          PROJECTS
      ========================= */}
      <ProjectGrid />

      {/* =========================
          CONTACT
      ========================= */}
      <Contact />

      {/* =========================
          FOOTER
      ========================= */}
      <Footer />

    </div>
  );
}