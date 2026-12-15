import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initContactSection(): void {
  const section = document.querySelector<HTMLElement>('[data-contact-section]');
  if (!section) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const eyebrow = section.querySelector<HTMLElement>('[data-contact-eyebrow]');
  const rule = section.querySelector<HTMLElement>('[data-contact-rule]');
  const lines = gsap.utils.toArray<HTMLElement>('[data-contact-line]');
  const lead = section.querySelector<HTMLElement>('[data-contact-lead]');
  const items = gsap.utils.toArray<HTMLElement>('[data-contact-item]');
  const arc = section.querySelector<HTMLElement>('[data-contact-arc]');
  const contours = gsap.utils.toArray<SVGPathElement>('[data-contact-draw]');

  contours.forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 78%',
      once: true,
    },
    defaults: {
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    },
  });

  if (eyebrow) {
    tl.from(eyebrow, { y: 14, opacity: 0, duration: 0.5 }, 0);
  }
  if (rule) {
    tl.from(rule, { scaleX: 0, duration: 0.55 }, 0.08);
  }
  if (lines.length > 0) {
    tl.from(lines, { y: 20, opacity: 0, duration: 0.6, stagger: 0.09 }, 0.1);
  }
  if (lead) {
    tl.from(lead, { y: 14, opacity: 0, duration: 0.5 }, 0.22);
  }
  if (items.length > 0) {
    tl.from(items, { y: 18, opacity: 0, duration: 0.55, stagger: 0.09 }, 0.28);
  }
  if (contours.length > 0) {
    tl.to(contours, { strokeDashoffset: 0, duration: 1.05, stagger: 0.14, ease: 'power2.out' }, 0.1);
  }

  if (arc) {
    gsap.to(arc, {
      y: -24,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  }
}
