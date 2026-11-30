import React, { useEffect, useRef } from 'react';
import Container from '../../components/common/Container';
import SectionHeading from '../../components/common/SectionHeading';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { caseStudiesData } from '../../data/caseStudiesData';
import { 
  Briefcase, 
  Quote, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';
import { animatePageIn } from '../../animations/pageTransitions';
import { gsap } from '../../animations/gsapConfig';
import './CaseStudies.css';

const CaseStudies = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);

    const ctx = gsap.context(() => {
      gsap.from('.tnx-case-study-card', {
        y: 40,
        opacity: 0,
        stagger: 0.25,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tnx-case-studies__list',
          start: 'top 85%'
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="tnx-cases-page" ref={pageRef}>
      {/* Case Studies Hero */}
      <section className="tnx-cases-hero">
        <Container narrow>
          <div className="tnx-cases-hero__badge">
            <Briefcase size={14} />
            <span>Proven Enterprise Impact</span>
          </div>

          <h1 className="tnx-cases-hero__title">
            Measurable Outcomes for{' '}
            <span className="text-gradient">Industry Leaders</span>
          </h1>

          <p className="tnx-cases-hero__desc">
            Explore how global freight operators, prop-tech asset managers, and financial institutions leverage Tanvox platforms and architecture to achieve transformative efficiency.
          </p>
        </Container>
      </section>

      {/* Case Studies List */}
      <section className="tnx-case-studies__list">
        <Container>
          {caseStudiesData.map((cs) => (
            <div key={cs.id} className="tnx-case-study-card">
              <div className="tnx-case-study-card__top">
                <span className="tnx-case-study-card__ind">{cs.industry}</span>
                <span className="tnx-case-study-card__client">{cs.client}</span>
              </div>

              <h2 className="tnx-case-study-card__title">{cs.title}</h2>

              <div className="tnx-case-study-card__details-grid">
                <div className="tnx-case-study-card__narrative">
                  <div className="tnx-case-study-card__block">
                    <h3 className="tnx-case-study-card__sub-title">The Operational Challenge</h3>
                    <p>{cs.challenge}</p>
                  </div>

                  <div className="tnx-case-study-card__block">
                    <h3 className="tnx-case-study-card__sub-title">The Tanvox Solution</h3>
                    <p>{cs.solution}</p>
                  </div>

                  <div className="tnx-case-study-card__testimonial">
                    <Quote size={24} className="tnx-case-study-card__quote-icon" />
                    <blockquote className="tnx-case-study-card__quote-text">
                      "{cs.testimonial}"
                    </blockquote>
                    <cite className="tnx-case-study-card__cite">— {cs.author}</cite>
                  </div>
                </div>

                <div className="tnx-case-study-card__metrics-col">
                  <h3 className="tnx-case-study-card__metrics-heading">
                    <TrendingUp size={16} /> Verified Impact Metrics
                  </h3>

                  <div className="tnx-case-study-card__metrics-list">
                    {cs.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="tnx-case-study-card__metric-item">
                        <span className="tnx-case-study-card__metric-val text-gradient-cyan">
                          {m.value}
                        </span>
                        <span className="tnx-case-study-card__metric-lbl">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <PrimaryButton
                    to="/get-quote"
                    variant="primary"
                    size="md"
                    icon={<ArrowRight size={14} />}
                    className="tnx-case-study-card__cta"
                  >
                    Discuss Similar Use Case
                  </PrimaryButton>
                </div>
              </div>
            </div>
          ))}
        </Container>
      </section>
    </div>
  );
};

export default CaseStudies;
