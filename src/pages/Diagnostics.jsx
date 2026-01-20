import ConflictCard from "../components/ConflictCard";
import Recommendation from "../components/Recommendation";

export default function Diagnostics() {
  const conflicts = [
    {
      title: "Retinol + Vitamin C Overlap",
      severity: "high",
      description:
        "Concurrent usage may cause irritation and compromise barrier integrity.",
    },
    {
      title: "Niacinamide Layering Delay",
      severity: "medium",
      description:
        "Insufficient absorption window detected between active layers.",
    },
  ];

  const recommendations = [
    "Move Vitamin C to AM routine only",
    "Introduce 20-minute delay before Retinol application",
    "Add barrier-repair moisturizer post-active",
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-6">
      <header className="mb-6">
        <h1 className="text-xl font-semibold">Diagnostics & Conflict Analysis</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Ingredient interaction & execution safety report
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Conflicts */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold tracking-wide">
            DETECTED CONFLICTS
          </h2>

          {conflicts.map((conflict, index) => (
            <ConflictCard key={index} {...conflict} />
          ))}
        </div>

        {/* Recommendations */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold tracking-wide">
            SYSTEM RECOMMENDATIONS
          </h2>

          {recommendations.map((rec, index) => (
            <Recommendation key={index} action={rec} />
          ))}
        </div>
      </div>
    </div>
  );
}