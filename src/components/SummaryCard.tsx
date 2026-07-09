interface SummaryCardProps {
  label: string;
  value: number | string;
  sub?: string;
  accent?: 'blue' | 'purple' | 'amber' | 'red' | 'green' | 'gray';
}

// IBM Carbon data tokens
const accentStyles: Record<string, { bar: string; value: string }> = {
  blue:   { bar: '#0f62fe', value: '#0f62fe' },
  purple: { bar: '#8a3ffc', value: '#6929c4' },
  amber:  { bar: '#f1c21b', value: '#a56500' },
  red:    { bar: '#da1e28', value: '#da1e28' },
  green:  { bar: '#198038', value: '#198038' },
  gray:   { bar: '#525252', value: '#393939' },
};

export default function SummaryCard({ label, value, sub, accent = 'blue' }: SummaryCardProps) {
  const s = accentStyles[accent];
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        padding: '20px 16px 16px',
        borderTop: `3px solid ${s.bar}`,
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <p style={{ fontSize: '28px', fontWeight: 300, color: s.value, lineHeight: 1, letterSpacing: '-0.02em' }}>
        {value}
      </p>
      <p style={{ fontSize: '13px', fontWeight: 400, color: '#161616', lineHeight: 1.3 }}>{label}</p>
      {sub && <p style={{ fontSize: '11px', color: '#8d8d8d' }}>{sub}</p>}
    </div>
  );
}
