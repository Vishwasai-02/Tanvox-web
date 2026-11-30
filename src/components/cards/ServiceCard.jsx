import React from 'react';
import { 
  Code, 
  Cloud, 
  Cpu, 
  RefreshCw, 
  ShieldCheck, 
  Layout, 
  Layers, 
  Check, 
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceCard.css';

const iconMap = {
  Code,
  Cloud,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Layout,
  Layers
};

const ServiceCard = ({ service }) => {
  if (!service) return null;

  const IconComponent = iconMap[service.iconName] || Layers;

  return (
    <div className="tnx-service-card">
      <div className="tnx-service-card__top">
        <div className="tnx-service-card__icon-wrap">
          <IconComponent size={24} className="tnx-service-card__icon" />
        </div>
        <span className="tnx-service-card__category">{service.category}</span>
      </div>

      <h3 className="tnx-service-card__title">{service.title}</h3>
      <p className="tnx-service-card__summary">{service.summary}</p>

      {service.deliverables && (
        <ul className="tnx-service-card__deliverables">
          {service.deliverables.slice(0, 3).map((item, idx) => (
            <li key={idx} className="tnx-service-card__deliverable-item">
              <Check size={14} className="tnx-service-card__check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {service.technologies && (
        <div className="tnx-service-card__tech-tags">
          {service.technologies.slice(0, 4).map((tech, idx) => (
            <span key={idx} className="tnx-service-card__tag">{tech}</span>
          ))}
        </div>
      )}

      <div className="tnx-service-card__action">
        <Link to="/services" className="tnx-service-card__cta">
          <span>Service Details</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
