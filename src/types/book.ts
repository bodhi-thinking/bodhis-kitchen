import type { ComponentType } from 'react';

/** Payload passed to the tap-to-zoom Lightbox modal. */
export interface LightboxData {
  src: string;
  caption: string;
  filepath: string;
  isFallback: boolean;
}

/** Standard props received by every chapter component. */
export interface ChapterComponentProps {
  onOpenLightbox: (data: LightboxData) => void;
  onSelectChapter: (slug: string) => void;
}

/** Registry metadata for each chapter shown in the top navigation bar. */
export interface ChapterEntry {
  slug: string;
  navLabel: string;
  component: ComponentType<ChapterComponentProps>;
}
