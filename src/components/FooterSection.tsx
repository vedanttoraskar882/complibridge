import { type FormEvent, useState } from 'react';
import { NAV_LINKS, PROTOTYPE_URL } from '../data/content';
import {
  type PilotRequestFields,
  savePilotRequest,
  validatePilotFields,
} from '../utils/pilotStorage';
import { useReveal } from '../hooks/useReveal';

const CURRENT_YEAR = new Date().getFullYear();

const INITIAL_FIELDS: PilotRequestFields = {
  fullName: '',
  phoneNumber: '',
  emailAddress: '',
  organisationName: '',
};

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string };

export function FooterSection() {
  const [fields, setFields] = useState<PilotRequestFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<
    Partial<Record<keyof PilotRequestFields, string>>
  >({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const handleFieldChange = (
    field: keyof PilotRequestFields,
    value: string
  ) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validatePilotFields(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'idle' });
      return;
    }

    try {
      savePilotRequest(fields);
      setFields(INITIAL_FIELDS);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Thank you. Your pilot request has been recorded.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Your pilot request could not be recorded. Please try again.',
      });
    }
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div
          id="request-a-pilot"
          ref={ref}
          className={`pilot-card reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          <div className="pilot-grid">
            <div>
              <span className="section-eyebrow">Pilot Onboarding (Planned)</span>
              <h2 className="pilot-title">Request a Pilot</h2>
              <p className="pilot-helper">
                Request pilot access for your organisation. Please do not enter
                worker, payroll, or immigration records.
              </p>
              <p className="pilot-note">
                Pilot onboarding is planned for eligible UK employers once
                security checks and data-sharing arrangements are in place.
              </p>
            </div>

            <form className="pilot-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="pilot-full-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="pilot-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  className="form-input"
                  value={fields.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'pilot-full-name-error' : undefined
                  }
                />
                {errors.fullName ? (
                  <span id="pilot-full-name-error" className="form-error">
                    {errors.fullName}
                  </span>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="pilot-phone-number" className="form-label">
                  Phone Number
                </label>
                <input
                  id="pilot-phone-number"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="form-input"
                  value={fields.phoneNumber}
                  onChange={(e) =>
                    handleFieldChange('phoneNumber', e.target.value)
                  }
                  aria-invalid={Boolean(errors.phoneNumber)}
                  aria-describedby={
                    errors.phoneNumber ? 'pilot-phone-number-error' : undefined
                  }
                />
                {errors.phoneNumber ? (
                  <span id="pilot-phone-number-error" className="form-error">
                    {errors.phoneNumber}
                  </span>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="pilot-email-address" className="form-label">
                  Email Address
                </label>
                <input
                  id="pilot-email-address"
                  name="emailAddress"
                  type="email"
                  autoComplete="email"
                  required
                  className="form-input"
                  value={fields.emailAddress}
                  onChange={(e) =>
                    handleFieldChange('emailAddress', e.target.value)
                  }
                  aria-invalid={Boolean(errors.emailAddress)}
                  aria-describedby={
                    errors.emailAddress
                      ? 'pilot-email-address-error'
                      : undefined
                  }
                />
                {errors.emailAddress ? (
                  <span id="pilot-email-address-error" className="form-error">
                    {errors.emailAddress}
                  </span>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="pilot-organisation-name" className="form-label">
                  Organisation Name
                </label>
                <input
                  id="pilot-organisation-name"
                  name="organisationName"
                  type="text"
                  autoComplete="organization"
                  required
                  className="form-input"
                  value={fields.organisationName}
                  onChange={(e) =>
                    handleFieldChange('organisationName', e.target.value)
                  }
                  aria-invalid={Boolean(errors.organisationName)}
                  aria-describedby={
                    errors.organisationName
                      ? 'pilot-organisation-name-error'
                      : undefined
                  }
                />
                {errors.organisationName ? (
                  <span
                    id="pilot-organisation-name-error"
                    className="form-error"
                  >
                    {errors.organisationName}
                  </span>
                ) : null}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Send a Pilot Request
                </button>

                {status.type !== 'idle' ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`form-status ${status.type}`}
                  >
                    {status.message}
                  </div>
                ) : null}
              </div>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand">
            <h3>CompliBridge AI</h3>
            <p>Sponsor licence compliance software for UK employers.</p>
            <p>Bournemouth, United Kingdom</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#request-a-pilot">Request a Pilot</a>
            <a
              href={PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View the Prototype
            </a>
          </nav>
        </div>

        <p className="footer-copyright">
          © {CURRENT_YEAR} CompliBridge AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
