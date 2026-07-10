import { useState } from 'react';
import { LaunchRecord } from '../types/launch';
import LaunchRecommendations, { computeReadiness } from './LaunchRecommendations';
import GoToMarketPanel from './GoToMarketPanel';

interface LaunchDetailModalProps {
  record: LaunchRecord | null;
  onClose: () => void;
}

function Field({ label, value }: { label: string; value: string | undefined }) {
  const isEmpty = !value || value.trim() === '' || value.toLowerCase() === 'tbd' || value.toLowerCase() === 'unknown';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>{label}</span>
      <span style={{ fontSize: '14px', color: isEmpty ? '#a56500' : '#161616', fontStyle: isEmpty ? 'italic' : 'normal' }}>
        {value || 'Not provided'}
      </span>
    </div>
  );
}

function nfiNpiBadge(value: string): React.CSSProperties {
  const v = (value ?? '').toUpperCase();
  if (v === 'NPI') return { backgroundColor: '#f6f2ff', color: '#6929c4' };
  if (v === 'NFI') return { backgroundColor: '#edf5ff', color: '#0043ce' };
  return { backgroundColor: '#fdf6dd', color: '#a56500' };
}

type Tab = 'details' | 'recommendations' | 'gtm';

export default function LaunchDetailModal({ record, onClose }: LaunchDetailModalProps) {
  const [tab, setTab] = useState<Tab>('details');

  if (!record) return null;

  const sheetName    = record.sourceSheet ?? record.source?.sheetName;
  const workbookName = record.source?.workbookName ?? 'Launch & Land - Announcement Exec 1-Pager.xlsx';
  const readiness    = computeReadiness(record);

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end' }}
      onClick={onClose}
    >
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(22,22,22,0.5)' }} />

      <div
        style={{ position: 'relative', zIndex: 10, height: '100%', width: '100%', maxWidth: '580px', backgroundColor: '#ffffff', overflowY: 'auto', display: 'flex', flexDirection: 'column', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }}
        onClick={e => e.stopPropagation()}
      >
        {/* IBM blue top bar */}
        <div style={{ height: '4px', backgroundColor: '#0f62fe', flexShrink: 0 }} />

        {/* Header */}
        <div style={{ position: 'sticky', top: 0, zIndex: 5, backgroundColor: '#ffffff', borderBottom: '1px solid #e0e0e0', padding: '20px 24px 0', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d', marginBottom: '4px' }}>
                Launch Detail
              </p>
              <h2 style={{ fontSize: '18px', fontWeight: 300, color: '#161616', lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                {record.productName}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                <span style={{ ...nfiNpiBadge(record.nfiOrNpi), fontSize: '11px', fontWeight: 600, padding: '2px 10px', display: 'inline-block' }}>
                  {record.nfiOrNpi || 'Unknown'}
                </span>
                <span style={{ fontSize: '12px', color: '#8d8d8d' }}>{record.launchType}</span>
                <span style={{ fontSize: '12px', color: '#c6c6c6' }}>·</span>
                <span style={{ fontSize: '12px', color: '#8d8d8d' }}>{record.tier}</span>
                {/* Readiness pill */}
                <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', backgroundColor: readiness.color + '18', color: readiness.color, border: `1px solid ${readiness.color}40` }}>
                  {readiness.label}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#525252', fontSize: '20px', lineHeight: 1, padding: '4px', flexShrink: 0, marginTop: '2px' }}
              aria-label="Close"
            >✕</button>
          </div>

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: '0' }}>
            {([
              { key: 'details',         label: 'Details' },
              { key: 'recommendations', label: '⚡ Launch Activities' },
              { key: 'gtm',             label: '📣 Go-to-Market' },
            ] as { key: Tab; label: string }[]).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  padding: '10px 16px',
                  fontSize: '13px',
                  fontWeight: tab === key ? 600 : 400,
                  color: tab === key ? '#161616' : '#525252',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: tab === key ? '3px solid #0f62fe' : '3px solid transparent',
                  cursor: 'pointer',
                  fontFamily: "'IBM Plex Sans', Arial, sans-serif",
                  transition: 'color 0.1s',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', flex: 1 }}>

          {/* ── DETAILS TAB ─────────────────────────────────────────── */}
          {tab === 'details' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Target Quarter"    value={record.targetQuarter} />
                <Field label="Announcement Date" value={record.announcementDate} />
                <Field label="Availability Date" value={record.date} />
                <Field label="Portfolio"         value={record.portfolio} />
                <Field label="Launch Type"       value={record.launchType} />
                <Field label="Tier"              value={record.tier} />
              </div>

              {record.sourceTimingText?.trim() && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>Timing Notes</span>
                  <p style={{ fontSize: '14px', color: '#393939', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{record.sourceTimingText}</p>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>Description</span>
                {record.description?.trim() && record.description.toLowerCase() !== 'tbd'
                  ? <p style={{ fontSize: '14px', color: '#161616', lineHeight: 1.6 }}>{record.description}</p>
                  : <p style={{ fontSize: '14px', color: '#a56500', fontStyle: 'italic' }}>No description provided.</p>
                }
              </div>

              {record.extractionNotes && (
                <div style={{ backgroundColor: '#f4f4f4', border: '1px solid #e0e0e0', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>Extraction Notes</span>
                  {[
                    { k: 'NFI/NPI Reasoning', v: record.extractionNotes.nfiNpiReason },
                    { k: 'Tier Reasoning',    v: record.extractionNotes.tierReason },
                    { k: 'Portfolio Note',    v: record.extractionNotes.portfolioNote },
                  ].map(({ k, v }) => (
                    <div key={k}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: '#525252' }}>{k}: </span>
                      <span style={{ fontSize: '12px', color: '#393939' }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {(sheetName || workbookName) && (
                <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>Source</span>
                  <div style={{ fontSize: '12px', color: '#525252', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>Workbook: <span style={{ color: '#161616' }}>{workbookName}</span></span>
                    {sheetName && <span>Sheet: <span style={{ color: '#161616' }}>{sheetName}</span></span>}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── RECOMMENDATIONS TAB ─────────────────────────────────── */}
          {tab === 'recommendations' && (
            <div>
              <p style={{ fontSize: '12px', color: '#8d8d8d', marginBottom: '20px', lineHeight: 1.5 }}>
                Recommendations sourced from the{' '}
                <span style={{ color: '#161616', fontWeight: 500 }}>Launch &amp; Land Playbook for IBM Software (June 2026)</span>.
                Activities are determined by this launch's tier and NFI/NPI classification.
              </p>
              <LaunchRecommendations record={record} />
            </div>
          )}

          {/* ── GO-TO-MARKET TAB ────────────────────────────────────── */}
          {tab === 'gtm' && (
            <div>
              <p style={{ fontSize: '12px', color: '#8d8d8d', marginBottom: '20px', lineHeight: 1.5 }}>
                Go-to-market intelligence for{' '}
                <span style={{ color: '#161616', fontWeight: 500 }}>{record.productName}</span>.
                Positioning, promotion planning, use cases, and target industries based on portfolio and tier.
              </p>
              <GoToMarketPanel record={record} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
