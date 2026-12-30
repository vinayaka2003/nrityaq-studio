import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { Reveal } from '../Motion/MotionPrimitives';
import './CtaBanner.css';

export default function CtaBanner({
  eyebrow = 'BEGIN YOUR JOURNEY',
  title = 'Ready to Move, Groove & Evolve',
  subtitle = 'Connect with our team to learn about upcoming batches, programme suitability, and studio visits.',
  primaryCta = { label: 'Enquire Now', to: '/contact' },
  secondaryCta = { label: 'View Programmes', to: '/facilities' },
  tone = 'lavender',
}) {
  const cleanTitle = title.endsWith('?') || title.endsWith('.') ? title.slice(0, -1) : title;
  const endPunctuation = title.endsWith('?') ? '?' : '.';

  return (
    <section className="section section--ivory nq-cta-section">
      <div className="container">
        <Reveal className="nq-cta-finale">
          <div className="nq-cta-finale__content">
            <span className="nq-cta-finale__eyebrow">{eyebrow}</span>
            <h2 className="nq-cta-finale__title">
              {cleanTitle}
              <span className="nq-cta-finale__accent">{endPunctuation}</span>
            </h2>
            <p className="nq-cta-finale__subtitle">{subtitle}</p>
          </div>

          <div className="nq-cta-finale__actions">
            <Link to={primaryCta.to} className="nq-cta-btn nq-cta-btn--primary">
              <span>{primaryCta.label}</span>
              <span className="nq-cta-btn__arrow-chip" aria-hidden="true">
                <Icon name="arrow_forward" size={16} className="nq-cta-btn__icon" />
              </span>
            </Link>
            {secondaryCta && (
              <Link to={secondaryCta.to} className="nq-cta-btn nq-cta-btn--secondary">
                <span>{secondaryCta.label}</span>
                <Icon name="arrow_forward" size={16} className="nq-cta-btn__icon" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
