import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TrustPage from './components/TrustPage';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"
function App({ path = '/' }: { path?: string }) {
  useEffect(() => {
    // Force dark mode always
    document.documentElement.classList.add('dark');
    // Remove any light mode class if present
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <div className="App">
      <SpeedInsights />
      <Analytics />
      <Header homePage={path === '/'} />
      <main>
        {path === '/' ? (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Achievements />
            <Contact />
          </>
        ) : <TrustPage path={path} />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
