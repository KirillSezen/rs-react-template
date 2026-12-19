import { Link, NavLink } from 'react-router';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-1 text-sm font-semibold ${isActive ? 'text-ocean after:absolute after:inset-x-0 after:-bottom-[12px] after:h-0.5 after:bg-ocean sm:after:-bottom-[13px]' : 'text-muted hover:text-ocean'}`;

function NavBar() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto w-full max-w-312 px-5 sm:px-8 xl:px-10 flex h-17 items-center justify-between sm:h-17.5">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2.5"
          aria-label="One piece catalog"
        >
          <span className="grid size-9 place-items-center rounded-md bg-ocean text-[#ecd4a0]">
            <svg
              aria-hidden="true"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <>
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </>
            </svg>
          </span>
          <span className="font-display text-[24px] font-bold tracking-[-.04em] text-ocean">
            One Piece Catalog
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-8">
          <NavLink to="/" end className={navClass}>
            Catalog
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
