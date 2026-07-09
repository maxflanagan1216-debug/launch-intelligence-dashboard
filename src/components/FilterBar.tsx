import { FilterState, EMPTY_FILTERS } from '../types/launch';

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  portfolios: string[];
  quarters: string[];
  tiers: string[];
  launchTypes: string[];
  nfiNpiOptions: string[];
}

const inputStyle: React.CSSProperties = {
  border: 'none',
  borderBottom: '1px solid #8d8d8d',
  backgroundColor: '#f4f4f4',
  padding: '8px 12px',
  fontSize: '14px',
  color: '#161616',
  fontFamily: "'IBM Plex Sans', Arial, sans-serif",
  outline: 'none',
  width: '100%',
  borderRadius: 0,
  transition: 'border-color 0.1s',
};

const inputActiveStyle: React.CSSProperties = {
  ...inputStyle,
  borderBottomColor: '#0f62fe',
  borderBottomWidth: '2px',
  backgroundColor: '#edf5ff',
  color: '#0043ce',
  fontWeight: 500,
};

const selectStyle = (active: boolean): React.CSSProperties => active ? inputActiveStyle : inputStyle;

export default function FilterBar({
  filters,
  onChange,
  portfolios,
  quarters,
  tiers,
  launchTypes,
  nfiNpiOptions,
}: FilterBarProps) {
  function set(key: keyof FilterState, value: string) {
    onChange({ ...filters, [key]: value });
  }

  const activeCount = [
    filters.portfolio,
    filters.targetQuarter,
    filters.nfiOrNpi,
    filters.tier,
    filters.launchType,
    filters.search,
  ].filter(Boolean).length;

  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: 0 }}>
      {/* Controls row */}
      <div style={{ padding: '16px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>

        {/* Search */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '1 1 200px', minWidth: '200px' }}>
          <label style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>
            Search
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Product name, portfolio…"
              value={filters.search}
              onChange={(e) => set('search', e.target.value)}
              style={{ ...inputStyle, paddingLeft: '32px', backgroundColor: filters.search ? '#edf5ff' : '#f4f4f4', borderBottomColor: filters.search ? '#0f62fe' : '#8d8d8d', borderBottomWidth: filters.search ? '2px' : '1px' }}
              onFocus={e => { e.currentTarget.style.borderBottomColor = '#0f62fe'; e.currentTarget.style.borderBottomWidth = '2px'; }}
              onBlur={e => { if (!filters.search) { e.currentTarget.style.borderBottomColor = '#8d8d8d'; e.currentTarget.style.borderBottomWidth = '1px'; } }}
            />
            <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#8d8d8d', fontSize: '13px', pointerEvents: 'none' }}>⌕</span>
            {filters.search && (
              <button
                onClick={() => set('search', '')}
                style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#525252', fontSize: '16px', lineHeight: 1, padding: '2px' }}
              >×</button>
            )}
          </div>
        </div>

        <CarbonSelect label="Portfolio"    value={filters.portfolio}     options={portfolios}    onChange={v => set('portfolio', v)} />
        <CarbonSelect label="Quarter"      value={filters.targetQuarter} options={quarters}      onChange={v => set('targetQuarter', v)} />
        <CarbonSelect label="NFI / NPI"    value={filters.nfiOrNpi}      options={nfiNpiOptions} onChange={v => set('nfiOrNpi', v)} />
        <CarbonSelect label="Tier"         value={filters.tier}          options={tiers}         onChange={v => set('tier', v)} />
        <CarbonSelect label="Launch Type"  value={filters.launchType}    options={launchTypes}   onChange={v => set('launchType', v)} />

        {activeCount > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignSelf: 'flex-end' }}>
            <span style={{ fontSize: '11px', color: 'transparent', userSelect: 'none' }}>x</span>
            <button className="btn btn-danger-ghost" onClick={() => onChange(EMPTY_FILTERS)}>
              ✕ Clear {activeCount} filter{activeCount !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>

      {/* Active filter tags */}
      {activeCount > 0 && (
        <div style={{ padding: '8px 16px 12px', borderTop: '1px solid #f4f4f4', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {filters.search && <Tag label={`"${filters.search}"`} onRemove={() => set('search', '')} />}
          {filters.portfolio && <Tag label={`Portfolio: ${filters.portfolio}`} onRemove={() => set('portfolio', '')} />}
          {filters.targetQuarter && <Tag label={`Quarter: ${filters.targetQuarter}`} onRemove={() => set('targetQuarter', '')} />}
          {filters.nfiOrNpi && <Tag label={`NFI/NPI: ${filters.nfiOrNpi}`} onRemove={() => set('nfiOrNpi', '')} />}
          {filters.tier && <Tag label={`Tier: ${filters.tier}`} onRemove={() => set('tier', '')} />}
          {filters.launchType && <Tag label={`Type: ${filters.launchType}`} onRemove={() => set('launchType', '')} />}
        </div>
      )}
    </div>
  );
}

function CarbonSelect({ label, value, options, onChange }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '130px' }}>
      <label style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8d8d8d' }}>
        {label}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={selectStyle(value !== '')}
      >
        <option value="">All</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Tag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="filter-pill">
      {label}
      <button
        onClick={onRemove}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0043ce', fontWeight: 700, fontSize: '14px', lineHeight: 1, padding: '0 0 0 2px' }}
      >×</button>
    </span>
  );
}
