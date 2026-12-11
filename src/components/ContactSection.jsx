import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { PROFILE } from '../data/profile';

export default function ContactSection() {
  const hasEmail = Boolean(PROFILE.links.email && PROFILE.links.email.trim());

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            number="05"
            title="Contact"
            subtitle="Open to conversations about software engineering, machine learning experiments, and creative collaborations."
          />
        </Reveal>

        <Reveal delay={70}>
          <div className="contact-panel">
            <div className="contact-copy">
              <h3 className="contact-headline">Let&apos;s connect.</h3>
              <p className="contact-text">
                You can explore my repositories on GitHub or reach out via LinkedIn.
                {hasEmail ? ' Direct email is also available below.' : ''}
              </p>
            </div>

            <div className="contact-links">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-left">
                  <Github size={18} aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="contact-link-handle">
                  github.com/neel92654
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-left">
                  <Linkedin size={18} aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="contact-link-handle">
                  Neel Patel
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>

              {hasEmail ? (
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="contact-link-row"
                >
                  <span className="contact-link-left">
                    <Mail size={18} aria-hidden="true" />
                    <span>Email</span>
                  </span>
                  <span className="contact-link-handle">
                    {PROFILE.links.email}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
