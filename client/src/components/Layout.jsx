import { Link, useLocation } from 'react-router-dom';

function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Food Donation Dashboard</p>
          <h1>FoodShare Connect</h1>
        </div>
        <nav className="topnav">
          <Link className={location.pathname === '/' ? 'nav-link active' : 'nav-link'} to="/">
            Dashboard
          </Link>
          <Link className={location.pathname === '/home' ? 'nav-link active' : 'nav-link'} to="/home">
            Home
          </Link>
          <Link
            className={location.pathname === '/restaurants' ? 'nav-link active' : 'nav-link'}
            to="/restaurants"
          >
            Restaurants
          </Link>
          <Link className={location.pathname === '/events' ? 'nav-link active' : 'nav-link'} to="/events">
            Events
          </Link>
          <Link
            className={location.pathname === '/available-food' ? 'nav-link active' : 'nav-link'}
            to="/available-food"
          >
            Available Food
          </Link>
        </nav>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}

export default Layout;
