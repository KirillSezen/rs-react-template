function Hero({ label, title, children }: { label: string; title: string; children: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#294641] bg-ocean text-[#fffaf0]">
      <div className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10 relative py-14 sm:py-15">
        <div className="max-w-162.5">
          <div className="mb-4 flex items-center gap-2.5 text-xs font-bold tracking-[.22em] text-[#f0d49a] uppercase">
            <span aria-hidden="true" className="size-1.75 rotate-45 border border-current" />
            {label}
          </div>
          <h1 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[.98] font-semibold tracking-tighter">
            {title}
          </h1>
          <p className="mt-5 max-w-105 text-base leading-7 text-[#d8e6de] sm:text-[17px]">
            {children}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
