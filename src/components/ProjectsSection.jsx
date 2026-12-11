import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROJECTS } from '../data/projects';

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!section || !viewport || !track) return;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let maxScroll = 0;
    let rafId = null;

    const measureAndLayout = () => {
      const isScrollDriven = desktopQuery.matches && !motionQuery.matches;

      if (!isScrollDriven) {
        section.style.height = '';
        track.style.transform = '';
        if (progressEl) progressEl.style.transform = 'scaleX(0)';
        maxScroll = 0;
        return;
      }

      // Reset transform temporarily to measure true horizontal track width
      track.style.transform = 'translate3d(0, 0, 0)';
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      maxScroll = overflow;

      const stickyHeight = Math.max(520, window.innerHeight - 64);
      section.style.height = `${stickyHeight + overflow}px`;
      updateScrollPosition();
    };

    const updateScrollPosition = () => {
      rafId = null;
      const isScrollDriven = desktopQuery.matches && !motionQuery.matches;
      if (!isScrollDriven || maxScroll <= 0) return;

      const rect = section.getBoundingClientRect();
      const headerOffset = 64;
      const scrolled = Math.min(Math.max(headerOffset - rect.top, 0), maxScroll);
      const progress = scrolled / maxScroll;

      track.style.transform = `translate3d(${-scrolled}px, 0, 0)`;
      if (progressEl) {
        progressEl.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollPosition);
      }
    };

    measureAndLayout();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureAndLayout);
    desktopQuery.addEventListener('change', measureAndLayout);
    motionQuery.addEventListener('change', measureAndLayout);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureAndLayout);
      desktopQuery.removeEventListener('change', measureAndLayout);
      motionQuery.removeEventListener('change', measureAndLayout);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-scroll-section section-alt"
    >
      <div className="projects-sticky-stage">
        <div className="container projects-stage-header">
          <SectionHeader
            number="02"
            title="Selected Projects"
            subtitle="Scroll to move through selected software builds."
          />

          <div className="projects-progress-track" aria-hidden="true">
            <div ref={progressRef} className="projects-progress-fill" />
          </div>
        </div>

        <div ref={viewportRef} className="projects-viewport">
          <div
            ref={trackRef}
            className="projects-track"
            role="region"
            aria-label="Selected software projects"
          >
            {PROJECTS.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-card-top">
                  <span className="project-number">{project.index}</span>
                  <span className={`status-badge status-${project.statusTone}`}>
                    {project.statusTone === 'live' ? (
                      <span className="status-dot" aria-hidden="true" />
                    ) : null}
                    {project.status}
                  </span>
                </div>

                <div className="project-card-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-category">{project.category}</p>
                  <p className="project-card-desc">{project.description}</p>
                </div>

                <div className="project-card-links">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : null}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
