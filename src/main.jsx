import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ImageGallery from './components/ImageGallery.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ImageGallery />
  </StrictMode>,
);
