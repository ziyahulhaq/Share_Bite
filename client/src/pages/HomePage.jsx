import { useEffect, useRef, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { homeFoodApi } from '../services/api';

const initialForm = {
  foodName: '',
  quantity: '',
  expiryDate: ''
};

function HomePage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [reminders, setReminders] = useState([]);

  const remindedIds = useRef(new Set());

  async function loadItems() {
    try {
      setLoading(true);
      const data = await homeFoodApi.getAll();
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

  useEffect(() => {
    const nextReminders = [];

    // Mock client-side reminder stream for newly expiring items.
    items.forEach((item) => {
      if (item.status === 'Expiring Soon' && !remindedIds.current.has(item._id)) {
        const reminderText = `Reminder: ${item.foodName} expires on ${new Date(item.expiryDate).toLocaleDateString()}`;
        console.log(`[Mock Notification] ${reminderText}`);
        nextReminders.push(reminderText);
        remindedIds.current.add(item._id);
      }
    });

    if (nextReminders.length > 0) {
      setReminders((prev) => [...nextReminders, ...prev].slice(0, 4));
    }
  }, [items]);

  function validate(values) {
    const nextErrors = {};
    if (!values.foodName.trim()) nextErrors.foodName = 'Food name is required';

    const quantity = Number(values.quantity);
    if (!values.quantity || Number.isNaN(quantity) || quantity <= 0) {
      nextErrors.quantity = 'Quantity must be greater than 0';
    }

    if (!values.expiryDate || Number.isNaN(new Date(values.expiryDate).getTime())) {
      nextErrors.expiryDate = 'A valid expiry date is required';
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
      setSubmitting(true);
      setErrors({});
      await homeFoodApi.create({
        foodName: form.foodName.trim(),
        quantity: Number(form.quantity),
        expiryDate: form.expiryDate
      });
      setForm(initialForm);
      setMessage('Home item added successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function onDonate(id) {
    try {
      await homeFoodApi.donate(id);
      setMessage('Item marked as available for donation.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function onDelete(id) {
    try {
      await homeFoodApi.remove(id);
      setMessage('Item deleted successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <h2>🏠 Home Food Tracker</h2>
        <p>Add household food items and monitor expiry before waste happens.</p>

        <form onSubmit={onSubmit} className="form-grid">
          <label>
            Food Name
            <input
              type="text"
              name="foodName"
              value={form.foodName}
              onChange={onInputChange}
              placeholder="Milk, Bread, Rice..."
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
              placeholder="2"
            />
            {errors.quantity && <small className="error-text">{errors.quantity}</small>}
          </label>

          <label>
            Expiry Date
            <input type="date" name="expiryDate" value={form.expiryDate} onChange={onInputChange} />
            {errors.expiryDate && <small className="error-text">{errors.expiryDate}</small>}
          </label>

          <button className="btn primary" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Add Food Item'}
          </button>
        </form>

        {message && <p className="info-text">{message}</p>}

        {reminders.length > 0 && (
          <div className="notice-box">
            <h4>Expiry Reminders</h4>
            <ul>
              {reminders.map((reminder) => (
                <li key={reminder}>{reminder}</li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <article className="panel">
        <h3>Added Items</h3>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No home food items added yet.</p>
        ) : (
          <div className="list-grid">
            {items.map((item) => (
              <div key={item._id} className="food-card">
                <div className="card-header">
                  <strong>{item.foodName}</strong>
                  <StatusBadge status={item.status} />
                </div>
                <p>Quantity: {item.quantity}</p>
                <p>Expiry: {new Date(item.expiryDate).toLocaleDateString()}</p>
                {item.availableForDonation && <span className="badge donation">Available for Donation</span>}

                <div className="card-actions">
                  <button
                    className="btn secondary"
                    onClick={() => onDonate(item._id)}
                    disabled={item.availableForDonation}
                  >
                    {item.availableForDonation ? 'Donation Enabled' : 'Mark Available for Donation'}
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

export default HomePage;
