interface StatusBadgeProps {
  status: 'new' | 'processing' | 'delivered' | 'amended';
  label?: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);
  
  const styles = {
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    processing: 'bg-amber-50 text-amber-700 border-amber-200',
    delivered: 'bg-green-50 text-green-700 border-green-200',
    amended: 'bg-orange-50 text-orange-700 border-orange-200',
  };

  return (
    <span
      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide border ${styles[status]}`}
    >
      {displayLabel}
    </span>
  );
}
