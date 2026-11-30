import React from 'react';
import Container from '../../../components/common/Container';
import SectionHeading from '../../../components/common/SectionHeading';
import { teamData } from '../../../data/teamData';
import { UserCheck } from 'lucide-react';
import './TeamSection.css';

const TeamSection = () => {
  return (
    <section className="tnx-team">
      <Container>
        <SectionHeading
          badge="Leadership & Engineering"
          title="Architects Behind"
          highlight="The Tanvox Platform"
          description="Experienced distributed systems creators, security directors, and product leaders driving modern digital transformation."
        />

        <div className="tnx-team__grid">
          {teamData.map((member, idx) => (
            <div key={idx} className="tnx-team__card">
              <div className="tnx-team__avatar">
                <div className="tnx-team__avatar-inner">
                  <UserCheck size={32} />
                </div>
              </div>

              <h3 className="tnx-team__name">{member.name}</h3>
              <span className="tnx-team__role">{member.role}</span>
              <p className="tnx-team__bio">{member.bio}</p>

              <div className="tnx-team__tags">
                {member.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="tnx-team__tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TeamSection;
