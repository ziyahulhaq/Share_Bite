import { ArrowRight, CalendarDays, ChefHat, Home, PackageCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const actions = [
  {
    title: 'Home',
    icon: Home,
    description: 'Track household food and send pre-expiry reminders.',
    path: '/home',
    tint: 'from-teal-50 to-white'
  },
  {
    title: 'Restaurants',
    icon: ChefHat,
    description: 'Manage bulk items and mark surplus donations quickly.',
    path: '/restaurants',
    tint: 'from-amber-50 to-white'
  },
  {
    title: 'Weddings / Events',
    icon: CalendarDays,
    description: 'Capture leftovers and notify nearby NGOs for pickup.',
    path: '/events',
    tint: 'from-rose-50 to-white'
  },
  {
    title: 'Available Food',
    icon: PackageCheck,
    description: 'View all added food from every section in one place.',
    path: '/available-food',
    tint: 'from-sky-50 to-white'
  }
];

function DashboardPage() {
  return (
    <section className="grid min-h-[calc(100vh-3.5rem)] content-start gap-6">
      <div className="flex flex-col justify-between gap-5 rounded-lg border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-lg border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Sparkles size={14} />
            Food Donation Dashboard
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            FoodShare Connect
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            A focused operations dashboard for tracking household food, restaurant surplus, event leftovers, and donation-ready inventory.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex lg:justify-end">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-2xl font-bold text-primary">4</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Sections</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-2xl font-bold text-accent">24/7</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Access</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => (
          <SectionCard key={action.path} action={action} />
        ))}
      </div>
    </section>
  );
}

function SectionCard({ action }) {
  const Icon = action.icon;

  return (
    <Link
      to={action.path}
      className={`group relative min-h-72 overflow-hidden rounded-lg border border-slate-200/80 bg-gradient-to-br ${action.tint} p-6 shadow-soft transition duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:border-teal-200 hover:shadow-glow`}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary/10 blur-2xl transition duration-300 group-hover:bg-secondary/20" />
      <div className="relative flex h-full flex-col">
        <span className="grid h-16 w-16 place-items-center rounded-lg border border-white bg-white text-primary shadow-sm transition duration-300 group-hover:scale-105 group-hover:text-secondary">
          <Icon size={31} />
        </span>
        <h2 className="mt-7 text-xl font-bold tracking-tight text-ink">{action.title}</h2>
        <p className="mt-3 max-w-xs text-sm leading-6 text-muted">{action.description}</p>
        <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm transition duration-300 group-hover:bg-secondary">
          Open Section
          <ArrowRight size={17} className="transition duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default DashboardPage;
