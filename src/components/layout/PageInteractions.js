'use client';

import { useEffect } from 'react';

export default function PageInteractions() {
  useEffect(() => {
    const root = document.getElementById('top');
    const header = document.querySelector('.site-header');
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const links = Array.from(document.querySelectorAll('[data-scrollspy] a'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeSection = null;
    let activeHref = null;
    let frame = 0;
    let scrollTimer;
    let navigationTarget = null;

    const hrefFor = (section) =>
      section.id === 'independent-project' ? '#projects' : `#${section.id}`;
    const activate = (section) => {
      if (!section) return;
      activeSection = section;
      root.dataset.activeSection = section.id;
      const href = hrefFor(section);
      if (href === activeHref) return;
      activeHref = href;
      for (const link of links) {
        if (link.getAttribute('href') === href) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    const updateActive = (force = false) => {
      frame = 0;
      if (navigationTarget && !force) return;
      const line = header.getBoundingClientRect().height + 24;
      const atTop = window.scrollY <= 2;
      const atBottom =
        Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      let candidate = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line + 1) candidate = section;
      }
      if (atTop) candidate = sections[0];
      else if (atBottom) candidate = sections.at(-1);
      if (!force && !atTop && !atBottom && activeSection && candidate !== activeSection) {
        const forward = sections.indexOf(candidate) > sections.indexOf(activeSection);
        // An 8px dead band avoids alternating states at subpixel section boundaries.
        if (forward && candidate.getBoundingClientRect().top > line - 8) return;
        if (!forward && activeSection.getBoundingClientRect().top < line + 8) return;
      }
      activate(candidate);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => updateActive());
    };
    const onScroll = () => {
      schedule();
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        navigationTarget = null;
        updateActive(true);
      }, 140);
    };
    const interruptNavigation = () => {
      navigationTarget = null;
      schedule();
    };
    const onKeyDown = (event) => {
      if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' '].includes(event.key))
        interruptNavigation();
    };

    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link || !root.contains(link) || link.target || link.hasAttribute('download')) return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const section =
        sections.find((item) => item.id === id) ||
        (['top', 'main-content'].includes(id) ? sections[0] : null);
      const offset = id === 'top' ? 0 : header.getBoundingClientRect().height + 24;
      const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
      navigationTarget = target;
      if (section) activate(section);
      target.focus({ preventScroll: true });
      if (window.location.hash)
        window.history.replaceState(
          window.history.state,
          '',
          window.location.pathname + window.location.search,
        );
      window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        navigationTarget = null;
        updateActive(true);
      }, 160);
    };

    // Progressive enhancement: base CSS/content never depends on JS to be visible.
    const revealTargets = Array.from(
      document.querySelectorAll(
        '.hero-intro, .hero-portrait, .hero-description, .hero-actions, .hero-meta, .section-heading, .about-copy .prose, .about-details .card, .experience-card, .project-card, .featured-project, .skill-card, .contact-copy, .contact-actions, .contact-card, .footer-main, .footer-bottom',
      ),
    );
    let revealObserver;
    const reveal = (element, animate) => {
      if (element.dataset.reveal === 'revealed') return;
      element.dataset.reveal = 'revealed';
      element.dataset.revealCount = animate ? '1' : '0';
      if (animate) element.classList.add('is-revealed');
      revealObserver?.unobserve(element);
    };
    for (const element of revealTargets) {
      element.classList.add('reveal-target');
      if (!element.dataset.reveal) element.dataset.reveal = 'pending';
      const stagger = element.matches('.project-card, .skill-card')
        ? (Array.from(element.parentElement.children).indexOf(element) % 3) * 60
        : 0;
      element.style.setProperty('--reveal-delay', `${stagger}ms`);
    }
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) reveal(entry.target, true);
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
      );
      for (const element of revealTargets)
        if (element.dataset.reveal !== 'revealed') revealObserver.observe(element);
    } else for (const element of revealTargets) reveal(element, false);

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        revealObserver?.disconnect();
        for (const element of revealTargets) reveal(element, false);
      }
    };
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(header);
    resizeObserver.observe(root);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('wheel', interruptNavigation, { passive: true });
    window.addEventListener('touchstart', interruptNavigation, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    reducedMotion.addEventListener('change', onMotionChange);
    updateActive(true);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimer);
      resizeObserver.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', interruptNavigation);
      window.removeEventListener('touchstart', interruptNavigation);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return null;
}
