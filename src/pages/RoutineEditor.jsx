import RoutineColumn from "../components/RoutineColumn";

export default function RoutineEditor() {
  const amRoutine = [
    { name: "Gentle Cleanser", type: "CLEANSER", status: "safe" },
    { name: "Niacinamide Serum", type: "SERUM", status: "safe" },
    { name: "Vitamin C", type: "ACTIVE", status: "warning" },
    { name: "Sunscreen SPF 50", type: "PROTECT", status: "safe" },
  ];

  const pmRoutine = [
    { name: "Oil Cleanser", type: "CLEANSER", status: "safe" },
    { name: "Retinol", type: "ACTIVE", status: "warning" },
    { name: "Moisturizer", type: "BARRIER", status: "safe" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-6">
      <header className="mb-6">
        <h1 className="text-xl font-semibold">Routine Stack Editor</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Sequence-based skincare execution pipeline
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RoutineColumn title="AM ROUTINE" routines={amRoutine} />
        <RoutineColumn title="PM ROUTINE" routines={pmRoutine} />
      </div>
    </div>
  );
}