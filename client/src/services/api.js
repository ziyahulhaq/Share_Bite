const STORAGE_KEYS = {
  home: 'foodshare_home_foods',
  restaurants: 'foodshare_restaurant_foods',
  events: 'foodshare_event_foods'
};

const mockNGOs = ['Hope Kitchen NGO', 'City Relief Network', 'CareBridge Foundation'];

function readList(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function buildId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function sortLatestFirst(list) {
  return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getFoodStatus(expiryDate) {
  const now = new Date();
  const expiry = new Date(expiryDate);

  const nowUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const expiryUTC = Date.UTC(expiry.getFullYear(), expiry.getMonth(), expiry.getDate());
  const diffInDays = Math.ceil((expiryUTC - nowUTC) / (1000 * 60 * 60 * 24));

  if (diffInDays < 0) return 'Expired';
  if (diffInDays <= 2) return 'Expiring Soon';
  return 'Fresh';
}

function enrichWithStatus(item) {
  return { ...item, status: getFoodStatus(item.expiryDate) };
}

function normalizeStoredItem(item) {
  return {
    ...item,
    availableForDonation: Boolean(item.availableForDonation),
    isBooked: Boolean(item.isBooked),
    bookedAt: item.bookedAt || null
  };
}

function createStorageApi(key, { withStatus = false, onDonate } = {}) {
  return {
    async getAll() {
      const list = sortLatestFirst(readList(key).map(normalizeStoredItem));
      return withStatus ? list.map(enrichWithStatus) : list;
    },

    async create(payload) {
      const now = new Date().toISOString();
      const item = {
        _id: buildId(),
        ...payload,
        availableForDonation: Boolean(payload.availableForDonation),
        isBooked: false,
        bookedAt: null,
        createdAt: now,
        updatedAt: now
      };

      const list = readList(key);
      list.push(item);
      writeList(key, list);
      return item;
    },

    async update(id, payload) {
      const list = readList(key);
      const index = list.findIndex((item) => item._id === id);
      if (index === -1) throw new Error('Item not found');

      const updated = {
        ...list[index],
        ...payload,
        updatedAt: new Date().toISOString()
      };
      list[index] = updated;
      writeList(key, list);
      return updated;
    },

    async donate(id) {
      const list = readList(key);
      const index = list.findIndex((item) => item._id === id);
      if (index === -1) throw new Error('Item not found');

      const updated = {
        ...list[index],
        availableForDonation: true,
        updatedAt: new Date().toISOString()
      };
      list[index] = updated;
      writeList(key, list);

      if (onDonate) return onDonate(updated);
      return { message: 'Item marked as available for donation', item: updated };
    },

    async book(id) {
      const list = readList(key);
      const index = list.findIndex((item) => item._id === id);
      if (index === -1) throw new Error('Item not found');

      const updated = {
        ...list[index],
        isBooked: true,
        bookedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      list[index] = updated;
      writeList(key, list);

      return { message: 'Food booked successfully', item: updated };
    },

    async remove(id) {
      const list = readList(key);
      const next = list.filter((item) => item._id !== id);
      writeList(key, next);
      return { message: 'Item deleted' };
    }
  };
}

export const homeFoodApi = createStorageApi(STORAGE_KEYS.home, { withStatus: true });

export const restaurantFoodApi = createStorageApi(STORAGE_KEYS.restaurants, { withStatus: true });

export const eventFoodApi = createStorageApi(STORAGE_KEYS.events, {
  onDonate(item) {
    const updatedItem = {
      ...item,
      ngoNotifiedAt: new Date().toISOString()
    };

    const list = readList(STORAGE_KEYS.events);
    const index = list.findIndex((entry) => entry._id === updatedItem._id);
    if (index !== -1) {
      list[index] = updatedItem;
      writeList(STORAGE_KEYS.events, list);
    }

    return {
      message: 'Nearby NGOs Notified for Pickup',
      notification: {
        message: `Nearby NGOs Notified for Pickup: ${mockNGOs.join(', ')}`,
        ngos: mockNGOs
      },
      item: updatedItem
    };
  }
});
