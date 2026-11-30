import React, { useState, useEffect, useRef } from 'react';
import Container from '../../components/common/Container';
import PrimaryButton from '../../components/buttons/PrimaryButton';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Send, 
  Layers, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { animatePageIn } from '../../animations/pageTransitions';
import './GetQuote.css';

const solutionOptions = [
  { id: 'rennto', name: 'Rennto Platform', type: 'SaaS', basePrice: 2400 },
  { id: 'txpathwing', name: 'TxPathWing Engine', type: 'Core Engine', basePrice: 3800 },
  { id: 'uniflue', name: 'Uniflue iPaaS Mesh', type: 'Middleware', basePrice: 4500 },
  { id: 'custom-eng', name: 'Custom Engineering Squad', type: 'Services', basePrice: 12000 }
];

const slaOptions = [
  { id: 'standard', name: 'Standard Enterprise (99.9% SLA)', multiplier: 1.0 },
  { id: 'priority', name: 'Mission-Critical 24/7 (99.99% SLA)', multiplier: 1.25 },
  { id: 'zero-downtime', name: 'High-Availability Multi-Region (99.999%)', multiplier: 1.5 }
];

const deploymentOptions = [
  { id: 'managed-cloud', name: 'Tanvox Managed Multi-Cloud', cost: 0 },
  { id: 'dedicated-vpc', name: 'Dedicated Single-Tenant VPC', cost: 1200 },
  { id: 'air-gapped', name: 'Air-Gapped / Sovereign On-Prem Mesh', cost: 2800 }
];

