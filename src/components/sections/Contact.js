import { profile } from '../../data/profile';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ResumeAction from '../ui/ResumeAction';
import Icon from '../ui/Icon';
import TechnologyIcon from '../ui/TechnologyIcon';
import ExternalLink from '../ui/ExternalLink';

export default function Contact() {
  const links = ['email', 'linkedin', 'github'].map((id) =>
    profile.socialLinks.find((item) => item.id === id),
  );
  return (
    <section id="contact" className="section" tabIndex={-1}>
      <Container>
        <div className="contact-heading">
          <div>
            <SectionHeading {...profile.contact} />
            <div className="contact-copy prose">
              {profile.contact.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="contact-actions">
            <p className="icon-label">
              <Icon name="location" />
              {profile.location}
            </p>
            <a
              className="icon-label contact-phone"
              href={profile.phone.href}
              aria-label={`Call ${profile.name} at ${profile.phone.display}`}
            >
              <Icon name="phone" />
              <span>{profile.phone.display}</span>
            </a>
            <ResumeAction />
          </div>
        </div>
        <div className="contact-grid">
          {links.map((link) => {
            const content = (
              <>
                <div className="contact-card-top">
                  {link.icon === 'github' ? (
                    <TechnologyIcon name="github" />
                  ) : (
                    <Icon name={link.icon} />
                  )}
                  <span className="eyebrow muted">{link.label}</span>
                </div>
                <h3>{link.action}</h3>
                <p className="contact-detail">{link.detail}</p>
              </>
            );
            return link.id === 'email' ? (
              <a key={link.id} className="card contact-card" href={link.href}>
                {content}
              </a>
            ) : (
              <ExternalLink key={link.id} className="card contact-card" href={link.href}>
                {content}
              </ExternalLink>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
