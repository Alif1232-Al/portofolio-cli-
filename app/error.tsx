"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-on-surface px-4">
      <div className="text-center space-y-6 max-w-md">
        <div>
          <span className="material-symbols-outlined text-5xl text-error mb-4 block">error</span>
          <h2 className="text-xl font-headline-md text-primary">System Error</h2>
          <p className="mt-2 text-sm text-on-surface-variant font-mono">
            {error.message || "An unexpected error occurred."}
          </p>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
        >
          <span className="material-symbols-outlined text-sm">refresh</span>
          Try Again
        </button>
      </div>
    </div>
  );
}
