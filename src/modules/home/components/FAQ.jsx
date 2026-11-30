import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import { faqData } from '../../../data/faqData';
import { gsap } from '../../../animations/gsapConfig';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqRef = useRef(null);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-faq__item', {
        y: 25,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: faqRef.current,
          start: 'top 80%'
        }
      });
    }, faqRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-faq" ref={faqRef}>
      <Container narrow>
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Everything You Need to Know About"
          highlight="Partnering With Tanvox"
          description="Clear answers regarding our proprietary platforms, architecture approach, security standards, and enterprise engagements."
        />

        <div className="tnx-faq__accordion">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`tnx-faq__item ${isOpen ? 'tnx-faq__item--open' : ''}`}
              >
                <button
                  type="button"
                  className="tnx-faq__question-btn"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="tnx-faq__question-text">{item.question}</span>
                  <ChevronDown size={18} className="tnx-faq__chevron" />
                </button>

                {isOpen && (
                  <div className="tnx-faq__answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="tnx-faq__cta-box">
          <div className="tnx-faq__cta-text">
            <h4>Have a custom architectural inquiry?</h4>
            <p>Our lead architects provide technical discovery sessions without obligation.</p>
          </div>
          <PrimaryButton
            to="/contact"
            variant="primary"
            size="md"
            icon={<ArrowRight size={14} />}
          >
            Speak with an Architect
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
