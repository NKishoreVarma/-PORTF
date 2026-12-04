import React from 'react';

export default function FloatingProjectPreview({ projects }) {
  return (
    <>
      <div className="floating-preview" aria-hidden="true">
        {projects.map((project) => (
          <div
            key={project.id}
            className="floating-preview-item"
            data-project={project.id}
            style={{
              backgroundImage: `url(${project.image})`,
              backgroundColor: project.bgColor,
            }}
          />
        ))}
      </div>
      <div className="floating-view-badge" aria-hidden="true">
        <span>View</span>
      </div>
    </>
  );
}
