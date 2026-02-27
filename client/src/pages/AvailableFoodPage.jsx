import { useEffect, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { eventFoodApi, homeFoodApi, restaurantFoodApi } from '../services/api';

function AvailableFoodPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  async function loadAllFoods() {
    try {
      setLoading(true);
      const [homeItems, restaurantItems, eventItems] = await Promise.all([
        homeFoodApi.getAll(),
        restaurantFoodApi.getAll(),
        eventFoodApi.getAll()
      ]);

      const merged = [
        ...homeItems.map((item) => ({
          ...item,
          source: 'Home',
          displayTitle: item.foodName
        })),
        ...restaurantItems.map((item) => ({
          ...item,
          source: 'Restaurant',
          displayTitle: item.foodName
        })),
        ...eventItems.map((item) => ({
          ...item,
          source: 'Event',
          displayTitle: item.foodName
        }))
      ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setItems(merged);
      setMessage('');
    } catch (error) {
      setMessage(error.message || 'Failed to load available food');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllFoods();
  }, []);

  const donationCount = items.filter((item) => item.availableForDonation).length;
  const bookedCount = items.filter((item) => item.isBooked).length;

  function getApiBySource(source) {
    if (source === 'Home') return homeFoodApi;
    if (source === 'Restaurant') return restaurantFoodApi;
    return eventFoodApi;
  }

  async function onBookFood(item) {
    try {
      const api = getApiBySource(item.source);
      const result = await api.book(item._id);
      setMessage(result.message || `${item.displayTitle} marked as booked.`);
      await loadAllFoods();
    } catch (error) {
      setMessage(error.message || 'Failed to book food');
    }
  }

  return (
    <section className="panel">
      <div className="available-header">
        <div>
          <h2>🥗 Available Food</h2>
          <p>All food items added from Home, Restaurants, and Events are listed below.</p>
        </div>
        <button className="btn secondary" onClick={loadAllFoods}>
          Refresh
        </button>
      </div>

      <div className="available-stats">
        <span className="badge neutral">Total Items: {items.length}</span>
        <span className="badge donation">Donation Ready: {donationCount}</span>
        <span className="badge booked">Booked: {bookedCount}</span>
      </div>

      {message && <p className="info-text">{message}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>No food added yet. Add items in Home, Restaurants, or Events first.</p>
      ) : (
        <div className="list-grid">
          {items.map((item) => (
            <div key={`${item.source}-${item._id}`} className="food-card">
              <div className="card-header">
                <strong>{item.displayTitle}</strong>
                {item.status ? <StatusBadge status={item.status} /> : <span className="badge neutral">No Expiry</span>}
              </div>

              <p>
                Source: <span className="source-pill">{item.source}</span>
              </p>

              {item.eventName && <p>Event: {item.eventName}</p>}
              <p>Quantity: {item.quantity}</p>
              {item.expiryDate && <p>Expiry: {new Date(item.expiryDate).toLocaleDateString()}</p>}
              <p>Added: {new Date(item.createdAt).toLocaleString()}</p>

              {item.availableForDonation ? (
                <span className="badge donation">Available for Donation</span>
              ) : (
                <span className="badge neutral">Not Marked for Donation</span>
              )}

              {item.isBooked && <span className="badge booked">Booked</span>}

              <div className="card-actions">
                <button
                  className="btn primary"
                  onClick={() => onBookFood(item)}
                  disabled={item.isBooked}
                >
                  {item.isBooked ? 'Booked' : 'Book Food'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AvailableFoodPage;
