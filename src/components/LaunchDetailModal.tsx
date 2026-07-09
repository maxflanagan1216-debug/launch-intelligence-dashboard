import { LaunchRecord } from '../types/launch';

interface LaunchDetailModalProps {
  record: LaunchRecord | null;
  onClose: () => void;
}

function Field({ label, value }: { label: string; value: string | undefined }) {
  const isEmpty = !value || value.trim() === '' || value.toLowerCase() === 'tbd' || value.toLowerCase() === 'unknown';
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</span>
      <span className={isEmpty ? 'text-amber-600 italic text-sm' : 'text-gray-900 text-sm'}>
        {value || 'Not provided'}
      </span>
    </div>
  );
}

function nfiNpiBadge(value: string) {
  const v = (value ?? '').toUpperCase();
  if (v === 'NPI') return 'bg-purple-100 text-purple-700';
  if (v === 'NFI') return 'bg-blue-100 text-blue-700';
  return 'bg-amber-50 text-amber-700';
}

export default function LaunchDetailModal({ record, onClose }: LaunchDetailModalProps) {
  if (!record) return null;

  // Resolve source sheet from either real-data field or legacy field
  const sheetName = record.sourceSheet ?? record.source?.sheetName;
  const workbookName = record.source?.workbookName ?? 'Launch & Land - Announcement Exec 1-Pager.xlsx';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/30 backdrop-blur-[1px]" />

      {/* Panel */}
      <div
        className="relative z-10 h-full w-full max-w-xl bg-white shadow-2xl overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 leading-snug">{record.productName}</h2>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${nfiNpiBadge(record.nfiOrNpi)}`}>
                {record.nfiOrNpi || 'Unknown NFI/NPI'}
              </span>
              <span className="text-xs text-gray-500">{record.launchType}</span>
              <span className="text-xs text-gray-500">·</span>
              <span className="text-xs text-gray-500">{record.tier}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 text-gray-400 hover:text-gray-700 text-xl leading-none mt-0.5"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-5">
          {/* Key fields grid */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Target Quarter"    value={record.targetQuarter} />
            <Field label="Announcement Date" value={record.announcementDate} />
            <Field label="Availability Date" value={record.date} />
            <Field label="Portfolio"         value={record.portfolio} />
            <Field label="Launch Type"       value={record.launchType} />
            <Field label="Tier"              value={record.tier} />
          </div>

          {/* Timing text */}
          {record.sourceTimingText && record.sourceTimingText.trim() !== '' && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Timing Notes</span>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{record.sourceTimingText}</p>
            </div>
          )}

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Description</span>
            {record.description && record.description.trim() !== '' && record.description.toLowerCase() !== 'tbd' ? (
              <p className="text-sm text-gray-800 leading-relaxed">{record.description}</p>
            ) : (
              <p className="text-sm italic text-amber-600">No description provided.</p>
            )}
          </div>

          {/* Extraction notes */}
          {record.extractionNotes && (
            <div className="border border-gray-100 rounded-lg p-4 bg-gray-50 flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Extraction Notes</span>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div>
                  <span className="font-semibold text-gray-500">NFI/NPI Reasoning: </span>
                  <span className="text-gray-700">{record.extractionNotes.nfiNpiReason}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-500">Tier Reasoning: </span>
                  <span className="text-gray-700">{record.extractionNotes.tierReason}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-500">Portfolio Note: </span>
                  <span className="text-gray-700">{record.extractionNotes.portfolioNote}</span>
                </div>
              </div>
            </div>
          )}

          {/* Source */}
          {(sheetName || workbookName) && (
            <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Source</span>
              <div className="text-xs text-gray-500 flex flex-col gap-0.5">
                <span>Workbook: <span className="text-gray-700">{workbookName}</span></span>
                {sheetName && <span>Sheet: <span className="text-gray-700">{sheetName}</span></span>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
