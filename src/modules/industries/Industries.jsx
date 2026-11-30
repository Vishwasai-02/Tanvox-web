import React, { useEffect, useRef } from 'react';
import Container from '../../components/common/Container';
import SectionHeading from '../../components/common/SectionHeading';
import IndustryCard from '../../components/cards/IndustryCard';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { industriesData } from '../../data/industriesData';
import { ShieldCheck, ArrowRight, Building } from 'lucide-react';
import { animatePageIn } from '../../animations/pageTransitions';
import { gsap } from '../../animations/gsapConfig';
import './Industries.css';

const Industries = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);

    const ctx = gsap.context(() => {
      gsap.from('.tnx-ind-page__card-item', {
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tnx-ind-page__grid',
          start: 'top 85%'
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="tnx-ind-page" ref={pageRef}>
      {/* Industries Hero */}
      <section className="tnx-ind-hero">
        <Container narrow>
          <div className="tnx-ind-hero__badge">
            <Building size={14} />
            <span>Target Verticals & Domain Engineering</span>
          </div>

          <h1 className="tnx-ind-hero__title">
            Sector-Specific Platforms Engineered for{' '}
            <span className="text-gradient">Complex Realities</span>
          </h1>

          <p className="tnx-ind-hero__desc">
            We architect solutions deeply attuned to the operational and compliance constraints of each industry—from high-frequency payments to cold-chain pharmaceutical tracking and multi-family property automation.
          </p>
        </Container>
      </section>

      {/* Industries Grid */}
      <section className="tnx-ind-section">
        <Container>
          <SectionHeading
            badge="Tailored Solutions"
            title="Strategic Industries"
            highlight="Powered by Tanvox"
            description="Explore our specialized architectures and verified impact across key global sectors."
          />

          <div className="tnx-ind-page__grid">
            {industriesData.map((industry) => (
              <div key={industry.id} className="tnx-ind-page__card-item">
                <IndustryCard industry={industry} />
              </div>
            ))}
          </div>

          {/* Compliance Strip */}
          <div className="tnx-ind-compliance-box">
            <div className="tnx-ind-compliance-box__text">
              <ShieldCheck size={28} className="tnx-ind-compliance-box__icon" />
              <div>
                <h4>Multi-Standard Regulatory Compliance</h4>
                <p>Every industry implementation is continuously audited against SOC2 Type II, ISO 27001, HIPAA, GDPR, and PCI-DSS Level 1.</p>
              </div>
            </div>

            <PrimaryButton
              to="/get-quote"
              variant="primary"
              size="md"
              icon={<ArrowRight size={14} />}
            >
              Discuss Compliance Scope
            </PrimaryButton>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Industries;
