import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin with GSAP
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Global GSAP default configurations
gsap.defaults({
  duration: 0.8,
  ease: 'power3.out'
});

export { gsap, ScrollTrigger };
export default gsap;
