import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Icon from '../../components/Icon/Icon';
import { homeData } from '../../data/home';
import { siteConfig } from '../../data/siteConfig';
import ImageCard from '../../components/ImageCard/ImageCard';
import CtaBanner from '../../components/CtaBanner/CtaBanner';
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../../components/Motion/MotionPrimitives';
import './Home.css';

export default function Home() {
  const { hero, intro, whyChoose, testimonials, ctaBanner } = homeData;
  const [activeReview, setActiveReview] = useState(0);
  const [introExpanded, setIntroExpanded] = useState(false);
  const reviewViewportRef = useRef(null);
  const [reviewPaused, setReviewPaused] = useState(false);

  const { scrollXProgress } = useScroll({ container: reviewViewportRef });
  const thumbX = useTransform(scrollXProgress, [0, 1], ['0%', '233.333%']);

  const heroRef = useRef(null);
  const videoARef = useRef(null);
  const videoBRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const videos = [videoARef.current, videoBRef.current];
    if (!heroEl || !videos[0] || !videos[1]) return;

    const FADE_WINDOW = 1.8;
    let activeIdx = 0;
    let fading = false;
    let rafId = null;
    let isVisible = true;

    const setLayerStyles = (active, standby, activeOp, standbyOp, activeZ, standbyZ) => {
      active.style.opacity = String(activeOp);
      active.style.zIndex = String(activeZ);
      standby.style.opacity = String(standbyOp);
      standby.style.zIndex = String(standbyZ);
    };

    setLayerStyles(videos[0], videos[1], 1, 0, 2, 0);

    const startInitial = () => {
      videos[0].currentTime = 0;
      if (isVisible) videos[0].play().catch(() => { });
    };

    if (videos[0].readyState >= 2) {
      startInitial();
    } else {
      videos[0].addEventListener('canplay', startInitial, { once: true });
    }

    const tick = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const curr = videos[activeIdx];
      const nextIdx = activeIdx === 0 ? 1 : 0;
      const next = videos[nextIdx];

      if (curr && next && curr.duration && !Number.isNaN(curr.duration)) {
        const remaining = curr.duration - curr.currentTime;

        if (!fading && !curr.seeking && remaining <= FADE_WINDOW && remaining > 0.08) {
          fading = true;
          next.currentTime = 0;
          next.play().catch(() => { });
        }

        if (fading) {
          const raw = Math.min(1, Math.max(0, 1 - (remaining - 0.08) / (FADE_WINDOW - 0.08)));
          const eased = 0.5 - 0.5 * Math.cos(Math.PI * raw);
          setLayerStyles(curr, next, 1, eased, 1, 2);

          if (raw >= 1 || curr.ended) {
            curr.pause();
            curr.currentTime = 0;
            setLayerStyles(next, curr, 1, 0, 2, 0);
            activeIdx = nextIdx;
            fading = false;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          videos[activeIdx]?.play().catch(() => { });
          if (fading) videos[activeIdx === 0 ? 1 : 0]?.play().catch(() => { });
          if (rafId === null) rafId = window.requestAnimationFrame(tick);
        } else {
          videos[0]?.pause();
          videos[1]?.pause();
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      videos[0]?.removeEventListener('canplay', startInitial);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const totalReviews = testimonials.items.length;

  useEffect(() => {
    const viewport = reviewViewportRef.current;
    if (!viewport || reviewPaused || totalReviews <= 1) return undefined;

    const timer = window.setInterval(() => {
      const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
      if (viewport.scrollLeft >= maxScrollLeft - 8) {
        viewport.scrollTo({ left: 0, behavior: 'smooth' });
        setActiveReview(0);
        return;
      }

      const slides = viewport.querySelectorAll('.nq-testimonials__slide');
      const nextSlide = Array.from(slides).find((el) => el.offsetLeft > viewport.scrollLeft + 12);
      if (nextSlide) {
        viewport.scrollTo({ left: nextSlide.offsetLeft, behavior: 'smooth' });
      }
    }, 2800);

    return () => window.clearInterval(timer);
  }, [reviewPaused, totalReviews]);

  const handleReviewScroll = () => {
    const viewport = reviewViewportRef.current;
    if (!viewport) return;

    const slides = viewport.querySelectorAll('.nq-testimonials__slide');
    const scrollLeft = viewport.scrollLeft + 40;
    let closest = 0;
    let minDiff = Infinity;
    slides.forEach((el, idx) => {
      const diff = Math.abs(el.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    if (closest !== activeReview) {
      setActiveReview(closest);
    }
  };

  return (
    <div className="nq-home">
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="nq-hero">
        <div className="nq-hero__bg" aria-hidden="true">
          <video
            ref={videoARef}
            className="nq-hero__video"
            src="/videos/hero.mp4"
            preload="auto"
            muted
            playsInline
          />
          <video
            ref={videoBRef}
            className="nq-hero__video"
            src="/videos/hero.mp4"
            preload="auto"
            muted
            playsInline
          />
        </div>

        <div className="container nq-hero__center">
          <motion.h1
            className="nq-hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
          >
            {hero.titleLine1}
            <br />
            <span className="nq-hero__accent">{hero.titleAccent}</span>
          </motion.h1>

          <motion.div
            className="nq-hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
          >
            <Link to={hero.primaryCta.to} className="nq-hero__cta">
              {hero.primaryCta.label}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="section section--lavender nq-intro-section">
        <div className="container nq-intro__grid">
          <Reveal className="nq-intro__media">
            <ImageCard
              src={intro.image}
              alt={intro.imageAlt}
              aspect="4 / 3"
              radius="lg"
            />
          </Reveal>

          <Reveal delay={0.1} className="nq-intro__copy">
            <span className="eyebrow">{intro.eyebrow}</span>
            <h2 className="nq-intro__title">{intro.title}</h2>
            <div className="nq-intro__paragraphs">
              {intro.paragraphs.slice(0, 2).map((text) => (
                <p key={text}>{text}</p>
              ))}
              {intro.paragraphs.length > 2 && (
                <div className={`nq-intro__extra ${introExpanded ? 'is-open' : ''}`}>
                  <div className="nq-intro__extra-inner">
                    {intro.paragraphs.slice(2).map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="nq-intro__actions">
              {intro.paragraphs.length > 2 && (
                <button
                  type="button"
                  className="nq-intro__toggle"
                  aria-expanded={introExpanded}
                  onClick={() => setIntroExpanded((prev) => !prev)}
                >
                  <span>{introExpanded ? 'READ LESS' : 'READ MORE'}</span>
                  <Icon
                    name="keyboard_arrow_down"
                    size={18}
                    className={`nq-intro__toggle-icon ${introExpanded ? 'is-open' : ''}`}
                  />
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHY CHOOSE NRITYAQ (High-Contrast Dark Editorial Band) */}
      <section className="section nq-why-dark">
        <div className="container nq-why__grid">
          <Reveal className="nq-why__intro">
            <span className="nq-why-dark__eyebrow">{whyChoose.eyebrow}</span>
            <h2 className="nq-why-dark__title">{whyChoose.title}</h2>
            <p className="nq-why-dark__subtitle">{whyChoose.subtitle}</p>
            <div className="nq-why__cta">
              <Link to={whyChoose.cta.to} className="nq-btn-light-rect">
                {whyChoose.cta.label}
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="nq-why__list">
            {whyChoose.pillars.map((pillar) => (
              <StaggerItem key={pillar.number} className="nq-why__item nq-why__item--dark">
                <span className="nq-why__num">{pillar.number}</span>
                <div>
                  <h3 className="nq-why__item-title nq-why__item-title--dark">{pillar.title}</h3>
                  <p className="nq-why__item-desc nq-why__item-desc--dark">{pillar.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. TESTIMONIALS (MEMBER EXPERIENCES — 10-Card Scrollable Row) */}
      <section className="section nq-testimonials">
        <div className="container">
          <Reveal className="nq-testimonials__head">
            <div>
              <span className="eyebrow">{testimonials.eyebrow}</span>
              <h2 className="nq-testimonials__title">{testimonials.title}</h2>
              <p className="nq-testimonials__subtitle">{testimonials.subtitle}</p>
            </div>
          </Reveal>

          <div
            ref={reviewViewportRef}
            className="nq-testimonials__viewport"
            onScroll={handleReviewScroll}
            onMouseEnter={() => setReviewPaused(true)}
            onMouseLeave={() => setReviewPaused(false)}
            onTouchStart={() => setReviewPaused(true)}
            onTouchEnd={() => setReviewPaused(false)}
          >
            <div className="nq-testimonials__track">
              {testimonials.items.map((item, idx) => (
                <div key={item.id} className="nq-testimonials__slide">
                  <article
                    className={`nq-review-card ${activeReview === idx ? 'is-active' : ''}`}
                    tabIndex={0}
                    onClick={() => setActiveReview(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveReview(idx);
                      }
                    }}
                  >
                    <div className="nq-review-card__top">
                      <div className="nq-review-card__stars" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Icon key={star} name="star" size={16} filled />
                        ))}
                      </div>
                    </div>

                    <p className="nq-review-card__quote">{item.quote}</p>

                    <div className="nq-review-card__author">
                      <span className="nq-review-card__avatar">{item.initials}</span>
                      <div>
                        <p className="nq-review-card__name">{item.name}</p>
                        <p className="nq-review-card__source">{item.source}</p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="nq-testimonials__progress-wrap" aria-hidden="true">
            <div className="nq-testimonials__progress-track">
              <motion.div
                className="nq-testimonials__progress-fill"
                style={{ x: thumbX }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCATION / FIND US */}
      <section className="section section--ivory nq-location">
        <div className="container">
          <Reveal className="nq-location__top">
            <div>
              <span className="eyebrow">LOCATION</span>
              <h2 className="nq-location__title">FIND US</h2>
              <p className="nq-location__subtitle">{siteConfig.contact.address}</p>
            </div>
            <div className="nq-location__actions">
              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-location__btn nq-location__btn--primary"
              >
                <Icon name="near_me" size={16} />
                <span>DIRECTIONS</span>
              </a>
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-location__btn nq-location__btn--outline"
              >
                <span>Google Maps</span>
                <Icon name="open_in_new" size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="nq-location__map-box">
            <iframe
              title="NRITYAQ STUDIO Location Map"
              src={siteConfig.contact.mapEmbedUrl}
              className="nq-location__iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="nq-location__coords-card">
              <span className="nq-location__coords-label">STUDIO LOCATION</span>
              <p className="nq-location__coords-place">{siteConfig.companyName}</p>
              <p className="nq-location__coords-sub">{siteConfig.contact.mapNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <CtaBanner
        eyebrow={ctaBanner.eyebrow}
        title={ctaBanner.title}
        subtitle={ctaBanner.subtitle}
        primaryCta={ctaBanner.primaryCta}
        secondaryCta={ctaBanner.secondaryCta}
        tone="lavender"
      />
    </div>
  );
}
