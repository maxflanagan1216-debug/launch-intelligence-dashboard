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

const ALL_RECORDS = rawData as LaunchRecord[];

export default function App() {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [selectedRecord, setSelectedRecord] = useState<LaunchRecord | null>(null);

  const filtered  = useMemo(() => applyFilters(ALL_RECORDS, filters), [filters]);
  const kpis      = useMemo(() => computeKpis(filtered), [filtered]);
  const dataQuality = useMemo(() => computeDataQuality(ALL_RECORDS), []);

  const portfolios  = useMemo(() => uniqueValues(ALL_RECORDS, 'portfolio'), []);
  const quarters    = useMemo(() => uniqueValues(ALL_RECORDS, 'targetQuarter'), []);
  const tiers       = useMemo(() => uniqueValues(ALL_RECORDS, 'tier'), []);
  const launchTypes = useMemo(() => uniqueValues(ALL_RECORDS, 'launchType'), []);
  const nfiNpiOpts  = useMemo(() => uniqueValues(ALL_RECORDS, 'nfiOrNpi'), []);

  const isFiltered = Object.values(filters).some(Boolean);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── STICKY HEADER ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-6 flex-wrap">

            {/* Left — brand + title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded tracking-widest leading-none">
                  IBM
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Bob</span>
              </div>
              <div className="w-px h-6 bg-gray-200" />
              <div>
                <h1 className="text-lg font-bold text-gray-900 leading-tight">
                  Launch Intelligence Dashboard
                </h1>
                <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">
                  Quarter · Tier · Portfolio · NFI/NPI
                </p>
              </div>
            </div>

            {/* Right — meta */}
            <div className="flex items-center gap-3 flex-wrap">
              {isFiltered && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
                  ⚡ Filtered — {filtered.length} of {ALL_RECORDS.length}
                </span>
              )}
              <div className="text-right">
                <p className="text-xs font-semibold text-gray-700">{ALL_RECORDS.length} launches</p>
                <p className="text-xs text-gray-400">Launch &amp; Land 1-Pager.xlsx</p>
              </div>
            </div>

          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col gap-6">

        {/* ── KPI CARDS ───────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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

        {/* ── LAUNCH TABLE ────────────────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <p className="section-heading !mb-0">
              Launch Records
              {isFiltered && (
                <span className="ml-2 text-blue-500 normal-case tracking-normal font-semibold">
                  ({filtered.length})
                </span>
              )}
            </p>
          </div>
          <LaunchTable records={filtered} onSelect={setSelectedRecord} />
        </section>

        {/* ── DATA QUALITY ────────────────────────────────────────────────── */}
        <section>
          <p className="section-heading">Operations &amp; Data Quality</p>
          <DataQualityPanel issues={dataQuality} />
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────────────── */}
        <footer className="border-t border-gray-200 pt-5 pb-8 text-center">
          <p className="text-xs text-gray-400">
            Generated by <span className="font-semibold text-gray-500">IBM Bob</span>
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
