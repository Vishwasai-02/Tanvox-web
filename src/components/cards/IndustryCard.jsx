import React from 'react';
import { 
  Truck, 
  Building2, 
  HeartPulse, 
  CreditCard, 
  Factory, 
  ShoppingBag, 
  Briefcase 
} from 'lucide-react';
import './IndustryCard.css';

const industryIconMap = {
  Truck,
  Building2,
  HeartPulse,
  CreditCard,
  Factory,
  ShoppingBag
};

const IndustryCard = ({ industry }) => {
  if (!industry) return null;

  const IconComp = industryIconMap[industry.iconName] || Briefcase;

  return (
    <div className="tnx-industry-card">
      <div className="tnx-industry-card__icon-box">
        <IconComp size={28} className="tnx-industry-card__icon" />
      </div>

      <h3 className="tnx-industry-card__title">{industry.title}</h3>
      <p className="tnx-industry-card__subtitle">{industry.subtitle}</p>

      <p className="tnx-industry-card__desc">{industry.description}</p>

      {industry.stats && (
        <div className="tnx-industry-card__stats">
          <span className="tnx-industry-card__stats-badge">{industry.stats}</span>
        </div>
      )}

      {industry.applications && (
        <div className="tnx-industry-card__apps">
          <span className="tnx-industry-card__apps-label">Key Applications:</span>
          <div className="tnx-industry-card__pill-wrap">
            {industry.applications.map((app, idx) => (
              <span key={idx} className="tnx-industry-card__pill">{app}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IndustryCard;
