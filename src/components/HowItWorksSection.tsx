import type { CSSProperties } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function HowItWorksSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section id="how-it-works" ref={ref} className="section">
      <div className="container">
        <div
          className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          <span className="section-eyebrow">How It Works</span>
          <h2 className="section-title">
            From payroll export to a clear action list
          </h2>
        </div>

        <ol className="timeline-list">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className={`step-card reveal ${isVisible ? 'reveal-visible' : ''}`}
              style={{ '--stagger': index + 1 } as CSSProperties}
            >
              <span className="step-index" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </li>
          ))}
        </ol>

        <div
          className={`example-callout reveal ${isVisible ? 'reveal-visible' : ''}`}
          style={{ '--stagger': 6 } as CSSProperties}
        >
          <span className="example-callout-label">Example workflow</span>
          <p>
            If a rota lists a work location that differs from the one recorded on
            a worker’s CoS, CompliBridge AI flags it for review. HR checks the
            circumstances, records the decision and follows the relevant reporting
            workflow if required.
          </p>
        </div>
      </div>
    </section>
  );
}
