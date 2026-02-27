import { Link } from 'react-router-dom';

const actions = [
  {
    title: 'Home',
    emoji: '🏠',
    description: 'Track household food and send pre-expiry reminders.',
    path: '/home',
    colorClass: 'card-home'
  },
  {
    title: 'Restaurants',
    emoji: '🍴',
    description: 'Manage bulk items and mark surplus donations quickly.',
    path: '/restaurants',
    colorClass: 'card-restaurant'
  },
  {
    title: 'Weddings / Events',
    emoji: '💍',
    description: 'Capture leftovers and notify nearby NGOs for pickup.',
    path: '/events',
    colorClass: 'card-event'
  },
  {
    title: 'Available Food',
    emoji: '🥗',
    description: 'View all added food from every section in one place.',
    path: '/available-food',
    colorClass: 'card-available'
  }
];

function DashboardPage() {
  return (
    <section>
      <div className="dashboard-intro">
        <h2>Choose a section</h2>
        <p>Each flow supports donation marking, persistence, and a focused operational view.</p>
      </div>

      <div className="dashboard-grid">
        {actions.map((action) => (
          <Link key={action.path} to={action.path} className={`dashboard-card ${action.colorClass}`}>
            <span className="card-emoji">{action.emoji}</span>
            <h3>{action.title}</h3>
            <p>{action.description}</p>
            <span className="card-link">Open Section -&gt;</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default DashboardPage;
