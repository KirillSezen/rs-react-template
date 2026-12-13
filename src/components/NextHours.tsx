function NextHours() {
  return (
    <section className="mt-5 rounded-[30px] border border-[#DED8CC] bg-[#FCF9F3]/70 px-5 py-6 sm:px-8">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-xl">A gentle afternoon</h2>
        <p className="hidden text-xs text-[#899089] sm:block">
          No rain expected for the next 6 hours
        </p>
      </div>
      <div className="grid grid-cols-6 divide-x divide-[#E6E0D6]">hours forecast</div>
    </section>
  );
}

export default NextHours;
