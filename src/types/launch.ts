export interface ExtractionNotes {
  nfiNpiReason: string;
  tierReason: string;
  portfolioNote: string;
}

export interface LaunchRecord {
  productName: string;
  launchType: string;
  tier: string;
  announcementDate: string;
  nfiOrNpi: string;
  targetQuarter: string;
  portfolio: string;
  date: string;
  description: string;
  // Real-data fields (from extracted xlsx)
  sourceSheet?: string;
  sourceTimingText?: string;
  extractionNotes?: ExtractionNotes;
  // Legacy placeholder field (kept for backward compat)
  source?: {
    workbookName: string;
    sheetName: string;
  };
}

export interface FilterState {
  portfolio: string;
  targetQuarter: string;
  nfiOrNpi: string;
  tier: string;
  launchType: string;
  search: string;
}

export const EMPTY_FILTERS: FilterState = {
  portfolio: '',
  targetQuarter: '',
  nfiOrNpi: '',
  tier: '',
  launchType: '',
  search: '',
};
