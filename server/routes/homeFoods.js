const express = require('express');
const HomeFood = require('../models/HomeFood');
const { getFoodStatus } = require('../utils/foodStatus');
const { notifyExpiryReminder } = require('../utils/notifications');

const router = express.Router();

function validateHomePayload({ foodName, quantity, expiryDate }) {
  if (!foodName || !foodName.trim()) return 'Food name is required';
  if (!quantity || Number(quantity) <= 0) return 'Quantity must be greater than 0';
  if (!expiryDate || Number.isNaN(new Date(expiryDate).getTime())) return 'Valid expiry date is required';
  return null;
}

// Create home food item
router.post('/', async (req, res) => {
  try {
    const error = validateHomePayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await HomeFood.create({
      foodName: req.body.foodName,
      quantity: Number(req.body.quantity),
      expiryDate: req.body.expiryDate
    });

    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add home food item', error: err.message });
  }
});

// Read all home food items + derive status + send mock reminder for expiring soon items
router.get('/', async (req, res) => {
  try {
    const items = await HomeFood.find().sort({ createdAt: -1 });

    const response = [];
    for (const item of items) {
      const status = getFoodStatus(item.expiryDate);

      if (status === 'Expiring Soon' && !item.reminderSent) {
        notifyExpiryReminder(item, 'Home');
        item.reminderSent = true;
        await item.save();
      }

      response.push({
        ...item.toObject(),
        status
      });
    }

    return res.json(response);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch home food items', error: err.message });
  }
});

// Read one home food item
router.get('/:id', async (req, res) => {
  try {
    const item = await HomeFood.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Home food item not found' });

    return res.json({
      ...item.toObject(),
      status: getFoodStatus(item.expiryDate)
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch home food item', error: err.message });
  }
});

// Update home food item
router.put('/:id', async (req, res) => {
  try {
    const error = validateHomePayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await HomeFood.findByIdAndUpdate(
      req.params.id,
      {
        foodName: req.body.foodName,
        quantity: Number(req.body.quantity),
        expiryDate: req.body.expiryDate,
        reminderSent: false
      },
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: 'Home food item not found' });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update home food item', error: err.message });
  }
});

// Mark as available for donation
router.patch('/:id/donate', async (req, res) => {
  try {
    const item = await HomeFood.findByIdAndUpdate(
      req.params.id,
      { availableForDonation: true },
      { new: true }
    );

    if (!item) return res.status(404).json({ message: 'Home food item not found' });
    return res.json({ message: 'Item marked as available for donation', item });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to mark donation status', error: err.message });
  }
});

// Delete home food item
router.delete('/:id', async (req, res) => {
  try {
    const item = await HomeFood.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Home food item not found' });

    return res.json({ message: 'Home food item deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete home food item', error: err.message });
  }
});

module.exports = router;
