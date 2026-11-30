import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import PrimaryButton from '../buttons/PrimaryButton';
import tanvoxLogo from '../../assets/images/logo-tan.png';
import './MobileMenu.css';

const MobileMenu = ({ isOpen, onClose, products = [] }) => {
  if (!isOpen) return null;

  return (
    <div className="tnx-mobile-menu">
      <div className="tnx-mobile-menu__overlay" onClick={onClose} />

      <div className="tnx-mobile-menu__drawer">
        <div className="tnx-mobile-menu__top">
          <Link to="/" className="tnx-mobile-menu__brand" onClick={onClose} aria-label="Tanvox Home">
            <img
              src={tanvoxLogo}
              alt="Tanvox Technologies"
              className="tnx-mobile-menu__logo"
            />
          </Link>
          <button
            type="button"
            className="tnx-mobile-menu__close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="tnx-mobile-menu__nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
            end
          >
            Home
          </NavLink>

          <div className="tnx-mobile-menu__section">
            <span className="tnx-mobile-menu__section-title">Platforms</span>
            <NavLink
              to="/products"
              className="tnx-mobile-menu__link tnx-mobile-menu__link--sub"
              onClick={onClose}
              end
            >
              All Products
            </NavLink>
            {products.map((p) => (
              <NavLink
                key={p.slug}
                to={`/products/${p.slug}`}
                className="tnx-mobile-menu__sublink"
                onClick={onClose}
              >
                <span>{p.name}</span>
                <span className="tnx-mobile-menu__subtag">{p.category}</span>
              </NavLink>
            ))}
          </div>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            Services
          </NavLink>

          <NavLink
            to="/industries"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            Industries
          </NavLink>

          <NavLink
            to="/case-studies"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            Case Studies
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `tnx-mobile-menu__link ${isActive ? 'tnx-mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            Contact
          </NavLink>
        </nav>

        <div className="tnx-mobile-menu__actions">
          <PrimaryButton
            to="/get-quote"
            variant="glow"
            size="md"
            onClick={onClose}
            icon={<ArrowRight size={14} />}
          >
            Get Enterprise Quote
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
