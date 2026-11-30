import React, { useState, useEffect, useRef } from 'react';
import Container from '../../../../components/common/Container';
import PrimaryButton from '../../../../components/buttons/PrimaryButton';
import { productsData } from '../../../../data/productsData';
import { 
  Car, 
  ShieldCheck, 
  Zap, 
  KeyRound, 
  TrendingUp, 
  Wrench, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';
import { animatePageIn } from '../../../../animations/pageTransitions';
import { formatCurrency } from '../../../../utils/helpers';
import './Rennto.css';

const Rennto = () => {
  const pageRef = useRef(null);
  const [fleetSize, setFleetSize] = useState(250);
  const renntoData = productsData.find((p) => p.id === 'rennto');

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  // Calculate dynamic estimated monthly savings with Rennto
  const estimatedSavings = Math.round(fleetSize * 145);
  const estimatedHoursSaved = Math.round(fleetSize * 2.8);

  return (
    <div className="tnx-rennto-page" ref={pageRef}>
      {/* Hero */}
      <section className="tnx-rennto-hero">
        <Container>
          <div className="tnx-rennto-hero__grid">
            <div className="tnx-rennto-hero__info">
              <div className="tnx-rennto-hero__badge">
                <Car size={14} />
                <span>Smart Mobility & Leasing Platform</span>
              </div>
              <h1 className="tnx-rennto-hero__title">
                Automate Your Entire Fleet & Rental Operations with{' '}
                <span className="text-gradient">Rennto</span>
              </h1>
              <p className="tnx-rennto-hero__desc">
                From digital keyless onboarding to real-time IoT diagnostic telemetry, dynamic pricing yields, and automated contract workflows, Rennto consolidates fragmented rental operations into a unified high-speed platform.
              </p>

              <div className="tnx-rennto-hero__actions">
                <PrimaryButton
                  to="/get-quote"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Request Rennto Demo
                </PrimaryButton>
                <PrimaryButton
                  to="/contact"
                  variant="secondary"
                  size="lg"
                >
                  Contact Solutions Team
                </PrimaryButton>
              </div>
            </div>

            {/* Interactive ROI Calculator */}
            <div className="tnx-rennto-calc">
              <div className="tnx-rennto-calc__header">
                <h3>Fleet ROI Estimator</h3>
                <span className="tnx-rennto-calc__badge">Live Projection</span>
              </div>

              <div className="tnx-rennto-calc__control">
                <div className="tnx-rennto-calc__label-row">
                  <label htmlFor="fleetSlider">Active Fleet Size / Leased Assets</label>
                  <span className="tnx-rennto-calc__val-tag">{fleetSize} units</span>
                </div>
                <input
                  id="fleetSlider"
                  type="range"
                  min="20"
                  max="5000"
                  step="20"
                  value={fleetSize}
                  onChange={(e) => setFleetSize(Number(e.target.value))}
                  className="tnx-rennto-calc__slider"
                />
              </div>

              <div className="tnx-rennto-calc__results">
                <div className="tnx-rennto-calc__result-card">
                  <span className="tnx-rennto-calc__res-label">Est. Monthly Cost Savings</span>
                  <span className="tnx-rennto-calc__res-value text-gradient-cyan">
                    {formatCurrency(estimatedSavings)} / mo
                  </span>
                </div>
                <div className="tnx-rennto-calc__result-card">
                  <span className="tnx-rennto-calc__res-label">Admin Time Saved</span>
                  <span className="tnx-rennto-calc__res-value">
                    {estimatedHoursSaved} hrs / mo
                  </span>
                </div>
              </div>

              <p className="tnx-rennto-calc__footnote">
                *Based on historical averages from enterprise customers using Rennto automated lifecycle management.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section className="tnx-rennto-pillars">
        <Container>
          <div className="tnx-rennto-pillars__grid">
            <div className="tnx-rennto-pillar-card">
              <KeyRound size={28} className="tnx-rennto-pillar-icon" />
              <h3>Digital Keyless Access</h3>
              <p>NFC/Bluetooth lock integration, digital driver license biometrics, and paperless check-in in under 90 seconds.</p>
            </div>
            <div className="tnx-rennto-pillar-card">
              <TrendingUp size={28} className="tnx-rennto-pillar-icon" />
              <h3>AI Yield Pricing Engine</h3>
              <p>Dynamic rate adjustments based on local demand surges, holiday curves, customer tiers, and fleet utilization levels.</p>
            </div>
            <div className="tnx-rennto-pillar-card">
              <Wrench size={28} className="tnx-rennto-pillar-icon" />
              <h3>Predictive Maintenance</h3>
              <p>Continuous engine/battery telemetry triggers automatic garage workorders before mechanical breakdowns happen.</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Rennto;
