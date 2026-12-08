import Contact from './components/Contact';
import CursorSpotlight from './components/CursorSpotlight';
import Hero from './components/Hero';
import MobileQuickDock from './components/MobileQuickDock';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ScrollProgress from './components/ScrollProgress';
import SkillsAndExperience from './components/SkillsAndExperience';
import TechMarquee from './components/TechMarquee';

export default function App() {
  return (
    <div className="studio-grid relative min-h-screen overflow-x-hidden bg-[#F7F7F5] text-zinc-950">
      <CursorSpotlight />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <SkillsAndExperience />
        <Contact />
      </main>
      <MobileQuickDock />
    </div>
  );
}
