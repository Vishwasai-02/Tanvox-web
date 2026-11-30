import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import { timelineData } from '../../../data/timelineData';
import { gsap } from '../../../animations/gsapConfig';
import './CompanyTimeline.css';

const CompanyTimeline = () => {
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-timeline__item', {
        x: (index) => (index % 2 === 0 ? -30 : 30),
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%'
        }
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-timeline" ref={timelineRef}>
      <Container narrow>
        <SectionHeading
          badge="Company Evolution"
          title="From Systems Lab to"
          highlight="Global Enterprise Backbone"
          description="A key milestone history of our research breakthroughs, flagship platform launches, and global customer adoption."
        />

        <div className="tnx-timeline__track">
          <div className="tnx-timeline__spine"></div>

          {timelineData.map((item, idx) => (
            <div key={idx} className="tnx-timeline__item">
              <div className="tnx-timeline__node">
                <span className="tnx-timeline__node-dot"></span>
              </div>

              <div className="tnx-timeline__card">
                <span className="tnx-timeline__year">{item.year}</span>
                <h3 className="tnx-timeline__title">{item.title}</h3>
                <p className="tnx-timeline__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CompanyTimeline;
