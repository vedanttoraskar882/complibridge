import type { CSSProperties } from 'react';
import { FOUNDERS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const TARGET_SECTORS = [
  'Care homes',
  'Domiciliary care agencies',
  'Supported living providers',
  'Hotels',
  'Restaurant groups',
  'Contract caterers',
];

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section ${isVisible ? 'is-in-view' : ''}`}
    >
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            Built for the teams that manage sponsorship day to day
          </h2>
        </div>

        <div className="about-split">
          <div
            className={`about-lead-card reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 1 } as CSSProperties}
          >
            <p>
              Changes to work sites, shifts, hours, and pay can happen between
              reviews. CompliBridge AI brings those changes into a workflow
              alongside sponsorship records, reporting actions, and right-to-work
              reminders. Each finding shows the underlying record and rule
              version so the employer can review what happened and record its
              response.
            </p>
          </div>

          <div
            className={`about-market-panel reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 2 } as CSSProperties}
          >
            <p>
              CompliBridge AI is based in Bournemouth. Its first markets are UK
              care homes, domiciliary care agencies, supported living providers,
              hotels, restaurant groups, and contract caterers.
            </p>
            <ul className="sector-tags" aria-label="Initial target markets">
              {TARGET_SECTORS.map((sector) => (
                <li key={sector} className="sector-tag">
                  {sector}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3
          className={`founders-heading reveal ${isVisible ? 'reveal-visible' : ''}`}
          style={{ '--stagger': 2 } as CSSProperties}
        >
          Founding team
        </h3>
        <div className="founders-grid">
          {FOUNDERS.map((founder, index) => (
            <article
              key={founder.name}
              className={`founder-card reveal ${isVisible ? 'reveal-visible' : ''}`}
              style={{ '--stagger': index + 3 } as CSSProperties}
            >
              <h4 className="founder-name">{founder.name}</h4>
              <p className="founder-role">{founder.role}</p>
              <p className="founder-bio">{founder.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
