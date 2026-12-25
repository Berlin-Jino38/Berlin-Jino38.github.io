import { professionalProjects, projectsSection } from '../../data/projects';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';

export default function ProfessionalProjects() {
  return (
    <section id="projects" className="section alternate" tabIndex={-1}>
      <Container>
        <SectionHeading {...projectsSection} />
        <div className="project-grid">
          {professionalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
