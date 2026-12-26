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
    let navigationTop = 0;
    let geometry = null;

    const measure = () => {
      geometry = {
        line: header.getBoundingClientRect().height + 24,
        tops: sections.map((section) => window.scrollY + section.getBoundingClientRect().top),
        height: document.documentElement.scrollHeight,
      };
    };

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
      if (!geometry) measure();
      const { line, tops, height } = geometry;
      const scrollY = window.scrollY;
      const atTop = scrollY <= 2;
      const atBottom = Math.ceil(scrollY + window.innerHeight) >= height - 2;
      let candidate = sections[0];
      for (const [index, section] of sections.entries()) {
        if (tops[index] - scrollY <= line + 1) candidate = section;
      }
      if (atTop) candidate = sections[0];
      else if (atBottom) candidate = sections.at(-1);
      if (!force && !atTop && !atBottom && activeSection && candidate !== activeSection) {
        const forward = sections.indexOf(candidate) > sections.indexOf(activeSection);
        // An 8px dead band avoids alternating states at subpixel section boundaries.
        if (forward && tops[sections.indexOf(candidate)] - scrollY > line - 8) return;
        if (!forward && tops[sections.indexOf(activeSection)] - scrollY < line + 8) return;
      }
      activate(candidate);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => updateActive());
    };
    const invalidateGeometry = () => {
      geometry = null;
      schedule();
    };
    const onScroll = () => {
      schedule();
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (navigationTarget && Math.abs(window.scrollY - navigationTop) > 2) return;
        navigationTarget = null;
        updateActive();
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
      navigationTop = Math.min(
        top,
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
      );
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
        if (navigationTarget && Math.abs(window.scrollY - navigationTop) > 2) return;
        navigationTarget = null;
        updateActive();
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
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      try {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) if (entry.isIntersecting) reveal(entry.target, true);
          },
          { threshold: 0, rootMargin: '0px 0px 80px 0px' },
        );
        // Read positions together before writing styles. Never hide already-painted content,
        // including the hero, restored scroll positions and deep-link destinations.
        const positions = revealTargets.map((element) => element.getBoundingClientRect().top);
        for (const [index, element] of revealTargets.entries()) {
          if (positions[index] < window.innerHeight + 80) {
            reveal(element, false);
            continue;
          }
          element.classList.add('reveal-target');
          if (element.dataset.reveal === 'revealed') continue;
          const stagger = element.matches('.project-card, .skill-card')
            ? (Array.from(element.parentElement.children).indexOf(element) % 3) * 60
            : 0;
          element.style.setProperty('--reveal-delay', `${stagger}ms`);
          element.dataset.reveal = 'pending';
          revealObserver.observe(element);
        }
      } catch {
        revealObserver?.disconnect();
        for (const element of revealTargets) reveal(element, false);
      }
    } else for (const element of revealTargets) reveal(element, false);

    const onAnimationEnd = (event) => {
      if (event.animationName === 'section-reveal') event.target.classList.remove('is-revealed');
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) {
        revealObserver?.disconnect();
        for (const element of revealTargets) {
          reveal(element, false);
          element.classList.remove('is-revealed');
        }
      }
    };
    const resizeObserver = new ResizeObserver(invalidateGeometry);
    resizeObserver.observe(header);
    resizeObserver.observe(root);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', invalidateGeometry, { passive: true });
    window.addEventListener('wheel', interruptNavigation, { passive: true });
    window.addEventListener('touchstart', interruptNavigation, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    document.addEventListener('animationend', onAnimationEnd);
    reducedMotion.addEventListener('change', onMotionChange);
    updateActive(true);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimer);
      resizeObserver.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', invalidateGeometry);
      window.removeEventListener('wheel', interruptNavigation);
      window.removeEventListener('touchstart', interruptNavigation);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      document.removeEventListener('animationend', onAnimationEnd);
      reducedMotion.removeEventListener('change', onMotionChange);
      for (const element of revealTargets) {
        reveal(element, false);
        element.classList.remove('is-revealed');
      }
    };
  }, []);

  return null;
}
