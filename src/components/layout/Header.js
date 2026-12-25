import { profile } from '../../data/profile';
import { navigation } from '../../data/navigation';
import Container from '../ui/Container';
import ResumeAction from '../ui/ResumeAction';
import MobileNavigation from './MobileNavigation';

export default function Header() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <a href="#home" className="brand">
          {profile.name}
          <span>.</span>
        </a>
        <nav className="desktop-navigation" aria-label="Primary navigation">
          {navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={link.href === '#home' ? 'home-link' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ResumeAction compact />
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
