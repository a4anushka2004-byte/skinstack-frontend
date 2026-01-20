export default function RoutineItem({ step, name, type, status }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/40 px-4 py-3 flex items-center justify-between">
      <div>
        <p className="text-xs text-[var(--text-secondary)]">
          STEP {step}
        </p>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-blue-400">{type}</p>
      </div>

      <span
        className={`text-xs px-2 py-1 rounded-md ${
          status === "safe"
            ? "bg-green-500/10 text-green-400"
            : "bg-yellow-500/10 text-yellow-400"
        }`}
      >
        {status.toUpperCase()}
      </span>
    </div>
  );
}