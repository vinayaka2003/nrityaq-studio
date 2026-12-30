import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import Icon from '../../components/Icon/Icon';
import { facilitiesData } from '../../data/facilities';
import CtaBanner from '../../components/CtaBanner/CtaBanner';
import { Reveal } from '../../components/Motion/MotionPrimitives';
import './Facilities.css';

function FacilityZone({ cat, idx, registerRef }) {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { margin: '-40% 0px -40% 0px' });
  const isReversed = idx % 2 === 1;
  const zoneNum = `0${idx + 1}`;

  const setRefs = (el) => {
    rowRef.current = el;
    if (registerRef) registerRef(el);
  };

  const scrollToZone = () => {
    rowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <article
      ref={setRefs}
      id={cat.id}
      className={`nq-zone ${isReversed ? 'nq-zone--reversed' : ''} ${
        isInView ? 'is-active' : ''
      }`}
    >
      <Reveal className="nq-zone__media">
        <div className="nq-zone__frame">
          <span className="nq-zone__tag">ZONE {zoneNum}</span>
          <img
            src={cat.image}
            alt={cat.imageAlt}
            className="nq-zone__img"
            loading="lazy"
          />
        </div>
      </Reveal>

      <div className="nq-zone__node-col">
        <button
          type="button"
          className="nq-zone__node"
          onClick={scrollToZone}
          aria-label={`Jump to Zone ${zoneNum}: ${cat.title}`}
        >
          {zoneNum}
        </button>
      </div>

      <Reveal delay={0.08} className="nq-zone__copy">
        <h2 className="nq-zone__title">{cat.title}</h2>
        <p className="nq-zone__desc">{cat.fullDesc}</p>

        <ul className="nq-zone__specs">
          {cat.highlights.map((spec) => (
            <li key={spec} className="nq-zone__spec">
              <Icon name="check" size={16} className="nq-zone__spec-icon" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  );
}

export default function Facilities() {
  const { categories } = facilitiesData;
  const spineRef = useRef(null);
  const firstZoneRef = useRef(null);
  const lastZoneRef = useRef(null);
  const [spineBounds, setSpineBounds] = useState({ top: 180, height: 1200 });

  useEffect(() => {
    const updateBounds = () => {
      const first = firstZoneRef.current;
      const last = lastZoneRef.current;
      if (!first || !last) return;
      const top = first.offsetTop + first.offsetHeight / 2;
      const bottom = last.offsetTop + last.offsetHeight / 2;
      setSpineBounds({ top, height: Math.max(0, bottom - top) });
    };

    updateBounds();
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, [categories.length]);

  const { scrollYProgress } = useScroll({
    target: spineRef,
    offset: ['start 50%', 'end 50%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
    restDelta: 0.0005,
  });

  return (
    <div className="nq-facilities">
      <section className="page-header">
        <div className="container">
          <Reveal className="page-header__inner">
            <span className="eyebrow">OUR FACILITIES</span>
            <h1 className="page-header__title">
              WHAT WE OFFER<span className="page-header__dot">.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section section--ivory nq-facilities-timeline-section">
        <div className="container">
          <div className="nq-timeline">
            <div
              ref={spineRef}
              className="nq-timeline__spine"
              style={{ top: spineBounds.top, height: spineBounds.height }}
              aria-hidden="true"
            >
              <motion.div
                className="nq-timeline__progress"
                style={{ scaleY: smoothProgress }}
              />
            </div>

            <div className="nq-timeline__zones">
              {categories.map((cat, idx) => (
                <FacilityZone
                  key={cat.id}
                  cat={cat}
                  idx={idx}
                  registerRef={
                    idx === 0
                      ? (el) => {
                          firstZoneRef.current = el;
                        }
                      : idx === categories.length - 1
                      ? (el) => {
                          lastZoneRef.current = el;
                        }
                      : undefined
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="EXPERIENCE THE SPACE"
        title="See the Studio in Person."
        subtitle="Book a guided studio walkthrough, test the sprung dance floor, and find the membership plan that fits your routine."
        primaryCta={{ label: 'Book a Visit', to: '/contact' }}
        secondaryCta={null}
      />
    </div>
  );
}
