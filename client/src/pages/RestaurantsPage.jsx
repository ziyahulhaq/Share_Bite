import { useEffect, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { restaurantFoodApi } from '../services/api';

const initialForm = {
  foodName: '',
  quantity: '',
  expiryDate: ''
};

function RestaurantsPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  async function loadItems() {
    try {
      setLoading(true);
      const data = await restaurantFoodApi.getAll();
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
      setErrors({});
      await restaurantFoodApi.create({
        foodName: form.foodName.trim(),
        quantity: Number(form.quantity),
        expiryDate: form.expiryDate
      });
      setForm(initialForm);
      setMessage('Bulk food item added successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function onDonate(id) {
    try {
      await restaurantFoodApi.donate(id);
      setMessage('Surplus item marked as donation-ready.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function onDelete(id) {
    try {
      await restaurantFoodApi.remove(id);
      setMessage('Bulk food item deleted successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <h2>🍴 Restaurants - Bulk Food</h2>
        <p>Register surplus inventory and mark donation availability.</p>

        <form onSubmit={onSubmit} className="form-grid">
          <label>
            Food Name
            <input
              type="text"
              name="foodName"
              value={form.foodName}
              onChange={onInputChange}
              placeholder="Cooked rice tray, Bread boxes..."
            />
            {errors.foodName && <small className="error-text">{errors.foodName}</small>}
          </label>

          <label>
            Quantity (Bulk)
            <input
              type="number"
              name="quantity"
              min="1"
              value={form.quantity}
              onChange={onInputChange}
              placeholder="25"
            />
            {errors.quantity && <small className="error-text">{errors.quantity}</small>}
          </label>

          <label>
            Expiry Date
            <input type="date" name="expiryDate" value={form.expiryDate} onChange={onInputChange} />
            {errors.expiryDate && <small className="error-text">{errors.expiryDate}</small>}
          </label>

          <button className="btn primary" type="submit">
            Add Bulk Item
          </button>
        </form>

        {message && <p className="info-text">{message}</p>}
      </article>

      <article className="panel">
        <h3>Bulk Items</h3>
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No restaurant items added yet.</p>
        ) : (
          <div className="list-grid">
            {items.map((item) => (
              <div key={item._id} className="food-card">
                <div className="card-header">
                  <strong>{item.foodName}</strong>
                  <StatusBadge status={item.status} />
                </div>
                <p>Bulk Quantity: {item.quantity}</p>
                <p>Expiry: {new Date(item.expiryDate).toLocaleDateString()}</p>

                {item.availableForDonation && <span className="badge surplus">Surplus Donation</span>}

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

export default RestaurantsPage;
