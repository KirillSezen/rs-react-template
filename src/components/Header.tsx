import { useState, type RefObject } from 'react';
import { useProductsStore } from '../store/useProductsStore';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  bagHeading: RefObject<HTMLHeadingElement | null>;
}

function Header({ bagHeading }: HeaderProps) {
  const products = useProductsStore((state) => state.products);
  const { dark, toggle } = useTheme();

  const [quantities, _] = useState<Record<number, number>>({ 0: 1, 1: 1 });
  const items = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const count = items.reduce((sum, product) => sum + quantities[product.id], 0);

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex min-h-18.5 max-w-7xl flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2.5"
          aria-label="Hearth and Home, top of page"
        >
          <span className="text-accent">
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
              <path d="M3 18h18M5 15a7 7 0 0 1 14 0M12 2v3M3.5 6.5l2 2m15-2-2 2M2 12h2m16 0h2M7 21h10" />
            </svg>
          </span>
          <span className="font-display text-[28px] leading-none tracking-[-0.045em]">
            hearth <i className="font-normal">&amp;</i> home<span className="text-accent">.</span>
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          className="order-last flex w-full justify-center gap-8 sm:order-0 sm:w-auto"
        >
          <a
            href="#shop"
            className="inline-flex min-h-11 items-center border-b-2 border-accent px-1 text-sm font-semibold text-accent"
          >
            Shop
          </a>
          <a
            href="#about"
            className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-muted hover:text-accent"
          >
            Our story
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Dark theme"
            aria-pressed={dark}
            onClick={toggle}
            className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line bg-surface hover:bg-soft"
          >
            <svg
              aria-hidden="true"
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {dark ? (
                <path d="M20.6 14.4A8.7 8.7 0 0 1 9.6 3.4a8.7 8.7 0 1 0 11 11Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />{' '}
                </>
              )}
            </svg>
          </button>
          <button
            type="button"
            aria-label={`Go to your bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            onClick={() => bagHeading.current?.focus()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-semibold hover:bg-soft"
          >
            <svg
              aria-hidden="true"
              width={18}
              height={18}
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
            <span>{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
