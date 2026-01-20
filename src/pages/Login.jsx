import AccessCard from "../components/AccessCard";

export default function Login() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--bg-secondary)_0%,_var(--bg-primary)_70%)] flex flex-col">
      
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4 text-sm text-[var(--text-secondary)]">
        <span className="font-semibold text-white">SkinStack</span>
        <div className="flex gap-4">
          <button className="hover:text-white">API Docs</button>
          <button className="hover:text-white">Support</button>
        </div>
      </header>

      {/* Center */}
      <main className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="mb-1 text-2xl font-semibold">
          SkinStack: Skincare Debug Console
        </h1>
        <p className="mb-8 text-sm text-[var(--text-secondary)]">
          Analytical skin health management interface
        </p>

        <AccessCard />
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-[var(--text-secondary)]">
        © 2024 SKIN_STACK SYSTEMS INC. // ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
}