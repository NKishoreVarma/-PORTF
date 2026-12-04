import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export default function ExperienceTimeline() {
  const { experienceCompany } = PORTFOLIO;

  return (
    <div className="timeline-company-card reveal">
      <div className="timeline-company-header">
        <div>
          <span className="experience-company">{experienceCompany.location}</span>
          <h3 className="timeline-company-name">{experienceCompany.company}</h3>
        </div>
        <span className="timeline-total-period">{experienceCompany.totalPeriod}</span>
      </div>

      <ol className="timeline-track">
        {experienceCompany.roles.map((item) => (
          <li key={item.id} className="timeline-node">
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-dot" />
            </div>

            <div className="timeline-node-grid">
              <div>
                <span className="timeline-step-badge">{item.step}</span>
                <h4 className="experience-role">{item.role}</h4>
                <p className="experience-period">{item.period}</p>
                <p className="timeline-scope">{item.scope}</p>
              </div>

              <div>
                <p className="experience-summary">{item.summary}</p>
                <ul className="experience-highlights">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
