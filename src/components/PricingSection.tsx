import type { CSSProperties } from 'react';
import { PRICING_PLANS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function PricingSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section id="market-pricing" ref={ref} className="section section-pale">
      <div className="container">
        <div
          className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          <span className="section-eyebrow">Market Pricing</span>
          <h2 className="section-title">Planned launch pricing</h2>
          <p className="section-lead">
            Monthly subscriptions are priced per employer based on the number of
            sponsored workers managed.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan, index) => (
            <article
              key={plan.name}
              className={`pricing-card reveal ${isVisible ? 'reveal-visible' : ''}`}
              style={{ '--stagger': index + 1 } as CSSProperties}
            >
              <div>
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <div className="pricing-band">{plan.workerBand}</div>
                <p className="pricing-amount">
                  {plan.monthlyExclVat} <span>per month excl. VAT</span>
                </p>
                <ul className="pricing-details-list">
                  <li>{plan.monthlyInclVat}</li>
                  <li>{plan.annualEquivalentExclVat}</li>
                  {plan.extraNote ? (
                    <li>
                      <strong>{plan.extraNote}</strong>
                    </li>
                  ) : null}
                </ul>
              </div>

              <a href="#request-a-pilot" className="btn btn-primary btn-full">
                Request a Pilot
              </a>
            </article>
          ))}
        </div>

        <p
          className={`pricing-footnote reveal ${isVisible ? 'reveal-visible' : ''}`}
          style={{ '--stagger': 4 } as CSSProperties}
        >
          Billed monthly. Annual equivalents show 12 months at the monthly rate.
        </p>

        <div
          className={`pricing-included-box reveal ${isVisible ? 'reveal-visible' : ''}`}
          style={{ '--stagger': 5 } as CSSProperties}
        >
          <strong>Included in all plans:</strong> All plans include the core
          compliance engine, rule library, alerts, visa and right-to-work
          reminders, audit log, and Health Score.
        </div>

        <div className="pricing-extras-grid">
          <div
            className={`pricing-extra-card reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 6 } as CSSProperties}
          >
            <h3>One-off onboarding and data setup</h3>
            <p>
              £250 excl. VAT (£300 incl. VAT), charged when converting to a paid
              subscription. Includes CoS record import, export mapping, and the
              first compliance baseline.
            </p>
          </div>

          <div
            className={`pricing-extra-card reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 7 } as CSSProperties}
          >
            <h3>Optional payroll and rota connector</h3>
            <p>
              £39 per month excl. VAT (£46.80 incl. VAT), for supported systems
              as connectors become available. File uploads are included in the
              subscription.
            </p>
          </div>

          <div
            className={`pricing-extra-card reveal ${isVisible ? 'reveal-visible' : ''}`}
            style={{ '--stagger': 8 } as CSSProperties}
          >
            <h3>Trial and pilot</h3>
            <p>
              The commercial launch plan provides for a 30-day trial. The initial
              pilot is planned as a free replay of participating employers’
              historical data after security checks and data-sharing
              arrangements are in place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
