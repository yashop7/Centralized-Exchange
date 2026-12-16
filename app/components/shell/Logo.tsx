import { cn } from "@/lib/utils";

/** The exchange mark: two offset slashes, as in BTC / USDC. Same shape as app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "border-apple inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-surface text-heading",
        className,
      )}
    >
      <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 64 64" width="19">
        <path d="M19 18H32L21 58H8Z" fill="currentColor" />
        <path d="M43 6H56L45 46H32Z" fill="var(--brand)" />
      </svg>
    </span>
  );
}
