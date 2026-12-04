import React from 'react';

export default function WireframeGlobe({ accent = false }) {
  return (
    <div className={`digital-ball ${accent ? 'is-accent' : ''}`} aria-hidden="true">
      <div className="digital-ball-glow" />
      <div className="globe">
        <div className="globe-wrap">
          <div className="circle" />
          <div className="circle" />
          <div className="circle" />
          <div className="circle-hor" />
          <div className="circle-hor-middle" />
        </div>
      </div>
    </div>
  );
}
