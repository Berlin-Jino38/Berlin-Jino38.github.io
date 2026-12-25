import { profile } from '../../data/profile';
import ExternalLink from './ExternalLink';
import Icon from './Icon';
import TechnologyIcon from './TechnologyIcon';

export default function SocialLinks({ iconOnly = false }) {
  return (
    <div className={`social-links${iconOnly ? ' icon-only' : ''}`}>
      {profile.socialLinks.map((link) => {
        const content = (
          <>
            {link.icon === 'github' ? <TechnologyIcon name="github" /> : <Icon name={link.icon} />}
            {!iconOnly && <span>{link.label}</span>}
          </>
        );
        const props = {
          className: 'social-link',
          'aria-label': `${link.label}${link.id === 'email' ? '' : ' profile'}`,
        };
        return link.id === 'email' ? (
          <a key={link.id} href={link.href} {...props}>
            {content}
          </a>
        ) : (
          <ExternalLink key={link.id} href={link.href} {...props}>
            {content}
          </ExternalLink>
        );
      })}
    </div>
  );
}
