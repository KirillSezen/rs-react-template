import { useProductsStore } from '../store/useProductsStore';
import { Photo } from '../utils/photo';
import { money } from '../utils/money';

function Bag() {
  const products = useProductsStore((state) => state.products);
  const quantities = useProductsStore((state) => state.quantities);
  const increment = useProductsStore((state) => state.increment);
  const decrement = useProductsStore((state) => state.decrement);
  const openBag = useProductsStore((state) => state.openBag);

  const items = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const count = items.reduce((sum, product) => sum + quantities[product.id], 0);
  const total = items.reduce((sum, product) => sum + product.price * quantities[product.id], 0);

  return (
    <aside
      aria-labelledby="bag-title"
      className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-6"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-soft text-accent">
          {' '}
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
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 10V6a3 3 0 0 1 6 0v4" />
          </svg>
        </span>
        <h2
          id="bag-title"
          tabIndex={-1}
          className="font-display text-[34px] leading-none tracking-tighter focus:outline-accent"
        >
          Your bag
        </h2>
        <span
          className="ml-auto rounded-full bg-soft px-2.5 py-1 text-sm font-semibold text-accent"
          aria-hidden="true"
        >
          {count}
        </span>
      </div>
      <div className="mt-5 border-y border-line">
        {items.length > 0 ? (
          <ul className="divide-y divide-line">
            {items.map((product) => (
              <li key={product.id} className="flex items-start gap-3 py-4">
                <Photo
                  src={`/images/product-${product.id}.webp`}
                  alt=""
                  className="size-14.5 shrink-0 rounded-md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug">{product.name}</h3>
                    <span className="shrink-0 text-sm font-medium">
                      {money.format(product.price * quantities[product.id])}
                    </span>
                  </div>
                  <fieldset
                    aria-label={`${product.name} quantity`}
                    className="mt-1.5 inline-flex items-center rounded-md border border-line"
                  >
                    <button
                      type="button"
                      aria-label={
                        quantities[product.id] === 1
                          ? `Remove ${product.name}`
                          : `Decrease ${product.name} quantity`
                      }
                      onClick={() => decrement(product.id)}
                      className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-l-md text-muted hover:bg-soft"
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
                        <path d="M5 12h14" />
                      </svg>
                    </button>
                    <span className="min-w-4 text-center text-sm tabular-nums">
                      {quantities[product.id]}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${product.name} quantity`}
                      onClick={() => increment(product.id)}
                      className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-r-md text-muted hover:bg-soft"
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
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </fieldset>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-sm leading-relaxed text-muted">
            Your bag is empty. Add a little something from the collection.
          </p>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between gap-2 text-[15px] font-semibold">
        <span>Subtotal</span>
        <span className="text-lg tabular-nums">{money.format(total)}</span>
      </div>
      <output className="sr-only">
        {count} {count === 1 ? 'item' : 'items'} in your bag. Subtotal {money.format(total)}.
      </output>
      <button
        type="button"
        onClick={openBag}
        disabled={!count}
        className=" mt-5 w-full justify-between disabled:cursor-not-allowed disabled:bg-soft disabled:text-muted inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg bg-button px-4 text-sm font-semibold text-white hover:bg-button-hover"
      >
        Review bag{' '}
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
          <path d="M4 12h15m-6-6 6 6-6 6" />
        </svg>
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-muted">
        {' '}
        A little comfort goes a long way.
      </p>
    </aside>
  );
}

export default Bag;
