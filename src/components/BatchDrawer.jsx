import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function BatchDrawer({ item, onClose, onRestock }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/40 flex justify-end"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant min-h-screen p-gutter-lg flex flex-col gap-gutter-lg overflow-y-auto animate-drawer-in"
      >
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div>
              <p className="font-label text-label-md text-light-primary">{item.category}</p>
              <h2 id="drawer-title" className="font-headline text-headline-md text-light-on-surface">
                {item.name}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close batch details"
              className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low"
            >
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md bg-light-surface border border-light-outline-variant rounded p-gutter-md">
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Company / Manufacturer</p>
              <p className="font-title text-title-md text-light-on-surface">{item.company}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Batch Code</p>
              <p className="font-mono text-mono-md text-light-on-surface">{item.batch}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Manufacture Date</p>
              <p className="font-mono text-mono-md tabular-nums text-light-on-surface">{item.mfg}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Expiry Date</p>
              <p className="font-mono text-mono-md tabular-nums text-light-on-surface">{item.exp}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Storage Requirement</p>
              <p className="font-body text-body-md text-light-on-surface">{item.storage}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">Available Units</p>
              <p className="font-mono text-title-md tabular-nums text-light-primary">{item.qty} units</p>
            </div>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
            <p className="font-label text-label-md text-light-on-surface">
              Staff Inventory Action (Simulated DB Update)
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Simulate receiving new units into this batch; the table updates immediately.
            </p>
            <button
              type="button"
              onClick={() => onRestock(item.id)}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <Icon name="add_box" className="text-[18px]" />
              <span>Simulate +20 Units Restock</span>
            </button>
          </div>
        </div>

        <div className="border-t border-light-outline-variant pt-gutter-md flex justify-between items-center">
          <Link
            to="/contact"
            className="font-label text-label-lg text-light-primary hover:underline"
            onClick={onClose}
          >
            Reserve at Pharmacy Desk
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}