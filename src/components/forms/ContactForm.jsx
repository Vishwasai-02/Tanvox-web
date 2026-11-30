import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import PrimaryButton from '../buttons/PrimaryButton';
import { submitContactForm } from '../../services/googleSheetsService';
import './ContactForm.css';

const ContactForm = ({ defaultProduct = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceInterest: defaultProduct || 'rennto',
    budget: '$50k - $100k',
    message: '',
    website_hp: '' // Honeypot spam trap field
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent repeated clicks while processing
    if (status === 'submitting') {
      return;
    }

    setErrorMessage('');

    // Pre-flight validation for required fields
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setStatus('submitting');

    try {
      const response = await submitContactForm(formData);

      if (response.success) {
        // Clear form after confirmed successful submission
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          serviceInterest: defaultProduct || 'rennto',
          budget: '$50k - $100k',
          message: '',
          website_hp: ''
        });
        setStatus('success');
        setErrorMessage('');
      } else {
        // Preserve entered information on error
        setStatus('error');
        setErrorMessage(response.error || 'Unable to submit your enquiry. Please try again.');
      }
    } catch (err) {
      // Preserve entered information on network/unexpected error
      setStatus('error');
      setErrorMessage('Unable to submit your enquiry. Please try again.');
    }
  };

  // Success view
  if (status === 'success') {
    return (
      <div className="tnx-contact-form tnx-contact-form--success">
        <div className="tnx-contact-form__success-icon">
          <CheckCircle2 size={48} />
        </div>
        <h3 className="tnx-contact-form__success-title">Message Received</h3>
        <p className="tnx-contact-form__success-desc">
          Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.
        </p>
        <PrimaryButton
          variant="secondary"
          onClick={() => {
            setStatus('idle');
            setErrorMessage('');
          }}
        >
          Send Another Message
        </PrimaryButton>
      </div>
    );
  }

  return (
    <form className="tnx-contact-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot field for bot mitigation (hidden visually) */}
      <div className="tnx-contact-form__honeypot" aria-hidden="true">
        <label htmlFor="website_hp">Leave this field blank</label>
        <input
          id="website_hp"
          type="text"
          name="website_hp"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_hp}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <div className="tnx-contact-form__alert" role="alert">
          <AlertCircle size={18} />
          <span>{errorMessage || 'Unable to submit your enquiry. Please try again.'}</span>
        </div>
      )}

      {/* Row 1: Name and Email */}
      <div className="tnx-contact-form__grid">
        <div className="tnx-contact-form__field">
          <label htmlFor="fullName" className="tnx-contact-form__label">
            Full Name <span className="tnx-contact-form__req">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            className="tnx-contact-form__input"
            placeholder="Jane Doe"
            value={formData.fullName}
            onChange={handleChange}
            required
            disabled={status === 'submitting'}
          />
        </div>

        <div className="tnx-contact-form__field">
          <label htmlFor="email" className="tnx-contact-form__label">
            Work Email <span className="tnx-contact-form__req">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            className="tnx-contact-form__input"
            placeholder="jane@enterprise.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={status === 'submitting'}
          />
        </div>
      </div>

      {/* Row 2: Company and Phone */}
      <div className="tnx-contact-form__grid">
        <div className="tnx-contact-form__field">
          <label htmlFor="company" className="tnx-contact-form__label">
            Organization / Company
          </label>
          <input
            id="company"
            type="text"
            name="company"
            className="tnx-contact-form__input"
            placeholder="Acme Global Inc."
            value={formData.company}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>

        <div className="tnx-contact-form__field">
          <label htmlFor="phone" className="tnx-contact-form__label">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            className="tnx-contact-form__input"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
      </div>

      {/* Row 3: Service Interest and Budget */}
      <div className="tnx-contact-form__grid">
        <div className="tnx-contact-form__field">
          <label htmlFor="serviceInterest" className="tnx-contact-form__label">
            Primary Area of Interest
          </label>
          <select
            id="serviceInterest"
            name="serviceInterest"
            className="tnx-contact-form__select"
            value={formData.serviceInterest}
            onChange={handleChange}
            disabled={status === 'submitting'}
          >
            <option value="rennto">Rennto (Mobility & Fleet SaaS)</option>
            <option value="txpathwing">TxPathWing (Route Engine)</option>
            <option value="uniflue">Uniflue (iPaaS & Event Mesh)</option>
            <option value="custom-software">Custom Enterprise Software</option>
            <option value="cloud-devops">Cloud & DevOps Engineering</option>
            <option value="ai-ml">AI & Machine Learning</option>
            <option value="consulting">Architecture Consulting</option>
          </select>
        </div>

        <div className="tnx-contact-form__field">
          <label htmlFor="budget" className="tnx-contact-form__label">
            Estimated Project Scope / Budget
          </label>
          <select
            id="budget"
            name="budget"
            className="tnx-contact-form__select"
            value={formData.budget}
            onChange={handleChange}
            disabled={status === 'submitting'}
          >
            <option value="< $25k">&lt; $25,000</option>
            <option value="$25k - $50k">$25,000 - $50,000</option>
            <option value="$50k - $100k">$50,000 - $100,000</option>
            <option value="$100k - $250k">$100,000 - $250,000</option>
            <option value="$250k+">$250,000+ (Enterprise Multi-Year)</option>
          </select>
        </div>
      </div>

      {/* Row 4: Message */}
      <div className="tnx-contact-form__field">
        <label htmlFor="message" className="tnx-contact-form__label">
          Project Details & Objectives <span className="tnx-contact-form__req">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="tnx-contact-form__textarea"
          placeholder="Describe your current bottlenecks, target deployment dates, or specific integrations required..."
          value={formData.message}
          onChange={handleChange}
          required
          disabled={status === 'submitting'}
        ></textarea>
      </div>

      <PrimaryButton
        type="submit"
        variant="primary"
        size="lg"
        icon={status === 'submitting' ? <Loader2 size={16} className="tnx-btn__spinner" /> : <Send size={16} />}
        disabled={status === 'submitting'}
        className="tnx-contact-form__submit-btn"
      >
        {status === 'submitting' ? 'Submitting Request...' : 'Submit Enterprise Inquiry'}
      </PrimaryButton>
    </form>
  );
};

export default ContactForm;
