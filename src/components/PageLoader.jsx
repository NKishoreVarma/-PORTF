import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export default function PageLoader() {
  return (
    <div className="loading-container" aria-hidden="true">
      <div className="loading-screen">
        <div className="loading-words">
          {PORTFOLIO.greetings.map((item) => (
            <div
              key={item.text}
              className="loading-word"
              data-greeting="true"
              lang={item.lang}
            >
              <span className="dot" />
              <span>{item.text}</span>
            </div>
          ))}
          {['Home', 'Work', 'About', 'Contact'].map((page) => (
            <div key={page} className="loading-word">
              <span className="dot" />
              <span>{page}</span>
            </div>
          ))}
          <div className="loading-word" data-dynamic="true">
            <span className="dot" />
            <span className="loading-word-label">Case Study</span>
          </div>
        </div>
      </div>
    </div>
  );
}
