import React, { useState } from 'react';
import { PORTFOLIO } from '../data/portfolioData';
import { useTransition } from '../context/TransitionContext';
import MagneticButton from '../components/MagneticButton';
import FloatingProjectPreview from '../components/FloatingProjectPreview';

export default function Work() {
  const { navigateTo } = useTransition();
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('columns');

  const filteredProjects = PORTFOLIO.projects.filter((project) => {
    if (filter === 'all') return true;
    return project.categories.includes(filter);
  });

  const getCount = (filterId) => {
    if (filterId === 'all') return PORTFOLIO.projects.length;
    return PORTFOLIO.projects.filter((p) => p.categories.includes(filterId)).length;
  };

  const handleProjectClick = (e, project) => {
    if (project.hasCaseStudy) {
      e.preventDefault();
      navigateTo(`/work/${project.slug}`, project.title);
    }
  };

  return (
    <>
      <FloatingProjectPreview projects={PORTFOLIO.projects} />

      <header className="section default-header">
        <div className="container medium">
          <span className="eyebrow">Selected Work &amp; Case Studies</span>
          <h1>Engineering intelligent systems &amp; software products</h1>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="work-filter-bar">
            <div className="work-filter-pills" role="group" aria-label="Filter projects by category">
              {PORTFOLIO.workFilters.map((item) => (
                <MagneticButton
                  key={item.id}
                  variant="normal"
                  active={filter === item.id}
                  ariaPressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                  {item.id !== 'all' && <span className="count-nr">{getCount(item.id)}</span>}
                </MagneticButton>
              ))}
            </div>

            <div className="work-view-toggles" role="group" aria-label="Switch layout view">
              <MagneticButton
                variant="normal"
                className="btn-icon"
                active={viewMode === 'rows'}
                ariaPressed={viewMode === 'rows'}
                ariaLabel="List view"
                onClick={() => setViewMode('rows')}
              >
                <svg width="18" height="16" viewBox="0 0 20 18" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h20v1.5H0zm0 5.5h20V7H0zm0 5.5h20v1.5H0zm0 5.5h20V18H0z" />
                </svg>
              </MagneticButton>

              <MagneticButton
                variant="normal"
                className="btn-icon"
                active={viewMode === 'columns'}
                ariaPressed={viewMode === 'columns'}
                ariaLabel="Grid view"
                onClick={() => setViewMode('columns')}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h8v8H0V0zm1.5 1.5v5h5v-5h-5zM12 0h8v8h-8V0zm1.5 1.5v5h5v-5h-5zM0 12h8v8H0v-8zm1.5 1.5v5h5v-5h-5zM12 12h8v8h-8v-8zm1.5 1.5v5h5v-5h-5z" />
                </svg>
              </MagneticButton>
            </div>
          </div>

          {viewMode === 'rows' ? (
            <div className="work-list-desktop">
              <div className="work-rows-table-head">
                <span className="eyebrow" style={{ marginBottom: 0 }}>Project</span>
                <span className="eyebrow" style={{ marginBottom: 0 }}>Focus</span>
                <span className="eyebrow" style={{ marginBottom: 0, textAlign: 'right' }}>Stack</span>
              </div>
              <ul>
                {filteredProjects.map((project) => (
                  <li key={project.id} className="work-row-item" data-project={project.id}>
                    <a
                      href={project.hasCaseStudy ? `/work/${project.slug}` : project.link}
                      target={project.hasCaseStudy ? undefined : '_blank'}
                      rel={project.hasCaseStudy ? undefined : 'noopener noreferrer'}
                      onClick={(e) => handleProjectClick(e, project)}
                      className="work-row-link"
                    >
                      <h2 className="work-row-title">{project.title}</h2>
                      <span className="work-row-category">
                        {project.categoryLabels}
                        {project.hasCaseStudy ? ' · Case Study' : ' · GitHub ↗'}
                      </span>
                      <span className="work-row-stack">{project.stack}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className={viewMode === 'columns' ? '' : 'work-tiles-home'}>
            <ul className="work-tiles-grid">
              {filteredProjects.map((project) => (
                <li key={project.id} className="work-tile-card">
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
                    <h2 className="work-tile-title">{project.title}</h2>
                    <div className="stripe" />
                    <div className="work-tile-meta">
                      <span>{project.categoryLabels}</span>
                      <span>{project.hasCaseStudy ? 'Case Study →' : `${project.year} ↗`}</span>
                    </div>
                    <p className="work-tile-desc">{project.description}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="center-cta-row">
            <MagneticButton
              variant="normal"
              darkFill
              href="https://github.com/NKishoreVarma?tab=repositories"
              external
            >
              GitHub Archive ↗
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
