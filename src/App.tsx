import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from 'react';
import { CHAPTERS } from './chapters';
import { LightboxModal } from './components/LightboxModal';
import type { LightboxData } from './types/book';

/**
 * Reads the requested chapter from the URL query (?chapter=001-custard-mystery)
 * so parents and teachers can share direct links to any chapter.
 */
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

/**
 * Safety net so unexpected runtime errors render a friendly recovery card.
 */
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
          <p>Please refresh the page to return to Bodhi's Kitchen.</p>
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
  const [lightboxItem, setLightboxItem] = useState<LightboxData | null>(null);

  // Sync browser back/forward button navigation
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

  return (
    <BookErrorBoundary>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>Bodhi's Kitchen</span>
          </div>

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
        </div>
      </header>

      <main className="book-main">
        <ActiveChapterComponent
          onOpenLightbox={setLightboxItem}
          onSelectChapter={handleSelectChapter}
        />
      </main>

      <footer className="site-footer">
        Bodhi's Kitchen &middot; Kitchen-Science Storybook
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </BookErrorBoundary>
  );
}

export default App;
