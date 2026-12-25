import { profile } from '../../data/profile';
import { navigation } from '../../data/navigation';
import Container from '../ui/Container';
import SocialLinks from '../ui/SocialLinks';
import Icon from '../ui/Icon';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div>
            <a href="#home" className="brand">
              {profile.name}
              <span>.</span>
            </a>
            <p className="footer-tagline">{profile.footer.tagline}</p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {navigation.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <SocialLinks iconOnly />
        </div>
        <div className="footer-bottom">
          <p>{profile.footer.copyright}</p>
          <a href="#top" className="back-to-top">
            Back to Top
            <Icon name="arrow-up" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
