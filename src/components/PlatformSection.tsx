import type { CSSProperties } from 'react';
import {
  BellRing,
  CalendarClock,
  FileCheck2,
  GitCompareArrows,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PLATFORM_MODULES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

const MODULE_ICONS = [
  Users,
  FileCheck2,
  Scale,
  GitCompareArrows,
  BellRing,
  CalendarClock,
  ShieldCheck,
];

function getBentoClass(number: number): string {
  if (number === 1 || number === 4) return 'bento-span-3 bento-featured';
  if (number === 7) return 'bento-span-6';
  if (number === 5 || number === 6) return 'bento-span-3';
  return '';
}

export function PlatformSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section id="platform" ref={ref} className="section section-pale">
      <div className="container">
        <div
          className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          <span className="section-eyebrow">Platform</span>
          <h2 className="section-title">
            See what was checked, what needs action and why
          </h2>
          <p className="section-lead">
            The seven core modules bring sponsorship records, pay-period data,
            rule checks, and evidence into one structured workflow.
          </p>
        </div>

        <div className="bento-grid">
          {PLATFORM_MODULES.map((mod, index) => {
            const Icon = MODULE_ICONS[index] ?? ShieldCheck;
            const spanClass = getBentoClass(mod.number);

            return (
              <article
                key={mod.number}
                className={`bento-card ${spanClass} reveal ${isVisible ? 'reveal-visible' : ''}`}
                style={{ '--stagger': index + 1 } as CSSProperties}
              >
                <div className="module-header-row">
                  <span className="module-number">Module {mod.number}</span>
                  <span className="module-icon-wrap" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="module-title">{mod.title}</h3>
                <p className="module-desc">{mod.description}</p>
              </article>
            );
          })}
        </div>

        <div className="platform-notes">
          <div
            className={`note-box reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 8 } as CSSProperties}
          >
            <h3>How AI is used</h3>
            <p>
              AI suggests field mappings. The production plan also uses a
              language model to draft proposed rule updates from published Home
              Office material for regulated adviser review. Fixed, explainable
              rules produce findings, and employer staff review them before
              acting.
            </p>
          </div>

          <div
            className={`note-box roadmap reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 9 } as CSSProperties}
          >
            <h3>Planned roadmap items</h3>
            <p>
              Direct payroll and rota connectors, full occupation-code going
              rates, transitional hourly floors, and predictive risk ranking are
              planned roadmap items, separate from the simulated workflows
              demonstrated in the prototype.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
