export default function SkeletonLoader({ label, className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-10 ${className}`}>
      <div className="skeleton animate-shimmer h-32 w-full rounded-xl2" />
      {label && (
        <p className="text-xs text-ink-600 dark:text-ivory-100/50 tracking-wide">{label}</p>
      )}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="surface p-4">
      <div className="skeleton animate-shimmer h-48 w-full rounded-lg mb-3" />
      <div className="skeleton animate-shimmer h-4 w-2/3 rounded" />
    </div>
  );
}
