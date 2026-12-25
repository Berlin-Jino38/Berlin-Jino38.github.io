import Image from 'next/image';
import { profile } from '../../data/profile';
import Container from '../ui/Container';
import Button from '../ui/Button';
import ResumeAction from '../ui/ResumeAction';
import SocialLinks from '../ui/SocialLinks';
import Icon from '../ui/Icon';

export default function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title" tabIndex={-1}>
      <Container className="hero-layout">
        <div className="hero-intro">
          <p className="eyebrow">{profile.hero.eyebrow}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
        </div>
        <figure className="hero-portrait">
          <Image
            {...profile.portrait}
            sizes="(min-width: 1200px) 400px, (min-width: 768px) 40vw, calc(100vw - 32px)"
            preload
          />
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
