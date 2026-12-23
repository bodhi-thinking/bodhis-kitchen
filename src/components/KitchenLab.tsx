import type { ReactNode } from 'react';

interface KitchenLabProps {
  id?: string;
  title?: string;
  children: ReactNode;
}

/**
 * Red-and-white gingham Kitchen Lab wrapper with a dedicated Print Kitchen Card button.
 */
export function KitchenLab({
  id = 'kitchen-lab',
  title = 'Safety, Recipe & Measurement Maths',
  children
}: KitchenLabProps) {
  const handlePrint = () => {
    try {
      window.print();
    } catch (err) {
      console.error('Unable to open print dialog:', err);
    }
  };

  return (
    <section id={id} className="kitchen-lab-outer" aria-label={title}>
      <div className="kitchen-lab-inner">
        <div className="kitchen-lab-header">
          <div>
            <span className="pill">The Kitchen Lab</span>
            <h2>{title}</h2>
          </div>
          <button type="button" className="print-btn" onClick={handlePrint}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            <span>Print Kitchen Card</span>
          </button>
        </div>
        {children}
      </div>
    </section>
  );
}
