import { skills, skillsSection } from '../../data/skills';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import TechnologyBadge from '../ui/TechnologyBadge';

export default function Skills() {
  return (
    <section id="skills" className="section alternate" tabIndex={-1}>
      <Container>
        <SectionHeading {...skillsSection} />
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="card skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="technology-list">
                {group.items.map((label) => (
                  <TechnologyBadge key={label} label={label} fallback={group.icon} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
