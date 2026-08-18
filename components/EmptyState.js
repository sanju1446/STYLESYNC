export default function EmptyState({ title, action }) {
  return (
    <div className="surface flex flex-col items-center justify-center gap-4 px-6 py-16 text-center animate-fadeUp">
      <p className="max-w-xs text-sm text-ink-600 dark:text-ivory-100/60">{title}</p>
      {action}
    </div>
  );
}
