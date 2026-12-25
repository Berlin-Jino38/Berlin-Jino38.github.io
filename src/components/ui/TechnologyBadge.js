import { technologyIcons } from '../../data/skills';
import TechnologyIcon from './TechnologyIcon';

export default function TechnologyBadge({ label, compact = false, fallback }) {
  return (
    <span className={compact ? 'technology-badge compact' : 'technology-badge'}>
      {!compact && <TechnologyIcon name={technologyIcons[label]} fallback={fallback} />}
      <span>{label}</span>
    </span>
  );
}
