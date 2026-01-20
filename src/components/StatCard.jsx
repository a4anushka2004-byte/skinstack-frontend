export default function StatCard({ title, value, status }) {
  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-white/10 p-5">
      <p className="text-xs text-[var(--text-secondary)] mb-2">
        {title}
      </p>
      <h2 className="text-2xl font-semibold mb-1">{value}</h2>
      <p className="text-xs text-blue-400">{status}</p>
    </div>
  );
}