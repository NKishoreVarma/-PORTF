import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';
import WireframeGlobe from '../components/WireframeGlobe';
import ExperienceTimeline from '../components/ExperienceTimeline';
import MagneticButton from '../components/MagneticButton';

export default function About() {
  const { about, profile, services, education, skills } = PORTFOLIO;

  return (
    <>
      <header className="section default-header">
        <div className="container medium">
          <span className="eyebrow">About</span>
          <h1>
            {about.aboutHeadlineLines.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </h1>
        </div>
      </header>

      <section className="section about-globe-divider">
        <div className="container medium">
          <div style={{ position: 'relative' }}>
            <div className="stripe" />
            <div className="about-globe-pos">
              <WireframeGlobe accent />
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-lightgray">
        <div className="container medium">
          <div className="home-intro-grid" style={{ alignItems: 'center' }}>
            <div>
              <p className="home-intro-lead" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 2rem)', marginBottom: '1.75rem' }}>
                {about.summary}
              </p>
              <p className="home-intro-summary" style={{ marginBottom: '1.25rem' }}>
                {about.aboutDetailParagraph}
              </p>
              <p className="home-intro-summary" style={{ opacity: 0.72, marginBottom: profile.resumeUrl ? '1.75rem' : 0 }}>
                Always building
                <span aria-hidden="true">
                  <span className="animate-dot">.</span>
                  <span className="animate-dot">.</span>
                  <span className="animate-dot">.</span>
                </span>
              </p>
              {profile.resumeUrl && (
                <MagneticButton
                  variant="normal"
                  darkFill
                  href={profile.resumeUrl}
                  external
                  ariaLabel="Download Resume PDF"
                >
                  Download Resume (PDF) ↗
                </MagneticButton>
              )}
            </div>

            <div className="about-portrait-frame">
              <img src={profile.heroImage} alt={profile.name} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container medium">
          <span className="eyebrow">Services / What I Build</span>
          <h2 style={{ marginBottom: '2.5rem' }}>Core Engineering Focus</h2>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.number} className="service-card reveal">
                <span className="service-card-num">{service.number}</span>
                <div className="stripe" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-lightgray">
        <div className="container medium">
          <span className="eyebrow">Experience</span>
          <h2 style={{ marginBottom: '2.5rem' }}>LeadXpo Employment Timeline</h2>
          <ExperienceTimeline />
        </div>
      </section>

      <section className="section">
        <div className="container medium">
          <div className="education-split" style={{ marginBottom: '3.5rem' }}>
            <div>
              <span className="eyebrow">Education</span>
              <h2>Academic Background</h2>
            </div>
            <div>
              {education.map((edu) => (
                <div key={edu.degree} className="education-card reveal">
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-school">{edu.institution}</p>
                  <p className="education-meta">
                    {edu.period} · {edu.status}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <span className="eyebrow">Technical Expertise</span>
          <div className="skills-grid">
            {skills.map((group) => (
              <div key={group.category} className="skill-group reveal">
                <h3 className="skill-group-title">{group.category}</h3>
                <ul className="skill-tags">
                  {group.items.map((item) => (
                    <li key={item} className="skill-tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
