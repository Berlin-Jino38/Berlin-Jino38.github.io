import { profile } from '../../data/profile';
import Button from './Button';
import Icon from './Icon';

export default function ResumeAction({ variant = 'primary', compact = false }) {
  return (
    <Button
      href={profile.resume.available ? profile.resume.href : undefined}
      disabled={!profile.resume.available}
      variant={variant}
      className={compact ? 'resume-action compact-resume' : 'resume-action'}
      download={profile.resume.available ? 'Berlin-Jino-Resume.pdf' : undefined}
      aria-label={
        profile.resume.available ? 'Download Resume' : 'Download Resume (not yet available)'
      }
      aria-describedby={!profile.resume.available ? 'resume-status' : undefined}
      title={!profile.resume.available ? 'Résumé coming soon' : undefined}
    >
      <Icon name={variant === 'secondary' ? 'document' : 'download'} />
      <span className={compact ? 'resume-label-full' : undefined}>Download Resume</span>
      {compact && (
        <span className="resume-label-short" aria-hidden="true">
          Resume
        </span>
      )}
    </Button>
  );
}
