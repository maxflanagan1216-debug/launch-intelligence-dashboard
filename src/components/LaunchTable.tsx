import { useState } from 'react';
import { LaunchRecord } from '../types/launch';
import { SortDir, sortRecords } from '../utils/launchUtils';
import { computeReadiness } from './LaunchRecommendations';

interface LaunchTableProps {
  records: LaunchRecord[];
  onSelect: (record: LaunchRecord) => void;
}

type ColKey = keyof LaunchRecord | 'readiness';
interface Column { key: ColKey; label: string; width?: string; sortable?: boolean }

const COLUMNS: Column[] = [
  { key: 'productName',      label: 'Product Name',  width: 'min-w-[200px]', sortable: true },
  { key: 'portfolio',        label: 'Portfolio',      width: 'min-w-[140px]', sortable: true },
  { key: 'nfiOrNpi',         label: 'NFI/NPI',        width: 'w-20',          sortable: true },
  { key: 'tier',             label: 'Tier',           width: 'w-20',          sortable: true },
  { key: 'launchType',       label: 'Type',           width: 'w-28',          sortable: true },
  { key: 'targetQuarter',    label: 'Quarter',        width: 'w-24',          sortable: true },
  { key: 'announcementDate', label: 'Ann. Date',      width: 'w-24',          sortable: true },
  { key: 'readiness',        label: 'Readiness',      width: 'w-28',          sortable: false },
];

// IBM Carbon status colour tokens
function nfiNpiBadge(value: string): React.CSSProperties {
  const v = value?.toUpperCase();
  if (v === 'NPI') return { backgroundColor: '#f6f2ff', color: '#6929c4', border: '1px solid #d4bbff' };
  if (v === 'NFI') return { backgroundColor: '#edf5ff', color: '#0043ce', border: '1px solid #d0e2ff' };
  return { backgroundColor: '#fdf6dd', color: '#a56500', border: '1px solid #f1c21b' };
}

function tierStyle(value: string): React.CSSProperties {
  const v = value?.toLowerCase();
  if (v === 'tier 1') return { backgroundColor: '#161616', color: '#ffffff' };
  if (v === 'tier 2') return { backgroundColor: '#525252', color: '#ffffff' };
  if (v === 'tier 3') return { backgroundColor: '#e0e0e0', color: '#161616' };
  return { backgroundColor: '#fdf6dd', color: '#a56500' };
}

function tbdColor(value: string): string {
  const v = value?.trim().toLowerCase();
  return v === 'unknown' || v === 'tbd' || v === '' ? '#a56500' : '#161616';
}

export default function LaunchTable({ records, onSelect }: LaunchTableProps) {
  const [sortKey, setSortKey] = useState<keyof LaunchRecord>('targetQuarter');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  function handleSort(col: Column) {
    if (!col.sortable || col.key === 'readiness') return;
    const key = col.key as keyof LaunchRecord;
    setSortKey(key);
    setSortDir(sortKey === key ? (sortDir === 'asc' ? 'desc' : 'asc') : 'asc');
  }

  const sorted = sortRecords(records, sortKey, sortDir);

  return (
    <div style={{ border: '1px solid #e0e0e0', backgroundColor: '#ffffff' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '1px solid #e0e0e0' }}>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col)}
                  className={col.width}
                  style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: sortKey === col.key ? '#0f62fe' : '#525252',
                    cursor: col.sortable ? 'pointer' : 'default',
                    userSelect: 'none',
                    whiteSpace: 'nowrap',
                    borderRight: '1px solid #e0e0e0',
                  }}
                >
                  {col.label}{' '}
                  {col.sortable && (
                    <span style={{ opacity: sortKey === col.key ? 1 : 0, color: '#0f62fe' }}>
                      {sortDir === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </th>
              ))}
              <th style={{ padding: '12px 16px', width: '32px' }} />
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length + 1} style={{ textAlign: 'center', padding: '48px 16px', color: '#8d8d8d', fontSize: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '24px' }}>○</span>
                    <span>No launches match the current filters.</span>
                    <span style={{ fontSize: '12px', color: '#c6c6c6' }}>Try removing a filter to broaden results.</span>
                  </div>
                </td>
              </tr>
            )}
            {sorted.map((record, i) => (
              <tr
                key={i}
                onClick={() => onSelect(record)}
                style={{
                  borderBottom: '1px solid #e0e0e0',
                  cursor: 'pointer',
                  backgroundColor: i % 2 === 0 ? '#ffffff' : '#f4f4f4',
                  transition: 'background-color 0.1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#edf5ff')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = i % 2 === 0 ? '#ffffff' : '#f4f4f4')}
              >
                {COLUMNS.map((col) => {
                  if (col.key === 'readiness') {
                    const r = computeReadiness(record);
                    const dot = r.score >= 80 ? '#24a148' : r.score >= 50 ? '#f1c21b' : '#da1e28';
                    return (
                      <td key="readiness" style={{ padding: '12px 16px', borderRight: '1px solid #e0e0e0', whiteSpace: 'nowrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: dot }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: dot, display: 'inline-block', flexShrink: 0 }} />
                          {r.label}
                        </span>
                      </td>
                    );
                  }

                  const raw = String((record as unknown as Record<string, unknown>)[col.key] ?? '');

                  if (col.key === 'nfiOrNpi') return (
                    <td key={col.key} style={{ padding: '12px 16px', borderRight: '1px solid #e0e0e0' }}>
                      <span style={{ ...nfiNpiBadge(raw), fontSize: '11px', fontWeight: 600, padding: '2px 8px', display: 'inline-block' }}>
                        {raw || 'Unknown'}
                      </span>
                    </td>
                  );

                  if (col.key === 'tier') return (
                    <td key={col.key} style={{ padding: '12px 16px', borderRight: '1px solid #e0e0e0' }}>
                      <span style={{ ...tierStyle(raw), fontSize: '11px', fontWeight: 600, padding: '2px 8px', display: 'inline-block' }}>
                        {raw || 'Unknown'}
                      </span>
                    </td>
                  );

                  if (col.key === 'productName') return (
                    <td key={col.key} style={{ padding: '12px 16px', borderRight: '1px solid #e0e0e0' }}>
                      <span style={{ fontWeight: 500, color: '#161616', fontSize: '14px' }}>{raw}</span>
                    </td>
                  );

                  return (
                    <td key={col.key} style={{ padding: '12px 16px', whiteSpace: 'nowrap', color: tbdColor(raw), fontSize: '14px', fontStyle: tbdColor(raw) !== '#161616' ? 'italic' : 'normal', borderRight: '1px solid #e0e0e0' }}>
                      {raw || <span style={{ color: '#c6c6c6' }}>—</span>}
                    </td>
                  );
                })}
                <td style={{ padding: '12px 16px', textAlign: 'right', color: '#c6c6c6', fontSize: '14px' }}>→</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{ padding: '10px 16px', backgroundColor: '#f4f4f4', borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: '#525252' }}>
          <strong style={{ color: '#161616' }}>{records.length}</strong> launch{records.length !== 1 ? 'es' : ''} shown
        </span>
        <span style={{ fontSize: '12px', color: '#8d8d8d' }}>Click any row for full details</span>
      </div>
    </div>
  );
}
