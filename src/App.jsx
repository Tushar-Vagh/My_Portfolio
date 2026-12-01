import { useCallback, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { GrainOverlay } from './components/GrainOverlay';
import { MotionProvider } from './components/MotionProvider';
import { Preloader } from './components/Preloader';
import { TerminalOverlay } from './components/TerminalOverlay';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-on-accent"
      >
        Skip to content
      </a>

      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <GrainOverlay />
      <TerminalOverlay />

      <main id="main">
        <Hero isReady={preloaderDone} />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </MotionProvider>
  );
}

export default App;
