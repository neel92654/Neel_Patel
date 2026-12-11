import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero() {
  const hasEmail = Boolean(PROFILE.links.email && PROFILE.links.email.trim());
  const sayHiHref = hasEmail ? `mailto:${PROFILE.links.email}` : '#contact';

  return (
    <section id="top" className="hero-section">
      <div className="container hero-inner">
        <p className="hero-eyebrow">{PROFILE.heroEyebrow}</p>

        <h1 className="hero-title">
          hi, <span className="hero-title-accent">Neel</span> here.
        </h1>

        <p className="hero-sub">{PROFILE.heroSubheadline}</p>

        <div className="hero-actions-row">
          <a href={sayHiHref} className="btn-say-hi">
            <Mail size={18} aria-hidden="true" />
            <span>Say hi!</span>
          </a>

          <div className="hero-secondary-links">
            <a href="#projects" className="hero-text-link">
              <span>Projects</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#art" className="hero-text-link">
              <span>Art</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-text-link"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-text-link"
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
