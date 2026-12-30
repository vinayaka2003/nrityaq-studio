import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryData } from '../../data/gallery';
import GalleryCard from '../../components/GalleryCard/GalleryCard';
import CtaBanner from '../../components/CtaBanner/CtaBanner';
import Icon from '../../components/Icon/Icon';
import { EDITORIAL_EASE, Reveal } from '../../components/Motion/MotionPrimitives';
import './Gallery.css';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { categories, items } = galleryData;

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="nq-gallery-page">
      <section className="page-header">
        <div className="container">
          <Reveal className="page-header__inner">
            <span className="eyebrow">INSIDE NRITYAQ STUDIO</span>
            <h1 className="page-header__title">
              SEE THE SPACE<span className="page-header__dot">.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div className="nq-gallery-toolbar">
            <div className="nq-gallery-filters" role="tablist" aria-label="Filter gallery by category">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="nq-gallery-panel"
                    className={`nq-gallery-filter ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIndex(null);
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryFilterLine"
                        className="nq-gallery-filter__line"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="nq-gallery-filter__label">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="nq-gallery-panel"
            role="tabpanel"
            className={`nq-gallery-grid ${filteredItems.length === 1
              ? 'nq-gallery-grid--single'
              : filteredItems.length === 2
                ? 'nq-gallery-grid--pair'
                : ''
              }`}
          >
            {filteredItems.map((item, idx) => (
              <GalleryCard
                key={item.id}
                index={idx}
                image={item.image}
                title={item.title}
                category={item.category}
                caption={item.caption}
                aspect={item.aspect}
                onSelect={() => setLightboxIndex(idx)}
                className={`nq-gallery-grid__item nq-gallery-grid__item--${item.aspect}`}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="nq-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              className="nq-lightbox__dialog"
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="nq-lightbox__media">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="nq-lightbox__img"
                />
              </div>

              <div className="nq-lightbox__footer">
                <div className="nq-lightbox__meta">
                  <span className="nq-lightbox__cat">{activeItem.category}</span>
                  <h2 className="nq-lightbox__title">{activeItem.title}</h2>
                </div>

                <div className="nq-lightbox__nav">
                  {filteredItems.length > 1 && (
                    <>
                      <span className="nq-lightbox__counter">
                        {lightboxIndex + 1} / {filteredItems.length}
                      </span>
                      <button
                        type="button"
                        className="nq-lightbox__nav-btn"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                          )
                        }
                        aria-label="Previous image"
                      >
                        <Icon name="arrow_back" size={17} />
                      </button>
                      <button
                        type="button"
                        className="nq-lightbox__nav-btn"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                        }
                        aria-label="Next image"
                      >
                        <Icon name="arrow_forward" size={17} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="nq-lightbox__nav-btn nq-lightbox__nav-btn--close"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close gallery preview"
                  >
                    <Icon name="close" size={17} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner tone="blush" />
    </div>
  );
}
