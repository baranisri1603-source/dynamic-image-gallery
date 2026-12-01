# Responsive Image Gallery

A React gallery that renders image cards from an array of image data. Each card
is a reusable component, and the responsive CSS grid adapts to narrow and wide
screens.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build.

## Project structure

- `src/data/images.js` contains the image URLs, titles, and descriptions.
- `src/components/ImageGallery.jsx` maps the image data to cards.
- `src/components/ImageCard.jsx` renders each image and its details.
- `src/index.css` contains the responsive gallery styles.
