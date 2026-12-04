import React from 'react';
import { useTransition } from '../context/TransitionContext';

export default function MagneticButton({
  children,
  variant = 'normal', // 'normal' | 'round' | 'link' | 'link-external'
  themeDark = false,
  darkFill = false,
  active = false,
  href,
  to,
  pageName,
  external = false,
  type = 'button',
  onClick,
  disabled = false,
  strength = 25,
  strengthText = 14,
  className = '',
  ariaLabel,
  ariaPressed,
}) {
  const { navigateTo } = useTransition();

  const wrapperClasses = [
    'btn',
    variant === 'round' ? 'btn-round' : '',
    variant === 'normal' ? 'btn-normal' : '',
    variant === 'link' || variant === 'link-external' ? 'btn-link' : '',
    variant === 'link-external' ? 'btn-link-external' : '',
    darkFill ? 'btn-dark' : '',
    active ? 'active' : '',
    themeDark ? 'theme-dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerContent = (
    <>
      {(variant === 'normal' || variant === 'round') && <span className="btn-fill" aria-hidden="true" />}
      <span className="btn-text">
        <span className="btn-text-inner">{children}</span>
      </span>
    </>
  );

  if (to) {
    return (
      <div className={wrapperClasses}>
        <a
          href={to}
          onClick={(e) => {
            e.preventDefault();
            if (onClick) onClick(e);
            navigateTo(to, pageName);
          }}
          className="btn-click magnetic"
          data-strength={strength}
          data-strength-text={strengthText}
          aria-label={ariaLabel}
          aria-current={active ? 'page' : undefined}
        >
          {innerContent}
        </a>
      </div>
    );
  }

  if (href) {
    return (
      <div className={wrapperClasses}>
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          className="btn-click magnetic"
          data-strength={strength}
          data-strength-text={strengthText}
          aria-label={ariaLabel}
        >
          {innerContent}
        </a>
      </div>
    );
  }

  return (
    <div className={wrapperClasses}>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="btn-click magnetic"
        data-strength={strength}
        data-strength-text={strengthText}
        aria-label={ariaLabel}
        aria-pressed={ariaPressed}
      >
        {innerContent}
      </button>
    </div>
  );
}
