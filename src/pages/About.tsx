import { useEffect } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router';

function About() {
  useEffect(() => {
    document.title = 'About the Catalog';
  }, []);
  return (
    <>
      <Hero title="About the Archive" label="Behind">
        An illustrated field guide to the pirates, marines, and dreamers who bring the seas to life.
      </Hero>
      <section className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10 py-8 sm:py-12">
        <div className="max-w-185 rounded-xl border border-line bg-surface p-6 sm:p-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ocean">
            What is One Piece Catalog?
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            This archive brings together iconic One Piece characters in one logbook. Each entry
            pairs a portrait with a short field note about their crew, bounty, or journey across the
            Grand Line.
          </p>
          <h2 className="mt-7 font-display text-3xl font-semibold tracking-tight text-ocean">
            How to explore
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Search by name, role, or sea, or use the faction filter to narrow the roster. Select any
            wanted poster to read the full entry.
          </p>
          <h2 className="mt-7 font-display text-3xl font-semibold tracking-tight text-ocean">
            Author
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Developer from Belarus with a bit of Node.js backend experience, currently focusing on
            mastering React.
          </p>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ocean px-5 text-sm font-semibold text-white hover:bg-[#224058] mt-7"
          >
            Explore the catalog
          </Link>
          <a
            href="https://rs.school/courses/reactjs"
            className="ml-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ocean px-5 text-sm font-semibold text-white hover:bg-[#224058] mt-7"
          >
            RS School Courses
          </a>
        </div>
      </section>
    </>
  );
}

export default About;
