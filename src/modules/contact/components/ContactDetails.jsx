import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Lock 
} from 'lucide-react';
import './ContactDetails.css';

const ContactDetails = () => {
  return (
    <div className="tnx-contact-details">
      <div className="tnx-contact-details__block">
        <h3 className="tnx-contact-details__title">Enterprise Advisory Headquarters</h3>
        <p className="tnx-contact-details__desc">
          Reach our senior solutions architects directly. We sign mutual NDAs before all architectural discovery sessions upon request.
        </p>
      </div>

      <div className="tnx-contact-details__info-list">
        <div className="tnx-contact-details__info-item">
          <div className="tnx-contact-details__icon-box">
            <Mail size={18} />
          </div>
          <div>
            <span className="tnx-contact-details__lbl">Architectural Inquiries</span>
            <a href="mailto:solutions@tanvox.com" className="tnx-contact-details__val">
              solutions@tanvox.com
            </a>
          </div>
        </div>

        <div className="tnx-contact-details__info-item">
          <div className="tnx-contact-details__icon-box">
            <Phone size={18} />
          </div>
          <div>
            <span className="tnx-contact-details__lbl">Global Executive Hotline</span>
            <span className="tnx-contact-details__val">+1 (800) 826-8690</span>
          </div>
        </div>

        <div className="tnx-contact-details__info-item">
          <div className="tnx-contact-details__icon-box">
            <MapPin size={18} />
          </div>
          <div>
            <span className="tnx-contact-details__lbl">Engineering Hub</span>
            <span className="tnx-contact-details__val">
              540 Innovation Blvd, Tech Corridor, CA 94043
            </span>
          </div>
        </div>

        <div className="tnx-contact-details__info-item">
          <div className="tnx-contact-details__icon-box">
            <Clock size={18} />
          </div>
          <div>
            <span className="tnx-contact-details__lbl">Response SLA</span>
            <span className="tnx-contact-details__val">Guaranteed &lt; 24 Business Hours</span>
          </div>
        </div>
      </div>

      {/* Security Box */}
      <div className="tnx-contact-details__security">
        <Lock size={16} className="tnx-contact-details__lock" />
        <div>
          <span className="tnx-contact-details__sec-title">Confidential RFP Submission</span>
          <p className="tnx-contact-details__sec-desc">
            All submitted architectural diagrams and project requirements are encrypted under AES-256 in transit and at rest.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
