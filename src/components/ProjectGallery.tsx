import { useId, useState, type KeyboardEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ProjectImage } from '../types/project';
import { ProjectDialog } from './ProjectDialog';

export function ProjectGallery({
  images,
}: {
  images: readonly ProjectImage[];
}) {
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const titleId = useId();
  const image = images[index];
  if (!image) return null;
  function move(delta: number) {
    setIndex((i) => (i + delta + images.length) % images.length);
  }
  function navigate(event: KeyboardEvent) {
    if (
      event.target instanceof HTMLSelectElement ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }
  const controls = (
    <div className="gallery-controls">
      <button
        className="icon-button"
        aria-label="Previous screenshot"
        onClick={() => move(-1)}
      >
        <ChevronLeft />
      </button>
      <select
        aria-label="Choose screenshot"
        value={index}
        onChange={(event) => setIndex(Number(event.target.value))}
      >
        {images.map((item, i) => (
          <option key={item.src} value={i}>
            {i + 1} / {images.length} · {item.title}
          </option>
        ))}
      </select>
      <button
        className="icon-button"
        aria-label="Next screenshot"
        onClick={() => move(1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
  return (
    <div
      className="project-gallery"
      role="region"
      aria-label="Project screenshots"
      onKeyDown={navigate}
    >
      <h3>Screenshots</h3>
      <div className="gallery-bar">
        {controls}
        <button
          className="gallery-action"
          onClick={() => {
            setActualSize(false);
            setEnlarged(true);
          }}
          aria-haspopup="dialog"
        >
          <Expand size={17} /> Enlarge
        </button>
      </div>
      <figure>
        <img
          src={image.src}
          alt={image.title}
          width={image.width}
          height={image.height}
          decoding="async"
          loading="lazy"
        />
        <figcaption aria-live="polite" aria-atomic="true">
          <span className="sr-only">
            Screenshot {index + 1} of {images.length}.{' '}
          </span>
          {image.caption}
        </figcaption>
      </figure>
      {enlarged && (
        <ProjectDialog
          className="image-dialog"
          titleId={titleId}
          closeLabel="Close image"
          onDismiss={() => setEnlarged(false)}
        >
          <div className="enlarged-content">
            <h2 id={titleId}>{image.title}</h2>
            <div className="gallery-bar">
              {controls}
              <button
                className="gallery-action"
                onClick={() => setActualSize(!actualSize)}
              >
                {actualSize ? <ZoomOut size={17} /> : <ZoomIn size={17} />}{' '}
                {actualSize ? 'Fit image' : 'Actual size'}
              </button>
            </div>
            <div
              className="enlarged-frame"
              data-actual={actualSize}
              tabIndex={actualSize ? 0 : undefined}
              role="region"
              aria-label="Enlarged screenshot"
              onKeyDown={(event) => {
                if (actualSize) event.stopPropagation();
              }}
            >
              <img
                src={image.src}
                alt={image.title}
                width={image.width}
                height={image.height}
              />
            </div>
            <p aria-live="polite" aria-atomic="true">
              <span className="sr-only">
                Screenshot {index + 1} of {images.length}.{' '}
              </span>
              {image.caption}
            </p>
          </div>
        </ProjectDialog>
      )}
    </div>
  );
}
