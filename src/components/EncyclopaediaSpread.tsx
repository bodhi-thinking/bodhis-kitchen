import type { ReactNode } from 'react';

interface EncyclopaediaSpreadProps {
  pillLabel?: string;
  title: string;
  note: string;
  children: ReactNode;
}

/**
 * Saffron dashed spread wrapper used for optional deep-dive science detours.
 */
export function EncyclopaediaSpread({
  pillLabel = 'A Little Detour',
  title,
  note,
  children
}: EncyclopaediaSpreadProps) {
  return (
    <aside className="encyclopaedia-spread" aria-label={title}>
      <div className="spread-header">
        <span className="pill">{pillLabel}</span>
        <h2>{title}</h2>
        <p className="encyclopaedia-note">{note}</p>
      </div>
      {children}
    </aside>
  );
}
