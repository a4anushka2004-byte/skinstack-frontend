import { useNavigate } from "react-router-dom";

export default function AccessCard() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-md rounded-xl bg-[var(--bg-card)]/80 backdrop-blur border border-white/10 shadow-xl p-6">
      
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
          🔒
        </div>
        <h2 className="text-lg font-semibold">Access Console</h2>
        <p className="text-xs text-[var(--text-secondary)] tracking-wide">
          AUTHORIZED PERSONNEL ONLY
        </p>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="mb-1 block text-xs text-[var(--text-secondary)]">
          ACCESS_ID
        </label>
        <input
          type="email"
          placeholder="Enter administrative email"
          className="w-full rounded-md bg-black/40 border border-white/10 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* Key */}
      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-[var(--text-secondary)]">
          <span>ENCRYPTION_KEY</span>
          <button
            type="button"
            className="text-blue-400 hover:underline"
          >
            RESET KEY
          </button>
        </div>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full rounded-md bg-black/40 border border-white/10 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* ENTER BUTTON — FIXED */}
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="w-full rounded-md bg-blue-600 hover:bg-blue-700 transition py-2 text-sm font-medium cursor-pointer"
      >
        Enter Console →
      </button>

      {/* Footer Status */}
      <div className="mt-4 rounded-md bg-black/40 px-3 py-2 text-xs text-yellow-400 border border-yellow-500/20">
        ● NO DIAGNOSTIC DATA LOADED
      </div>
    </div>
  );
}