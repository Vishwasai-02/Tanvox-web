import React, { useRef, useEffect } from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import ProductCard from '../../../components/cards/ProductCard';
import { productsData } from '../../../data/productsData';
import { gsap } from '../../../animations/gsapConfig';
import './ProductShowcase.css';

const ProductShowcase = () => {
  const showcaseRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tnx-showcase__card-item', {
        y: 45,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: showcaseRef.current,
          start: 'top 80%'
        }
      });
    }, showcaseRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tnx-showcase" ref={showcaseRef}>
      <Container>
        <SectionHeading
          badge="Flagship Platforms"
          title="Proprietary SaaS Architectures"
          highlight="Engineered for Scale"
          description="Explore our purpose-built, high-performance software products designed to replace brittle workflows with automated intelligence."
        />

        <div className="tnx-showcase__grid">
          {productsData.map((product) => (
            <div key={product.id} className="tnx-showcase__card-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ProductShowcase;
