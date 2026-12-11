import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '../data/profile';

export default function SkillsSection() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <SectionHeader
            number="04"
            title="Skills"
            subtitle="Tools and technologies used across personal prototypes, team builds, and coursework."
          />
        </Reveal>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 55}>
              <div className="skill-group">
                <h3 className="skill-group-title">{group.category}</h3>
                <ul className="skill-pill-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
