import React from 'react';
import { Link } from 'react-router-dom';
import './PrimaryButton.css';

const PrimaryButton = ({
  children,
  to,
  href,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow'
  size = 'md',        // 'sm' | 'md' | 'lg'
  icon,
  iconPosition = 'right',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  ...rest
}) => {
  const buttonClass = [
    'tnx-btn',
    `tnx-btn--${variant}`,
    `tnx-btn--${size}`,
    disabled ? 'tnx-btn--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="tnx-btn__icon tnx-btn__icon--left">{icon}</span>
      )}
      <span className="tnx-btn__text">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="tnx-btn__icon tnx-btn__icon--right">{icon}</span>
      )}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={buttonClass} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a href={href} className={buttonClass} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {content}
    </button>
  );
};

export default PrimaryButton;
