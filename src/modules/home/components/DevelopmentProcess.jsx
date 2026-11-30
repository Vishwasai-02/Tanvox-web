import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import { gsap } from '../../../animations/gsapConfig';
import { Compass, Cpu, TestTube2, Rocket } from 'lucide-react';
import './DevelopmentProcess.css';

const steps = [
  {
    step: '01',
    icon: Compass,
    title: 'Domain Modeling & Discovery',
    tagline: 'Precision Architectural Scoping',
    description: 'We decompose complex enterprise domains into strictly bounded contexts, design immutable data schemas, and calculate latency tolerances before writing a line of code.'
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Modular Monolith Engineering',
    tagline: 'Cohesive, Decoupled Codebases',
    description: 'Our senior engineers build compiled core modules, asynchronous event brokers, and responsive user interfaces with zero cyclical dependencies and strict interfaces.'
  },
  {
    step: '03',
    icon: TestTube2,
    title: 'Chaos Testing & Security Hardening',
    tagline: 'Zero-Tolerance Reliability',
    description: 'Every endpoint undergoes automated fuzz testing, SOC2 vulnerability scans, concurrent load stress tests, and automated end-to-end regression runs.'
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Zero-Downtime Multi-Cloud Release',
    tagline: 'Autonomous SRE & Observability',
    description: 'Blue/green progressive rollout to multi-region cloud meshes with automated health rollback, instant telemetry alerts, and 24/7 proactive monitoring.'
  }
];

const DevelopmentProcess = () => {
  const procRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-proc__step-card', {
        y: 45,
        opacity: 0,
        stagger: 0.18,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: procRef.current,
          start: 'top 80%'
        }
      });
    }, procRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-proc" ref={procRef}>
      <Container>
        <SectionHeading
          badge="Execution Methodology"
          title="Battle-Tested Lifecycle for"
          highlight="Mission-Critical Systems"
          description="How Tanvox turns complex enterprise ambiguity into performant, reliable, and production-ready software in structured engineering sprints."
        />

        <div className="tnx-proc__grid">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className="tnx-proc__step-card">
                <div className="tnx-proc__card-header">
                  <span className="tnx-proc__number">{st.step}</span>
                  <div className="tnx-proc__icon-box">
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="tnx-proc__title">{st.title}</h3>
                <span className="tnx-proc__tagline">{st.tagline}</span>
                <p className="tnx-proc__desc">{st.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default DevelopmentProcess;