const GetQuote = () => {
  const pageRef = useRef(null);
  const [selectedSolution, setSelectedSolution] = useState(solutionOptions[0].id);
  const [selectedSLA, setSelectedSLA] = useState(slaOptions[0].id);
  const [selectedDeployment, setSelectedDeployment] = useState(deploymentOptions[0].id);
  const [scaleUnits, setScaleUnits] = useState(10); // scale slider (1 to 100)
  const [submitted, setSubmitted] = useState(false);
  const [contactEmail, setContactEmail] = useState('');

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  const currentSolution = solutionOptions.find((s) => s.id === selectedSolution) || solutionOptions[0];
  const currentSLA = slaOptions.find((s) => s.id === selectedSLA) || slaOptions[0];
  const currentDeployment = deploymentOptions.find((d) => d.id === selectedDeployment) || deploymentOptions[0];

  // Dynamic estimate formula
  const baseMonthly = currentSolution.basePrice;
  const scaleCost = scaleUnits * 120;
  const deploymentCost = currentDeployment.cost;
  const rawSubtotal = (baseMonthly + scaleCost + deploymentCost) * currentSLA.multiplier;
  const estimatedMonthly = Math.round(rawSubtotal);
  const estimatedAnnual = Math.round(estimatedMonthly * 12 * 0.88); // 12% discount on annual commit

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactEmail) return;
    setSubmitted(true);
  };

  return (
    <div className="tnx-quote-page" ref={pageRef}>
      {/* Quote Hero */}
      <section className="tnx-quote-hero">
        <Container narrow>
          <div className="tnx-quote-hero__badge">
            <Calculator size={14} />
            <span>Interactive Scope Configurator</span>
          </div>

          <h1 className="tnx-quote-hero__title">
            Enterprise Architecture{' '}
            <span className="text-gradient">Investment Calculator</span>
          </h1>

          <p className="tnx-quote-hero__desc">
            Configure your technical requirements to generate a real-time estimate. No opaque agency rate sheets—transparent, predictable enterprise licensing.
          </p>
        </Container>
      </section>

      {/* Calculator Section */}
      <section className="tnx-quote-main">
        <Container>
          <div className="tnx-quote-grid">
            {/* Controls Side */}
            <div className="tnx-quote-controls">
              {/* Step 1: Solution Choice */}
              <div className="tnx-quote-step">
                <span className="tnx-quote-step__num">Step 1</span>
                <h3 className="tnx-quote-step__title">Select Platform or Engineering Discipline</h3>
                <div className="tnx-quote-options-grid">
                  {solutionOptions.map((sol) => (
                    <button
                      key={sol.id}
                      type="button"
                      className={`tnx-quote-opt-btn ${selectedSolution === sol.id ? 'tnx-quote-opt-btn--active' : ''}`}
                      onClick={() => setSelectedSolution(sol.id)}
                    >
                      <div className="tnx-quote-opt-btn__info">
                        <strong>{sol.name}</strong>
                        <span>{sol.type}</span>
                      </div>
                      {selectedSolution === sol.id && (
                        <Check size={16} className="tnx-quote-opt-btn__check" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Scale */}
              <div className="tnx-quote-step">
                <span className="tnx-quote-step__num">Step 2</span>
                <div className="tnx-quote-step__slider-head">
                  <h3 className="tnx-quote-step__title">Estimated Throughput / Active Workload Units</h3>
                  <span className="tnx-quote-step__tag">{scaleUnits * 10}k events / mo</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={scaleUnits}
                  onChange={(e) => setScaleUnits(Number(e.target.value))}
                  className="tnx-quote-slider"
                />
              </div>

              {/* Step 3: SLA & Reliability */}
              <div className="tnx-quote-step">
                <span className="tnx-quote-step__num">Step 3</span>
                <h3 className="tnx-quote-step__title">Uptime SLA Tier</h3>
                <div className="tnx-quote-radio-group">
                  {slaOptions.map((sla) => (
                    <label
                      key={sla.id}
                      className={`tnx-quote-radio-label ${selectedSLA === sla.id ? 'tnx-quote-radio-label--active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="sla"
                        value={sla.id}
                        checked={selectedSLA === sla.id}
                        onChange={() => setSelectedSLA(sla.id)}
                      />
                      <span>{sla.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 4: Deployment Topology */}
              <div className="tnx-quote-step">
                <span className="tnx-quote-step__num">Step 4</span>
                <h3 className="tnx-quote-step__title">Infrastructure Topology</h3>
                <div className="tnx-quote-radio-group">
                  {deploymentOptions.map((dep) => (
                    <label
                      key={dep.id}
                      className={`tnx-quote-radio-label ${selectedDeployment === dep.id ? 'tnx-quote-radio-label--active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="deployment"
                        value={dep.id}
                        checked={selectedDeployment === dep.id}
                        onChange={() => setSelectedDeployment(dep.id)}
                      />
                      <span>{dep.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Pricing Summary Box */}
            <div className="tnx-quote-summary">
              <div className="tnx-quote-summary__box">
                <div className="tnx-quote-summary__header">
                  <h3>Estimate Breakdown</h3>
                  <span className="tnx-quote-summary__badge">Confidential</span>
                </div>

                <div className="tnx-quote-summary__line-items">
                  <div className="tnx-quote-summary__line">
                    <span>Base Engine: {currentSolution.name}</span>
                    <span>{formatCurrency(currentSolution.basePrice)}/mo</span>
                  </div>
                  <div className="tnx-quote-summary__line">
                    <span>Throughput Tier ({scaleUnits * 10}k events)</span>
                    <span>{formatCurrency(scaleCost)}/mo</span>
                  </div>
                  <div className="tnx-quote-summary__line">
                    <span>Infrastructure: {currentDeployment.name}</span>
                    <span>{formatCurrency(deploymentCost)}/mo</span>
                  </div>
                  <div className="tnx-quote-summary__line">
                    <span>SLA Multiplier</span>
                    <span>{currentSLA.multiplier}x</span>
                  </div>
                </div>

                <div className="tnx-quote-summary__total-wrap">
                  <span className="tnx-quote-summary__total-label">Estimated Monthly Investment</span>
                  <span className="tnx-quote-summary__total-price text-gradient-cyan">
                    {formatCurrency(estimatedMonthly)} <small>/ month</small>
                  </span>
                  <span className="tnx-quote-summary__annual-note">
                    Or <strong>{formatCurrency(estimatedAnnual)} / year</strong> (includes 12% annual commitment incentive)
                  </span>
                </div>

                {!submitted ? (
                  <form className="tnx-quote-summary__form" onSubmit={handleSubmit}>
                    <label htmlFor="quoteEmail">Lock in estimate & receive formal proposal:</label>
                    <div className="tnx-quote-summary__input-row">
                      <input
                        id="quoteEmail"
                        type="email"
                        placeholder="your.email@company.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                        className="tnx-quote-summary__input"
                      />
                      <PrimaryButton
                        type="submit"
                        variant="primary"
                        size="md"
                        icon={<Send size={14} />}
                      >
                        Send Formal Scope
                      </PrimaryButton>
                    </div>
                  </form>
                ) : (
                  <div className="tnx-quote-summary__success">
                    <CheckCircle2 size={24} className="text-success" />
                    <div>
                      <strong>Formal Scope Dispatched</strong>
                      <p>A structured proposal has been sent to <strong>{contactEmail}</strong>.</p>
                    </div>
                  </div>
                )}

                <div className="tnx-quote-summary__features">
                  <span className="tnx-quote-summary__feat">
                    <ShieldCheck size={14} className="text-success" /> SOC2 Type II Certified Pipeline
                  </span>
                  <span className="tnx-quote-summary__feat">
                    <Check size={14} className="text-success" /> 100% Code & IP Ownership Transfer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default GetQuote;
