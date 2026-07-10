import { DataQualityIssue } from '../utils/launchUtils';

interface Props {
  issues: DataQualityIssue[];
  total: number;
  onDismiss: () => void;
  dismissed: boolean;
}

export default function DataQualityBanner({ issues, total, onDismiss, dismissed }: Props) {
  if (dismissed || issues.length === 0) return null;

  // The two headline numbers that matter most
  const unknownNfi    = issues.find(i => i.field === 'nfiOrNpi');
  const unknownTier   = issues.find(i => i.field === 'tier');
  const tbdQuarter    = issues.find(i => i.field === 'targetQuarter');
  const tbdDate       = issues.find(i => i.field === 'announcementDate');

  const highlights = [
    unknownNfi   && { label: 'NFI/NPI unclassified', count: unknownNfi.records.length },
    unknownTier  && { label: 'Tier unknown',          count: unknownTier.records.length },
    tbdQuarter   && { label: 'Quarter TBD',           count: tbdQuarter.records.length },
    tbdDate      && { label: 'Ann. date TBD',         count: tbdDate.records.length },
  ].filter(Boolean) as { label: string; count: number }[];

  // Severity: if >50% of records have gaps it's high
  const maxGap = Math.max(...highlights.map(h => h.count));
  const pct    = Math.round((maxGap / total) * 100);
  const isHigh = pct >= 50;

  return (
    <div style={{
      backgroundColor: isHigh ? '#fff8e1' : '#fdf6dd',
      borderLeft: `4px solid ${isHigh ? '#f1c21b' : '#a56500'}`,
      border: `1px solid ${isHigh ? '#f1c21b' : '#e8b84b'}`,
      borderLeftWidth: '4px',
      padding: '14px 20px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: '16px',
      fontFamily: "'IBM Plex Sans', Arial, sans-serif",
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1, minWidth: 0 }}>
        {/* Warning icon */}
        <span style={{ fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>⚠</span>

        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#7d4e00', marginBottom: '4px' }}>
            Data completeness check — {pct}% of launches have fields needing attention before executive reporting.
          </p>

          {/* Highlight pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
            {highlights.map((h, i) => (
              <span key={i} style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '2px 10px',
                backgroundColor: '#ffffff',
                color: '#a56500',
                border: '1px solid #f1c21b',
              }}>
                {h.count} · {h.label}
              </span>
            ))}
          </div>

          <p style={{ fontSize: '12px', color: '#a56500' }}>
            These records may need PMM follow-up. Scroll to{' '}
            <span style={{ fontWeight: 600 }}>Operations &amp; Data Quality</span> for the full breakdown.
          </p>
        </div>
      </div>

      {/* Dismiss */}
      <button
        onClick={onDismiss}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#a56500',
          fontSize: '16px',
          lineHeight: 1,
          padding: '2px',
          flexShrink: 0,
        }}
        aria-label="Dismiss data quality banner"
      >
        ✕
      </button>
    </div>
  );
}
