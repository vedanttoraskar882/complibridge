import { AlertTriangle, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROTOTYPE_URL } from '../data/content';

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <h1 className="hero-title hero-stagger-1">
            Check every pay period against your sponsorship records
          </h1>
          <div className="hero-stagger-2">
            <p className="hero-copy">
              CompliBridge AI helps UK employers check actual pay, hours, duties
              and work locations against each sponsored worker’s Certificate of
              Sponsorship (CoS) and the rules that apply to them. Use the
              payroll, rota and HR records your team already holds to spot
              discrepancies, track follow-up and keep evidence for compliance
              reviews.
            </p>
            <p className="hero-audience">
              Built for HR and operations teams at UK social care and
              hospitality employers, from independent care homes and hotels to
              multi-site groups.
            </p>
          </div>

          <div className="hero-stagger-3">
            <div className="hero-actions">
              <a href="#request-a-pilot" className="btn btn-primary">
                Request a Pilot
              </a>
              <a
                href={PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>View the Prototype</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="prototype-caption">
              Explore sample care and hospitality scenarios using simulated data.
            </p>
          </div>
        </div>

        <div className="hero-visual-stack hero-stagger-4">
          <div className="preview-backdrop-layer" aria-hidden="true" />
          <aside
            className="preview-card"
            aria-label="Illustrative product preview using sample data"
          >
            <div className="preview-header">
              <span className="preview-header-title">
                Pay-Period Check · Work Location Finding
              </span>
              <span className="preview-badge">Prototype · Sample data</span>
            </div>

            <div className="preview-body">
              <div className="preview-meta">
                <span>Worker: Sample Care Worker (SOC 6135)</span>
                <span>Pay period: March 2026</span>
              </div>

              <div className="preview-finding-title">
                <span className="preview-flag">
                  <AlertTriangle size={14} aria-hidden="true" />
                  Location mismatch
                </span>
                <h2 className="preview-finding-heading">
                  Rota site differs from CoS work location
                </h2>
              </div>

              <div className="preview-comparison">
                <div className="preview-value-box">
                  <span className="preview-value-label">Expected value</span>
                  <span className="preview-value-text">
                    Harbour View Care Home
                  </span>
                  <span className="preview-value-source">
                    Source: CoS record · Normal work location
                  </span>
                </div>

                <div className="preview-value-box observed">
                  <span className="preview-value-label">Observed value</span>
                  <span className="preview-value-text">
                    Bayfield Lodge (4 shifts)
                  </span>
                  <span className="preview-value-source">
                    Source: Rota export · Period 12
                  </span>
                </div>
              </div>

              <div className="preview-action-box">
                <div className="preview-action-inner">
                  <CheckCircle2
                    size={18}
                    className="preview-action-icon"
                    aria-hidden="true"
                  />
                  <div>
                    <strong>Staff review before action:</strong> Assigned to HR
                    Lead to verify whether the change is temporary or permanent,
                    record the decision, and follow the reporting workflow if
                    required.
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
