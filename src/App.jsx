import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ArtGallery from './components/ArtGallery';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('neel-portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access issues
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('neel-portfolio-theme', theme);
    } catch {
      // Ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ArtGallery />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Neel Patel. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
