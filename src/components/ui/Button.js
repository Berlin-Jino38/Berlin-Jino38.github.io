import ExternalLink from './ExternalLink';

export default function Button({
  href,
  external = false,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `button button-${variant} ${className}`.trim();
  if (href && external)
    return (
      <ExternalLink href={href} className={classes} {...props}>
        {children}
      </ExternalLink>
    );
  if (href)
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
