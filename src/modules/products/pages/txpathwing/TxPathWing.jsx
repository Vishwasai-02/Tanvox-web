import React, { useState, useEffect, useRef } from 'react';
import Container from '../../../../components/common/Container';
import PrimaryButton from '../../../../components/buttons/PrimaryButton';
import { productsData } from '../../../../data/productsData';
import { 
  Navigation, 
  MapPin, 
  Leaf, 
  TrendingDown, 
  Layers, 
  ArrowRight, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';
import { animatePageIn } from '../../../../animations/pageTransitions';
import './TxPathWing.css';

const TxPathWing = () => {
  const pageRef = useRef(null);
  const [waypointCount, setWaypointCount] = useState(150);
  const txData = productsData.find((p) => p.id === 'txpathwing');

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  // Compute simulated benchmark latency in milliseconds
  const simulatedLatency = (waypointCount * 0.05 + 3.8).toFixed(1);
  const simulatedFuelSavings = (waypointCount * 12.4).toFixed(0);

  return (
    <div className="tnx-txpath-page" ref={pageRef}>
      {/* Hero */}
      <section className="tnx-txpath-hero">
        <Container>
          <div className="tnx-txpath-hero__grid">
            <div className="tnx-txpath-hero__info">
              <div className="tnx-txpath-hero__badge">
                <Navigation size={14} />
                <span>Autonomous Logistics Engine</span>
              </div>
              <h1 className="tnx-txpath-hero__title">
                Sub-Millisecond Graph Routing with{' '}
                <span className="text-gradient">TxPathWing</span>
              </h1>
              <p className="tnx-txpath-hero__desc">
                Engineered with a compiled Rust core and distributed Neo4j spatial graph indexing, TxPathWing computes optimal multi-drop freight paths, live traffic bypasses, and verified ESG carbon ledgers in milliseconds.
              </p>

              <div className="tnx-txpath-hero__actions">
                <PrimaryButton
                  to="/get-quote"
                  variant="glow"
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Request Route Benchmark
                </PrimaryButton>
                <PrimaryButton
                  to="/contact"
                  variant="secondary"
                  size="lg"
                >
                  Technical Specification
                </PrimaryButton>
              </div>
            </div>

            {/* Interactive Graph Engine Simulator */}
            <div className="tnx-txpath-sim">
              <div className="tnx-txpath-sim__header">
                <h3>Graph Engine Benchmark</h3>
                <span className="tnx-txpath-sim__status-dot"></span>
              </div>

              <div className="tnx-txpath-sim__slider-wrap">
                <div className="tnx-txpath-sim__slider-label">
                  <span>Simultaneous Freight Waypoints:</span>
                  <strong>{waypointCount} stops</strong>
                </div>
                <input
                  type="range"
                  min="25"
                  max="1000"
                  step="25"
                  value={waypointCount}
                  onChange={(e) => setWaypointCount(Number(e.target.value))}
                  className="tnx-txpath-sim__range"
                />
              </div>

              <div className="tnx-txpath-sim__metrics">
                <div className="tnx-txpath-sim__metric-card">
                  <span className="tnx-txpath-sim__m-lbl">Calculation Latency</span>
                  <span className="tnx-txpath-sim__m-val text-gradient-cyan">
                    {simulatedLatency} ms
                  </span>
                  <span className="tnx-txpath-sim__m-sub">Sub-millisecond graph solver</span>
                </div>

                <div className="tnx-txpath-sim__metric-card">
                  <span className="tnx-txpath-sim__m-lbl">Est. Liters Fuel Saved</span>
                  <span className="tnx-txpath-sim__m-val">
                    {simulatedFuelSavings} L
                  </span>
                  <span className="tnx-txpath-sim__m-sub">Scope-1 GHG reduction</span>
                </div>
              </div>

              <div className="tnx-txpath-sim__footer-badge">
                <Clock size={14} />
                <span>Engine: Contraction Hierarchies + A* Dynamic Heuristics</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Deep Dives */}
      <section className="tnx-txpath-capabilities">
        <Container>
          <div className="tnx-txpath-capabilities__grid">
            <div className="tnx-txpath-cap-card">
              <MapPin size={28} className="tnx-txpath-cap-icon" />
              <h3>Dynamic Disruption Rerouting</h3>
              <p>Detects severe storms, road closures, and border hold-ups in real-time, autonomously pushing revised waypoints to truck telematics without dispatch human touch.</p>
            </div>
            <div className="tnx-txpath-cap-card">
              <Leaf size={28} className="tnx-txpath-cap-icon" />
              <h3>Verified ESG Carbon Ledger</h3>
              <p>Complies with EU Corporate Sustainability Due Diligence and ISO 14064, generating audit-ready emission reports for commercial freight carriers.</p>
            </div>
            <div className="tnx-txpath-cap-card">
              <Layers size={28} className="tnx-txpath-cap-icon" />
              <h3>Multi-Depot Cold-Chain Sync</h3>
              <p>Strict temperature sensor guardrails guarantee perishable goods are routed through the fastest path with pre-scheduled refrigerated depot handoffs.</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default TxPathWing;
