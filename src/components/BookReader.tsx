import {
  Children,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type TouchEvent as ReactTouchEvent
} from 'react';
import type { ReadingMode } from '../types/book';
import type { BookPageProps } from './BookPage';

interface BookReaderProps {
  /** Running chapter title printed subtly in page footers */
  chapterTitle: string;
  /** Active reading mode controlled by the header toggle */
  readingMode: ReadingMode;
  /** One or more <BookPage> children */
  children: ReactNode;
}

/**
 * Reusable Storybook Shell:
 *  - Desktop (>= 960px): 2-page open spread with spine shadow & CSS flip motion
 *  - Mobile (< 960px): 1-page-at-a-time swipeable storybook
 *  - Scroll View: Renders all pages as clean stacked cards
 *  - Kitchen Lab Ribbon: One-tap jump to the Safety & Recipe spread
 */
export function BookReader({ chapterTitle, readingMode, children }: BookReaderProps) {
  const pages = useMemo(() => {
    const result: ReactElement<BookPageProps>[] = [];
    Children.forEach(children, (child) => {
      if (isValidElement<BookPageProps>(child)) {
        result.push(child);
      }
    });
    return result;
  }, [children]);

  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 960;
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const spreadRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const step = isDesktop ? 2 : 1;
  const totalPages = pages.length;
  const maxIndex = Math.max(
    0,
    step === 2 ? Math.floor((totalPages - 1) / 2) * 2 : totalPages - 1
  );

  // Locate the first Kitchen Lab page for the top-right red-gingham bookmark ribbon
  const kitchenStartIndex = useMemo(() => {
    return pages.findIndex(
      (page) => page.props.isKitchenLabStart || page.props.variant === 'kitchen'
    );
  }, [pages]);

  // Watch viewport width so resizing smoothly switches between 2-page and 1-page
  useEffect(() => {
    const handleResize = () => {
      const desktopNow = window.innerWidth >= 960;
      setIsDesktop(desktopNow);
      if (desktopNow) {
        setCurrentIndex((prev) => (prev % 2 === 0 ? prev : Math.max(0, prev - 1)));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset to Page 1 whenever the user opens a new chapter
  useEffect(() => {
    setCurrentIndex(0);
    setFlipDirection(null);
  }, [chapterTitle]);

  // Ensure each newly opened spread starts scrolled cleanly to the top
  useEffect(() => {
    if (!spreadRef.current) return;
    spreadRef.current.querySelectorAll('.book-page-body').forEach((el) => {
      el.scrollTop = 0;
    });
  }, [currentIndex, chapterTitle]);

  const goToIndex = (target: number, dir: 'next' | 'prev') => {
    let aligned = Math.max(0, Math.min(maxIndex, target));
    if (step === 2 && aligned % 2 !== 0) {
      aligned = Math.max(0, aligned - 1);
    }
    if (aligned === currentIndex) return;

    setFlipDirection(dir);
    setCurrentIndex(aligned);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      goToIndex(currentIndex + step, 'next');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - step, 'prev');
    }
  };

  const handleJumpToKitchen = () => {
    if (kitchenStartIndex < 0) return;

    if (readingMode === 'scroll') {
      const targetEl = document.getElementById('kitchen-lab-anchor');
      targetEl?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const dir = kitchenStartIndex >= currentIndex ? 'next' : 'prev';
    goToIndex(kitchenStartIndex, dir);
  };

  // Clear flip animation class after transition completes so it can re-trigger cleanly
  useEffect(() => {
    if (!flipDirection) return;
    const timer = window.setTimeout(() => setFlipDirection(null), 380);
    return () => window.clearTimeout(timer);
  }, [flipDirection, currentIndex]);

  // Keyboard arrow navigation in Book View (disabled if lightbox dialog is open)
  useEffect(() => {
    if (readingMode !== 'book') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('.lightbox')) return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (currentIndex < maxIndex) {
          goToIndex(currentIndex + step, 'next');
        }
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (currentIndex > 0) {
          goToIndex(currentIndex - step, 'prev');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingMode, currentIndex, maxIndex, step]);

  // Touch swipe navigation on phones and tablets
  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    if (event.changedTouches.length !== 1) return;

    const dx = event.changedTouches[0].clientX - touchStartX.current;
    const dy = event.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger page flip only for deliberate horizontal swipes
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Progress calculation
  const lastVisiblePage = Math.min(totalPages, currentIndex + step);
  const progressPercent = totalPages > 0 ? Math.round((lastVisiblePage / totalPages) * 100) : 100;
  const spreadLabel =
    step === 2 && currentIndex + 1 < totalPages
      ? 'Pages ' + (currentIndex + 1) + '–' + (currentIndex + 2) + ' of ' + totalPages
      : 'Page ' + (currentIndex + 1) + ' of ' + totalPages;

  /* ------------------------------------------------------------------------
     SCROLL VIEW RENDERING
     ------------------------------------------------------------------------ */
  const kitchenStageClass = kitchenStartIndex >= 0 ? ' has-kitchen-lab' : '';

  if (readingMode === 'scroll') {
    return (
      <div className={'scroll-stage' + kitchenStageClass}>
        {kitchenStartIndex >= 0 && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <button type="button" className="turn-btn" onClick={handleJumpToKitchen}>
              Jump to Kitchen Lab &darr;
            </button>
          </div>
        )}

        <div className="scroll-pages">
          {pages.map((page, index) => {
            const variant = page.props.variant ?? 'story';
            const isKitchenStart = index === kitchenStartIndex;

            return (
              <section
                key={index}
                id={isKitchenStart ? 'kitchen-lab-anchor' : undefined}
                className={'book-page book-page--' + variant}
              >
                <div className="book-page-body">{page.props.children}</div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------
     BOOK VIEW RENDERING (TWO-PAGE SPREAD ON DESKTOP, ONE-PAGE ON MOBILE)
     Note: All pages stay mounted (hidden via CSS when inactive) so that
     Print Kitchen Card always prints the Kitchen Lab pages cleanly from any page!
     ------------------------------------------------------------------------ */
  const spreadClass =
    'book-spread' +
    (flipDirection === 'next' ? ' flip-next' : '') +
    (flipDirection === 'prev' ? ' flip-prev' : '');

  return (
    <div className={'book-stage' + kitchenStageClass}>
      <div className="book-shell-wrap">
        {kitchenStartIndex >= 0 && (
          <button
            type="button"
            className="kitchen-ribbon"
            onClick={handleJumpToKitchen}
            title="Jump straight to Safety & Recipe"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>Kitchen Lab</span>
          </button>
        )}

        <div
          ref={spreadRef}
          className={spreadClass}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {pages.map((page, index) => {
            const variant = page.props.variant ?? 'story';
            const isLeftSlot = index === currentIndex;
            const isRightSlot = step === 2 && index === currentIndex + 1;
            const isVisible = isLeftSlot || isRightSlot;
            const isKitchenStart = index === kitchenStartIndex;

            const slotClass = isLeftSlot
              ? ' book-page--left'
              : isRightSlot
                ? ' book-page--right'
                : ' book-page--hidden';

            return (
              <section
                key={index}
                id={isKitchenStart ? 'kitchen-lab-anchor' : undefined}
                aria-hidden={!isVisible}
                className={'book-page book-page--' + variant + slotClass}
              >
                <div className="book-page-body">{page.props.children}</div>

                <div className="book-page-footer">
                  <span className="page-number-badge">{index + 1}</span>
                  <span>{page.props.runningTitle ?? chapterTitle}</span>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <nav className="book-controls" aria-label="Page turning controls">
        <button
          type="button"
          className="turn-btn"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          &larr; Previous
        </button>

        <div className="book-progress-wrap">
          <span className="book-progress-label">{spreadLabel}</span>
          <div className="book-progress-track" aria-hidden="true">
            <div className="book-progress-fill" style={{ width: progressPercent + '%' }} />
          </div>
        </div>

        <button
          type="button"
          className="turn-btn"
          onClick={handleNext}
          disabled={currentIndex >= maxIndex}
        >
          Next &rarr;
        </button>
      </nav>

      <p className="book-hint">
        {isDesktop
          ? 'Tip: Use Left / Right arrow keys to turn pages, or tap any illustration to zoom in.'
          : 'Tip: Swipe left or right to turn pages, or tap any illustration to zoom in.'}
      </p>
    </div>
  );
}
