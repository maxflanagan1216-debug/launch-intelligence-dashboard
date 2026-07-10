import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { LaunchRecord } from '../types/launch';

interface Props {
  records: LaunchRecord[];
  onSelect: (record: LaunchRecord) => void;
}

// Quarter sort order
const QUARTER_ORDER = ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026', 'TBD'];

const PORTFOLIO_COLORS: Record<string, string> = {
  'Data & AI': '#0f62fe',
  'Platform, Infrastructure, Security & Observability': '#6929c4',
};
const FALLBACK_COLOR = '#8d8d8d';

const TIER_SHAPE: Record<string, string> = {
  'Tier 1': '★ ',
  'Tier 2': '◆ ',
  'Tier 3': '· ',
};

// Custom dot row — one dot per launch, grouped by quarter
function QuarterLane({
  quarter,
  records,
  onSelect,
}: {
  quarter: string;
  records: LaunchRecord[];
  onSelect: (r: LaunchRecord) => void;
}) {
  const isTbd = quarter === 'TBD';
  return (
    <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid #e0e0e0' }}>
      {/* Quarter label */}
      <div style={{
        width: '96px',
        flexShrink: 0,
        padding: '12px 16px',
        backgroundColor: isTbd ? '#fdf6dd' : '#f4f4f4',
        borderRight: '1px solid #e0e0e0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <span style={{
          fontSize: '12px',
          fontWeight: 700,
          color: isTbd ? '#a56500' : '#161616',
          fontStyle: isTbd ? 'italic' : 'normal',
        }}>{quarter}</span>
        <span style={{ fontSize: '11px', color: '#8d8d8d' }}>{records.length} launch{records.length !== 1 ? 'es' : ''}</span>
      </div>

      {/* Cards */}
      <div style={{
        flex: 1,
        padding: '10px 12px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        alignContent: 'flex-start',
      }}>
        {records.map((r, i) => {
          const color  = PORTFOLIO_COLORS[r.portfolio] ?? FALLBACK_COLOR;
          const prefix = TIER_SHAPE[r.tier] ?? '';
          const isNpi  = r.nfiOrNpi?.toUpperCase() === 'NPI';
          const isNfi  = r.nfiOrNpi?.toUpperCase() === 'NFI';

          return (
            <button
              key={i}
              onClick={() => onSelect(r)}
              title={`${r.productName} · ${r.tier} · ${r.nfiOrNpi} · ${r.announcementDate || 'Date TBD'}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 10px',
                backgroundColor: '#ffffff',
                border: `1px solid ${color}`,
                borderLeft: `3px solid ${color}`,
                cursor: 'pointer',
                fontFamily: "'IBM Plex Sans', Arial, sans-serif",
                fontSize: '12px',
                color: '#161616',
                textAlign: 'left',
                maxWidth: '240px',
                transition: 'background-color 0.1s',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#edf5ff')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ffffff')}
            >
              <span style={{ color, fontSize: '11px', flexShrink: 0 }}>{prefix}</span>
              <span style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '180px',
              }}>
                {r.productName}
              </span>
              {isNpi && (
                <span style={{ fontSize: '9px', fontWeight: 700, color: '#6929c4', flexShrink: 0, marginLeft: '2px' }}>NPI</span>
              )}
              {isNfi && (
                <span style={{ fontSize: '9px', fontWeight: 700, color: '#0043ce', flexShrink: 0, marginLeft: '2px' }}>NFI</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Bar chart: launches per quarter
function QuarterBarChart({ records }: { records: LaunchRecord[] }) {
  const data = useMemo(() => {
    const counts: Record<string, { total: number; dataAI: number; platform: number }> = {};
    QUARTER_ORDER.forEach(q => { counts[q] = { total: 0, dataAI: 0, platform: 0 }; });
    records.forEach(r => {
      const q = r.targetQuarter || 'TBD';
      if (!counts[q]) counts[q] = { total: 0, dataAI: 0, platform: 0 };
      counts[q].total++;
      if (r.portfolio === 'Data & AI') counts[q].dataAI++;
      else counts[q].platform++;
    });
    return QUARTER_ORDER.filter(q => counts[q].total > 0).map(q => ({
      name: q,
      'Data & AI': counts[q].dataAI,
      'Platform': counts[q].platform,
      total: counts[q].total,
    }));
  }, [records]);

  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 8, right: 16, left: -10, bottom: 0 }} barSize={32}>
        <CartesianGrid vertical={false} stroke="#e0e0e0" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#525252' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#8d8d8d' }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip
          contentStyle={{ fontSize: '12px', fontFamily: "'IBM Plex Sans', Arial, sans-serif", border: '1px solid #e0e0e0', borderRadius: 0 }}
          cursor={{ fill: '#f4f4f4' }}
        />
        <Bar dataKey="Data & AI" stackId="a" fill="#0f62fe">
          {data.map((_, i) => <Cell key={i} fill="#0f62fe" />)}
        </Bar>
        <Bar dataKey="Platform" stackId="a" fill="#6929c4">
          <LabelList dataKey="total" position="top" style={{ fontSize: '11px', fill: '#525252', fontWeight: 600 }} />
          {data.map((_, i) => <Cell key={i} fill="#6929c4" />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function TimelineView({ records, onSelect }: Props) {
  // Group by quarter
  const grouped = useMemo(() => {
    const map: Record<string, LaunchRecord[]> = {};
    QUARTER_ORDER.forEach(q => { map[q] = []; });
    records.forEach(r => {
      const q = r.targetQuarter || 'TBD';
      if (!map[q]) map[q] = [];
      map[q].push(r);
    });
    // Sort within each quarter: Tier 1 first, then by product name
    Object.keys(map).forEach(q => {
      map[q].sort((a, b) => {
        const ta = a.tier === 'Tier 1' ? 0 : a.tier === 'Tier 2' ? 1 : 2;
        const tb = b.tier === 'Tier 1' ? 0 : b.tier === 'Tier 2' ? 1 : 2;
        return ta !== tb ? ta - tb : a.productName.localeCompare(b.productName);
      });
    });
    return map;
  }, [records]);

  const activeLanes = QUARTER_ORDER.filter(q => grouped[q]?.length > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Bar chart overview */}
      <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0', padding: '16px 20px' }}>
        <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#525252', marginBottom: '12px' }}>
          Launches by Quarter
        </p>
        <QuarterBarChart records={records} />
        {/* Legend */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '10px', justifyContent: 'center' }}>
          {[
            { label: 'Data & AI', color: '#0f62fe' },
            { label: 'Platform, Infra, Security & Obs.', color: '#6929c4' },
          ].map(({ label, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '10px', height: '10px', backgroundColor: color, flexShrink: 0 }} />
              <span style={{ fontSize: '11px', color: '#525252' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lane legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '0 4px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '11px', color: '#8d8d8d' }}>Click any launch card for details.</span>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { symbol: '★', label: 'Tier 1', color: '#161616' },
            { symbol: '◆', label: 'Tier 2', color: '#525252' },
            { symbol: '·', label: 'Tier 3 / Unknown', color: '#8d8d8d' },
          ].map(({ symbol, label, color }) => (
            <span key={label} style={{ fontSize: '11px', color, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontWeight: 700 }}>{symbol}</span> {label}
            </span>
          ))}
          {[
            { label: 'Data & AI', color: '#0f62fe' },
            { label: 'Platform', color: '#6929c4' },
          ].map(({ label, color }) => (
            <span key={label} style={{ fontSize: '11px', color, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: color }} /> {label}
            </span>
          ))}
        </div>
      </div>

      {/* Quarter lanes */}
      <div style={{ border: '1px solid #e0e0e0', backgroundColor: '#ffffff' }}>
        {activeLanes.map(q => (
          <QuarterLane
            key={q}
            quarter={q}
            records={grouped[q]}
            onSelect={onSelect}
          />
        ))}
        {activeLanes.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: '#8d8d8d', fontSize: '14px' }}>
            No launches match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}
