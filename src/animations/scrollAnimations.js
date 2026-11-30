import { gsap, ScrollTrigger } from './gsapConfig';

/**
 * Animate elements on scroll with a stagger fade-up effect.
 * @param {string|HTMLElement|NodeList} targets
 * @param {Object} options
 */
export const animateFadeUp = (targets, options = {}) => {
  return gsap.from(targets, {
    y: options.y || 40,
    opacity: 0,
    duration: options.duration || 0.8,
    stagger: options.stagger !== undefined ? options.stagger : 0.15,
    ease: options.ease || 'power3.out',
    scrollTrigger: {
      trigger: options.trigger || targets,
      start: options.start || 'top 85%',
      toggleActions: 'play none none none',
      ...options.scrollTrigger
    }
  });
};

/**
 * Animate reveal with scale effect.
 * @param {string|HTMLElement} target
 * @param {Object} options
 */
export const animateScaleUp = (target, options = {}) => {
  return gsap.from(target, {
    scale: 0.92,
    opacity: 0,
    duration: options.duration || 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: options.trigger || target,
      start: options.start || 'top 85%',
      toggleActions: 'play none none none',
      ...options.scrollTrigger
    }
  });
};

/**
 * Animate numbers / statistics counter on scroll.
 * @param {HTMLElement} target
 * @param {number} endValue
 * @param {string} suffix
 */
export const animateCounter = (target, endValue, suffix = '', duration = 2) => {
  const counterObj = { val: 0 };
  return gsap.to(counterObj, {
    val: endValue,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: target,
      start: 'top 85%',
      toggleActions: 'play none none none'
    },
    onUpdate: () => {
      if (target) {
        target.innerText = Math.floor(counterObj.val).toLocaleString() + suffix;
      }
    }
  });
};
