const express = require('express');
const EventFood = require('../models/EventFood');
const { notifyNearbyNGOs } = require('../utils/notifications');

const router = express.Router();

function validateEventPayload({ eventName, foodName, quantity }) {
  if (!eventName || !eventName.trim()) return 'Event name is required';
  if (!foodName || !foodName.trim()) return 'Leftover food name is required';
  if (!quantity || Number(quantity) <= 0) return 'Quantity must be greater than 0';
  return null;
}

// Create event leftover record
router.post('/', async (req, res) => {
  try {
    const error = validateEventPayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await EventFood.create({
      eventName: req.body.eventName,
      foodName: req.body.foodName,
      quantity: Number(req.body.quantity)
    });

    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add event leftover item', error: err.message });
  }
});

// Read all event leftovers
router.get('/', async (req, res) => {
  try {
    const items = await EventFood.find().sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch event food items', error: err.message });
  }
});

// Read one event leftover
router.get('/:id', async (req, res) => {
  try {
    const item = await EventFood.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Event food item not found' });

    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch event food item', error: err.message });
  }
});

// Update event leftover
router.put('/:id', async (req, res) => {
  try {
    const error = validateEventPayload(req.body);
    if (error) return res.status(400).json({ message: error });

    const item = await EventFood.findByIdAndUpdate(
      req.params.id,
      {
        eventName: req.body.eventName,
        foodName: req.body.foodName,
        quantity: Number(req.body.quantity)
      },
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: 'Event food item not found' });
    return res.json(item);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update event food item', error: err.message });
  }
});

// Mark event leftovers as donation-ready and notify NGOs
router.patch('/:id/donate', async (req, res) => {
  try {
    const item = await EventFood.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Event food item not found' });

    item.availableForDonation = true;
    item.ngoNotifiedAt = new Date();
    await item.save();

    const notification = notifyNearbyNGOs(item);

    return res.json({
      message: 'Nearby NGOs Notified for Pickup',
      notification,
      item
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to mark donation status', error: err.message });
  }
});

// Delete event leftover
router.delete('/:id', async (req, res) => {
  try {
    const item = await EventFood.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Event food item not found' });

    return res.json({ message: 'Event food item deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete event food item', error: err.message });
  }
});

module.exports = router;
