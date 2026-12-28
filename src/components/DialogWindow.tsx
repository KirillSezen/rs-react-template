import { useEffect } from 'react';
import { useProductsStore } from '../store/useProductsStore';
import { money } from '../utils/money';

function DialogWindow() {
  const products = useProductsStore((state) => state.products);
  const quantities = useProductsStore((state) => state.quantities);
  const isBagOpen = useProductsStore((state) => state.isBagOpen);
  const closeBag = useProductsStore((state) => state.closeBag);

  const items = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const total = items.reduce((sum, product) => sum + product.price * quantities[product.id], 0);

  useEffect(() => {
    if (!isBagOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBag();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBagOpen, closeBag]);

  if (!isBagOpen) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <button
        type="button"
        aria-label="Close bag summary backdrop"
        tabIndex={-1}
        onClick={closeBag}
        className="fixed inset-0 bg-black/55"
      />
      <dialog
        open
        aria-modal="true"
        aria-labelledby="review-title"
        className="relative z-10 m-0 max-h-[calc(100%-2rem)] w-full max-w-md overflow-auto rounded-2xl border border-line bg-surface p-6 text-ink"
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="review-title"
            tabIndex={-1}
            autoFocus
            className="font-display text-4xl tracking-tighter"
          >
            Bag summary
          </h2>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close bag summary"
            className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line hover:bg-soft"
          >
            <svg
              aria-hidden="true"
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {items.map((product) => (
            <li key={product.id} className="flex justify-between gap-4 py-3 text-sm">
              <span>
                {product.name} × {quantities[product.id]}
              </span>
              <span>{money.format(product.price * quantities[product.id])}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between gap-4 font-semibold">
          <span>Subtotal</span>
          <span>{money.format(total)}</span>
        </div>
        <p className="mt-4 text-sm text-muted">
          This is a demo shop. No orders or payments are taken.
        </p>
      </dialog>
    </div>
  );
}

export default DialogWindow;
