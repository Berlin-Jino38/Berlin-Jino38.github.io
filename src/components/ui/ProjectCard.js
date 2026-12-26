import Icon from './Icon';
import ExternalLink from './ExternalLink';
import TechnologyBadge from './TechnologyBadge';
import ContributionList from './ContributionList';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card card" aria-labelledby={`project-${project.id}`}>
      <div className="project-content">
        <header className="project-card-header">
          <div className="project-title">
            <span className="project-icon">
              <Icon name={project.icon} />
            </span>
            <div>
              <h3 id={`project-${project.id}`}>{project.name}</h3>
              <p className="eyebrow">{project.category}</p>
            </div>
          </div>
          <p className="project-role">{project.role}</p>
        </header>
        <p className="project-description">{project.description}</p>
        {project.contributionGroups.map((group) => (
          <div className="contribution-group" key={group.title}>
            <h4 className="list-label">{group.title}</h4>
            <ContributionList items={group.items} />
          </div>
        ))}
      </div>
      <footer className="project-card-footer">
        <div className="technology-list">
          {project.technologies.map((label) => (
            <TechnologyBadge key={label} label={label} compact />
          ))}
        </div>
        {project.website?.showAction && (
          <ExternalLink
            href={project.website.url}
            className="project-link"
            aria-label={`Visit Website — ${project.name}`}
          >
            Visit Website
            <Icon name="external" />
          </ExternalLink>
        )}
      </footer>
    </article>
  );
}
