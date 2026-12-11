import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { ABOUT_CONTENT } from '../data/profile';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader number="01" title=" about me" />
        </Reveal>

        <Reveal delay={50}>
          <div className="about-minimal">
            <p className="about-lead">{ABOUT_CONTENT.summary}</p>

            <div className="about-tech-block">
              <p className="about-tech-label">{ABOUT_CONTENT.technologiesLabel}</p>
              <ul className="about-tech-list">
                {ABOUT_CONTENT.technologies.map((tech) => (
                  <li key={tech} className="about-tech-item">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
