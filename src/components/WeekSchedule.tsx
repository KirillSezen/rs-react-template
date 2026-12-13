function WeekSchedule() {
  return (
    <aside className="rounded-[34px] border border-[#DED8CC] bg-[#FCF9F3]/85 p-7 shadow-[0_18px_50px_rgba(68,82,73,0.06)] sm:p-8">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C938D]">
            Coming up
          </p>
          <h2 className="font-display mt-1 text-2xl">This week</h2>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DED8CC] text-[#596A61] transition hover:bg-[#EAEFE7]"
          aria-label="Open location map"
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="18"
            viewBox="0 0 24 24"
            width="18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          >
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
            <path d="M9 3v15M15 6v15" />
          </svg>
        </button>
      </div>

      <div className="divide-y divide-[#E7E1D7]">forecast</div>
    </aside>
  );
}

export default WeekSchedule;
