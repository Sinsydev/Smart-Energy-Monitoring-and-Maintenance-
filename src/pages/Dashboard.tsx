 import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FaTools,
  FaShieldAlt,
  FaStream,
  FaPhoneAlt,
  FaUser,
} from "react-icons/fa";

export default function Dashboard() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    if (mobileOpen) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Updated items including Contact + Profile
  const items = [
    { to: "live-data", label: "Live Data Flow", icon: <FaStream /> },
    { to: "maintenance", label: "Maintenance", icon: <FaTools /> },
    { to: "safety", label: "Safety Monitoring", icon: <FaShieldAlt /> },
    { to: "contact", label: "Contact", icon: <FaPhoneAlt /> },
    { to: "profile", label: "Profile", icon: <FaUser /> },
  ];

  return (
    <div
      className="min-h-screen flex"
      style={{
        background: `linear-gradient(135deg, oklch(12.9% 0.042 264.695), oklch(13% 0.028 261.692))`,
      }}
    >
      {/* Sidebar (desktop) */}
      <aside className="hidden md:block w-64 bg-blue-900/80 backdrop-blur-md border-r border-white/10 shadow-lg">
        <div className="p-5 border-b border-white/10">
          <h1 className="text-lg font-bold text-white">Smart Home & Energy</h1>
          <p className="text-xs text-white/80">
            Maintenance & Safety Monitoring
          </p>
        </div>

        <nav className="p-4 flex flex-col gap-2">
          {items.map((it) => {
            const active = location.pathname.includes(`/dashboard/${it.to}`);
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                  active
                    ? "bg-linear-to-r from-blue-600 to-purple-600 text-white"
                    : "text-white/90 hover:bg-white/5"
                }`}
              >
                <span className="text-lg">{it.icon}</span>
                <span className="font-medium">{it.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-white/5">
          <button className="w-full px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white">
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile sidebar (overlay) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" id="mobile-menu">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-blue-900/90 p-4 overflow-auto">
            <div className="p-2 border-b border-white/10 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Menu</h2>
                  <div className="text-xs text-white/70">Smart Home</div>
                </div>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-white/70 p-1 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              {items.map((it) => (
                <Link key={it.to} to={it.to} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2 rounded-md text-white/90 hover:bg-white/5">
                  <span className="text-lg">{it.icon}</span>
                  <span className="font-medium">{it.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1">
        {/* Topbar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/8 bg-blue-950/30 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="md:hidden p-2 rounded bg-white/6 text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="text-white text-lg font-semibold">System Dashboard</div>
          </div>
          <div className="text-white/80 text-sm">Welcome back</div>
        </header>

        {/* Page Content */}
        <section className="p-6 min-h-[calc(100vh-64px)]">
          <Outlet />
        </section>
      </main>
    </div>
  );
}







