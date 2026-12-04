import React from 'react';
import { useParams } from 'react-router-dom';
import { PORTFOLIO } from '../data/portfolioData';
import MagneticButton from '../components/MagneticButton';
import { FormattedText } from '../components/FormattedText';
import {
  FlowPipelineVisual,
  MikeyMacVisual,
  DropValidationVisual,
  AscBenchmarkVisual,
} from '../components/CaseStudyVisuals';

export default function CaseStudy() {
  const { slug } = useParams();
  const caseStudies = PORTFOLIO.projects.filter((p) => p.hasCaseStudy);
  const currentIndex = caseStudies.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? caseStudies[currentIndex] : caseStudies[0];
  const nextProject = caseStudies[(Math.max(0, currentIndex) + 1) % caseStudies.length];

  const { caseStudy } = project;

  return (
    <>
      <header className="section default-header">
        <div className="container medium">
          <div className="case-back-row">
            <MagneticButton variant="link" to="/work" pageName="Work" strength={14} strengthText={6}>
              ← Back to Work
            </MagneticButton>
            {project.isFlagship && <span className="flagship-badge">Flagship Case Study</span>}
          </div>

          <h1 style={{ marginTop: '1.25rem', marginBottom: '0.9rem' }}>{project.title}</h1>
          <p className="case-subtitle">{project.subtitle}</p>

          <div className="case-meta-grid">
            <div>
              <span className="eyebrow">Category</span>
              <p>{project.categoryLabels}</p>
            </div>
            <div>
              <span className="eyebrow">Status</span>
              <p>{project.status}</p>
            </div>
            <div>
              <span className="eyebrow">Year</span>
              <p>{project.year}</p>
            </div>
            <div>
              <span className="eyebrow">Repository</span>
              <p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-inline-link"
                >
                  GitHub ↗
                </a>
              </p>
            </div>
          </div>

          <div className="case-hero-actions">
            <MagneticButton variant="normal" darkFill href={project.link} external>
              View on GitHub ↗
            </MagneticButton>
          </div>
        </div>
      </header>

      <section className="section surface-lightgray">
        <div className="container medium">
          <div className="case-narrative-grid">
            <article className="case-narrative-block">
              <span className="eyebrow">01 · Overview</span>
              <h2>Project Overview</h2>
              <p><FormattedText text={caseStudy.overview} /></p>
            </article>

            <article className="case-narrative-block">
              <span className="eyebrow">02 · Context</span>
              <h2>Problem Being Addressed</h2>
              <p><FormattedText text={caseStudy.problem} /></p>
            </article>

            <article className="case-narrative-block">
              <span className="eyebrow">03 · Methodology</span>
              <h2>Engineering Approach</h2>
              <p><FormattedText text={caseStudy.approach} /></p>
            </article>

            <article className="case-narrative-block">
              <span className="eyebrow">04 · System Design</span>
              <h2>Technical Architecture</h2>
              <p><FormattedText text={caseStudy.architectureSummary} /></p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container medium">
          {project.slug === 'flow' && (
            <FlowPipelineVisual
              stages={caseStudy.pipelineStages}
              screenshots={caseStudy.screenshots}
            />
          )}

          {project.slug === 'mikey' && (
            <MikeyMacVisual experience={caseStudy.mikeyExperience} />
          )}

          {project.slug === 'drop-chain' && (
            <DropValidationVisual
              stages={caseStudy.validationStages}
              verifiedFacts={caseStudy.verifiedFacts}
            />
          )}

          {project.slug === 'asc-007' && (
            <AscBenchmarkVisual benchmarks={caseStudy.benchmarks} />
          )}
        </div>
      </section>

      <section className="section surface-lightgray">
        <div className="container medium">
          <div className="case-details-columns">
            <div>
              <span className="eyebrow">05 · Engineering Decisions</span>
              <h2 style={{ marginBottom: '1.75rem' }}>Key Architectural Choices</h2>
              <div className="case-decision-list">
                {caseStudy.decisions.map((item) => (
                  <div key={item.title} className="case-decision-item">
                    <h3><FormattedText text={item.title} /></h3>
                    <p><FormattedText text={item.detail} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">06 · Challenges &amp; Trade-offs</span>
              <h2 style={{ marginBottom: '1.75rem' }}>Constraints &amp; Scope</h2>
              <div className="case-decision-list">
                {caseStudy.tradeoffs.map((item) => (
                  <div key={item.title} className="case-decision-item">
                    <h3><FormattedText text={item.title} /></h3>
                    <p><FormattedText text={item.detail} /></p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="case-tech-footer">
            <span className="eyebrow">07 · Technologies Used</span>
            <ul className="skill-tags">
              {caseStudy.technologies.map((tech) => (
                <li key={tech} className="skill-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container medium">
          <div className="case-next-bar">
            <div>
              <span className="eyebrow">Next Case Study</span>
              <h2>{nextProject.title}</h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.35rem' }}>
                {nextProject.shortDesc}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <MagneticButton
                variant="normal"
                to={`/work/${nextProject.slug}`}
                pageName={nextProject.title}
              >
                Read {nextProject.title}
              </MagneticButton>
              <MagneticButton variant="normal" href={project.link} external>
                Source on GitHub ↗
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
