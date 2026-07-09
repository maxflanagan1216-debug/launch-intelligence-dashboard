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
    <div className="card p-4">
      <div className="flex flex-wrap gap-3 items-end">
        {/* Search — wider, prominent */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Search
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
              🔍
            </span>
            <input
              type="text"
              placeholder="Product name, portfolio, description…"
              value={filters.search}
              onChange={(e) => set('search', e.target.value)}
              className="w-full border border-gray-300 rounded-lg pl-8 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition"
            />
            {filters.search && (
              <button
                onClick={() => set('search', '')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-base leading-none"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Dropdowns */}
        <SelectFilter
          label="Portfolio"
          value={filters.portfolio}
          options={portfolios}
          onChange={(v) => set('portfolio', v)}
        />
        <SelectFilter
          label="Quarter"
          value={filters.targetQuarter}
          options={quarters}
          onChange={(v) => set('targetQuarter', v)}
        />
        <SelectFilter
          label="NFI / NPI"
          value={filters.nfiOrNpi}
          options={nfiNpiOptions}
          onChange={(v) => set('nfiOrNpi', v)}
        />
        <SelectFilter
          label="Tier"
          value={filters.tier}
          options={tiers}
          onChange={(v) => set('tier', v)}
        />
        <SelectFilter
          label="Launch Type"
          value={filters.launchType}
          options={launchTypes}
          onChange={(v) => set('launchType', v)}
        />

        {/* Reset — only shown when filters are active */}
        {activeCount > 0 && (
          <div className="flex flex-col gap-1.5 self-end">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide opacity-0 select-none">
              &nbsp;
            </span>
            <button
              onClick={() => onChange(EMPTY_FILTERS)}
              className="btn btn-danger-ghost"
            >
              ✕ Clear {activeCount} filter{activeCount !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>

      {/* Active filter pills */}
      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-100">
          {filters.search && (
            <ActivePill label={`Search: "${filters.search}"`} onRemove={() => set('search', '')} />
          )}
          {filters.portfolio && (
            <ActivePill label={`Portfolio: ${filters.portfolio}`} onRemove={() => set('portfolio', '')} />
          )}
          {filters.targetQuarter && (
            <ActivePill label={`Quarter: ${filters.targetQuarter}`} onRemove={() => set('targetQuarter', '')} />
          )}
          {filters.nfiOrNpi && (
            <ActivePill label={`NFI/NPI: ${filters.nfiOrNpi}`} onRemove={() => set('nfiOrNpi', '')} />
          )}
          {filters.tier && (
            <ActivePill label={`Tier: ${filters.tier}`} onRemove={() => set('tier', '')} />
          )}
          {filters.launchType && (
            <ActivePill label={`Type: ${filters.launchType}`} onRemove={() => set('launchType', '')} />
          )}
        </div>
      )}
    </div>
  );
}

interface SelectFilterProps {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

function SelectFilter({ label, value, options, onChange }: SelectFilterProps) {
  const isActive = value !== '';
  return (
    <div className="flex flex-col gap-1.5 min-w-[130px]">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`border rounded-lg px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition cursor-pointer ${
          isActive
            ? 'border-blue-400 text-blue-700 font-medium bg-blue-50'
            : 'border-gray-300 text-gray-700'
        }`}
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function ActivePill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="filter-pill bg-blue-50 text-blue-700 border-blue-200">
      {label}
      <button
        onClick={onRemove}
        className="ml-1 text-blue-400 hover:text-blue-700 leading-none font-bold"
      >
        ×
      </button>
    </span>
  );
}
