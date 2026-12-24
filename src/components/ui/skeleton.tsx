import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-stone-200/80", className)} />;
}

function Loading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p role="status" className="sr-only">Loading…</p>
      <div aria-hidden>{children}</div>
    </div>
  );
}

export function ProviderCardSkeleton() {
  return (
    <div className="rounded-[var(--radius-card)] bg-surface p-5 ring-1 ring-line/70">
      <div className="flex gap-4">
        <Skeleton className="size-14 shrink-0 rounded-2xl" />
        <div className="flex-1 space-y-2.5 pt-1">
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-3 w-2/5" />
          <Skeleton className="h-5 w-28 rounded-full" />
        </div>
      </div>
      <Skeleton className="mt-5 h-3 w-full" />
      <Skeleton className="mt-2.5 h-3 w-4/5" />
      <Skeleton className="mt-6 h-3 w-1/2" />
      <Skeleton className="mt-2.5 h-3 w-2/5" />
    </div>
  );
}

/** Placeholder for pages inside the signed-in app shell. */
export function AppPageSkeleton() {
  return (
    <Loading>
      <Skeleton className="h-8 w-56" />
      <Skeleton className="mt-3 h-4 w-full max-w-md" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line/70">
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="mt-4 h-3 w-full" />
            <Skeleton className="mt-2.5 h-3 w-3/4" />
          </div>
        ))}
      </div>
    </Loading>
  );
}

export function DirectorySkeleton() {
  return (
    <Loading className="container-page py-10 sm:py-12">
      <Skeleton className="h-10 w-full max-w-md" />
      <Skeleton className="mt-4 h-4 w-full max-w-xl" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr]">
        <Skeleton className="h-16 rounded-3xl lg:h-[36rem]" />
        <div>
          <Skeleton className="h-6 w-32" />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => <ProviderCardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    </Loading>
  );
}
