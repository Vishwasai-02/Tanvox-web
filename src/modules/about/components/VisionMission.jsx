import React from 'react';
import { Target, Compass } from 'lucide-react';
import Container from '../../../components/common/Container';
import './VisionMission.css';

const VisionMission = () => {
  return (
    <section className="tnx-vision-mission">
      <Container>
        <div className="tnx-vision-mission__grid">
          <div className="tnx-vision-mission__card tnx-vision-mission__card--mission">
            <div className="tnx-vision-mission__icon-box">
              <Target size={28} />
            </div>
            <span className="tnx-vision-mission__label">OUR MISSION</span>
            <h2 className="tnx-vision-mission__title">Eradicate Enterprise Architectural Chaos</h2>
            <p className="tnx-vision-mission__text">
              We empower organizations to replace bloated, disconnected microservice meshes and legacy mainframes with tightly governed, high-throughput modular monolithic engines. We believe true innovation happens when software architecture is clear, deterministic, and fast.
            </p>
          </div>

          <div className="tnx-vision-mission__card tnx-vision-mission__card--vision">
            <div className="tnx-vision-mission__icon-box">
              <Compass size={28} />
            </div>
            <span className="tnx-vision-mission__label">OUR VISION</span>
            <h2 className="tnx-vision-mission__title">The Global Standard for Modern Systems</h2>
            <p className="tnx-vision-mission__text">
              To be the premier engineering foundation powering the world’s logistics fleets, leasing operations, and real-time enterprise data meshes with zero downtime, instant deployments, and unmatched operational speed.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default VisionMission;
