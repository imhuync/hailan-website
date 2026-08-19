export default function Loading() {
  return (
    <div className="shell space-y-6 py-10" aria-busy="true" aria-label="Đang tải nội dung">
      <div className="h-4 w-28 animate-pulse rounded-[var(--radius-sm)] bg-[var(--line)]" />
      <div className="h-9 max-w-md animate-pulse rounded-[var(--radius-sm)] bg-[var(--line)]" />
      <div className="h-5 max-w-2xl animate-pulse rounded-[var(--radius-sm)] bg-[var(--surface-muted)]" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="aspect-square animate-pulse rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]" />
        ))}
      </div>
    </div>
  );
}
