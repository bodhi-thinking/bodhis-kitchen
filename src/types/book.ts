import type { ComponentType } from 'react';

/** Reading layout mode: open two-page book or continuous scroll. */
export type ReadingMode = 'book' | 'scroll';

/** Visual paper style for an individual book page. */
export type BookPageVariant =
  | 'story'
  | 'illustration'
  | 'encyclopaedia'
  | 'notebook'
  | 'kitchen';

/** Payload passed to the tap-to-zoom Lightbox modal. */
export interface LightboxData {
  src: string;
  caption: string;
  filepath: string;
  isFallback: boolean;
}

/** Standard props received by every chapter component. */
export interface ChapterComponentProps {
  readingMode: ReadingMode;
  onOpenLightbox: (data: LightboxData) => void;
  onSelectChapter: (slug: string) => void;
}

/** Registry metadata for each chapter shown in the top navigation bar. */
export interface ChapterEntry {
  slug: string;
  navLabel: string;
  component: ComponentType<ChapterComponentProps>;
}
