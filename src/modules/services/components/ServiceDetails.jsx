import React, { useState } from 'react';
import { servicesData } from '../../../data/servicesData';
import { 
  Code, 
  Cloud, 
  Cpu, 
  RefreshCw, 
  ShieldCheck, 
  Layout, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import './ServiceDetails.css';

const iconMap = {
  Code,
  Cloud,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Layout
};

const ServiceDetails = () => {
  const [activeTab, setActiveTab] = useState(servicesData[0].id);

  const selectedService = servicesData.find((s) => s.id === activeTab) || servicesData[0];
  const IconComp = iconMap[selectedService.iconName] || Code;

  return (
    <div className="tnx-service-details">
      {/* Tab Navigation */}
      <div className="tnx-service-details__tabs">
        {servicesData.map((svc) => (
          <button
            key={svc.id}
            type="button"
            className={`tnx-service-details__tab ${svc.id === activeTab ? 'tnx-service-details__tab--active' : ''}`}
            onClick={() => setActiveTab(svc.id)}
          >
            <span>{svc.title}</span>
          </button>
        ))}
      </div>

      {/* Selected Service Detailed View */}
      <div className="tnx-service-details__panel">
        <div className="tnx-service-details__header">
          <div className="tnx-service-details__icon-box">
            <IconComp size={32} />
          </div>
          <div>
            <span className="tnx-service-details__category">{selectedService.category}</span>
            <h2 className="tnx-service-details__title">{selectedService.title}</h2>
          </div>
        </div>

        <p className="tnx-service-details__summary">{selectedService.summary}</p>

        <div className="tnx-service-details__content-grid">
          <div className="tnx-service-details__deliverables-col">
            <h3 className="tnx-service-details__col-title">Key Architectural Deliverables</h3>
            <ul className="tnx-service-details__list">
              {selectedService.deliverables.map((item, idx) => (
                <li key={idx} className="tnx-service-details__list-item">
                  <CheckCircle2 size={16} className="tnx-service-details__check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="tnx-service-details__tech-col">
            <h3 className="tnx-service-details__col-title">Core Technology Stack</h3>
            <div className="tnx-service-details__tech-chips">
              {selectedService.technologies.map((t, idx) => (
                <span key={idx} className="tnx-service-details__tech-chip">{t}</span>
              ))}
            </div>

            <div className="tnx-service-details__action-box">
              <p>Ready to deploy this capability to your infrastructure?</p>
              <PrimaryButton
                to="/get-quote"
                variant="primary"
                size="md"
                icon={<ArrowRight size={14} />}
              >
                Inquire for {selectedService.title}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
