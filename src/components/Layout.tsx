import { useRef } from 'react';
import NavBar from './NavBar';
import { Link, Outlet } from 'react-router';

function Layout() {
  const main = useRef<HTMLElement>(null);

  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main id="main" tabIndex={-1} ref={main} className="flex-1 outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-line bg-parchment">
        <div className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            One Piece Catalog <span aria-hidden="true">·</span> A field guide to pirate worlds
          </span>
          <Link className="inline-flex min-h-11 items-center hover:underline" to="/about">
            About the archive
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
