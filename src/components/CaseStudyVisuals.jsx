import React, { useState } from 'react';
import { FormattedText } from './FormattedText';

export function FlowPipelineVisual({ stages, screenshots }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = stages[activeIdx];

  return (
    <div className="case-visual-shell">
      <div className="case-visual-head">
        <span className="eyebrow" style={{ marginBottom: 0 }}>
          Interactive Architecture Pipeline
        </span>
        <span className="case-visual-hint">Select any stage to inspect data flow</span>
      </div>

      <div className="flow-pipeline-rail" role="tablist" aria-label="FLOW pipeline stages">
        {stages.map((stage, idx) => (
          <React.Fragment key={stage.id}>
            <button
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              className={`flow-stage-pill ${activeIdx === idx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="flow-stage-num">0{idx + 1}</span>
              <span>{stage.label}</span>
            </button>
            {idx < stages.length - 1 && (
              <span className="flow-stage-arrow" aria-hidden="true">
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="flow-stage-detail" role="tabpanel">
        <span className="flow-stage-detail-tag">
          Stage 0{activeIdx + 1} · {activeStage.label}
        </span>
        <p>{activeStage.detail}</p>
      </div>

      {screenshots && screenshots.length > 0 && (
        <div className="case-screenshots-grid">
          {screenshots.map((shot) => (
            <figure key={shot.src} className="case-screenshot-card">
              <img src={shot.src} alt={shot.caption} loading="lazy" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

export function MikeyMacVisual({ experience }) {
  const [modeIndex, setModeIndex] = useState(0);
  const activeMode = experience.modes[modeIndex];

  return (
    <div className="case-visual-shell">
      <div className="case-visual-head">
        <span className="eyebrow" style={{ marginBottom: 0 }}>
          macOS Assistant Experience · Dual Provider Runtime
        </span>
        <div className="mikey-mode-toggle" role="group" aria-label="Select Mikey runtime mode">
          {experience.modes.map((m, idx) => (
            <button
              key={m.mode}
              type="button"
              aria-pressed={modeIndex === idx}
              className={`mikey-mode-btn ${modeIndex === idx ? 'is-active' : ''}`}
              onClick={() => setModeIndex(idx)}
            >
              {idx === 0 ? 'Local-First (Ollama)' : 'Cloud-Hybrid (Worker)'}
            </button>
          ))}
        </div>
      </div>

      <div className="mikey-mac-window">
        <div className="mikey-menubar">
          <div className="mikey-menubar-left">
            <span className="mikey-dot-red" />
            <span className="mikey-dot-yellow" />
            <span className="mikey-dot-green" />
            <span className="mikey-menubar-title">LSUIElement Menu Bar · Mikey Companion</span>
          </div>
          <span className="mikey-hotkey-chip">{experience.hotkey}</span>
        </div>

        <div className="mikey-stage-grid">
          <div className="mikey-step-box">
            <span className="eyebrow">01 · Input Capture</span>
            <p className="mikey-step-title">Listen-Only CGEvent + ScreenCaptureKit</p>
            <p className="mikey-step-desc">
              Passive push-to-talk captures AVAudioEngine speech and active display context without stealing window focus.
            </p>
          </div>

          <div className="mikey-step-box is-accent">
            <span className="eyebrow">02 · {activeMode.mode}</span>
            <ul className="mikey-provider-list">
              <li>
                <strong>LLM:</strong> {activeMode.llm}
              </li>
              <li>
                <strong>STT:</strong> {activeMode.stt}
              </li>
              <li>
                <strong>TTS:</strong> {activeMode.tts}
              </li>
            </ul>
          </div>

          <div className="mikey-step-box">
            <span className="eyebrow">03 · NSPanel Overlay</span>
            <p className="mikey-step-title">{experience.pointerSyntax}</p>
            <p className="mikey-step-desc">
              Streams Markdown inside a transparent floating bubble and animates bezier pointers across connected monitors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DropValidationVisual({ stages, verifiedFacts }) {
  const [selected, setSelected] = useState(0);
  const current = stages[selected];

  return (
    <div className="case-visual-shell">
      <div className="case-visual-head">
        <span className="eyebrow" style={{ marginBottom: 0 }}>
          Smart Account Transaction Validation Flow
        </span>
        <span className="case-visual-hint">AI proposes · Contracts decide · Simulation verifies</span>
      </div>

      <div className="drop-flow-grid" role="tablist" aria-label="DROP CHAIN validation stages">
        {stages.map((stage, idx) => (
          <button
            key={stage.step}
            type="button"
            role="tab"
            aria-selected={selected === idx}
            className={`drop-stage-card ${selected === idx ? 'is-active' : ''}`}
            onClick={() => setSelected(idx)}
          >
            <span className="drop-stage-step">{stage.step}</span>
            <strong className="drop-stage-title">{stage.title}</strong>
            <span className="drop-stage-actor">{stage.actor}</span>
          </button>
        ))}
      </div>

      <div className="flow-stage-detail" role="tabpanel">
        <span className="flow-stage-detail-tag">
          Stage {current.step} · {current.title} ({current.actor})
        </span>
        <p>{current.detail}</p>
      </div>

      {verifiedFacts && verifiedFacts.length > 0 && (
        <ul className="verified-facts-list">
          {verifiedFacts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AscBenchmarkVisual({ benchmarks }) {
  return (
    <div className="case-visual-shell">
      <div className="case-visual-head">
        <span className="eyebrow" style={{ marginBottom: 0 }}>
          Dense vs. Activation-Gated Sparse Inference (Verified Results)
        </span>
        <span className="case-visual-hint"><FormattedText text={benchmarks.datasetNote} /></span>
      </div>

      <div className="asc-compare-cards">
        <div className="asc-compare-card">
          <span className="eyebrow">Dense Baseline</span>
          <h4>100.00% Active</h4>
          <p>
            Full dense matrix multiplies across 784→1024→1024→10 (<code className="inline-code">0.1012 ms</code> p50,{' '}
            <code className="inline-code">96.68%</code> accuracy).
          </p>
        </div>

        <div className="asc-compare-card">
          <span className="eyebrow">Static 90% CSR Pruning</span>
          <h4>0.46× Slower</h4>
          <p>
            CSR pointer indirection slows single-thread CPU latency to <code className="inline-code">0.2187 ms</code> p50 while
            dropping accuracy to <code className="inline-code">92.19%</code>.
          </p>
        </div>

        <div className="asc-compare-card is-highlight">
          <span className="eyebrow">ASC-007 Hidden-Layer Gating</span>
          <h4>1.43× Speedup · 5.38% Active</h4>
          <p>
            Contiguous active-row slicing achieves <code className="inline-code">0.0710 ms</code> p50 (
            <code className="inline-code">1.53×</code> in run <code className="inline-code">20261125</code>) while retaining{' '}
            <code className="inline-code">96.10%</code> accuracy.
          </p>
        </div>
      </div>

      <div className="asc-table-wrap">
        <table className="asc-table">
          <caption>
            Verified 3-seed mean CPU inference benchmarks (<code className="inline-code">THREADS=1</code>, Apple M3)
          </caption>
          <thead>
            <tr>
              <th scope="col">Method</th>
              <th scope="col">Active</th>
              <th scope="col">Accuracy</th>
              <th scope="col">p50 Latency</th>
              <th scope="col">p95 Latency</th>
              <th scope="col">Speedup</th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.rows.map((row) => (
              <tr key={row.key} className={row.highlight ? 'is-highlight' : ''}>
                <td>{row.method}</td>
                <td>{row.active}</td>
                <td>{row.accuracy}</td>
                <td>{row.p50}</td>
                <td>{row.p95}</td>
                <td>
                  <strong>{row.speedup}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="asc-footnote"><FormattedText text={benchmarks.secondaryNote} /></p>
    </div>
  );
}
