export default function ImageCard({ image }) {
  return (
    <article className="image-card">
      <div className="image-card__photo">
        <img src={image.url} alt={image.title} loading="lazy" />
      </div>
      <div className="image-card__details">
        <h2 className="image-card__title">{image.title}</h2>
        <p className="image-card__description">{image.description}</p>
      </div>
    </article>
  );
}
