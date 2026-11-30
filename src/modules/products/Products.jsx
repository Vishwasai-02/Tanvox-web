import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Container from '../../components/common/Container';
import SectionHeading from '../../components/common/SectionHeading';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { productsData } from '../../data/productsData';
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { animatePageIn } from '../../animations/pageTransitions';
import { gsap } from '../../animations/gsapConfig';
import './Products.css';

const Products = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);

    const ctx = gsap.context(() => {
      gsap.from('.tnx-products-hero__content', { y: 30, opacity: 0, duration: 0.8 });
      gsap.from('.tnx-prod-detail-card', {
        y: 40,
        opacity: 0,
        stagger: 0.25,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tnx-products__list',
          start: 'top 85%'
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="tnx-products-page" ref={pageRef}>
      {/* Products Hero */}
      <section className="tnx-products-hero">
        <Container>
          <div className="tnx-products-hero__content">
            <div className="tnx-products-hero__badge">
              <span className="tnx-products-hero__badge-dot"></span>
              <span>Enterprise Software Portfolio</span>
            </div>
            <h1 className="tnx-products-hero__title">
              Autonomous Software for{' '}
              <span className="text-gradient">High-Stakes Operations</span>
            </h1>
            <p className="tnx-products-hero__desc">
              From intelligent mobility asset management to sub-millisecond route optimization and zero-loss event streaming, explore our flagship enterprise platforms.
            </p>
          </div>
        </Container>
      </section>

      {/* Product Deep Dives */}
      <section className="tnx-products__list">
        <Container>
          {productsData.map((prod, idx) => (
            <div key={prod.id} className="tnx-prod-detail-card">
              <div className="tnx-prod-detail-card__header">
                <div className="tnx-prod-detail-card__badge-row">
                  <span className="tnx-prod-detail-card__cat">{prod.category}</span>
                  <span className="tnx-prod-detail-card__badge">{prod.badge}</span>
                </div>
                <h2 className="tnx-prod-detail-card__title">{prod.name}</h2>
                <p className="tnx-prod-detail-card__tagline">{prod.tagline}</p>
                <p className="tnx-prod-detail-card__desc">{prod.shortDescription}</p>
              </div>

              {/* Stats Bar */}
              <div className="tnx-prod-detail-card__stats-bar">
                {prod.stats.map((s, sIdx) => (
                  <div key={sIdx} className="tnx-prod-detail-card__stat">
                    <span className="tnx-prod-detail-card__stat-val text-gradient-cyan">{s.value}</span>
                    <span className="tnx-prod-detail-card__stat-lbl">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Features List */}
              <div className="tnx-prod-detail-card__features">
                <h3 className="tnx-prod-detail-card__subheading">Key Platform Capabilities</h3>
                <div className="tnx-prod-detail-card__feat-grid">
                  {prod.features.map((feat, fIdx) => (
                    <div key={fIdx} className="tnx-prod-detail-card__feat-item">
                      <div className="tnx-prod-detail-card__feat-icon">
                        <CheckCircle2 size={18} />
                      </div>
                      <div>
                        <h4 className="tnx-prod-detail-card__feat-title">{feat.title}</h4>
                        <p className="tnx-prod-detail-card__feat-desc">{feat.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="tnx-prod-detail-card__tech">
                <span className="tnx-prod-detail-card__tech-label">Core Tech Stack:</span>
                <div className="tnx-prod-detail-card__tech-pills">
                  {prod.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="tnx-prod-detail-card__pill">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="tnx-prod-detail-card__footer">
                <PrimaryButton
                  to={`/products/${prod.slug}`}
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} />}
                >
                  Explore {prod.name} Full Architecture
                </PrimaryButton>

                <PrimaryButton
                  to="/get-quote"
                  variant="outline"
                  size="md"
                >
                  Request Dedicated Pilot
                </PrimaryButton>
              </div>
            </div>
          ))}
        </Container>
      </section>
    </div>
  );
};

export default Products;
