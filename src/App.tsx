import { useState, useMemo } from 'react';
import rawData from './data/launch_dashboard_data.json';
import { LaunchRecord, FilterState, EMPTY_FILTERS } from './types/launch';
import {
  applyFilters,
  computeKpis,
  computeDataQuality,
  uniqueValues,
} from './utils/launchUtils';
import SummaryCard from './components/SummaryCard';
import FilterBar from './components/FilterBar';
import LaunchTable from './components/LaunchTable';
import LaunchDetailModal from './components/LaunchDetailModal';
import Charts from './components/Charts';
import DataQualityPanel from './components/DataQualityPanel';
import DataQualityBanner from './components/DataQualityBanner';
import TimelineView from './components/TimelineView';

const ALL_RECORDS = rawData as LaunchRecord[];

type ViewMode = 'table' | 'timeline';

const PORTFOLIOS = [
  'Data & AI',
  'Platform, Infrastructure, Security & Observability',
] as const;

export default function App() {
  const [filters, setFilters]           = useState<FilterState>(EMPTY_FILTERS);
  const [selectedRecord, setSelectedRecord] = useState<LaunchRecord | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [viewMode, setViewMode]         = useState<ViewMode>('table');

  const filtered    = useMemo(() => applyFilters(ALL_RECORDS, filters), [filters]);
  const kpis        = useMemo(() => computeKpis(filtered), [filtered]);
  const dataQuality = useMemo(() => computeDataQuality(ALL_RECORDS), []);

  const portfolios  = useMemo(() => uniqueValues(ALL_RECORDS, 'portfolio'), []);
  const quarters    = useMemo(() => uniqueValues(ALL_RECORDS, 'targetQuarter'), []);
  const tiers       = useMemo(() => uniqueValues(ALL_RECORDS, 'tier'), []);
  const launchTypes = useMemo(() => uniqueValues(ALL_RECORDS, 'launchType'), []);
  const nfiNpiOpts  = useMemo(() => uniqueValues(ALL_RECORDS, 'nfiOrNpi'), []);

  const isFiltered = Object.values(filters).some(Boolean);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f4f4f4', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }}>

      {/* ── IBM Global header bar (top accent line) ─────────────────────── */}
      <div style={{ height: '4px', backgroundColor: '#0f62fe', width: '100%' }} />

      {/* ── IBM UI Shell header ──────────────────────────────────────────── */}
      <header className="sticky top-0 z-30" style={{ backgroundColor: '#161616', borderBottom: '1px solid #393939' }}>
        <div className="max-w-screen-xl mx-auto px-6" style={{ height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Left — IBM logo + product name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* IBM 8-bar logo approximation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flexShrink: 0 }}>
              {[0,1,2,3,4,5,6,7].map(i => (
                <div key={i} style={{
                  height: '2px',
                  width: i === 2 || i === 5 ? '20px' : '24px',
                  backgroundColor: '#0f62fe',
                  marginLeft: i === 2 || i === 5 ? '4px' : '0',
                }} />
              ))}
            </div>
            <div style={{ width: '1px', height: '20px', backgroundColor: '#525252' }} />
            <span style={{ color: '#ffffff', fontSize: '14px', fontWeight: 400, letterSpacing: '0.01em' }}>
              Launch Intelligence Dashboard
            </span>
          </div>

          {/* Right — status pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isFiltered && (
              <span style={{
                backgroundColor: '#0f62fe',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 500,
                padding: '2px 10px',
                borderRadius: '12px',
              }}>
                {filtered.length} of {ALL_RECORDS.length} filtered
              </span>
            )}
            <span style={{ color: '#8d8d8d', fontSize: '12px' }}>
              {ALL_RECORDS.length} launches
            </span>
          </div>
        </div>
      </header>

      {/* ── Page title band ──────────────────────────────────────────────── */}
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e0e0', padding: '24px 0' }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <p style={{ fontSize: '11px', color: '#8d8d8d', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
            IBM Software · PMM Operations
          </p>
          <h1 style={{ fontSize: '28px', fontWeight: 300, color: '#161616', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
            Launch Intelligence Dashboard
          </h1>
          <p style={{ fontSize: '14px', color: '#525252', marginTop: '6px' }}>
            A Bob-generated view of upcoming launches by quarter, tier, portfolio, and NFI/NPI classification.
          </p>
          <p style={{ fontSize: '12px', color: '#8d8d8d', marginTop: '4px' }}>
            Source: <span style={{ color: '#525252' }}>Launch &amp; Land — Announcement Exec 1-Pager.xlsx</span>
          </p>

          {/* ── Quick-filter portfolio buttons ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d', marginRight: '4px' }}>
              My Portfolio:
            </span>
            {PORTFOLIOS.map((p, idx) => {
              const active = filters.portfolio === p;
              const color  = idx === 0 ? '#0f62fe' : '#6929c4';
              return (
                <button
                  key={p}
                  onClick={() => setFilters(f => ({
                    ...f,
                    portfolio: active ? '' : p,
                  }))}
                  style={{
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: active ? 600 : 400,
                    backgroundColor: active ? color : '#ffffff',
                    color: active ? '#ffffff' : color,
                    border: `1px solid ${color}`,
                    cursor: 'pointer',
                    fontFamily: "'IBM Plex Sans', Arial, sans-serif",
                    transition: 'all 0.1s',
                    letterSpacing: '0.01em',
                  }}
                >
                  {p === 'Platform, Infrastructure, Security & Observability'
                    ? 'Platform, Infra, Security & Obs.'
                    : p}
                </button>
              );
            })}
            {filters.portfolio && (
              <button
                onClick={() => setFilters(f => ({ ...f, portfolio: '' }))}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '12px',
                  color: '#8d8d8d',
                  padding: '4px',
                  fontFamily: "'IBM Plex Sans', Arial, sans-serif",
                }}
              >
                ✕ Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-screen-xl mx-auto px-6 py-6" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* ── DATA QUALITY BANNER ─────────────────────────────────────────── */}
        <DataQualityBanner
          issues={dataQuality}
          total={ALL_RECORDS.length}
          dismissed={bannerDismissed}
          onDismiss={() => setBannerDismissed(true)}
        />

        {/* ── KPI CARDS ───────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px" style={{ backgroundColor: '#e0e0e0' }}>
          <SummaryCard
            label="Total Launches"
            value={kpis.total}
            sub={isFiltered ? `of ${ALL_RECORDS.length} total` : 'across all portfolios'}
            accent="blue"
          />
          <SummaryCard label="NPI"             value={kpis.npi}           accent="purple" sub="net new products" />
          <SummaryCard label="NFI"             value={kpis.nfi}           accent="blue"   sub="feature improvements" />
          <SummaryCard label="Unknown NFI/NPI" value={kpis.unknownNfiNpi} accent="amber"  sub="needs classification" />
          <SummaryCard label="Tier 1"          value={kpis.tier1}         accent="gray"   sub="highest priority" />
          <SummaryCard label="TBD Dates"       value={kpis.missingDates}  accent="red"    sub="announcement date" />
        </div>

        {/* ── FILTERS ─────────────────────────────────────────────────────── */}
        <FilterBar
          filters={filters}
          onChange={setFilters}
          portfolios={portfolios}
          quarters={quarters}
          tiers={tiers}
          launchTypes={launchTypes}
          nfiNpiOptions={nfiNpiOpts}
        />

        {/* ── CHARTS ──────────────────────────────────────────────────────── */}
        <section>
          <p className="section-heading">Analytics</p>
          <Charts records={filtered} />
        </section>

        {/* ── LAUNCH RECORDS (table / timeline toggle) ────────────────────── */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '12px', flexWrap: 'wrap' }}>
            <p className="section-heading" style={{ margin: 0 }}>
              Launch Records
              {isFiltered && (
                <span style={{ color: '#0f62fe', marginLeft: '8px', textTransform: 'none', letterSpacing: 'normal', fontWeight: 600 }}>
                  ({filtered.length})
                </span>
              )}
            </p>

            {/* View toggle */}
            <div style={{ display: 'flex', border: '1px solid #e0e0e0', backgroundColor: '#ffffff', flexShrink: 0 }}>
              {([
                { mode: 'table',    label: '≡ Table' },
                { mode: 'timeline', label: '◫ Timeline' },
              ] as { mode: ViewMode; label: string }[]).map(({ mode, label }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    padding: '6px 16px',
                    fontSize: '12px',
                    fontWeight: viewMode === mode ? 600 : 400,
                    backgroundColor: viewMode === mode ? '#161616' : '#ffffff',
                    color: viewMode === mode ? '#ffffff' : '#525252',
                    border: 'none',
                    borderRight: mode === 'table' ? '1px solid #e0e0e0' : 'none',
                    cursor: 'pointer',
                    fontFamily: "'IBM Plex Sans', Arial, sans-serif",
                    transition: 'all 0.1s',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {viewMode === 'table'
            ? <LaunchTable records={filtered} onSelect={setSelectedRecord} />
            : <TimelineView records={filtered} onSelect={setSelectedRecord} />
          }
        </section>

        {/* ── DATA QUALITY ────────────────────────────────────────────────── */}
        <section>
          <p className="section-heading">Operations &amp; Data Quality</p>
          <DataQualityPanel issues={dataQuality} />
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────────────── */}
        <footer style={{ borderTop: '1px solid #e0e0e0', paddingTop: '20px', paddingBottom: '32px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#8d8d8d' }}>
            Generated by <span style={{ color: '#525252', fontWeight: 500 }}>IBM Bob</span>
            {' '}· Watsonx Challenge · Launch Intelligence Dashboard
          </p>
        </footer>

      </main>

      <LaunchDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />
    </div>
  );
}
