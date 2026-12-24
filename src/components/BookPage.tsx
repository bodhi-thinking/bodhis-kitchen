import type { ReactNode } from 'react';
import type { BookPageVariant } from '../types/book';

export interface BookPageProps {
  /** Paper styling theme for this page */
  variant?: BookPageVariant;
  /** Optional small running label shown in the page footer */
  runningTitle?: string;
  /** Marks the start of the Kitchen Lab so the bookmark ribbon can jump here */
  isKitchenLabStart?: boolean;
  children: ReactNode;
}

/**
 * Declarative page container read by <BookReader>.
 * BookReader automatically pairs consecutive BookPages into 2-page desktop
 * spreads (or 1-page mobile spreads), adds page numbers, and handles printing.
 */
export function BookPage({ children }: BookPageProps) {
  return <>{children}</>;
}
