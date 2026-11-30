import React from 'react';
import './SectionHeading.css';

const SectionHeading = ({
  badge,
  title,
  highlight,
  description,
  align = 'center', // 'left' | 'center' | 'right'
  className = ''
}) => {
  return (
    <div className={`tnx-section-heading tnx-section-heading--${align} ${className}`}>
      {badge && (
        <div className="tnx-section-heading__badge">
          <span className="tnx-section-heading__badge-pulse"></span>
          <span className="tnx-section-heading__badge-text">{badge}</span>
        </div>
      )}

      <h2 className="tnx-section-heading__title">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="tnx-section-heading__desc">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
