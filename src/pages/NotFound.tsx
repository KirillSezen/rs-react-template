import { useEffect } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router';

function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found';
  }, []);
  return (
    <>
      <Hero title="Off the map" label="404 · Page not found">
        There’s no archive entry at this address. It may have moved, or the link may be incorrect.
      </Hero>
      <section
        className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-1 py-10"
        aria-label="Return to catalog"
      >
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ocean px-5 text-sm font-semibold text-white hover:bg-[#224058]"
        >
          Back to catalog
        </Link>
      </section>
    </>
  );
}

export default NotFound;
