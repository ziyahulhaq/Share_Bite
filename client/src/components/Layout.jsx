import { useState } from 'react';
import { CalendarDays, ChefHat, Home, LayoutDashboard, Menu, PackageCheck, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Home', path: '/home', icon: Home },
  { label: 'Restaurants', path: '/restaurants', icon: ChefHat },
  { label: 'Weddings / Events', path: '/events', icon: CalendarDays },
  { label: 'Available Food', path: '/available-food', icon: PackageCheck }
];

function Layout({ children }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <div className="min-h-screen bg-appbg text-ink">
      <button
        type="button"
        className="fixed left-4 top-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/90 text-primary shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:border-secondary hover:text-secondary md:hidden"
        onClick={() => setIsSidebarOpen(true)}
        aria-label="Open navigation"
      >
        <Menu size={22} />
      </button>

      {isSidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm md:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close navigation overlay"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-slate-200/80 bg-white/90 px-4 py-5 shadow-soft backdrop-blur-xl transition-transform duration-300 md:w-20 md:translate-x-0 md:px-3 lg:w-72 lg:px-4 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-2">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3 text-left"
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary text-white shadow-glow">
              <ChefHat size={23} />
            </span>
            <span className="min-w-0 md:hidden lg:block">
              <span className="block text-base font-bold tracking-tight text-ink">FoodShare</span>
              <span className="block truncate text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Connect
              </span>
            </span>
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-primary md:hidden"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 grid gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`group flex h-12 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition duration-200 md:justify-center lg:justify-start ${
                  active
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-muted hover:-translate-y-0.5 hover:bg-teal-50 hover:text-primary'
                }`}
              >
                <Icon
                  size={20}
                  className={`shrink-0 transition ${active ? 'text-white' : 'text-slate-400 group-hover:text-primary'}`}
                />
                <span className="md:hidden lg:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-lg border border-teal-100 bg-teal-50/80 p-4 md:hidden lg:block">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Impact Console</p>
          <p className="mt-2 text-sm leading-6 text-muted">Coordinate surplus food, donations, and pickups in one place.</p>
        </div>
      </aside>

      <main className="min-h-screen w-full pl-0 transition-[padding] duration-300 md:pl-20 lg:pl-72">
        <div className="min-h-screen px-4 py-5 pt-20 sm:px-6 md:px-7 md:py-7 md:pt-7 xl:px-10">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
