import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';
import { useTransition } from '../context/TransitionContext';
import MagneticButton from '../components/MagneticButton';
import WireframeGlobe from '../components/WireframeGlobe';
import FloatingProjectPreview from '../components/FloatingProjectPreview';
import ExperienceTimeline from '../components/ExperienceTimeline';

export default function Home() {
  const { navigateTo } = useTransition();
  const { profile, about, skills, projects, services, education } = PORTFOLIO;
  const flagship = projects.find((p) => p.isFlagship);

  const handleProjectClick = (e, project) => {
    if (project.hasCaseStudy) {
      e.preventDefault();
      navigateTo(`/work/${project.slug}`, project.title);
    }
  };

  return (
    <>
      <FloatingProjectPreview projects={projects} />

      {/* 1. Hero Section */}
      <header className="home-header theme-dark">
        <div className="hero-scale">
          <div className="hero-portrait-stage" aria-hidden="true">
            <img
              src={profile.heroImage}
              alt=""
              className="hero-portrait-img"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="hero-bottom-scrim" aria-hidden="true" />

          <div className="hanger">
            <div className="hanger-text">
              <span>Based</span>
              <span>in</span>
              <span>{profile.locationShort}</span>
            </div>
            <WireframeGlobe />
          </div>

          <div className="container">
            <div className="hero-main-grid">
              <div className="hero-headline-col">
                <div className="hero-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2.5 2.5L11.5 11.5M11.5 11.5H4.5M11.5 11.5V4.5"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="hero-subtitle">{profile.subtitle}</p>
                <h1 className="hero-headline">{profile.headline}</h1>
              </div>
            </div>
          </div>

          <div className="big-name" aria-hidden="true">
            <div className="name-h1">
              <div className="name-wrap">
                <span className="big-name-text">{profile.name}</span>
                <span className="big-name-text big-name-spacer">—</span>
              </div>
              <div className="name-wrap">
                <span className="big-name-text">{profile.name}</span>
                <span className="big-name-text big-name-spacer">—</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. About Me */}
      <section className="section" id="about" aria-labelledby="home-about-heading">
        <div className="container medium">
          <span className="eyebrow reveal">01 · About Me</span>
          <div className="home-intro-grid">
            <h2 id="home-about-heading" className="home-intro-lead span-lines">
              {about.leadLines.map((line) => (
                <span key={line} className="span-line">
                  <span className="span-line-inner">{line}</span>
                </span>
              ))}
            </h2>

            <div className="home-intro-copy reveal">
              <p className="home-intro-summary">{about.summary}</p>
              <div className="btn-wrap-intro" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <MagneticButton variant="round" to="/about" pageName="About" strength={55} strengthText={25}>
                  About Me
                </MagneticButton>
                {profile.resumeUrl && (
                  <MagneticButton
                    variant="normal"
                    href={profile.resumeUrl}
                    external
                    ariaLabel="Download Resume PDF"
                  >
                    Resume (PDF) ↗
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technical Expertise */}
      <section className="section" id="skills" style={{ paddingTop: 0 }} aria-labelledby="skills-heading">
        <div className="container medium">
          <span className="eyebrow reveal">02 · Technical Expertise</span>
          <h2 id="skills-heading" className="reveal" style={{ marginBottom: '2rem' }}>
            Stack &amp; Engineering Depth
          </h2>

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

      {/* 4. Professional Experience */}
      <section className="section surface-lightgray" id="experience" aria-labelledby="experience-heading">
        <div className="container medium">
          <div className="section-header-split reveal">
            <div>
              <span className="eyebrow">03 · Professional Experience</span>
              <h2 id="experience-heading">Employment Timeline</h2>
            </div>
          </div>

          <ExperienceTimeline />
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section className="section" id="work" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-header-split reveal">
            <div>
              <span className="eyebrow">04 · Featured Projects</span>
              <h2 id="projects-heading">Case Studies &amp; Engineering Work</h2>
            </div>
          </div>

          {flagship && (
            <div className="flagship-spotlight reveal">
              <div className="flagship-spotlight-copy">
                <span className="flagship-badge">Flagship Case Study · {flagship.year}</span>
                <h3>{flagship.title} — {flagship.subtitle}</h3>
                <p>{flagship.description}</p>
                <div className="flagship-actions">
                  <MagneticButton
                    variant="normal"
                    darkFill
                    to={`/work/${flagship.slug}`}
                    pageName={flagship.title}
                  >
                    Read Case Study →
                  </MagneticButton>
                  <MagneticButton variant="normal" href={flagship.link} external>
                    GitHub Repo ↗
                  </MagneticButton>
                </div>
              </div>
              <a
                href={`/work/${flagship.slug}`}
                onClick={(e) => handleProjectClick(e, flagship)}
                className="flagship-spotlight-media"
                aria-label="Open FLOW flagship case study"
              >
                <img
                  src="/assets/flow-os-banner.png"
                  alt="FLOW OS — The AI Operating System for Modern Companies"
                  loading="lazy"
                />
              </a>
            </div>
          )}

          {/* Desktop Interactive Hover Rows */}
          <ul className="work-list-desktop">
            {projects.map((project) => (
              <li key={project.id} className="work-row-item reveal" data-project={project.id}>
                <a
                  href={project.hasCaseStudy ? `/work/${project.slug}` : project.link}
                  target={project.hasCaseStudy ? undefined : '_blank'}
                  rel={project.hasCaseStudy ? undefined : 'noopener noreferrer'}
                  onClick={(e) => handleProjectClick(e, project)}
                  className="work-row-link"
                >
                  <h3 className="work-row-title">{project.title}</h3>
                  <span className="work-row-category">
                    {project.categoryLabels}
                    {project.hasCaseStudy ? ' · Case Study' : ' · GitHub ↗'}
                  </span>
                  <span className="work-row-stack">{project.stack}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Tablet & Mobile Square Card Grid */}
          <div className="work-tiles-home">
            <ul className="work-tiles-grid">
              {projects.map((project) => (
                <li key={project.id} className="work-tile-card reveal">
                  <a
                    href={project.hasCaseStudy ? `/work/${project.slug}` : project.link}
                    target={project.hasCaseStudy ? undefined : '_blank'}
                    rel={project.hasCaseStudy ? undefined : 'noopener noreferrer'}
                    onClick={(e) => handleProjectClick(e, project)}
                  >
                    <div className="work-tile-media" style={{ backgroundColor: project.bgColor }}>
                      <div
                        className="work-tile-media-inner"
                        style={{ backgroundImage: `url(${project.image})` }}
                      />
                    </div>
                    <h3 className="work-tile-title">{project.title}</h3>
                    <div className="stripe" />
                    <div className="work-tile-meta">
                      <span>{project.categoryLabels}</span>
                      <span>{project.hasCaseStudy ? 'Case Study →' : `${project.year} ↗`}</span>
                    </div>
                    <p className="work-tile-desc">{project.shortDesc}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="center-cta-row reveal">
            <MagneticButton variant="normal" to="/work" pageName="Work">
              All Projects &amp; Case Studies <span className="count-nr">{projects.length}</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 6. Services / What I Build */}
      <section className="section surface-lightgray" id="services" aria-labelledby="services-heading">
        <div className="container medium">
          <div className="section-header-split reveal">
            <div>
              <span className="eyebrow">05 · Services / What I Build</span>
              <h2 id="services-heading">Engineering Capabilities</h2>
            </div>
          </div>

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

      {/* 7. Education */}
      <section className="section" id="education" aria-labelledby="education-heading">
        <div className="container medium">
          <div className="education-split">
            <div className="reveal">
              <span className="eyebrow">06 · Education</span>
              <h2 id="education-heading">Academic Foundation</h2>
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
        </div>
      </section>
    </>
  );
}
