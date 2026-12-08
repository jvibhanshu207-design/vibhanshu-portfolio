import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { EntryGate } from './components/EntryGate';
import { CustomCursor } from './components/CustomCursor';
import { BackToTop } from './components/BackToTop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { CodingProfiles } from './components/CodingProfiles';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [entered, setEntered] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'home');

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <EntryGate entered={entered} onEnter={() => setEntered(true)} />

      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <CodingProfiles />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
