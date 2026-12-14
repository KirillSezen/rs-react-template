interface SpinnerProps {
  label?: string;
}

export function Spinner({ label = 'Loading weather...' }: SpinnerProps) {
  return (
    <output aria-live="polite" className="flex flex-col items-center justify-center gap-3 py-8">
      <div
        aria-hidden="true"
        className="h-50 w-50 animate-spin rounded-full border-4 border-[#435C50]/20 border-t-[#435C50]"
      />
      <span className="text-xl text-[#788179]">{label}</span>
    </output>
  );
}
