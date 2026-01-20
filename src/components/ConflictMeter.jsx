export default function ConflictMeter() {
  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-white/10 p-5">
      <p className="text-xs text-[var(--text-secondary)] mb-4">
        CONFLICT INDEX
      </p>

      <div className="flex items-center justify-center h-32">
        <div className="relative h-24 w-24 rounded-full border-4 border-yellow-500/30 flex items-center justify-center">
          <span className="text-xl font-semibold text-yellow-400">12%</span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-yellow-400">
        LOW RISK DETECTED
      </p>
    </div>
  );
}