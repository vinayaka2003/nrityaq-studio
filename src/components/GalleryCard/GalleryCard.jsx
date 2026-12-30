import { motion } from 'framer-motion';
import Icon from '../Icon/Icon';
import { EDITORIAL_EASE } from '../Motion/MotionPrimitives';
import './GalleryCard.css';

export default function GalleryCard({
  image,
  title,
  category,
  caption,
  aspect = 'square',
  className = '',
  onSelect,
}) {
  return (
    <motion.figure
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      className={`nq-gallery-card nq-gallery-card--${aspect} ${className}`}
    >
      <button
        type="button"
        className="nq-gallery-card__trigger"
        onClick={onSelect}
        aria-label={`View ${title} in fullscreen`}
      >
        <img src={image} alt={title} className="nq-gallery-card__img" loading="lazy" />

        <figcaption className="nq-gallery-card__overlay">
          <span className="nq-gallery-card__cat">{category}</span>
          <p className="nq-gallery-card__title">{title}</p>
          {caption && <span className="nq-gallery-card__caption">{caption}</span>}
        </figcaption>
      </button>
    </motion.figure>
  );
}
