import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../components/Icon/Icon';
import { aboutData } from '../../data/about';
import { pricingData } from '../../data/pricing';
import CtaBanner from '../../components/CtaBanner/CtaBanner';
import { Reveal } from '../../components/Motion/MotionPrimitives';
import './About.css';

const ABOUT_TABS = [
  { id: 'story', label: 'Story' },
  { id: 'vision', label: 'Vision' },
  { id: 'mission', label: 'Mission' },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('story');
  const [openFaq, setOpenFaq] = useState(0);
  const { story, visionMission, philosophy } = aboutData;
  const { faqs } = pricingData;

  return (
    <div className="nq-about">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <Reveal className="page-header__inner">
            <span className="eyebrow">ABOUT NRITYAQ</span>
            <h1 className="page-header__title">
              WHO WE ARE<span className="page-header__dot">.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* 1. Interactive Story, Vision & Philosophy Showcase */}
      <section className="section section--ivory nq-about-story">
        <div className="container">
          <div className="nq-about-story__grid">
            <Reveal>
              <div className="nq-about-story__frame">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  className="nq-about-story__img"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="nq-about-story__copy">
              <div className="nq-about-tabs" role="tablist" aria-label="About NRITYAQ sections">
                {ABOUT_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`about-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`about-panel-${tab.id}`}
                      className={`nq-about-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutTabPill"
                          className="nq-about-tab__pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        />
                      )}
                      <span className="nq-about-tab__label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="nq-about-panel-wrap">
                <div
                  id="about-panel-story"
                  role="tabpanel"
                  aria-labelledby="about-tab-story"
                  className={`nq-about-panel ${activeTab === 'story' ? 'is-active' : ''}`}
                  aria-hidden={activeTab !== 'story'}
                >
                  <h2 className="nq-about-story__title">{story.title}</h2>
                  <div className="nq-about-story__paragraphs">
                    {story.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div
                  id="about-panel-vision"
                  role="tabpanel"
                  aria-labelledby="about-tab-vision"
                  className={`nq-about-panel ${activeTab === 'vision' ? 'is-active' : ''}`}
                  aria-hidden={activeTab !== 'vision'}
                >
                  <h2 className="nq-about-story__title">{visionMission.vision.title}</h2>
                  <div className="nq-about-story__paragraphs">
                    <p>{visionMission.vision.text}</p>
                  </div>
                </div>

                <div
                  id="about-panel-mission"
                  role="tabpanel"
                  aria-labelledby="about-tab-mission"
                  className={`nq-about-panel ${activeTab === 'mission' ? 'is-active' : ''}`}
                  aria-hidden={activeTab !== 'mission'}
                >
                  <h2 className="nq-about-story__title">{visionMission.mission.title}</h2>
                  <div className="nq-about-story__paragraphs">
                    <p>{visionMission.mission.text}</p>
                  </div>
                </div>
              </div>

              <div className="nq-pillars-inline">
                {philosophy.pillars.map((item) => (
                  <div key={item.label} className="nq-pillar-mini">
                    <span className="nq-pillar-mini__metric">
                      {item.metric}
                      {item.unit && (
                        <span
                          className={`nq-pillar-mini__unit ${
                            item.unit === '+' ? 'nq-pillar-mini__unit--plus' : ''
                          }`}
                        >
                          {item.unit === '+' ? '+' : ` ${item.unit}`}
                        </span>
                      )}
                    </span>
                    <span className="nq-pillar-mini__label">{item.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. FAQs */}
      <section className="section section--white nq-faq-section">
        <div className="container nq-faq__split">
          <Reveal className="nq-faq__intro">
            <h2 className="nq-faq__heading">
              FREQUENTLY ASKED QUESTIONS<span className="page-header__dot">.</span>
            </h2>
          </Reveal>

          <div className="nq-faq__list">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`nq-faq__item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="nq-faq__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="nq-faq__left">
                      <span className="nq-faq__num">0{idx + 1}</span>
                      <span className="nq-faq__q">{faq.question}</span>
                    </span>
                    <span className={`nq-faq__icon-wrap ${isOpen ? 'is-open' : ''}`}>
                      <Icon name="add" size={17} className="nq-faq__icon" />
                    </span>
                  </button>

                  <div className={`nq-faq__panel ${isOpen ? 'is-open' : ''}`}>
                    <div className="nq-faq__panel-inner">
                      <p className="nq-faq__answer">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="JOIN THE COMMUNITY"
        title="Ready to Move With Us."
        subtitle="Book a studio visit, meet our instructors, and discover the batch that fits your rhythm."
        primaryCta={{ label: 'Book a Trial', to: '/contact' }}
        secondaryCta={null}
      />
    </div>
  );
}
