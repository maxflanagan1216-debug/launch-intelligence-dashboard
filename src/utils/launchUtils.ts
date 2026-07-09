import { LaunchRecord, FilterState } from '../types/launch';

// ─── Value normalisation ────────────────────────────────────────────────────

const UNKNOWN_SENTINEL = new Set(['unknown', 'tbd', '', 'n/a', 'na', 'none']);

export function isUnknown(value: string | undefined | null): boolean {
  return UNKNOWN_SENTINEL.has((value ?? '').trim().toLowerCase());
}

export function isTbdDate(value: string | undefined | null): boolean {
  const v = (value ?? '').trim().toLowerCase();
  return v === 'tbd' || v === '' || v === 'n/a';
}

// ─── Unique option helpers ──────────────────────────────────────────────────

export function uniqueValues(records: LaunchRecord[], key: keyof LaunchRecord): string[] {
  const set = new Set<string>();
  for (const r of records) {
    const val = String(r[key] ?? '').trim();
    if (val) set.add(val);
  }
  return Array.from(set).sort();
}

// ─── Filtering ─────────────────────────────────────────────────────────────

export function applyFilters(records: LaunchRecord[], filters: FilterState): LaunchRecord[] {
  const search = filters.search.toLowerCase().trim();

  return records.filter((r) => {
    if (filters.portfolio && r.portfolio !== filters.portfolio) return false;
    if (filters.targetQuarter && r.targetQuarter !== filters.targetQuarter) return false;
    if (filters.nfiOrNpi && r.nfiOrNpi !== filters.nfiOrNpi) return false;
    if (filters.tier && r.tier !== filters.tier) return false;
    if (filters.launchType && r.launchType !== filters.launchType) return false;

    if (search) {
      const haystack = [r.productName, r.description, r.portfolio, r.launchType]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });
}

// ─── Grouping / counting ────────────────────────────────────────────────────

export function countBy(records: LaunchRecord[], key: keyof LaunchRecord): Record<string, number> {
  const result: Record<string, number> = {};
  for (const r of records) {
    const val = String(r[key] ?? 'Unknown').trim() || 'Unknown';
    result[val] = (result[val] ?? 0) + 1;
  }
  return result;
}

export function toChartData(counts: Record<string, number>): { name: string; value: number }[] {
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

// ─── KPI summaries ─────────────────────────────────────────────────────────

export interface KpiSummary {
  total: number;
  npi: number;
  nfi: number;
  unknownNfiNpi: number;
  tier1: number;
  missingDates: number;
}

export function computeKpis(records: LaunchRecord[]): KpiSummary {
  return {
    total: records.length,
    npi: records.filter((r) => r.nfiOrNpi?.toUpperCase() === 'NPI').length,
    nfi: records.filter((r) => r.nfiOrNpi?.toUpperCase() === 'NFI').length,
    unknownNfiNpi: records.filter((r) => isUnknown(r.nfiOrNpi)).length,
    tier1: records.filter((r) => r.tier?.toLowerCase() === 'tier 1').length,
    missingDates: records.filter((r) => isTbdDate(r.announcementDate)).length,
  };
}

// ─── Data quality ───────────────────────────────────────────────────────────

export interface DataQualityIssue {
  field: string;
  label: string;
  records: LaunchRecord[];
}

export function computeDataQuality(records: LaunchRecord[]): DataQualityIssue[] {
  return [
    {
      field: 'nfiOrNpi',
      label: 'NFI/NPI is Unknown',
      records: records.filter((r) => isUnknown(r.nfiOrNpi)),
    },
    {
      field: 'tier',
      label: 'Tier is Unknown',
      records: records.filter((r) => isUnknown(r.tier)),
    },
    {
      field: 'announcementDate',
      label: 'Announcement Date is TBD or blank',
      records: records.filter((r) => isTbdDate(r.announcementDate)),
    },
    {
      field: 'targetQuarter',
      label: 'Target Quarter is TBD or Unknown',
      records: records.filter((r) => isUnknown(r.targetQuarter)),
    },
    {
      field: 'portfolio',
      label: 'Portfolio is Unknown or inferred',
      records: records.filter(
        (r) => isUnknown(r.portfolio) || r.portfolio.toLowerCase().includes('unspecified') || r.portfolio.toLowerCase().includes('inferred')
      ),
    },
    {
      field: 'launchType',
      label: 'Launch Type is TBD',
      records: records.filter((r) => isUnknown(r.launchType)),
    },
    {
      field: 'description',
      label: 'Description is missing or TBD',
      records: records.filter((r) => isUnknown(r.description) || r.description.trim() === ''),
    },
  ].filter((issue) => issue.records.length > 0);
}

// ─── Sort helpers ───────────────────────────────────────────────────────────

export type SortDir = 'asc' | 'desc';

export function sortRecords(
  records: LaunchRecord[],
  key: keyof LaunchRecord,
  dir: SortDir
): LaunchRecord[] {
  return [...records].sort((a, b) => {
    const av = String(a[key] ?? '');
    const bv = String(b[key] ?? '');
    const cmp = av.localeCompare(bv);
    return dir === 'asc' ? cmp : -cmp;
  });
}
