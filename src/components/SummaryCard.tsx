interface SummaryCardProps {
  label: string;
  value: number | string;
  sub?: string;
  accent?: 'blue' | 'purple' | 'amber' | 'red' | 'green' | 'gray';
  onClick?: () => void;
}

const accentStyles: Record<string, { bar: string; value: string; bg: string }> = {
  blue:   { bar: 'bg-blue-500',   value: 'text-blue-700',   bg: 'hover:bg-blue-50/40' },
  purple: { bar: 'bg-purple-500', value: 'text-purple-700', bg: 'hover:bg-purple-50/40' },
  amber:  { bar: 'bg-amber-400',  value: 'text-amber-700',  bg: 'hover:bg-amber-50/40' },
  red:    { bar: 'bg-red-400',    value: 'text-red-600',    bg: 'hover:bg-red-50/40' },
  green:  { bar: 'bg-green-500',  value: 'text-green-700',  bg: 'hover:bg-green-50/40' },
  gray:   { bar: 'bg-gray-400',   value: 'text-gray-700',   bg: 'hover:bg-gray-50/60' },
};

export default function SummaryCard({ label, value, sub, accent = 'blue', onClick }: SummaryCardProps) {
  const s = accentStyles[accent];
  return (
    <div
      onClick={onClick}
      className={`card p-5 flex flex-col gap-2 transition-colors duration-150 ${onClick ? `cursor-pointer ${s.bg}` : ''}`}
    >
      <div className={`w-8 h-1 rounded-full ${s.bar}`} />
      <p className={`text-3xl font-bold leading-none ${s.value}`}>{value}</p>
      <div>
        <p className="text-sm font-semibold text-gray-700 leading-snug">{label}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
