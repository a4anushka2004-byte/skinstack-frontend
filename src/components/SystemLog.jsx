export default function SystemLog() {
  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-white/10 p-5 h-full">
      <p className="text-xs text-[var(--text-secondary)] mb-4">
        SYSTEM LOGS
      </p>

      <ul className="space-y-3 text-xs">
        <li className="text-green-400">✔ Routine parsed successfully</li>
        <li className="text-yellow-400">⚠ Mild ingredient overlap detected</li>
        <li className="text-blue-400">ℹ Skin profile synced</li>
        <li className="text-[var(--text-secondary)]">… awaiting further input</li>
      </ul>
    </div>
  );
}