import { useState } from 'react';
import { LaunchRecord } from '../types/launch';
import { SortDir, sortRecords } from '../utils/launchUtils';

interface LaunchTableProps {
  records: LaunchRecord[];
  onSelect: (record: LaunchRecord) => void;
}

type ColKey = keyof LaunchRecord;

interface Column {
  key: ColKey;
  label: string;
  width?: string;
}

const COLUMNS: Column[] = [
  { key: 'productName',      label: 'Product Name',  width: 'min-w-[200px]' },
  { key: 'portfolio',        label: 'Portfolio',      width: 'min-w-[140px]' },
  { key: 'nfiOrNpi',         label: 'NFI/NPI',        width: 'w-20' },
  { key: 'tier',             label: 'Tier',           width: 'w-20' },
  { key: 'launchType',       label: 'Type',           width: 'w-28' },
  { key: 'targetQuarter',    label: 'Quarter',        width: 'w-24' },
  { key: 'announcementDate', label: 'Ann. Date',      width: 'w-24' },
];

function tbdClass(value: string) {
  const v = value?.trim().toLowerCase();
  if (v === 'unknown' || v === 'tbd' || v === '') return 'text-amber-500 italic';
  return 'text-gray-700';
}

function nfiNpiBadge(value: string) {
  const v = value?.toUpperCase();
  if (v === 'NPI') return 'bg-purple-100 text-purple-700 border-purple-200';
  if (v === 'NFI') return 'bg-blue-100 text-blue-700 border-blue-200';
  return 'bg-amber-50 text-amber-600 border-amber-200';
}

function tierBadge(value: string) {
  const v = value?.toLowerCase();
  if (v === 'tier 1') return 'bg-gray-900 text-white';
  if (v === 'tier 2') return 'bg-gray-500 text-white';
  if (v === 'tier 3') return 'bg-gray-100 text-gray-600 border border-gray-200';
  return 'bg-amber-50 text-amber-600';
}

export default function LaunchTable({ records, onSelect }: LaunchTableProps) {
  const [sortKey, setSortKey] = useState<ColKey>('targetQuarter');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  function handleSort(key: ColKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  const sorted = sortRecords(records, sortKey, sortDir);

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/80">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className={`px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wide cursor-pointer select-none whitespace-nowrap transition-colors hover:text-gray-800 hover:bg-gray-100 ${col.width ?? ''}`}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    <span className={`transition-opacity ${sortKey === col.key ? 'opacity-100 text-blue-500' : 'opacity-0'}`}>
                      {sortDir === 'asc' ? '↑' : '↓'}
                    </span>
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 w-8" />
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length + 1} className="text-center py-16 text-gray-400 text-sm">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-2xl">🔍</span>
                    <span>No launches match the current filters.</span>
                    <span className="text-xs text-gray-300">Try removing a filter to broaden the results.</span>
                  </div>
                </td>
              </tr>
            )}
            {sorted.map((record, i) => (
              <tr
                key={i}
                onClick={() => onSelect(record)}
                className={`border-b border-gray-100 last:border-0 cursor-pointer group transition-colors duration-100 hover:bg-blue-50/60 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                }`}
              >
                {COLUMNS.map((col) => {
                  const raw = String((record as unknown as Record<string, unknown>)[col.key] ?? '');

                  if (col.key === 'nfiOrNpi') {
                    return (
                      <td key={col.key} className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold border ${nfiNpiBadge(raw)}`}>
                          {raw || 'Unknown'}
                        </span>
                      </td>
                    );
                  }

                  if (col.key === 'tier') {
                    return (
                      <td key={col.key} className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${tierBadge(raw)}`}>
                          {raw || 'Unknown'}
                        </span>
                      </td>
                    );
                  }

                  if (col.key === 'productName') {
                    return (
                      <td key={col.key} className="px-4 py-3">
                        <span className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-blue-700 transition-colors">
                          {raw}
                        </span>
                      </td>
                    );
                  }

                  return (
                    <td key={col.key} className={`px-4 py-3 text-sm whitespace-nowrap ${tbdClass(raw)}`}>
                      {raw || <span className="text-gray-300">—</span>}
                    </td>
                  );
                })}

                {/* Row arrow */}
                <td className="px-4 py-3 text-right">
                  <span className="text-gray-200 group-hover:text-blue-400 transition-colors text-base">→</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          <span className="font-semibold text-gray-700">{records.length}</span>
          {' '}launch{records.length !== 1 ? 'es' : ''} shown
        </span>
        <span className="text-xs text-gray-400">Click any row for full details</span>
      </div>
    </div>
  );
}
