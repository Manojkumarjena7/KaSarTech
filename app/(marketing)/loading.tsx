export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]" role="status" aria-label="Loading page">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-[var(--color-brand-teal)] border-t-transparent animate-spin" />
        <span className="sr-only">Loading…</span>
      </div>
    </div>
  );
}
