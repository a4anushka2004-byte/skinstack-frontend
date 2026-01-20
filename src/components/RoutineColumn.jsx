import RoutineItem from "./RoutineItem";

export default function RoutineColumn({ title, routines }) {
  return (
    <div className="rounded-xl bg-[var(--bg-card)] border border-white/10 p-5">
      <h3 className="mb-4 text-sm font-semibold tracking-wide">
        {title}
      </h3>

      <div className="space-y-3">
        {routines.map((item, index) => (
          <RoutineItem
            key={index}
            step={index + 1}
            name={item.name}
            type={item.type}
            status={item.status}
          />
        ))}
      </div>
    </div>
  );
}