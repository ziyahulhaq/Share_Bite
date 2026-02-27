const mongoose = require('mongoose');

const homeFoodSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1']
    },
    expiryDate: {
      type: Date,
      required: [true, 'Expiry date is required']
    },
    availableForDonation: {
      type: Boolean,
      default: false
    },
    reminderSent: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomeFood', homeFoodSchema);
