import { profile } from '../../data/profile';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Icon from '../ui/Icon';

export default function About() {
  return (
    <section id="about" className="section alternate" tabIndex={-1}>
      <Container className="about-layout">
        <div className="about-copy">
          <SectionHeading {...profile.about} />
          <div className="prose">
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="about-details">
          <article className="card education-card">
            <p className="eyebrow icon-label">
              <Icon name="school" />
              Education
            </p>
            <div>
              <h3>{profile.education.degree}</h3>
              <p className="education-specialization">{profile.education.specialization}</p>
              <p>{profile.education.college}</p>
              <p className="graduation">{profile.education.graduation}</p>
            </div>
          </article>
          <div className="card location-card">
            <Icon name="location" />
            <div>
              <p className="eyebrow muted">Location</p>
              <p>{profile.location}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
