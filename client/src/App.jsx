import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import HomePage from './pages/HomePage';
import RestaurantsPage from './pages/RestaurantsPage';
import EventsPage from './pages/EventsPage';
import AvailableFoodPage from './pages/AvailableFoodPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/available-food" element={<AvailableFoodPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
