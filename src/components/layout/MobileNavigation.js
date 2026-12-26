'use client';

import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../data/navigation';
import Icon from '../ui/Icon';

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const buttonRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (open || !present) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setPresent(false), reduced ? 0 : 200);
    return () => clearTimeout(timer);
  }, [open, present]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (!navRef.current?.contains(event.target) && !buttonRef.current?.contains(event.target))
        setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div className="mobile-navigation">
      <button
        ref={buttonRef}
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => {
          if (!open) setPresent(true);
          setOpen(!open);
        }}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <nav
        ref={navRef}
        id="mobile-navigation"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        data-scrollspy
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        hidden={!present}
      >
        {navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === '#home' ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
