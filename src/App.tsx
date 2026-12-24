import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from 'react';
import { CHAPTERS } from './chapters';
import { LightboxModal } from './components/LightboxModal';
import type { LightboxData, ReadingMode } from './types/book';

function getInitialChapterSlug(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('chapter');
    if (requested && CHAPTERS.some((ch) => ch.slug === requested)) {
      return requested;
    }
  } catch (err) {
    console.error('Could not parse URL chapter parameter:', err);
  }
  return CHAPTERS[0].slug;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class BookErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Bodhi Book ErrorBoundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-card">
          <h2>Oops — a kitchen page slipped!</h2>
          <p>Please refresh the page to return to Bodhi&apos;s Kitchen.</p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => window.location.reload()}
          >
            Reload Book
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string>(getInitialChapterSlug);
  const [readingMode, setReadingMode] = useState<ReadingMode>('book');
  const [lightboxItem, setLightboxItem] = useState<LightboxData | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveSlug(getInitialChapterSlug());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectChapter = (slug: string) => {
    if (!CHAPTERS.some((ch) => ch.slug === slug)) return;
    setActiveSlug(slug);

    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('chapter', slug);
      nextUrl.hash = '';
      window.history.pushState({}, '', nextUrl.toString());
    } catch (err) {
      console.error('Could not update browser URL:', err);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeChapter = CHAPTERS.find((ch) => ch.slug === activeSlug) ?? CHAPTERS[0];
  const ActiveChapterComponent = activeChapter.component;

  // Keep the browser tab title synced to the open chapter
  useEffect(() => {
    document.title = activeChapter.navLabel + " — Bodhi's Kitchen";
  }, [activeChapter]);

  return (
    <BookErrorBoundary>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>Bodhi&apos;s Kitchen</span>
          </div>

          <div className="header-controls">
            <nav className="chapter-nav" aria-label="Book Chapters">
              {CHAPTERS.map((chapter) => (
                <button
                  key={chapter.slug}
                  type="button"
                  className="nav-btn"
                  aria-current={chapter.slug === activeChapter.slug ? 'page' : undefined}
                  onClick={() => handleSelectChapter(chapter.slug)}
                >
                  {chapter.navLabel}
                </button>
              ))}
            </nav>

            <div className="mode-toggle" role="group" aria-label="Reading layout mode">
              <button
                type="button"
                className="mode-btn"
                aria-pressed={readingMode === 'book'}
                onClick={() => setReadingMode('book')}
              >
                Book View
              </button>
              <button
                type="button"
                className="mode-btn"
                aria-pressed={readingMode === 'scroll'}
                onClick={() => setReadingMode('scroll')}
              >
                Scroll
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <ActiveChapterComponent
          readingMode={readingMode}
          onOpenLightbox={setLightboxItem}
          onSelectChapter={handleSelectChapter}
        />
      </main>

      <footer className="site-footer">
        <div>Bodhi&apos;s Kitchen &middot; Kitchen-Science Storybook</div>
        <p className="footer-trust-note">
          <strong>Privacy Promise:</strong> Zero ads, zero tracking cookies, and zero personal data
          collected.
          <br />
          <strong>Note for Parents &amp; Educators:</strong> Created for educational curiosity and
          adult-supervised kitchen experiments. Health and nutrition notes are for general learning
          only and are not medical advice.
        </p>
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </BookErrorBoundary>
  );
}

export default App;
