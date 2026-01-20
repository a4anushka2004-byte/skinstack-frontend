import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `hover:text-white transition ${
      location.pathname === path
        ? "text-white font-medium"
        : "text-[var(--text-secondary)]"
    }`;

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[var(--bg-secondary)]">
      {/* Left */}
      <div>
        <h1 className="text-lg font-semibold">SkinStack Console</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          SYSTEM STATUS: OPERATIONAL
        </p>
      </div>

      {/* Right */}
      <nav className="flex items-center gap-6 text-sm">
        <Link to="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link to="/routine" className={linkClass("/routine")}>
          Routine
        </Link>
        <Link to="/diagnostics" className={linkClass("/diagnostics")}>
          Diagnostics
        </Link>

        <span
          className="ml-2 h-2 w-2 rounded-full bg-green-400"
          title="Active Session"
        />
      </nav>
    </header>
  );
}