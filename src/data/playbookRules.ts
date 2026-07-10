// ─────────────────────────────────────────────────────────────────────────────
// Launch & Land Playbook rules — extracted from:
// "Launch & Land Playbook for IBM Software - June 2026.pdf"
//
// Source: GTM support table (p.6), Tier 1 workflow (p.8–9), NPI definition (p.4)
// ─────────────────────────────────────────────────────────────────────────────

export interface Activity {
  id: string;
  label: string;
  owner: string;
  phase: string; // which workflow phase this belongs to
  tier1: boolean;
  tier2: boolean;
  tier3: boolean;
  npiOnly: boolean;   // true = only required for NPI (not NFI)
  note?: string;
}

export interface PhaseStep {
  phase: string;
  label: string;
  weeksOut: string;
  tier1Actions: string[];
}

// ─── GTM Deliverables (from PDF p.6 GTM support table) ───────────────────────
export const GTM_ACTIVITIES: Activity[] = [
  // Always required (all tiers)
  { id: 'naming',        label: 'Naming guidance, product imagery, app icon, ACE headlines', owner: 'Creative + Content', phase: 'Discovery',        tier1: true,  tier2: true,  tier3: true,  npiOnly: false },
  { id: 'docs',          label: 'Documentation & release notes',                              owner: 'PM',                phase: 'Pre-GA',           tier1: true,  tier2: true,  tier3: true,  npiOnly: false },

  // Tier 1 + 2
  { id: 'gtm-plan',      label: 'GTM Launch Plan, pricing & licensing alignment',             owner: 'PMM',               phase: 'Pre-GA',           tier1: true,  tier2: true,  tier3: false, npiOnly: false },
  { id: 'sales-pres',    label: 'Sales enablement: customer presentation, sales plays',       owner: 'PMM',               phase: 'Pre-GA',           tier1: true,  tier2: true,  tier3: false, npiOnly: false },
  { id: 'analyst',       label: 'Analyst briefing',                                           owner: 'PMM',               phase: 'Phase 3 (8 weeks out)', tier1: true,  tier2: true,  tier3: false, npiOnly: false },
  { id: 'blog',          label: 'Launch blog post',                                           owner: 'PMM / Digital',     phase: 'Phase 4 (4 weeks out)', tier1: true,  tier2: true,  tier3: false, npiOnly: false },
  { id: 'webpage',       label: 'Webpage (full for NPI, minor updates for NFI)',              owner: 'Digital / Web',     phase: 'Phase 4 (4 weeks out)', tier1: true,  tier2: true,  tier3: false, npiOnly: false },
  { id: 'sales-demo',    label: 'Sales enablement: client demo, technical FAQs',              owner: 'PM',                phase: 'Pre-GA',           tier1: true,  tier2: true,  tier3: false, npiOnly: true, note: 'NPI/NFIs only for Tier 2' },

  // Tier 1 only
  { id: 'launch-mgr',    label: 'Dedicated Launch & Land Manager assigned',                   owner: 'Launch & Land',     phase: 'Phase 1 (24–20 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'press-release', label: 'Press release',                                              owner: 'Corp Affairs',      phase: 'Phase 4 (4 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'social',        label: 'Social media & influencer campaign',                         owner: 'Corp Affairs',      phase: 'Phase 4 (4 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'demand',        label: 'Demand gen: email, paid media, nurture, webinars, geo',      owner: 'Demand Gen',        phase: 'Phase 3 (8 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'content-full',  label: 'Full content strategy: thought leadership, sell sheets, demos, paid media copy', owner: 'Creative + Content', phase: 'Phase 2 (16–12 weeks out)', tier1: true, tier2: false, tier3: false, npiOnly: false },
  { id: 'ecosystem',     label: 'Ecosystem plan & enablement',                                owner: 'Ecosystem team',    phase: 'Phase 2 (16–12 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false, note: 'Tier 1 products only' },
  { id: 'keynote',       label: 'Keynote / breakout session (if aligned to Think or TXC)',    owner: 'Event Content',     phase: 'Phase 2 (16–12 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'launch-brief',  label: 'Product Launch Brief complete',                              owner: 'EPD',               phase: 'Phase 1 (24–20 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'mrd',           label: 'Marketing Requirements Document (MRD)',                      owner: 'PMM',               phase: 'Phase 2 (16–12 weeks out)', tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'scorecard',     label: 'Launch scorecard approved by VP PMM (Bruno) & SVP Product (Dinesh)', owner: 'Launch & Land', phase: 'Phase 2 (16–12 weeks out)', tier1: true, tier2: false, tier3: false, npiOnly: false },
  { id: 'seismic',       label: 'Sales assets uploaded to Seismic',                           owner: 'PMM',               phase: 'Phase 5 (Land)',   tier1: true,  tier2: false, tier3: false, npiOnly: false },
  { id: 'techzone',      label: 'Demo available in TechZone',                                 owner: 'PM',                phase: 'Phase 5 (Land)',   tier1: true,  tier2: false, tier3: false, npiOnly: false },
];

// ─── 5-Phase Tier 1 workflow (from PDF p.8) ──────────────────────────────────
export const LAUNCH_PHASES: PhaseStep[] = [
  {
    phase: 'Phase 1',
    label: 'Discovery',
    weeksOut: '24–20 weeks out',
    tier1Actions: [
      'Launch Manager assigned',
      'Launch Blueprint defined: objectives, audience & outcomes',
      'Product Launch Brief complete',
      'PLMS workflows begin',
      'GTM Launch Plan started',
      'MCC STO assigned',
      'Initial sales motion input',
    ],
  },
  {
    phase: 'Phase 2',
    label: 'Delivery',
    weeksOut: '16–12 weeks out',
    tier1Actions: [
      'GTM motions determined',
      'Launch scorecard created',
      'MRD complete',
      'Content strategy & asset plan finalised',
      'Demand framework & strategy defined',
      'Analyst briefing plan drafted',
      'MCC STO aligned on creative brief',
      'Ecosystem plan started',
      'Go / no-go for private preview',
    ],
  },
  {
    phase: 'Phase 3',
    label: 'Pre-GA',
    weeksOut: '8 weeks out',
    tier1Actions: [
      'Launch scorecard approved',
      'Internal comms plan complete',
      'Sales motions + math confirmed',
      'Land Plan (inc. resource allocation) signed off',
      'Public preview promo assets in progress',
      'Press release drafted',
      'Analyst briefing deck ready',
      'Go / no-go for public preview',
    ],
  },
  {
    phase: 'Phase 4',
    label: 'Launch',
    weeksOut: '4 weeks out',
    tier1Actions: [
      'All content assets finalised',
      'Website QAed and finalised',
      'Press release final',
      'Digital journeys live',
      'Paid media trafficked',
      'Sales enablement ready for GA',
      'Launch day Run-of-Show (ROS) confirmed',
      'Executive briefings done',
      'Go / no-go decision for GA',
    ],
  },
  {
    phase: 'Phase 5',
    label: 'Land',
    weeksOut: '–2 weeks post GA',
    tier1Actions: [
      'Blog published',
      'Press release live',
      'Social campaign live',
      'Sales assets in Seismic',
      'Demo in TechZone',
      'Campaigns live with GA CTAs',
      'Reporting: 24hr, 48hr, 5-day scorecard',
      '~60 day post-launch optimisation',
    ],
  },
];

// ─── NPI criteria (from PDF p.4) ─────────────────────────────────────────────
export const NPI_CRITERIA = [
  { label: 'New Product', description: 'Breakthrough, net-new product introducing high-impact innovation that creates customer value not delivered by any existing IBM offerings.' },
  { label: 'New Market',  description: 'Clearly articulates and solves a significant market problem, opening a new market for IBM with a validated unmet need and >$100M TAM.' },
  { label: 'New Growth',  description: 'Clear and credible path to >$100M signings, hundreds of active deployments, and/or >10k users within 2 years.' },
];

// ─── Tier criteria (from PDF p.3) ────────────────────────────────────────────
export const TIER_CRITERIA = {
  'Tier 1': {
    money:     'New revenue stream of at least $100M in signings within 2 years',
    markets:   'Solves a differentiated problem in a net new market for IBM (target 5%+ market capture)',
    mindshare: 'Secures new mindshare in a net new space aligned to IBM vision',
    examples:  ['IBM Bob', 'Sovereign Core'],
    approval:  'Requires acknowledgement by VP PMM (Bruno Aziza) and SVP Product (Dinesh Nirmal)',
  },
  'Tier 2': {
    money:     'Revenue stream of at least $50M in signings within 2 years',
    markets:   'Solves a customer problem in an existing market for IBM',
    mindshare: 'Expands mindshare in an existing space for IBM',
    examples:  ['Content Cortex'],
    approval:  'Portfolio PMM approval + mutual PM alignment',
  },
  'Tier 3': {
    money:     'Adoption/retention focused',
    markets:   'Meeting the current market standard',
    mindshare: 'No additional gain',
    examples:  [],
    approval:  'Self-service via Launch Playbook',
  },
};

// ─── Innovation themes (from PDF appendix) ───────────────────────────────────
export const INNOVATION_THEMES = [
  { id: 1, name: 'AI-Native Developer',              products: ['Bob', 'watsonx Orchestrate'] },
  { id: 2, name: 'Identity in the Age of Agentic',   products: ['Project Calistoga', 'watsonx.governance'] },
  { id: 3, name: 'Hybrid Operations in the AI Era',  products: ['Concert', 'Project Infragraph'] },
  { id: 4, name: 'Sovereign AI by Design',           products: ['Sovereign Core'] },
  { id: 5, name: 'Activating Enterprise Data for AI',products: ['Confluent', 'watsonx.data'] },
];
