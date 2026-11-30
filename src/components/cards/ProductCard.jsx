import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  if (!product) return null;

  return (
    <div className="tnx-product-card">
      <div className="tnx-product-card__header">
        <div className="tnx-product-card__category-wrap">
          <span className="tnx-product-card__category">{product.category}</span>
          {product.badge && (
            <span className="tnx-product-card__badge">
              <Sparkles size={12} />
              {product.badge}
            </span>
          )}
        </div>
        <h3 className="tnx-product-card__title">{product.name}</h3>
        <p className="tnx-product-card__tagline">{product.tagline}</p>
      </div>

      <p className="tnx-product-card__desc">{product.shortDescription}</p>

      {product.stats && product.stats.length > 0 && (
        <div className="tnx-product-card__stats-grid">
          {product.stats.slice(0, 2).map((stat, idx) => (
            <div key={idx} className="tnx-product-card__stat-item">
              <span className="tnx-product-card__stat-val">{stat.value}</span>
              <span className="tnx-product-card__stat-lbl">{stat.label}</span>
            </div>
          ))}
        </div>
      )}

      {product.features && product.features.length > 0 && (
        <ul className="tnx-product-card__features">
          {product.features.slice(0, 2).map((feat, idx) => (
            <li key={idx} className="tnx-product-card__feature-item">
              <CheckCircle2 size={16} className="tnx-product-card__check-icon" />
              <span>{feat.title}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="tnx-product-card__footer">
        <Link
          to={`/products/${product.slug}`}
          className="tnx-product-card__link"
        >
          <span>Explore {product.name}</span>
          <ArrowRight size={16} className="tnx-product-card__link-arrow" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
