import { gsap } from './gsapConfig';

/**
 * Smooth entrance animation for view transitions.
 * @param {HTMLElement} element
 * @param {Function} onComplete
 */
export const animatePageIn = (element, onComplete) => {
  if (!element) return;
  window.scrollTo({ top: 0, behavior: 'instant' });
  return gsap.fromTo(
    element,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
      onComplete
    }
  );
};

/**
 * Smooth exit animation for view transitions.
 * @param {HTMLElement} element
 * @param {Function} onComplete
 */
export const animatePageOut = (element, onComplete) => {
  if (!element) return;
  return gsap.to(element, {
    opacity: 0,
    y: -10,
    duration: 0.3,
    ease: 'power2.in',
    onComplete
  });
};
