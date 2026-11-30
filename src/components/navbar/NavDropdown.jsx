import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import './NavDropdown.css';

const NavDropdown = ({ label, items = [], basePath = '/products' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div
      className={`tnx-nav-dropdown ${isOpen ? 'tnx-nav-dropdown--open' : ''}`}
      ref={dropdownRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        className="tnx-nav-dropdown__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{label}</span>
        <ChevronDown size={14} className="tnx-nav-dropdown__chevron" />
      </button>

      {isOpen && (
        <div className="tnx-nav-dropdown__menu">
          <div className="tnx-nav-dropdown__header">
            <span className="tnx-nav-dropdown__header-title">Proprietary Platforms</span>
            <Link
              to={basePath}
              className="tnx-nav-dropdown__header-all"
              onClick={() => setIsOpen(false)}
            >
              <span>View All</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="tnx-nav-dropdown__list">
            {items.map((item) => (
              <Link
                key={item.slug || item.id}
                to={`${basePath}/${item.slug}`}
                className="tnx-nav-dropdown__item"
                onClick={() => setIsOpen(false)}
              >
                <div className="tnx-nav-dropdown__item-info">
                  <div className="tnx-nav-dropdown__item-title-row">
                    <span className="tnx-nav-dropdown__item-title">{item.name}</span>
                    {item.badge && (
                      <span className="tnx-nav-dropdown__item-badge">
                        <Sparkles size={10} />
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="tnx-nav-dropdown__item-desc">
                    {item.shortDescription ? item.shortDescription.slice(0, 75) + '...' : item.tagline}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NavDropdown;
