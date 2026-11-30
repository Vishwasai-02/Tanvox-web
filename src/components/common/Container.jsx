import React from 'react';
import './Container.css';

const Container = ({ children, className = '', narrow = false, fluid = false }) => {
  const containerClasses = [
    'tnx-container',
    narrow ? 'tnx-container--narrow' : '',
    fluid ? 'tnx-container--fluid' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {children}
    </div>
  );
};

export default Container;
