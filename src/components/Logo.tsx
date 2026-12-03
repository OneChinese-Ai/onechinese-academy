export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-lg text-white shadow-sm">
        中
      </span>
      <span className="text-lg tracking-tight">
        One<span className="text-brand-600">Chinese</span>
      </span>
    </span>
  );
}
