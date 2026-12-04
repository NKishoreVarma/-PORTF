import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Footer({ fromLightGray = false }) {
  return (
    <>
      <div className="footer-rounded-div" aria-hidden="true">
        <div className="footer-rounded-wrap">
          <div className={`footer-rounded-curve ${fromLightGray ? 'from-lightgray' : ''}`} />
        </div>
      </div>

      <div className="footer-spacer" aria-hidden="true" />

      <div className="footer-wrap theme-dark">
        <footer className="footer-section">
          <div className="container medium">
            <div className="footer-top">
              <h2 className="footer-heading">
                <span className="footer-heading-line">
                  <span className="profile-avatar">
                    <img src={PORTFOLIO.profile.avatarImage} alt="" />
                  </span>
                  <span>Let&apos;s build</span>
                </span>
                <span>something together</span>
              </h2>

              <svg
                width="20"
                height="20"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="footer-divider-row">
              <div className="stripe" />
              <div className="footer-cta-pos">
                <MagneticButton
                  variant="round"
                  themeDark
                  to="/contact"
                  pageName="Contact"
                  strength={65}
                  strengthText={35}
                >
                  Get in touch
                </MagneticButton>
              </div>
            </div>

            <div className="footer-actions">
              {PORTFOLIO.profile.email && (
                <MagneticButton
                  variant="normal"
                  themeDark
                  href={`mailto:${PORTFOLIO.profile.email}`}
                >
                  {PORTFOLIO.profile.email}
                </MagneticButton>
              )}
              <MagneticButton
                variant="normal"
                themeDark
                href={PORTFOLIO.socials[1].href}
                external
              >
                LinkedIn Profile
              </MagneticButton>
              <MagneticButton
                variant="normal"
                themeDark
                href={PORTFOLIO.socials[0].href}
                external
              >
                GitHub · NKishoreVarma
              </MagneticButton>
              {PORTFOLIO.profile.resumeUrl && (
                <MagneticButton
                  variant="normal"
                  themeDark
                  href={PORTFOLIO.profile.resumeUrl}
                  external
                >
                  Resume (PDF) ↗
                </MagneticButton>
              )}
            </div>

            <div className="bottom-footer">
              <div className="bottom-footer-meta">
                <div>
                  <h5>Version</h5>
                  <p>{PORTFOLIO.profile.edition}</p>
                </div>
                <div>
                  <h5>Local Time</h5>
                  <p>
                    <span id="local-time-span">--:-- {PORTFOLIO.profile.timeZoneLabel}</span>
                  </p>
                </div>
                <div>
                  <h5>Domain</h5>
                  <p>
                    <a
                      href={PORTFOLIO.profile.domain}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {PORTFOLIO.profile.domainLabel}
                    </a>
                  </p>
                </div>
              </div>

              <div className="bottom-footer-socials">
                <h5>Socials</h5>
                <ul>
                  {PORTFOLIO.socials.map((social) => (
                    <li key={social.label}>
                      <MagneticButton
                        variant="link-external"
                        themeDark
                        href={social.href}
                        external
                        strength={16}
                        strengthText={8}
                      >
                        {social.label}
                      </MagneticButton>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
