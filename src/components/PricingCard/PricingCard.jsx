import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import Icon from '../Icon/Icon';
import { EDITORIAL_EASE } from '../Motion/MotionPrimitives';
import './PricingCard.css';

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

export default function PricingCard({
  name,
  badge,
  price,
  cadence,
  description,
  inclusions = [],
  featured = false,
  ctaLabel = 'ENQUIRE NOW',
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      className={`nq-pricing-card ${featured ? 'nq-pricing-card--featured' : ''}`}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 900,
              rotateX,
              rotateY,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
    >
      <div className="nq-pricing-card__top">
        <div className="nq-pricing-card__title-row">
          <h3 className="nq-pricing-card__name">{name}</h3>
          {badge && <span className="nq-pricing-card__badge">{badge}</span>}
        </div>
        <p className="nq-pricing-card__desc">{description}</p>
      </div>

      <div className="nq-pricing-card__rate-box">
        <span className="nq-pricing-card__price">{price}</span>
        {cadence && <span className="nq-pricing-card__cadence">{cadence}</span>}
      </div>

      <ul className="nq-pricing-card__list">
        {inclusions.map((item) => (
          <li key={item} className="nq-pricing-card__item">
            <span className="nq-pricing-card__check-wrap" aria-hidden="true">
              <Icon name="check" size={13} className="nq-pricing-card__check" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        className={`nq-pricing-card__btn ${
          featured ? 'nq-pricing-card__btn--featured' : ''
        }`}
      >
        <span>{ctaLabel}</span>
        <Icon name="arrow_forward" size={16} className="nq-pricing-card__btn-arrow" />
      </Link>
    </motion.article>
  );
}
