import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';

/**
 * Custom hook to safely instantiate GSAP animations with automatic cleanup.
 * @param {Function} animationCallback - Callback receiving (ctx) to register animations.
 * @param {Array} dependencies - React dependencies triggering re-animation.
 * @returns {React.RefObject} - Ref to the root scope element.
 */
export const useScrollAnimation = (animationCallback, dependencies = []) => {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!scopeRef.current) return;

    // Create GSAP context scoped to this component's DOM container
    const ctx = gsap.context(() => {
      animationCallback(ctx);
    }, scopeRef);

    return () => {
      ctx.revert(); // Automatically cleans up all animations and ScrollTriggers
    };
  }, dependencies);

  return scopeRef;
};

export default useScrollAnimation;
