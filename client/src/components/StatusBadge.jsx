function StatusBadge({ status }) {
  const normalized = status || 'Fresh';
  const className =
    normalized === 'Fresh'
      ? 'badge fresh'
      : normalized === 'Expiring Soon'
      ? 'badge soon'
      : 'badge expired';

  return <span className={className}>{normalized}</span>;
}

export default StatusBadge;
