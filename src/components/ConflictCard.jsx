export default function ConflictCard({ title, severity, description }) {
  const severityColor =
    severity === "high"
      ? "text-red-400 border-red-500/20 bg-red-500/10"
      : severity === "medium"
      ? "text-yellow-400 border-yellow-500/20 bg-yellow-500/10"
      : "text-green-400 border-green-500/20 bg-green-500/10";

  return (
    <div className={`rounded-lg border p-4 ${severityColor}`}>
      <h3 className="text-sm font-semibold mb-1">{title}</h3>
      <p className="text-xs opacity-90">{description}</p>
      <p className="mt-2 text-[10px] uppercase tracking-wider">
        Severity: {severity}
      </p>
    </div>
  );
}