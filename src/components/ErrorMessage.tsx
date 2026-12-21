type ErrorMessageProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorMessage({
  title = 'Failed to load data',
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto my-6 flex max-w-md flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-lg font-bold text-red-600">
        !
      </div>

      <div className="space-y-1">
        <h2 className="text-base font-semibold text-red-900">{title}</h2>
        <p className="text-sm text-red-700">{message}</p>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Try again
        </button>
      )}
    </div>
  );
}
