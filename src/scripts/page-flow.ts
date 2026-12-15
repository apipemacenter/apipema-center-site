import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function getLayoutTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function getScrolledHeaderClearance(): number {
  const headerBar = document.querySelector<HTMLElement>('.site-header__bar');
  // Scrolled header sits 12px (0.75rem) from top + small breathing gap below it
  const barHeight = headerBar ? headerBar.offsetHeight : 76;
  return barHeight + 24;
}

function computeSectionScrollTarget(targetEl: HTMLElement, targetId: string): number {
  if (targetId === '#inicio') return 0;

  const section = targetEl.closest<HTMLElement>('section') ?? targetEl;
  const content = section.querySelector<HTMLElement>(':scope > .container') ?? section;

  const headerClearance = getScrolledHeaderClearance();
  const viewportHeight = window.innerHeight;
  const availableHeight = Math.max(viewportHeight - headerClearance, 240);

  const sectionTop = getLayoutTop(section);
  const contentTop = getLayoutTop(content);
  const contentHeight = content.offsetHeight;

  let targetY: number;

  if (contentHeight <= availableHeight - 24) {
    // Frame the entire section below the navbar without pulling the previous section into view
    const extraSpace = availableHeight - contentHeight;
    const centeredY = contentTop - headerClearance - Math.round(extraSpace / 2);
    targetY = Math.max(sectionTop, centeredY);
  } else {
    // Taller than viewport: align the top of the section's content cleanly under the navbar
    targetY = Math.max(sectionTop, contentTop - headerClearance - 8);
  }

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - viewportHeight,
  );

  return Math.max(0, Math.min(Math.round(targetY), maxScroll));
}

export function initPageFlow(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector<HTMLElement>('[data-page-progress]');

  let lenis: Lenis | null = null;

  if (prefersReduced) {
    if (progressBar) progressBar.hidden = true;
  } else {
    // 1. Silky Lenis smooth scroll synchronized with GSAP ScrollTrigger
    lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  const scrollToHash = (hash: string, immediate = false): boolean => {
    if (!hash || hash === '#') return false;
    const targetEl = document.querySelector<HTMLElement>(hash);
    if (!targetEl) return false;

    const targetY = computeSectionScrollTarget(targetEl, hash);

    if (lenis && !immediate) {
      lenis.scrollTo(targetY, {
        duration: 1.0,
        force: true,
      });
    } else if (lenis && immediate) {
      lenis.scrollTo(targetY, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    }

    return true;
  };

  // Smooth, viewport-framed anchor navigation across all sections
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      const isHomePath =
        window.location.pathname === '/' || window.location.pathname === '/index.html';

      if (rawHref.startsWith('/#') && !isHomePath) return;

      const hash = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
      if (!hash || hash === '#') return;

      if (scrollToHash(hash)) {
        event.preventDefault();
        if (window.location.hash !== hash) {
          history.replaceState(null, '', hash);
        }
      }
    });
  });

  // Frame initial hash landing cleanly (e.g. arriving from /lojas -> /#servicos)
  if (window.location.hash && window.location.hash !== '#') {
    const initialHash = window.location.hash;
    window.requestAnimationFrame(() => {
      scrollToHash(initialHash, true);
    });
    window.addEventListener(
      'load',
      () => {
        scrollToHash(initialHash, true);
        ScrollTrigger.refresh();
      },
      { once: true },
    );
  }

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  if (prefersReduced) return;

  // 2. Top scroll progress indicator linking all sections
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  }

  // 3. Hero -> Nossas Lojas continuous facade depth transition on scroll
  const heroSection = document.querySelector<HTMLElement>('[data-hero-section]');
  const heroImage = document.querySelector<HTMLElement>('.hero__image');

  if (heroSection && heroImage) {
    gsap.to(heroImage, {
      yPercent: 9,
      scale: 1.04,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.1,
      },
    });
  }
}
