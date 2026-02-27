const mockNGOs = [
  'Hope Kitchen NGO',
  'City Relief Network',
  'CareBridge Foundation'
];

/**
 * Mock reminder notification before expiry.
 */
function notifyExpiryReminder(foodItem, section) {
  const message = `[Reminder] ${section}: "${foodItem.foodName}" expires on ${new Date(foodItem.expiryDate).toDateString()}`;
  console.log(message);
  return message;
}

/**
 * Mock NGO pickup notification when event leftovers are donated.
 */
function notifyNearbyNGOs(eventFood) {
  const message = `Nearby NGOs Notified for Pickup: ${mockNGOs.join(', ')} for ${eventFood.foodName}`;
  console.log(message);
  return { message, ngos: mockNGOs };
}

module.exports = {
  mockNGOs,
  notifyExpiryReminder,
  notifyNearbyNGOs
};
