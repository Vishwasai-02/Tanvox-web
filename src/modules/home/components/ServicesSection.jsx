import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import ServiceCard from '../../../components/cards/ServiceCard';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import { servicesData } from '../../../data/servicesData';
import { gsap } from '../../../animations/gsapConfig';
import { ArrowRight } from 'lucide-react';
import './ServicesSection.css';

const ServicesSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-services-sec__item', {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-services-sec" ref={sectionRef}>
      <Container>
        <SectionHeading
          badge="Enterprise Engineering"
          title="Bespoke Digital Solutions"
          highlight="Engineered to Outperform"
          description="From distributed systems architecture to custom machine learning models, our senior engineers build mission-critical digital infrastructure for industry leaders."
        />

        <div className="tnx-services-sec__grid">
          {servicesData.map((service) => (
            <div key={service.id} className="tnx-services-sec__item">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="tnx-services-sec__cta-wrap">
          <PrimaryButton
            to="/services"
            variant="secondary"
            size="lg"
            icon={<ArrowRight size={16} />}
          >
            Explore Complete Engineering Services
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
