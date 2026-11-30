import React, { useEffect, useRef } from 'react';
import Container from '../../components/common/Container';
import ContactDetails from './components/ContactDetails';
import ContactFormSection from './components/ContactFormSection';
import { Mail } from 'lucide-react';
import { animatePageIn } from '../../animations/pageTransitions';
import { gsap } from '../../animations/gsapConfig';
import './Contact.css';

const Contact = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);

    const ctx = gsap.context(() => {
      gsap.from('.tnx-contact-page__grid > div', {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="tnx-contact-page" ref={pageRef}>
      {/* Contact Hero */}
      <section className="tnx-contact-hero">
        <Container narrow>
          <div className="tnx-contact-hero__badge">
            <Mail size={14} />
            <span>Direct Engineering Engagement</span>
          </div>

          <h1 className="tnx-contact-hero__title">
            Let’s Build Something{' '}
            <span className="text-gradient">Architecturally Superior</span>
          </h1>

          <p className="tnx-contact-hero__desc">
            Whether you want to license Rennto, TxPathWing, or Uniflue, or contract a dedicated engineering squad, our systems architects are ready.
          </p>
        </Container>
      </section>

      {/* Main Section */}
      <section className="tnx-contact-main">
        <Container>
          <div className="tnx-contact-page__grid">
            <ContactDetails />
            <ContactFormSection />
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
