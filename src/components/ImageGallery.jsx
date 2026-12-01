import { Fragment } from 'react';
import images from '../data/images.js';
import ImageCard from './ImageCard.jsx';

export default function ImageGallery() {
  return (
    <Fragment>
      <section className="gallery" aria-labelledby="gallery-title">
        <header className="gallery__header">
          <div>
            <p className="gallery__eyebrow">A little inspiration</p>
            <h1 className="gallery__title" id="gallery-title">
              Everyday, <span>in focus.</span>
            </h1>
          </div>
          <p className="gallery__intro">
            A collection of small moments, thoughtful details, and places worth
            remembering.
          </p>
        </header>

        <div className="gallery__grid">
          {images.map((image) => (
            <ImageCard key={image.id} image={image} />
          ))}
        </div>
      </section>
    </Fragment>
  );
}
