import React, { useEffect, useRef } from 'react';
import Container from '../../components/common/Container';
import SectionHeading from '../../components/common/SectionHeading';
import ServiceDetails from './components/ServiceDetails';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { Users, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { animatePageIn } from '../../animations/pageTransitions';
import './Services.css';

const engagementModels = [
  {
    icon: Users,
    title: 'Dedicated Engineering Squad',
    subtitle: 'Integrated Cross-Functional Team',
    description: 'A hand-selected senior team of distributed systems engineers, React developers, and DevOps leads integrated directly into your sprint rituals.'
  },
  {
    icon: Layers,
    title: 'Milestone-Based Fixed Delivery',
    subtitle: 'Strict Time & Scope Guarantees',
    description: 'Defined project outcomes with fixed milestone delivery schedules, rigorous QA acceptance testing, and total IP ownership transfer.'
  },
  {
    icon: ShieldCheck,
    title: 'Principal Architecture Advisory',
    subtitle: 'High-Impact Strategic Guidance',
    description: 'On-demand technical audits, architecture refactoring blueprints, cloud cost reduction reviews, and SOC2 compliance alignment.'
  }
];

const Services = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  return (
    <div className="tnx-services-page" ref={pageRef}>
      {/* Services Hero */}
      <section className="tnx-services-hero">
        <Container narrow>
          <div className="tnx-services-hero__badge">
            <span className="tnx-services-hero__dot"></span>
            <span>Enterprise Digital Engineering</span>
          </div>

          <h1 className="tnx-services-hero__title">
            Architecting Resilient Platforms for{' '}
            <span className="text-gradient">Mission-Critical Scale</span>
          </h1>

          <p className="tnx-services-hero__desc">
            We partner with CTOs, VP of Engineering, and forward-looking product teams to solve complex distributed computing challenges, modernize legacy monoliths, and build high-performance web systems.
          </p>
        </Container>
      </section>

      {/* Interactive Service Details Section */}
      <section className="tnx-services-section">
        <Container>
          <SectionHeading
            badge="Engineering Specializations"
            title="Explore Our Core"
            highlight="Practice Areas"
            description="Select an engineering discipline to review specific architectural capabilities, deliverables, and tech stack."
          />

          <ServiceDetails />
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="tnx-services-models">
        <Container>
          <SectionHeading
            badge="Partnership Framework"
            title="Flexible Engagement Models"
            highlight="Tailored to Your Velocity"
            description="Choose how you prefer to work with our principal architects and engineering squads."
          />

          <div className="tnx-services-models__grid">
            {engagementModels.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div key={idx} className="tnx-services-model-card">
                  <div className="tnx-services-model-card__icon-box">
                    <Icon size={24} />
                  </div>
                  <h3 className="tnx-services-model-card__title">{m.title}</h3>
                  <span className="tnx-services-model-card__sub">{m.subtitle}</span>
                  <p className="tnx-services-model-card__desc">{m.description}</p>
                </div>
              );
            })}
          </div>

          <div className="tnx-services-models__cta">
            <PrimaryButton
              to="/get-quote"
              variant="glow"
              size="lg"
              icon={<ArrowRight size={16} />}
            >
              Configure Your Engineering Scope
            </PrimaryButton>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Services;
