const mongoose = require('mongoose');

const eventFoodSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: [true, 'Event name is required'],
      trim: true
    },
    foodName: {
      type: String,
      required: [true, 'Leftover food name is required'],
      trim: true
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1']
    },
    availableForDonation: {
      type: Boolean,
      default: false
    },
    ngoNotifiedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('EventFood', eventFoodSchema);
