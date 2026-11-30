import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ArrowRight } from 'lucide-react';
import NavDropdown from './NavDropdown';
import MobileMenu from './MobileMenu';
import PrimaryButton from '../buttons/PrimaryButton';
import Container from '../common/Container';
import { productsData } from '../../data/productsData';
import tanvoxLogo from '../../assets/images/logo-tan.png';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`tnx-navbar ${isScrolled ? 'tnx-navbar--scrolled' : ''}`}>
      <Container className="tnx-navbar__container">
        {/* Brand Logo */}
        <Link to="/" className="tnx-navbar__brand" aria-label="Tanvox Home">
          <img
            src={tanvoxLogo}
            alt="Tanvox Technologies"
            className="tnx-navbar__logo"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="tnx-navbar__nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `tnx-navbar__link ${isActive ? 'tnx-navbar__link--active' : ''}`
            }
            end
          >
            Home
          </NavLink>

          <NavDropdown
            label="Products"
            items={productsData}
            basePath="/products"
          />

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `tnx-navbar__link ${isActive ? 'tnx-navbar__link--active' : ''}`
            }
          >
            Services
          </NavLink>

          <NavLink
            to="/industries"
            className={({ isActive }) =>
              `tnx-navbar__link ${isActive ? 'tnx-navbar__link--active' : ''}`
            }
          >
            Industries
          </NavLink>

          <NavLink
            to="/case-studies"
            className={({ isActive }) =>
              `tnx-navbar__link ${isActive ? 'tnx-navbar__link--active' : ''}`
            }
          >
            Case Studies
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `tnx-navbar__link ${isActive ? 'tnx-navbar__link--active' : ''}`
            }
          >
            About
          </NavLink>
        </nav>

        {/* Desktop Right CTA */}
        <div className="tnx-navbar__actions">
          <Link to="/contact" className="tnx-navbar__contact-link">
            Contact
          </Link>
          <PrimaryButton
            to="/get-quote"
            variant="glow"
            size="sm"
            icon={<ArrowRight size={14} />}
          >
            Get Quote
          </PrimaryButton>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="tnx-navbar__hamburger"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Toggle navigation menu"
        >
          <Menu size={24} />
        </button>
      </Container>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        products={productsData}
      />
    </header>
  );
};

export default Navbar;
