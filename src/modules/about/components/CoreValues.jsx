import React from 'react';
import { ShieldCheck, Zap, GitCommit, HeartHandshake } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import './CoreValues.css';

const values = [
  {
    icon: GitCommit,
    title: 'Architectural Rigor',
    description: 'We adhere strictly to modular monolithic standards, domain boundaries, and explicit contracts. We never sacrifice modularity for temporary convenience.'
  },
  {
    icon: Zap,
    title: 'Performance as a Feature',
    description: 'Latency matters. From sub-millisecond graph evaluations in TxPathWing to lightweight 60fps React render pipelines, speed is non-negotiable.'
  },
  {
    icon: ShieldCheck,
    title: 'Ironclad Security First',
    description: 'We treat our clients’ mission-critical data with zero-trust protection, end-to-end envelope encryption, and verifiable compliance standards.'
  },
  {
    icon: HeartHandshake,
    title: 'Uncompromised Transparency',
    description: 'No vendor lock-in. Full code ownership, direct communication with principal systems architects, and clear, predictable project roadmaps.'
  }
];

const CoreValues = () => {
  return (
    <section className="tnx-values">
      <Container>
        <SectionHeading
          badge="Guiding Principles"
          title="The Engineering Tenets"
          highlight="Behind Every Line of Code"
          description="How our team operates, makes architectural tradeoffs, and ensures continuous software durability."
        />

        <div className="tnx-values__grid">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="tnx-values__card">
                <div className="tnx-values__icon-wrap">
                  <Icon size={24} />
                </div>
                <h3 className="tnx-values__title">{val.title}</h3>
                <p className="tnx-values__desc">{val.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default CoreValues;
