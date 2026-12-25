import Image from 'next/image';
import Icon from './Icon';

export default function TechnologyIcon({ name, fallback = 'code' }) {
  return name ? (
    <Image
      className="technology-icon"
      src={`/icons/${name}.svg`}
      width={20}
      height={20}
      alt=""
      aria-hidden="true"
    />
  ) : (
    <Icon name={fallback} />
  );
}
