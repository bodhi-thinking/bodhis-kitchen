import type { ReactNode } from 'react';

interface ObservationNotebookProps {
  title?: string;
  pillLabel?: string;
  children: ReactNode;
}

/**
 * Sage-trimmed lined notebook card for Bodhi's closing field notes.
 */
export function ObservationNotebook({
  title = "Bodhi's Observation Notebook",
  pillLabel = 'Field Notes',
  children
}: ObservationNotebookProps) {
  return (
    <section className="notebook-card" aria-label={title}>
      <span className="pill pill-sage">{pillLabel}</span>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
