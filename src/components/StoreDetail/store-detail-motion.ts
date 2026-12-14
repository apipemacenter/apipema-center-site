import { animate, hover, press, stagger } from 'motion';

export function initStoreDetailMotion(): void {
  const page = document.querySelector<HTMLElement>('[data-store-page]');
  if (!page) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    page.classList.add('is-revealed');
    return;
  }

  const stage = page.querySelector<HTMLElement>('[data-store-stage]');
  const reveals = Array.from(page.querySelectorAll<HTMLElement>('[data-store-reveal]'));
  const relatedCards = Array.from(page.querySelectorAll<HTMLElement>('[data-related-card]'));
  const cta = page.querySelector<HTMLElement>('[data-store-cta]');

  window.setTimeout(() => page.classList.add('is-revealed'), 1400);

  if (stage) {
    animate(
      stage,
      {
        opacity: [0, 1],
        y: [22, 0],
        scale: [0.965, 1],
      },
      {
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  if (reveals.length > 0) {
    animate(
      reveals,
      {
        opacity: [0, 1],
        y: [18, 0],
      },
      {
        duration: 0.6,
        delay: stagger(0.065, { startDelay: 0.08 }),
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  if (relatedCards.length > 0) {
    animate(
      relatedCards,
      {
        opacity: [0, 1],
        y: [24, 0],
        scale: [0.97, 1],
      },
      {
        duration: 0.62,
        delay: stagger(0.075, { startDelay: 0.34 }),
        ease: [0.22, 1, 0.36, 1],
      },
    ).then(() => {
      page.classList.add('is-revealed');
    });
  } else {
    page.classList.add('is-revealed');
  }

  // Tactile hover & press physics on CTA and related cards
  if (cta) {
    hover(cta, (el) => {
      animate(el, { y: -2 }, { duration: 0.22, ease: [0.22, 1, 0.36, 1] });
      return () => {
        animate(el, { y: 0 }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
      };
    });

    press(cta, (el) => {
      animate(el, { scale: 0.98 }, { duration: 0.12, ease: [0.22, 1, 0.36, 1] });
      return () => {
        animate(el, { scale: 1 }, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
      };
    });
  }

  relatedCards.forEach((card) => {
    hover(card, (el) => {
      animate(el, { y: -4 }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
      return () => {
        animate(el, { y: 0 }, { duration: 0.26, ease: [0.22, 1, 0.36, 1] });
      };
    });

    press(card, (el) => {
      animate(el, { scale: 0.985 }, { duration: 0.12, ease: [0.22, 1, 0.36, 1] });
      return () => {
        animate(el, { scale: 1 }, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
      };
    });
  });

  // Pointer spotlight tracking & tactile stage lift on the main Double-Bezel logo stage
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const stageShell = page.querySelector<HTMLElement>('.store-stage');
  const stageCore = page.querySelector<HTMLElement>('.store-stage__core');
  if (hasFinePointer && stageShell) {
    hover(stageShell, (el) => {
      animate(el, { y: -3 }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
      return () => {
        animate(el, { y: 0 }, { duration: 0.32, ease: [0.22, 1, 0.36, 1] });
      };
    });
  }

  if (hasFinePointer && stageCore) {
    stageCore.addEventListener('pointermove', (event) => {
      const rect = stageCore.getBoundingClientRect();
      stageCore.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      stageCore.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    });
  }
}
