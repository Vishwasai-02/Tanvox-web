import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

// Pages / Modules
import Home from '../modules/home/Home';
import About from '../modules/about/About';
import Products from '../modules/products/Products';
import Rennto from '../modules/products/pages/rennto/Rennto';
import TxPathWing from '../modules/products/pages/txpathwing/TxPathWing';
import Uniflue from '../modules/products/pages/uniflue/Uniflue';
import Services from '../modules/services/Services';
import Industries from '../modules/industries/Industries';
import CaseStudies from '../modules/caseStudies/CaseStudies';
import Contact from '../modules/contact/Contact';
import GetQuote from '../modules/getQuote/GetQuote';
import './AppRoutes.css';

const AppRoutes = () => {
  return (
    <div className="tnx-routes-container">
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          
          {/* Products Routes */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/rennto" element={<Rennto />} />
          <Route path="/products/txpathwing" element={<TxPathWing />} />
          <Route path="/products/uniflue" element={<Uniflue />} />

          {/* Practice & Industry Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/case-studies" element={<CaseStudies />} />

          {/* Action Routes */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-quote" element={<GetQuote />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
