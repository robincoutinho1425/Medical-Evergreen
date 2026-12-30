const styles = {
  'In Stock': 'bg-success-container text-on-success-container',
  'Expiring Soon': 'bg-warning-container text-on-warning-container',
  'Out of Stock': 'bg-light-error-container text-light-on-error-container',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
        styles[status] ?? styles['Out of Stock']
      }`}
    >
      {status}
    </span>
  );
}