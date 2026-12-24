import { useEffect, useState, type KeyboardEvent } from 'react';
import type { LightboxData } from '../types/book';

interface StoryFigureProps {
  /** Public URL path, e.g. "/images/ch01/01-chefs-deal.png" */
  src: string;
  /** Descriptive caption shown below the illustration and inside the lightbox */
  caption: string;
  /** Human-readable repository path shown in the fallback card if file is missing */
  filepath: string;
  /** Callback to open the zoom lightbox */
  onZoom: (data: LightboxData) => void;
}

/**
 * Reusable illustration frame with graceful parchment fallback and tap-to-zoom.
 */
export function StoryFigure({ src, caption, filepath, onZoom }: StoryFigureProps) {
  const [hasError, setHasError] = useState(false);

  // Reset fallback state cleanly if the image source changes
  useEffect(() => {
    setHasError(false);
  }, [src]);

  const handleOpen = () => {
    onZoom({
      src,
      caption,
      filepath,
      isFallback: hasError
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <figure
      className="story-figure"
      tabIndex={0}
      role="button"
      aria-label={'Zoom illustration: ' + caption}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
    >
      {hasError ? (
        <div className="img-fallback">
          <div className="img-fallback-icon" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <div className="img-fallback-caption">{caption}</div>
          <div className="img-fallback-path">{filepath}</div>
        </div>
      ) : (
        <img
          src={src}
          alt={caption}
          loading="lazy"
          onError={() => setHasError(true)}
        />
      )}
      <figcaption>
        {caption} <span className="zoom-hint">(tap to zoom)</span>
      </figcaption>
    </figure>
  );
}
