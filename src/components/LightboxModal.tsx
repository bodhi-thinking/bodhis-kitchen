import { useEffect, useRef } from 'react';
import type { LightboxData } from '../types/book';

interface LightboxModalProps {
  item: LightboxData | null;
  onClose: () => void;
}

/**
 * Accessible tap-to-zoom lightbox modal for inspecting detailed illustrations on mobile.
 */
export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="lightbox-content">
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox-close"
          aria-label="Close zoomed illustration"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="lightbox-media">
          {item.isFallback ? (
            <div className="img-fallback">
              <div className="img-fallback-caption">{item.caption}</div>
              <div className="img-fallback-path">{item.filepath}</div>
            </div>
          ) : (
            <img src={item.src} alt={item.caption} />
          )}
        </div>

        <p className="lightbox-caption">{item.caption}</p>
      </div>
    </div>
  );
}
