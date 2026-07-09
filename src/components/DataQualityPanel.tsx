import { useState } from 'react';
import { DataQualityIssue } from '../utils/launchUtils';
import { LaunchRecord } from '../types/launch';

interface DataQualityPanelProps {
  issues: DataQualityIssue[];
}

export default function DataQualityPanel({ issues }: DataQualityPanelProps) {
  const [expandedField, setExpandedField] = useState<string | null>(null);

  if (issues.length === 0) {
    return (
      <div className="card p-6">
        <SectionHeader />
        <p className="text-sm text-green-700 mt-3 flex items-center gap-2">
          <span>✓</span> No data quality issues detected in the current dataset.
        </p>
      </div>
    );
  }

  const expanded = issues.find((i) => i.field === expandedField) ?? null;

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100">
        <SectionHeader />
        <p className="text-sm text-gray-500 mt-1">
          These records may need follow-up before the dashboard is used for executive reporting.
        </p>
      </div>

      {/* Issue tiles */}
      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {issues.map((issue) => {
          const isActive = expandedField === issue.field;
          return (
            <button
              key={issue.field}
              onClick={() => setExpandedField(isActive ? null : issue.field)}
              className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all duration-150 ${
                isActive
                  ? 'bg-amber-50 border-amber-300 shadow-sm'
                  : 'bg-white border-gray-200 hover:border-amber-300 hover:bg-amber-50/40'
              }`}
            >
              <span className={`text-2xl font-bold leading-none ${isActive ? 'text-amber-600' : 'text-gray-700'}`}>
                {issue.records.length}
              </span>
              <span className="text-xs text-gray-500 leading-tight mt-1.5">{issue.label}</span>
              <span className="text-xs mt-2 font-semibold">
                {isActive
                  ? <span className="text-amber-600">▲ collapse</span>
                  : <span className="text-gray-400">▼ expand</span>
                }
              </span>
            </button>
          );
        })}
      </div>

      {/* Expanded detail table */}
      {expanded && (
        <div className="border-t border-amber-200 mx-4 mb-4 rounded-lg overflow-hidden">
          <div className="bg-amber-50 px-4 py-2.5 flex items-center justify-between border-b border-amber-200">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              {expanded.label}
            </span>
            <span className="text-xs text-amber-600 font-semibold">
              {expanded.records.length} record{expanded.records.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-white border-b border-gray-100">
                <tr>
                  <th className="px-4 py-2.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">Product Name</th>
                  <th className="px-4 py-2.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">Portfolio</th>
                  <th className="px-4 py-2.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">Quarter</th>
                  <th className="px-4 py-2.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">Affected Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {expanded.records.map((r: LaunchRecord, i: number) => (
                  <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'} hover:bg-amber-50/40 transition-colors`}>
                    <td className="px-4 py-2.5 font-semibold text-gray-900">{r.productName}</td>
                    <td className="px-4 py-2.5 text-gray-600">{r.portfolio || <span className="text-gray-300 italic">—</span>}</td>
                    <td className="px-4 py-2.5 text-gray-600">{r.targetQuarter || <span className="text-gray-300 italic">—</span>}</td>
                    <td className="px-4 py-2.5 text-amber-600 italic font-medium">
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
    <div className="flex items-center gap-2.5">
      <span className="text-lg">⚠️</span>
      <h2 className="text-base font-bold text-gray-800">Data Quality / Follow-ups</h2>
    </div>
  );
}
