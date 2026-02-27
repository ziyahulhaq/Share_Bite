/**
 * Returns freshness status based on expiry date.
 */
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

module.exports = { getFoodStatus };
