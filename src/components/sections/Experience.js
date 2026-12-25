import { experience } from '../../data/experience';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ContributionList from '../ui/ContributionList';

export default function Experience() {
  return (
    <section id="experience" className="section" tabIndex={-1}>
      <Container>
        <SectionHeading eyebrow={experience.eyebrow} heading={experience.heading} />
        <div className="experience-timeline">
          <article className="card experience-card" aria-labelledby="experience-role">
            <header className="experience-header">
              <div>
                <h3 id="experience-role">{experience.role}</h3>
                <p className="employer">{experience.employer}</p>
              </div>
              <div className="employment-dates">
                <p className="date-pill">{experience.period}</p>
                <p>{experience.joined}</p>
              </div>
            </header>
            <p className="experience-description">{experience.description}</p>
            <div>
              <h4 className="list-label">Key Responsibilities</h4>
              <ContributionList
                items={experience.responsibilities}
                check
                className="responsibility-list"
              />
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
