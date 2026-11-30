import React, { useRef, useEffect } from 'react';
import { Layers, ShieldCheck, Zap, Database } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import { gsap } from '../../../animations/gsapConfig';
import './CompanyIntro.css';

const metrics = [
  { value: '180K+', label: 'Active Leased Assets Managed' },
  { value: '45M+', label: 'Daily Route Calculations' },
  { value: '< 12ms', label: 'Average Gateway Latency' },
  { value: '99.999%', label: 'Mission-Critical SLA Uptime' }
];

const pillars = [
  {
    icon: Layers,
    title: 'Advanced Modular Monolith',
    description: 'We reject distributed spaghetti microservices. Tanvox architectures deliver strict module boundaries, zero IPC overhead, and painless deployability.'
  },
  {
    icon: Zap,
    title: 'Extreme Execution Speed',
    description: 'Compiled core engines (Rust/Go) integrated with responsive React frontends ensure sub-millisecond computations for logistics and leasing operations.'
  },
  {
    icon: ShieldCheck,
    title: 'Military-Grade Compliance',
    description: 'SOC2 Type II, ISO 27001, and HIPAA compliance baked into data pipelines from day one with automated envelope encryption.'
  },
  {
    icon: Database,
    title: 'Zero-Loss Event Fabric',
    description: 'Guaranteed at-least-once and exactly-once message queuing ensures financial reconciliations and telemetry streams never lose a packet.'
  }
];

const CompanyIntro = () => {
  const introRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-intro__pillar', {
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: introRef.current,
          start: 'top 80%'
        }
      });

      gsap.from('.tnx-intro__metric-box', {
        scale: 0.9,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.tnx-intro__metrics-grid',
          start: 'top 85%'
        }
      });
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-intro" ref={introRef}>
      <Container>
        <SectionHeading
          badge="Architecture Philosophy"
          title="Engineered for Scalability,"
          highlight="Uncompromised Simplicity"
          description="Most modern enterprise platforms collapse under the weight of uncoordinated microservices. Tanvox re-engineers modern enterprise tech through disciplined modular monolithic architectures."
        />

        {/* Pillars Grid */}
        <div className="tnx-intro__pillars-grid">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="tnx-intro__pillar">
                <div className="tnx-intro__pillar-icon-wrap">
                  <Icon size={24} />
                </div>
                <h3 className="tnx-intro__pillar-title">{pillar.title}</h3>
                <p className="tnx-intro__pillar-desc">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Enterprise Metrics Bar */}
        <div className="tnx-intro__metrics-grid">
          {metrics.map((m, idx) => (
            <div key={idx} className="tnx-intro__metric-box">
              <span className="tnx-intro__metric-val text-gradient-cyan">{m.value}</span>
              <span className="tnx-intro__metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CompanyIntro;
