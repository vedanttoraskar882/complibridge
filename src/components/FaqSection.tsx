import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useReveal<HTMLElement>();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" ref={ref} className="section">
      <div className="container faq-layout">
        <div
          className={`faq-aside reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          <span className="section-eyebrow">FAQ</span>
          <h2 className="section-title">Frequently asked questions</h2>
          <p className="section-lead" style={{ marginBottom: '22px' }}>
            Answers on scope, payroll exports, right-to-work records, and
            planned pilot onboarding.
          </p>
          <a href="#request-a-pilot" className="btn btn-secondary">
            Request a Pilot
          </a>
        </div>

        <div
          className={`faq-list reveal ${isVisible ? 'reveal-visible' : ''}`}
        >
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={item.question} className="faq-item" data-open={isOpen}>
                <button
                  id={buttonId}
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? 'open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`faq-answer-wrap ${isOpen ? 'open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
