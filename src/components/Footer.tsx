function Footer() {
  return (
    <footer id="about" className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-6 sm:px-8 lg:px-12">
        <p className="flex items-center gap-2.5 font-display text-2xl tracking-[-0.04em]">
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
          </span>{' '}
          hearth &amp; home.
        </p>
        <p className="text-sm text-muted">
          A small collection of things that make home feel like home.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
