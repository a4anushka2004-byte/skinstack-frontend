export default function Recommendation({ action }) {
  return (
    <div className="rounded-md bg-black/40 border border-white/10 px-4 py-3 text-sm">
      <span className="text-blue-400">➜ SYSTEM ADJUSTMENT:</span>{" "}
      <span className="text-[var(--text-primary)]">{action}</span>
    </div>
  );
}