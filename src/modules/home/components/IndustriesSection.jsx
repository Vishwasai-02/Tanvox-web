import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import IndustryCard from '../../../components/cards/IndustryCard';
import { industriesData } from '../../../data/industriesData';
import { gsap } from '../../../animations/gsapConfig';
import './IndustriesSection.css';

const IndustriesSection = () => {
  const indRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-ind-sec__item', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: indRef.current,
          start: 'top 80%'
        }
      });
    }, indRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-ind-sec" ref={indRef}>
      <Container>
        <SectionHeading
          badge="Domain Expertise"
          title="Transforming Key Verticals with"
          highlight="Domain-Tuned Tech"
          description="We do not build generic software. Every solution is architected with deep sector-specific compliance, workflows, and performance requirements."
        />

        <div className="tnx-ind-sec__grid">
          {industriesData.slice(0, 3).map((industry) => (
            <div key={industry.id} className="tnx-ind-sec__item">
              <IndustryCard industry={industry} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default IndustriesSection;
