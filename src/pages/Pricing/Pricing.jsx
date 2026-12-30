import { useState } from 'react';
import Icon from '../../components/Icon/Icon';
import { pricingData } from '../../data/pricing';
import PricingCard from '../../components/PricingCard/PricingCard';
import { Reveal, StaggerGroup, StaggerItem } from '../../components/Motion/MotionPrimitives';
import './Pricing.css';

export default function Pricing() {
  const [openItem, setOpenItem] = useState(0);
  const { packages, guidelines } = pricingData;

  return (
    <div className="nq-pricing-page">
      <section className="nq-pricing-section section--ivory">
        <div className="container">
          <Reveal className="nq-pricing-head">
            <span className="eyebrow">YOUR MEMBERSHIP</span>
            <h1 className="nq-pricing-head__title">
              FIND YOUR FIT<span className="nq-pricing-head__dot">.</span>
            </h1>
          </Reveal>

          <StaggerGroup className="nq-pricing-grid">
            {packages.slice(0, 4).map((pkg) => (
              <StaggerItem key={pkg.id} className="nq-pricing-grid__item">
                <PricingCard {...pkg} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section section--blush nq-guidelines">
        <div className="container nq-guidelines__split">
          <Reveal className="nq-guidelines__head">
            <span className="eyebrow">{guidelines.eyebrow}</span>
            <h2 className="nq-guidelines__title">
              {guidelines.title}
              <span className="nq-pricing-head__dot">.</span>
            </h2>
            <p className="nq-guidelines__sub">
              Clear, flexible membership terms designed to support your training schedule.
            </p>
          </Reveal>

          <div className="nq-terms-list">
            {guidelines.items.map((item, idx) => {
              const isOpen = openItem === idx;
              return (
                <div
                  key={item.title}
                  className={`nq-terms-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="nq-terms-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenItem(isOpen ? -1 : idx)}
                  >
                    <span className="nq-terms-left">
                      <span className="nq-terms-num">0{idx + 1}</span>
                      <span className="nq-terms-label">{item.title}</span>
                    </span>
                    <span className={`nq-terms-icon-wrap ${isOpen ? 'is-open' : ''}`}>
                      <Icon
                        name={isOpen ? 'remove' : 'add'}
                        size={18}
                        className="nq-terms-chevron"
                      />
                    </span>
                  </button>

                  <div className={`nq-terms-panel ${isOpen ? 'is-open' : ''}`}>
                    <div className="nq-terms-panel__inner">
                      <p className="nq-terms-answer">{item.details}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
