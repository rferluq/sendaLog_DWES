export function CardsGridSkeleton({ count = 6 }) {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-72 rounded-md bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-9 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-36 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 h-5 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="mt-2 h-4 w-full rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 flex gap-2">
              <div className="h-6 w-16 rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-16 rounded-md bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-10 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2">
          <div className="h-9 w-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="h-9 w-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="h-64 w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="mt-6 h-8 w-2/3 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-20 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="mt-6 h-24 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
