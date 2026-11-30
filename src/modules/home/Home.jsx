import React, { useEffect, useRef } from 'react';
import Hero from './components/Hero';
import CompanyIntro from './components/CompanyIntro';
import ProductShowcase from './components/ProductShowcase';
import ServicesSection from './components/ServicesSection';
import IndustriesSection from './components/IndustriesSection';
import WhyChooseUs from './components/WhyChooseUs';
import DevelopmentProcess from './components/DevelopmentProcess';
import FAQ from './components/FAQ';
import { animatePageIn } from '../../animations/pageTransitions';
import './Home.css';

const Home = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  return (
    <div className="tnx-home-page" ref={pageRef}>
      <Hero />
      <CompanyIntro />
      <ProductShowcase />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUs />
      <DevelopmentProcess />
      <FAQ />
    </div>
  );
};

export default Home;
