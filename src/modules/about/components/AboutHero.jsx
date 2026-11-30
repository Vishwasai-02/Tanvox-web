import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import { gsap } from '../../../animations/gsapConfig';
import './AboutHero.css';

const AboutHero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-about-hero__badge', { y: -20, opacity: 0, duration: 0.6 });
      gsap.from('.tnx-about-hero__title', { y: 25, opacity: 0, duration: 0.8, delay: 0.2 });
      gsap.from('.tnx-about-hero__lead', { y: 20, opacity: 0, duration: 0.7, delay: 0.4 });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-about-hero" ref={heroRef}>
      <Container narrow>
        <div className="tnx-about-hero__badge">
          <span className="tnx-about-hero__dot"></span>
          <span>Our Story & Architectural DNA</span>
        </div>

        <h1 className="tnx-about-hero__title">
          Engineering High-Cohesion Software for the{' '}
          <span className="text-gradient">Modern Enterprise</span>
        </h1>

        <p className="tnx-about-hero__lead">
          Founded by systems architects and distributed engineering veterans, Tanvox is on a mission to rid enterprise technology of architectural sprawl, delivering modular monoliths and intelligent platforms that scale effortlessly.
        </p>
      </Container>
    </section>
  );
};

export default AboutHero;
