import './ImageCard.css';

export default function ImageCard({
  src,
  alt,
  caption,
  aspect = '4 / 5',
  radius = 'md',
  className = '',
}) {
  return (
    <figure className={`nq-image-card ${className}`}>
      <div
        className={`nq-image-card__frame nq-image-card__frame--${radius}`}
        style={{ aspectRatio: aspect }}
      >
        <img src={src} alt={alt} className="nq-image-card__img" loading="lazy" />
      </div>
      {caption && <figcaption className="nq-image-card__caption">{caption}</figcaption>}
    </figure>
  );
}
