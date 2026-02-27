const express = require('express');
const RestaurantFood = require('../models/RestaurantFood');
const { getFoodStatus } = require('../utils/foodStatus');

const router = express.Router();

function validateRestaurantPayload({ foodName, quantity, expiryDate }) {
  if (!foodName || !foodName.trim()) return 'Food name is required';
  if (!quantity || Number(quantity) <= 0) return 'Quantity must be greater than 0';
  if (!expiryDate || Number.isNaN(new Date(expiryDate).getTime())) return 'Valid expiry date is required';
  return null;
}

// Create restaurant bulk food item
router.post('/', async (req, res) => {
  try {
    const error = validateRestaurantPayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await RestaurantFood.create({
      foodName: req.body.foodName,
      quantity: Number(req.body.quantity),
      expiryDate: req.body.expiryDate
    });

    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add restaurant food item', error: err.message });
  }
});

// Read all restaurant items with expiry status
router.get('/', async (req, res) => {
  try {
    const items = await RestaurantFood.find().sort({ createdAt: -1 });
    const response = items.map((item) => ({
      ...item.toObject(),
      status: getFoodStatus(item.expiryDate)
    }));

    return res.json(response);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch restaurant food items', error: err.message });
  }
});

// Read one restaurant item
router.get('/:id', async (req, res) => {
  try {
    const item = await RestaurantFood.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Restaurant food item not found' });

    return res.json({
      ...item.toObject(),
      status: getFoodStatus(item.expiryDate)
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch restaurant food item', error: err.message });
  }
});

// Update restaurant food item
router.put('/:id', async (req, res) => {
  try {
    const error = validateRestaurantPayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await RestaurantFood.findByIdAndUpdate(
      req.params.id,
      {
        foodName: req.body.foodName,
        quantity: Number(req.body.quantity),
        expiryDate: req.body.expiryDate
      },
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: 'Restaurant food item not found' });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update restaurant food item', error: err.message });
  }
});

// Mark restaurant item as available for donation (surplus)
router.patch('/:id/donate', async (req, res) => {
  try {
    const item = await RestaurantFood.findByIdAndUpdate(
      req.params.id,
      { availableForDonation: true },
      { new: true }
    );

    if (!item) return res.status(404).json({ message: 'Restaurant food item not found' });
    return res.json({ message: 'Surplus item marked as available for donation', item });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to mark donation status', error: err.message });
  }
});

// Delete restaurant item
router.delete('/:id', async (req, res) => {
  try {
    const item = await RestaurantFood.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Restaurant food item not found' });

    return res.json({ message: 'Restaurant food item deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete restaurant food item', error: err.message });
  }
});

module.exports = router;
