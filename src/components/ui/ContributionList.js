import Icon from './Icon';

export default function ContributionList({ items, check = false, className = '' }) {
  return (
    <ul className={`contribution-list ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <Icon name={check ? 'check' : 'chevron'} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
