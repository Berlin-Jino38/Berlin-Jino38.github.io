import { independentProject as project } from '../../data/projects';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import ContributionList from '../ui/ContributionList';
import TechnologyBadge from '../ui/TechnologyBadge';

export default function IndependentProject() {
  return (
    <section id="independent-project" className="section" tabIndex={-1}>
      <Container>
        <SectionHeading eyebrow={project.eyebrow} heading={project.heading} />
        <article className="featured-project card" aria-labelledby="independent-project-name">
          <header className="featured-header">
            <div>
              <div className="featured-labels">
                <span className="ownership-badge">{project.badge}</span>
                <p className="eyebrow">{project.category}</p>
              </div>
              <h3 id="independent-project-name">{project.name}</h3>
              <p className="independent-role">{project.role}</p>
            </div>
            <Button href={project.url} external>
              Visit Live Website
              <Icon name="external" />
            </Button>
          </header>
          <p className="featured-description">{project.description}</p>
          <div className="lifecycle">
            <p className="eyebrow">Project Lifecycle</p>
            <ol className="lifecycle-list" aria-label="Project lifecycle">
              {project.lifecycle.map((step, index) => (
                <li key={step.label}>
                  <span className="lifecycle-stage">
                    <Icon name={step.icon} />
                    {step.label}
                  </span>
                  {index < project.lifecycle.length - 1 && <Icon name="arrow-right" />}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h4 className="list-label">Key Contributions</h4>
            <ContributionList
              items={project.contributions}
              check
              className="featured-contributions"
            />
          </div>
          <footer className="featured-footer">
            <div className="technology-list">
              {project.technologies.map((label) => (
                <TechnologyBadge key={label} label={label} compact />
              ))}
            </div>
            <span className="featured-domain">davidweldingworks.in</span>
          </footer>
        </article>
      </Container>
    </section>
  );
}
