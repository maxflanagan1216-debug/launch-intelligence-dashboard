import { useState } from 'react';
import { DataQualityIssue } from '../utils/launchUtils';
import { LaunchRecord } from '../types/launch';

interface DataQualityPanelProps { issues: DataQualityIssue[] }

export default function DataQualityPanel({ issues }: DataQualityPanelProps) {
  const [expandedField, setExpandedField] = useState<string | null>(null);

  if (issues.length === 0) {
    return (
      <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0', padding: '24px' }}>
        <SectionHeader />
        <p style={{ fontSize: '14px', color: '#198038', marginTop: '12px' }}>✓ No data quality issues detected.</p>
      </div>
    );
  }

  const expanded = issues.find(i => i.field === expandedField) ?? null;

  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0' }}>

      {/* Header */}
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #e0e0e0' }}>
        <SectionHeader />
        <p style={{ fontSize: '14px', color: '#525252', marginTop: '4px' }}>
          These records may need follow-up before the dashboard is used for executive reporting.
        </p>
      </div>

      {/* Issue tiles — Carbon-style inline notifications */}
      <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1px', backgroundColor: '#e0e0e0' }}>
        {issues.map((issue) => {
          const isActive = expandedField === issue.field;
          return (
            <button
              key={issue.field}
              onClick={() => setExpandedField(isActive ? null : issue.field)}
              style={{
                backgroundColor: isActive ? '#fdf6dd' : '#ffffff',
                border: 'none',
                borderLeft: isActive ? '3px solid #f1c21b' : '3px solid transparent',
                padding: '16px',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                transition: 'background-color 0.1s, border-color 0.1s',
                fontFamily: "'IBM Plex Sans', Arial, sans-serif",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = '#f4f4f4'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = '#ffffff'; }}
            >
              <span style={{ fontSize: '28px', fontWeight: 300, color: isActive ? '#a56500' : '#161616', lineHeight: 1, letterSpacing: '-0.02em' }}>
                {issue.records.length}
              </span>
              <span style={{ fontSize: '12px', color: '#525252', lineHeight: 1.3 }}>{issue.label}</span>
              <span style={{ fontSize: '11px', color: isActive ? '#a56500' : '#8d8d8d', marginTop: '4px' }}>
                {isActive ? '▲ collapse' : '▼ view records'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expanded table */}
      {expanded && (
        <div style={{ borderTop: '3px solid #f1c21b', margin: '0 16px 16px' }}>
          <div style={{ backgroundColor: '#fdf6dd', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1c21b' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#a56500' }}>{expanded.label}</span>
            <span style={{ fontSize: '12px', color: '#a56500' }}>{expanded.records.length} record{expanded.records.length !== 1 ? 's' : ''}</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '1px solid #e0e0e0' }}>
                  {['Product Name', 'Portfolio', 'Quarter', 'Affected Value'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#525252', borderRight: '1px solid #e0e0e0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expanded.records.map((r: LaunchRecord, i: number) => (
                  <tr key={i} style={{ borderBottom: '1px solid #e0e0e0', backgroundColor: i % 2 === 0 ? '#ffffff' : '#f4f4f4' }}>
                    <td style={{ padding: '10px 16px', fontWeight: 500, color: '#161616', borderRight: '1px solid #e0e0e0' }}>{r.productName}</td>
                    <td style={{ padding: '10px 16px', color: '#525252', borderRight: '1px solid #e0e0e0' }}>{r.portfolio || '—'}</td>
                    <td style={{ padding: '10px 16px', color: '#525252', borderRight: '1px solid #e0e0e0' }}>{r.targetQuarter || '—'}</td>
                    <td style={{ padding: '10px 16px', color: '#a56500', fontStyle: 'italic', fontWeight: 500 }}>
                      {String((r as unknown as Record<string, unknown>)[expanded.field] ?? '') || '(blank)'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHeader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '16px' }}>⚠</span>
      <h2 style={{ fontSize: '16px', fontWeight: 400, color: '#161616' }}>Data Quality / Follow-ups</h2>
    </div>
  );
}
