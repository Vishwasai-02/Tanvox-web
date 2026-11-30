import React, { useRef, useEffect } from 'react';
import { ArrowRight, Terminal, Shield, Zap, Cpu } from 'lucide-react';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import Container from '../../../components/common/Container';
import { gsap } from '../../../animations/gsapConfig';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.tnx-hero__badge', { y: -20, opacity: 0, duration: 0.6 })
        .from('.tnx-hero__title', { y: 30, opacity: 0, duration: 0.8 }, '-=0.3')
        .from('.tnx-hero__subtitle', { y: 25, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.tnx-hero__cta-group', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.tnx-hero__telemetry-card', { scale: 0.94, opacity: 0, duration: 0.9 }, '-=0.4');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-hero" ref={heroRef}>
      <div className="tnx-hero__glow-bg"></div>
      <div className="tnx-hero__grid-overlay"></div>

      <Container className="tnx-hero__container">
        <div className="tnx-hero__content">
          <div className="tnx-hero__badge">
            <span className="tnx-hero__badge-dot"></span>
            <span className="tnx-hero__badge-text">Tanvox Enterprise Engine 2.0</span>
          </div>

          <h1 className="tnx-hero__title">
            Engineering Next-Gen Systems with{' '}
            <span className="text-gradient">Modular Monolithic</span> Precision
          </h1>

          <p className="tnx-hero__subtitle">
            Tanvox empowers forward-thinking enterprises with high-throughput SaaS platforms (<strong>Rennto</strong>, <strong>TxPathWing</strong>, <strong>Uniflue</strong>) and bespoke digital engineering that replaces architectural complexity with unmatched velocity.
          </p>

          <div className="tnx-hero__cta-group">
            <PrimaryButton
              to="/products"
              variant="glow"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              Explore Proprietary Platforms
            </PrimaryButton>

            <PrimaryButton
              to="/get-quote"
              variant="secondary"
              size="lg"
            >
              Calculate Project Scope
            </PrimaryButton>
          </div>

          <div className="tnx-hero__trust-strip">
            <span className="tnx-hero__trust-label">Architecture Guarantees:</span>
            <div className="tnx-hero__trust-items">
              <span className="tnx-hero__trust-item">
                <Zap size={14} className="tnx-hero__trust-icon" /> Sub-15ms Latency
              </span>
              <span className="tnx-hero__trust-item">
                <Shield size={14} className="tnx-hero__trust-icon" /> SOC2 Type II Certified
              </span>
              <span className="tnx-hero__trust-item">
                <Cpu size={14} className="tnx-hero__trust-icon" /> 99.999% SLA Uptime
              </span>
            </div>
          </div>
        </div>

        {/* Telemetry Visual Card */}
        <div className="tnx-hero__telemetry-card">
          <div className="tnx-hero__card-topbar">
            <div className="tnx-hero__card-dots">
              <span className="tnx-hero__card-dot red"></span>
              <span className="tnx-hero__card-dot yellow"></span>
              <span className="tnx-hero__card-dot green"></span>
            </div>
            <span className="tnx-hero__card-title">
              <Terminal size={14} /> tanvox-mesh-node-01::active
            </span>
          </div>

          <div className="tnx-hero__card-body">
            <div className="tnx-hero__card-metric">
              <span className="tnx-hero__metric-label">CORE THROUGHPUT</span>
              <span className="tnx-hero__metric-val text-gradient-cyan">1,248,600 msg/s</span>
              <div className="tnx-hero__metric-bar">
                <div className="tnx-hero__metric-fill" style={{ width: '88%' }}></div>
              </div>
            </div>

            <div className="tnx-hero__card-grid">
              <div className="tnx-hero__mini-metric">
                <span className="tnx-hero__mini-label">TxPathWing Graph</span>
                <span className="tnx-hero__mini-val">4.2ms avg</span>
              </div>
              <div className="tnx-hero__mini-metric">
                <span className="tnx-hero__mini-label">Rennto Fleet Nodes</span>
                <span className="tnx-hero__mini-val">180,450 Live</span>
              </div>
              <div className="tnx-hero__mini-metric">
                <span className="tnx-hero__mini-label">Uniflue Connectors</span>
                <span className="tnx-hero__mini-val">500+ Active</span>
              </div>
              <div className="tnx-hero__mini-metric">
                <span className="tnx-hero__mini-label">Zero-Loss Semantics</span>
                <span className="tnx-hero__mini-val text-success">Verified 100%</span>
              </div>
            </div>

            <div className="tnx-hero__code-snippet">
              <code>
                <span className="code-kw">import</span> {'{ TxPathWing, Uniflue }'} <span className="code-kw">from</span> <span className="code-str">'@tanvox/core'</span>;
                <br />
                <span className="code-fn">tanvox</span>.deployMesh({'{'} region: <span className="code-str">'global-multicloud'</span> {'}'});
              </code>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
