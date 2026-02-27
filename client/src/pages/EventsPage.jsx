import { useEffect, useState } from 'react';
import { eventFoodApi } from '../services/api';

const initialForm = {
  eventName: '',
  foodName: '',
  quantity: ''
};

function EventsPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  async function loadItems() {
    try {
      setLoading(true);
      const data = await eventFoodApi.getAll();
      setItems(data.filter((item) => !item.isBooked));
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function validate(values) {
    const nextErrors = {};
    if (!values.eventName.trim()) nextErrors.eventName = 'Event name is required';
    if (!values.foodName.trim()) nextErrors.foodName = 'Leftover food name is required';

    const quantity = Number(values.quantity);
    if (!values.quantity || Number.isNaN(quantity) || quantity <= 0) {
      nextErrors.quantity = 'Quantity must be greater than 0';
    }

    return nextErrors;
  }

  function onInputChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      setErrors({});
      await eventFoodApi.create({
        eventName: form.eventName.trim(),
        foodName: form.foodName.trim(),
        quantity: Number(form.quantity)
      });
      setForm(initialForm);
      setMessage('Event leftover food saved successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function onDonate(id) {
    try {
      const result = await eventFoodApi.donate(id);
      const notificationMessage = result?.message || 'Nearby NGOs Notified for Pickup';
      // Mock NGO notification behavior requested for event donations.
      console.log(`[Mock NGO Notification] ${notificationMessage}`);
      alert(notificationMessage);
      setMessage(notificationMessage);
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function onDelete(id) {
    try {
      await eventFoodApi.remove(id);
      setMessage('Event item deleted successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <h2>💍 Weddings / Events</h2>
        <p>Log post-event leftovers and trigger NGO pickup notifications.</p>

        <form onSubmit={onSubmit} className="form-grid">
          <label>
            Event Name
            <input
              type="text"
              name="eventName"
              value={form.eventName}
              onChange={onInputChange}
              placeholder="Ayesha Wedding Reception"
            />
            {errors.eventName && <small className="error-text">{errors.eventName}</small>}
          </label>

          <label>
            Leftover Food Name
            <input
              type="text"
              name="foodName"
              value={form.foodName}
              onChange={onInputChange}
              placeholder="Biryani, Pasta..."
            />
            {errors.foodName && <small className="error-text">{errors.foodName}</small>}
          </label>

          <label>
            Quantity
            <input
              type="number"
              name="quantity"
              min="1"
              value={form.quantity}
              onChange={onInputChange}
              placeholder="15"
            />
            {errors.quantity && <small className="error-text">{errors.quantity}</small>}
          </label>

          <button className="btn primary" type="submit">
            Save Event Leftover
          </button>
        </form>

        {message && <p className="info-text">{message}</p>}
      </article>

      <article className="panel">
        <h3>Event Leftovers</h3>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No event leftovers logged yet.</p>
        ) : (
          <div className="list-grid">
            {items.map((item) => (
              <div key={item._id} className="food-card">
                <div className="card-header">
                  <strong>{item.foodName}</strong>
                  {item.availableForDonation ? (
                    <span className="badge donation">Available for Donation</span>
                  ) : (
                    <span className="badge neutral">Pending</span>
                  )}
                </div>
                <p>Event: {item.eventName}</p>
                <p>Quantity: {item.quantity}</p>

                {item.ngoNotifiedAt && (
                  <p className="small-text">NGOs notified: {new Date(item.ngoNotifiedAt).toLocaleString()}</p>
                )}

                <div className="card-actions">
                  <button
                    className="btn secondary"
                    onClick={() => onDonate(item._id)}
                    disabled={item.availableForDonation}
                  >
                    {item.availableForDonation
                      ? 'NGOs Already Notified'
                      : 'Mark Available for Donation & Notify NGOs'}
                  </button>
                  <button className="btn ghost" onClick={() => onDelete(item._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}

export default EventsPage;
