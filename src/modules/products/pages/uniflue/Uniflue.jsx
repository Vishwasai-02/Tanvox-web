import React, { useState, useEffect, useRef } from 'react';
import Container from '../../../../components/common/Container';
import PrimaryButton from '../../../../components/buttons/PrimaryButton';
import { productsData } from '../../../../data/productsData';
import { 
  Network, 
  Workflow, 
  ShieldAlert, 
  Database, 
  ArrowRight, 
  Activity, 
  Lock, 
  CheckCircle2 
} from 'lucide-react';
import { animatePageIn } from '../../../../animations/pageTransitions';
import './Uniflue.css';

const Uniflue = () => {
  const pageRef = useRef(null);
  const [msgVolume, setMsgVolume] = useState(1.2); // Millions of messages / day
  const uniflueData = productsData.find((p) => p.id === 'uniflue');

  useEffect(() => {
    animatePageIn(pageRef.current);
  }, []);

  const totalMonthlyEvents = (msgVolume * 30).toFixed(1);
  const syncSpeedPerSec = Math.round((msgVolume * 1000000) / 86400);

  return (
    <div className="tnx-uniflue-page" ref={pageRef}>
      {/* Hero */}
      <section className="tnx-uniflue-hero">
        <Container>
          <div className="tnx-uniflue-hero__grid">
            <div className="tnx-uniflue-hero__info">
              <div className="tnx-uniflue-hero__badge">
                <Network size={14} />
                <span>Enterprise iPaaS & Event Mesh</span>
              </div>
              <h1 className="tnx-uniflue-hero__title">
                Zero-Loss Event Fabric & Microservice Integration with{' '}
                <span className="text-gradient">Uniflue</span>
              </h1>
              <p className="tnx-uniflue-hero__desc">
                Uniflue orchestrates distributed event streams across legacy ERPs, CRM databases, cloud services, and real-time APIs with sub-millisecond serialization and verifiable exactly-once delivery semantics.
              </p>

              <div className="tnx-uniflue-hero__actions">
                <PrimaryButton
                  to="/get-quote"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={16} />}
                >
                  Schedule Architecture Review
                </PrimaryButton>
                <PrimaryButton
                  to="/contact"
                  variant="secondary"
                  size="lg"
                >
                  Download Integration Whitepaper
                </PrimaryButton>
              </div>
            </div>

            {/* Interactive Data Stream Card */}
            <div className="tnx-uniflue-stream">
              <div className="tnx-uniflue-stream__header">
                <h3>Event Streaming Mesh</h3>
                <span className="tnx-uniflue-stream__live-tag">
                  <Activity size={12} /> Live Ingestion
                </span>
              </div>

              <div className="tnx-uniflue-stream__slider-wrap">
                <div className="tnx-uniflue-stream__label-row">
                  <span>Daily Event Volume:</span>
                  <strong>{msgVolume}M msgs / day</strong>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="20.0"
                  step="0.1"
                  value={msgVolume}
                  onChange={(e) => setMsgVolume(Number(e.target.value))}
                  className="tnx-uniflue-stream__range"
                />
              </div>

              <div className="tnx-uniflue-stream__metrics">
                <div className="tnx-uniflue-stream__card">
                  <span className="tnx-uniflue-stream__c-lbl">Throughput Velocity</span>
                  <span className="tnx-uniflue-stream__c-val text-gradient-cyan">
                    ~{syncSpeedPerSec.toLocaleString()} msg/s
                  </span>
                </div>
                <div className="tnx-uniflue-stream__card">
                  <span className="tnx-uniflue-stream__c-lbl">Monthly Processed</span>
                  <span className="tnx-uniflue-stream__c-val">
                    {totalMonthlyEvents} Million
                  </span>
                </div>
              </div>

              <div className="tnx-uniflue-stream__guarantee">
                <CheckCircle2 size={16} className="text-success" />
                <span>Guaranteed Zero-Loss Dead-Letter Replay Queue</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities Grid */}
      <section className="tnx-uniflue-cap">
        <Container>
          <div className="tnx-uniflue-cap__grid">
            <div className="tnx-uniflue-cap-card">
              <Database size={28} className="tnx-uniflue-cap-icon" />
              <h3>Universal Connector Fabric</h3>
              <p>500+ pre-certified connectors for SAP HANA, Oracle Database, Salesforce, Apache Kafka, Snowflake, and PostgreSQL with automatic schema drift adaptation.</p>
            </div>
            <div className="tnx-uniflue-cap-card">
              <Workflow size={28} className="tnx-uniflue-cap-icon" />
              <h3>Low-Code Schema Pipeline</h3>
              <p>Visual drag-and-drop transformer supporting JSON, Avro, Protobuf, and XML with instant automated schema validation and idempotency checking.</p>
            </div>
            <div className="tnx-uniflue-cap-card">
              <Lock size={28} className="tnx-uniflue-cap-icon" />
              <h3>Zero-Trust Data Governance</h3>
              <p>Field-level envelope encryption, dynamic PII data masking, SOC2 Type II, ISO 27001, and HIPAA compliance audit logs built into every packet.</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Uniflue;
