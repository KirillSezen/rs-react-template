type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
};

const sizeClasses = {
  sm: 'h-5 w-5 border-2',
  md: 'h-25 w-25 border-4',
  lg: 'h-55 w-55 border-6',
};

export function Spinner({ size = 'lg', label = 'Loading...' }: SpinnerProps) {
  return (
    <output aria-live="polite" className="flex flex-col items-center justify-center gap-2 p-6">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-slate-300 border-t-blue-800`}
      />
      <span className="text-xl text-slate-500">{label}</span>
    </output>
  );
}
