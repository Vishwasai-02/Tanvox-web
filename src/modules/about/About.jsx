import React, { useEffect, useRef } from 'react';
import AboutHero from './components/AboutHero';
import VisionMission from './components/VisionMission';
import CoreValues from './components/CoreValues';
import TeamSection from './components/TeamSection';
import CompanyTimeline from './components/CompanyTimeline';
import { animatePageIn } from '../../animations/pageTransitions';
import './About.css';

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  return (
    <div className="tnx-about-page" ref={pageRef}>
      <AboutHero />
      <VisionMission />
      <CoreValues />
      <TeamSection />
      <CompanyTimeline />
    </div>
  );
};

export default About;
