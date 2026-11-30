import React from 'react';
import ContactForm from '../../../components/forms/ContactForm';
import './ContactFormSection.css';

const ContactFormSection = () => {
  return (
    <div className="tnx-contact-form-sec">
      <div className="tnx-contact-form-sec__header">
        <h3 className="tnx-contact-form-sec__title">Request Architecture Briefing</h3>
        <p className="tnx-contact-form-sec__desc">
          Fill in your system constraints and requirements. A principal engineer will evaluate your stack and respond within 24 hours.
        </p>
      </div>

      <ContactForm />
    </div>
  );
};

export default ContactFormSection;
