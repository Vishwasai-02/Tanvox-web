import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="tnx-layout">
      <Navbar />
      <main className="tnx-layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
