import { Photo } from '../utils/photo';
import Shop from './Shop';

function Hero() {
  return (
    <div className="min-w-0">
      <section
        aria-labelledby="hero-title"
        className="grid overflow-hidden rounded-2xl border border-line bg-soft sm:min-h-89 sm:grid-cols-[0.98fr_1.02fr]"
      >
        <div className="flex flex-col items-start justify-center px-6 py-9 sm:px-8 lg:px-9">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent mb-4 flex items-center gap-2.5">
            <span className="h-px w-5 bg-accent" /> The slow living shop
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(3rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.065em]"
          >
            Small joys,
            <br />
            <em className="font-normal text-accent">every day.</em>
          </h1>
          <p className="mt-5 max-w-65 text-[15px] leading-relaxed text-muted">
            Thoughtful goods for quiet mornings and cozy corners.
          </p>
          <a
            href="#shop"
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-button px-4 text-sm font-semibold text-white hover:bg-button-hover mt-6"
          >
            Explore the collection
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
          </a>
        </div>
        <div className="relative min-h-56.25 sm:min-h-full">
          <Photo
            src="/images/slow-morning.webp"
            alt="Afternoon sun falling on a ceramic mug, linen and dried stems"
            className="absolute inset-0 h-full w-full object-[63%_center]"
          />
        </div>
      </section>

      <Shop />
    </div>
  );
}

export default Hero;
