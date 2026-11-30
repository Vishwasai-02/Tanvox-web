import React, { useRef, useEffect } from 'react';
import { Check, X, ShieldAlert, Award, Cpu, Code2 } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import { gsap } from '../../../animations/gsapConfig';
import './WhyChooseUs.css';

const comparisonData = [
  {
    feature: 'Architecture Paradigm',
    traditional: 'Fragile, sprawling microservices with 50+ network hops',
    tanvox: 'Modular Monolith: isolated domains with zero network latency'
  },
  {
    feature: 'Deployment Velocity',
    traditional: 'Days-long staging pipelines, sync conflicts, and merge dread',
    tanvox: 'Instant blue/green deployments in under 4 minutes'
  },
  {
    feature: 'Observability & Debugging',
    traditional: 'Disjointed traces across dozen third-party tools',
    tanvox: 'Single-pane-of-glass OpenTelemetry with deterministic tracing'
  },
  {
    feature: 'Infrastructure Cost',
    traditional: 'Excessive cloud compute for idle containers & ingress costs',
    tanvox: 'Up to 60% lower AWS/GCP bills through consolidated concurrency'
  },
  {
    feature: 'Engineering Ownership',
    traditional: 'Junior outsourced contractors with endless handovers',
    tanvox: 'Dedicated senior architects with 100% IP & code transfer'
  }
];

const WhyChooseUs = () => {
  const whyRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-why__row', {
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: whyRef.current,
          start: 'top 80%'
        }
      });
    }, whyRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-why" ref={whyRef}>
      <Container>
        <SectionHeading
          badge="The Tanvox Edge"
          title="Why Enterprise Leaders Choose"
          highlight="Our Architecture"
          description="A side-by-side architectural comparison between fragmented industry conventions and Tanvox’s high-precision modular monolithic methodology."
        />

        <div className="tnx-why__table-wrapper">
          <div className="tnx-why__table-header">
            <div className="tnx-why__col-head tnx-why__col-feature">Architectural Dimension</div>
            <div className="tnx-why__col-head tnx-why__col-trad">Traditional Complex Agencies</div>
            <div className="tnx-why__col-head tnx-why__col-tnx">
              <span>Tanvox Modular Framework</span>
              <span className="tnx-why__badge">Superior</span>
            </div>
          </div>

          <div className="tnx-why__table-body">
            {comparisonData.map((item, idx) => (
              <div key={idx} className="tnx-why__row">
                <div className="tnx-why__cell tnx-why__cell-feature">
                  <strong>{item.feature}</strong>
                </div>
                <div className="tnx-why__cell tnx-why__cell-trad">
                  <X size={16} className="tnx-why__cross" />
                  <span>{item.traditional}</span>
                </div>
                <div className="tnx-why__cell tnx-why__cell-tnx">
                  <Check size={16} className="tnx-why__check" />
                  <span>{item.tanvox}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
