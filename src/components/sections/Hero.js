import { preload } from 'react-dom';
import { profile } from '../../data/profile';
import Container from '../ui/Container';
import Button from '../ui/Button';
import ResumeAction from '../ui/ResumeAction';
import SocialLinks from '../ui/SocialLinks';
import Icon from '../ui/Icon';

export default function Hero() {
  preload(profile.portrait.src, {
    as: 'image',
    imageSrcSet: profile.portrait.srcSet,
    imageSizes: profile.portrait.sizes,
    fetchPriority: 'high',
  });
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero-layout">
        <div className="hero-intro">
          <p className="eyebrow">{profile.hero.eyebrow}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
        </div>
        <figure className="hero-portrait">
          {/* Static export uses prebuilt responsive files; no image optimization server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...profile.portrait} loading="eager" fetchPriority="high" decoding="async" />
        </figure>
        <div className="hero-description">
          <p className="hero-tagline">{profile.hero.tagline}</p>
          <p>{profile.hero.description}</p>
        </div>
        <div className="hero-actions">
          <Button href="#projects">
            Explore My Work
            <Icon name="arrow-down" />
          </Button>
          <ResumeAction variant="secondary" />
        </div>
        <div className="hero-meta">
          <SocialLinks />
          <p className="experience-indicator">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.experience}</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
