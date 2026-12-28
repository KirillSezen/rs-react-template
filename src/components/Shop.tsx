import { useProductsStore } from '../store/useProductsStore';
import { Photo } from '../utils/photo';
import { money } from '../utils/money';

function Shop() {
  const products = useProductsStore((state) => state.products);
  const increment = useProductsStore((state) => state.increment);

  return (
    <section id="shop" aria-labelledby="shop-title" className="mt-10 scroll-mt-6">
      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">
        The collection
      </p>
      <div className="mt-1.5 mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 id="shop-title" className="font-display text-[42px] leading-none tracking-tighter">
          Everyday favorites
        </h2>
        <p className="pb-0.5 text-sm text-muted">{products.length} goods</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            <Photo
              src={`/images/product-${product.id}.webp`}
              alt={product.alt}
              className="aspect-[1.29] w-full"
            />
            <div className="p-4">
              <p className="text-sm font-medium text-accent">{product.category}</p>
              <h3 className="mt-0.5 font-display text-[25px] leading-tight tracking-[-0.035em]">
                {product.name}
              </h3>
              <p className="mt-1 text-sm leading-snug text-muted">{product.description}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{money.format(product.price)}</span>
                <button
                  type="button"
                  aria-label={`Add ${product.name} to bag`}
                  onClick={() => increment(product.id)}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-soft px-3 text-sm font-semibold text-accent hover:border-accent"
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
                  </svg>{' '}
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Shop;
