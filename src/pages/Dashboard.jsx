import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ConflictMeter from "../components/ConflictMeter";
import SystemLog from "../components/SystemLog";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="SKIN PROFILE"
              value="Combination"
              status="STABLE"
            />
            <StatCard
              title="ACTIVE ROUTINES"
              value="3"
              status="SYNCED"
            />
            <StatCard
              title="INGREDIENTS"
              value="14"
              status="ANALYZED"
            />
          </div>

          <ConflictMeter />
        </div>

        {/* Right Section */}
        <SystemLog />
      </main>
    </div>
  );
}