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

// ─────────────────────────────────────────────────────────────────────────────
// GO-TO-MARKET INTELLIGENCE
// ─────────────────────────────────────────────────────────────────────────────

export interface UseCase {
  label: string;
  buyerPersona: string;
  painPoint: string;
}

export interface Industry {
  name: string;
  priority: 'primary' | 'secondary';
  rationale: string;
}

export interface PromotionActivity {
  label: string;
  owner: string;
  channel: 'Digital' | 'Event' | 'Sales' | 'PR' | 'Partner' | 'Internal';
  tier1: boolean;
  tier2: boolean;
  tier3: boolean;
  npiBoost?: boolean; // extra emphasis for NPI
}

// ─── Use cases by portfolio ───────────────────────────────────────────────────
export const USE_CASES_BY_PORTFOLIO: Record<string, UseCase[]> = {
  'watsonx / AI': [
    { label: 'AI governance & compliance',           buyerPersona: 'Chief AI Officer / Risk Officer',  painPoint: 'Lack of explainability and auditability for AI models in regulated environments.' },
    { label: 'RAG pipeline & knowledge retrieval',   buyerPersona: 'Data Scientist / ML Engineer',     painPoint: 'LLMs hallucinate without grounded enterprise data; need reliable retrieval infrastructure.' },
    { label: 'Model fine-tuning & customisation',    buyerPersona: 'AI Platform Lead',                 painPoint: 'Foundation models underperform on domain-specific tasks without tuning.' },
    { label: 'AI-powered virtual assistants',        buyerPersona: 'CX / Contact Centre Head',         painPoint: 'High cost-per-interaction; agents spend time on repetitive queries.' },
    { label: 'Agentic workflow automation',          buyerPersona: 'COO / VP Operations',              painPoint: 'Multi-step business processes require human orchestration that AI could handle end-to-end.' },
  ],
  'Data & AI': [
    { label: 'Unified data lakehouse',               buyerPersona: 'Chief Data Officer',               painPoint: 'Data silos across cloud and on-prem block analytics and AI consumption.' },
    { label: 'Data fabric & cataloguing',            buyerPersona: 'Data Governance Lead',             painPoint: 'No single view of where data lives, who owns it, or whether it is compliant.' },
    { label: 'Real-time analytics & streaming',      buyerPersona: 'VP Engineering / Data Engineering', painPoint: 'Batch processing creates latency that makes data stale by the time it reaches decisions.' },
    { label: 'AI-ready data pipelines',              buyerPersona: 'Data Engineer',                    painPoint: 'AI models fail in production because training and inference data is inconsistent.' },
    { label: 'Data monetisation',                    buyerPersona: 'CDO / CRO',                        painPoint: 'Enterprise data assets are underutilised; no mechanism to expose them as products.' },
  ],
  'Automation / Integration': [
    { label: 'IT process automation (ITPA)',          buyerPersona: 'IT Operations Director',           painPoint: 'Manual runbooks and incident response increase MTTR and human error.' },
    { label: 'API-led integration',                  buyerPersona: 'Integration Architect',            painPoint: 'Point-to-point integrations are brittle; every new system requires bespoke connectors.' },
    { label: 'RPA & intelligent document processing',buyerPersona: 'CFO / Finance Operations',         painPoint: 'Invoice and document workflows are manual, error-prone, and slow.' },
    { label: 'Hybrid cloud integration',             buyerPersona: 'CTO / Cloud Architect',            painPoint: 'Applications are split across on-prem and multiple clouds with no unified integration layer.' },
    { label: 'Event-driven microservices',           buyerPersona: 'Software Architect',               painPoint: 'Monolithic architectures cannot scale independently and slow delivery velocity.' },
  ],
  'Security / Governance': [
    { label: 'Zero trust architecture',              buyerPersona: 'CISO',                             painPoint: 'Perimeter-based security fails against insider threats and supply chain attacks.' },
    { label: 'Threat detection & response',         buyerPersona: 'SOC Manager',                      painPoint: 'Alert fatigue and manual triage mean threats dwell undetected for days or weeks.' },
    { label: 'Identity & access management',        buyerPersona: 'IAM Lead / CISO',                  painPoint: 'Over-provisioned identities and stale credentials are the #1 attack vector.' },
    { label: 'AI security & model risk',            buyerPersona: 'Chief Risk Officer',               painPoint: 'AI systems introduce new attack surfaces (prompt injection, model theft) that existing controls miss.' },
    { label: 'Compliance automation',               buyerPersona: 'GRC / Compliance Officer',         painPoint: 'Manual evidence collection for audits (SOC 2, ISO 27001, GDPR) consumes weeks of engineering time.' },
  ],
  'Concert': [
    { label: 'Hybrid IT observability',             buyerPersona: 'VP IT Operations',                 painPoint: 'No single pane of glass across network, infrastructure, and application layers.' },
    { label: 'AIOps & noise reduction',             buyerPersona: 'SRE / NOC Lead',                   painPoint: 'Thousands of alerts per day; teams cannot distinguish signal from noise.' },
    { label: 'Business impact correlation',         buyerPersona: 'CIO / IT Director',                painPoint: 'IT incidents are flagged but their business impact (revenue, SLA breach) is invisible until it is too late.' },
    { label: 'Change risk prediction',              buyerPersona: 'Change Manager / Platform SRE',    painPoint: 'Change-related outages are the leading cause of downtime; teams have no pre-change risk score.' },
  ],
  'IBM Z / Mainframe': [
    { label: 'Mainframe modernisation',             buyerPersona: 'CTO / Enterprise Architect',       painPoint: 'Core banking and insurance systems are locked in COBOL; new features require costly custom dev.' },
    { label: 'Mainframe DevSecOps',                 buyerPersona: 'Platform Engineering Lead',        painPoint: 'Z development is isolated from modern CI/CD pipelines, slowing delivery.' },
    { label: 'Z data for AI',                       buyerPersona: 'Chief Data Officer',               painPoint: 'The most valuable enterprise data sits on Z but cannot be accessed by AI workloads.' },
    { label: 'Hybrid cloud extension from Z',       buyerPersona: 'Cloud Architect',                  painPoint: 'Organisations want to keep critical workloads on-Z while extending to public cloud.' },
  ],
  'HashiCorp': [
    { label: 'Infrastructure as code at scale',     buyerPersona: 'Platform Engineering / DevOps',    painPoint: 'Manual infrastructure provisioning creates drift, inconsistency, and compliance gaps.' },
    { label: 'Secrets management',                  buyerPersona: 'CISO / DevSecOps Lead',            painPoint: 'Hardcoded secrets and sprawling credentials are a top cause of cloud breaches.' },
    { label: 'Multi-cloud networking',              buyerPersona: 'Network Architect',                painPoint: 'Service mesh and mTLS are complex to operate across AWS, Azure, and GCP simultaneously.' },
    { label: 'Policy-as-code & compliance',        buyerPersona: 'GRC / Platform Governance',        painPoint: 'Guardrails are enforced manually after the fact; teams need shift-left policy enforcement.' },
  ],
  'Maximo / Asset Management': [
    { label: 'Predictive maintenance',              buyerPersona: 'VP Maintenance / OT Director',     painPoint: 'Unplanned downtime costs millions; reactive maintenance is expensive and dangerous.' },
    { label: 'AI-powered asset inspection',        buyerPersona: 'Field Operations Manager',         painPoint: 'Manual inspections are infrequent, inconsistent, and put workers in hazardous environments.' },
    { label: 'Supply chain & procurement optimisation', buyerPersona: 'Procurement Director',         painPoint: 'Spare parts over-stocking and stockouts disrupt maintenance schedules.' },
    { label: 'Energy & sustainability management', buyerPersona: 'Chief Sustainability Officer',     painPoint: 'Organisations cannot measure or reduce Scope 2 emissions without asset-level energy visibility.' },
  ],
  'Unspecified / inferred': [
    { label: 'Enterprise AI adoption',             buyerPersona: 'CTO / CIO',                        painPoint: 'AI pilots fail to reach production; need a governed, scalable path to AI deployment.' },
    { label: 'Cloud cost optimisation',            buyerPersona: 'FinOps Lead',                      painPoint: 'Cloud spend is growing faster than business value; teams lack visibility into waste.' },
    { label: 'Developer productivity',             buyerPersona: 'VP Engineering',                   painPoint: 'Toil and context-switching reduce engineering throughput and increase burnout.' },
  ],
};

// ─── Industries by portfolio ──────────────────────────────────────────────────
export const INDUSTRIES_BY_PORTFOLIO: Record<string, Industry[]> = {
  'watsonx / AI': [
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Heavy AI governance and model risk management requirements; early adopters of enterprise AI.' },
    { name: 'Healthcare & Life Sciences', priority: 'primary', rationale: 'Clinical AI, drug discovery, and compliance create high willingness-to-pay for governed AI.' },
    { name: 'Telecommunications',     priority: 'primary',   rationale: 'Network optimisation, churn prediction, and AI-native customer service transformation.' },
    { name: 'Retail & Consumer',      priority: 'secondary', rationale: 'Personalisation engines, demand forecasting, and AI-powered supply chain.' },
    { name: 'Public Sector',          priority: 'secondary', rationale: 'Sovereign AI requirements and citizen services automation.' },
  ],
  'Data & AI': [
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Real-time fraud detection, regulatory reporting, and data monetisation.' },
    { name: 'Healthcare & Life Sciences', priority: 'primary', rationale: 'Clinical data interoperability, FHIR compliance, and AI-ready data infrastructure.' },
    { name: 'Energy & Utilities',     priority: 'primary',   rationale: 'Smart grid analytics, SCADA integration, and sustainability data products.' },
    { name: 'Manufacturing',          priority: 'secondary', rationale: 'Operational data from IoT sensors needs lakehouse-style integration.' },
    { name: 'Telecommunications',     priority: 'secondary', rationale: 'Streaming data at massive scale for network analytics.' },
  ],
  'Automation / Integration': [
    { name: 'Banking & Insurance',    priority: 'primary',   rationale: 'High-volume document processing, KYC automation, and core system integration.' },
    { name: 'Manufacturing',          priority: 'primary',   rationale: 'ERP, MES, and supply chain integration; RPA for back-office operations.' },
    { name: 'Retail & Consumer',      priority: 'primary',   rationale: 'Omnichannel order management and POS-to-ERP integration.' },
    { name: 'Healthcare',             priority: 'secondary', rationale: 'EMR/EHR integrations, claims processing automation.' },
    { name: 'Logistics',              priority: 'secondary', rationale: 'Real-time tracking and automated dispatch workflows.' },
  ],
  'Security / Governance': [
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Most regulated; highest spend on threat detection, IAM, and compliance.' },
    { name: 'Healthcare',             priority: 'primary',   rationale: 'HIPAA compliance, PHI protection, and ransomware defence.' },
    { name: 'Government & Defence',   priority: 'primary',   rationale: 'Zero trust mandates, classified data handling, and supply chain security.' },
    { name: 'Energy & Utilities',     priority: 'secondary', rationale: 'Critical infrastructure protection (OT/IT convergence).' },
    { name: 'Retail & Consumer',      priority: 'secondary', rationale: 'PCI-DSS compliance and fraud prevention.' },
  ],
  'Concert': [
    { name: 'Telecommunications',     priority: 'primary',   rationale: 'Massive, complex hybrid infrastructure; AIOps is core to NOC transformation.' },
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Uptime SLAs are existential; business impact correlation is highly valued.' },
    { name: 'Retail & Consumer',      priority: 'primary',   rationale: 'E-commerce downtime directly costs revenue; seasonal peak resilience is critical.' },
    { name: 'Manufacturing',          priority: 'secondary', rationale: 'OT/IT convergence creates new observability requirements on the shop floor.' },
    { name: 'Public Sector',          priority: 'secondary', rationale: 'Agency IT modernisation and SLA-driven managed services.' },
  ],
  'IBM Z / Mainframe': [
    { name: 'Banking & Insurance',    priority: 'primary',   rationale: 'Core banking runs on Z; modernisation without migration is the #1 initiative.' },
    { name: 'Government & Public Sector', priority: 'primary', rationale: 'Large Z estates for citizen records, tax, and benefits systems.' },
    { name: 'Healthcare',             priority: 'secondary', rationale: 'Payer and provider systems of record often run on Z.' },
    { name: 'Retail',                 priority: 'secondary', rationale: 'Mainframe-based inventory and POS transaction systems.' },
  ],
  'HashiCorp': [
    { name: 'Technology & Software',  priority: 'primary',   rationale: 'Cloud-native orgs with multi-cloud infrastructure; IaC is table stakes.' },
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Secrets management and policy-as-code for SOX and PCI compliance.' },
    { name: 'Healthcare',             priority: 'secondary', rationale: 'Infrastructure automation for HIPAA-compliant cloud environments.' },
    { name: 'Retail',                 priority: 'secondary', rationale: 'Multi-region e-commerce infrastructure at scale.' },
    { name: 'Energy',                 priority: 'secondary', rationale: 'IaC for hybrid environments spanning data centres and public cloud.' },
  ],
  'Maximo / Asset Management': [
    { name: 'Energy & Utilities',     priority: 'primary',   rationale: 'Grid infrastructure, power plants, and pipeline assets under heavy regulatory scrutiny.' },
    { name: 'Manufacturing',          priority: 'primary',   rationale: 'Plant floor asset uptime directly determines throughput and margin.' },
    { name: 'Transportation',         priority: 'primary',   rationale: 'Fleet and rail asset management, FAA/TSA compliance.' },
    { name: 'Government & Defence',   priority: 'secondary', rationale: 'Military and civil infrastructure asset lifecycle management.' },
    { name: 'Healthcare',             priority: 'secondary', rationale: 'Medical device and facility maintenance compliance.' },
  ],
  'Unspecified / inferred': [
    { name: 'Financial Services',     priority: 'primary',   rationale: 'Consistently top IBM vertical; strong cross-portfolio opportunity.' },
    { name: 'Healthcare',             priority: 'primary',   rationale: 'High AI and automation adoption momentum.' },
    { name: 'Manufacturing',          priority: 'secondary', rationale: 'Broad applicability across automation, data, and asset management.' },
    { name: 'Telecommunications',     priority: 'secondary', rationale: 'Scale and infrastructure complexity suit IBM solutions.' },
  ],
};

// ─── Promotion plan by tier ───────────────────────────────────────────────────
export const PROMOTION_PLAN: Record<string, PromotionActivity[]> = {
  'Tier 1': [
    { label: 'Press release (newswire distribution)',      owner: 'Corp Affairs',       channel: 'PR',       tier1: true,  tier2: false, tier3: false, npiBoost: true  },
    { label: 'Analyst briefings (Gartner, Forrester, IDC)',owner: 'PMM',                channel: 'PR',       tier1: true,  tier2: false, tier3: false },
    { label: 'Executive social amplification (LinkedIn)',  owner: 'Corp Affairs / PMM', channel: 'Digital',  tier1: true,  tier2: false, tier3: false },
    { label: 'Paid media campaign (search + display)',     owner: 'Demand Gen',         channel: 'Digital',  tier1: true,  tier2: false, tier3: false },
    { label: 'Webinar / live demo event',                  owner: 'Demand Gen',         channel: 'Event',    tier1: true,  tier2: false, tier3: false },
    { label: 'Keynote slot (Think / TXC if available)',    owner: 'Event Content',      channel: 'Event',    tier1: true,  tier2: false, tier3: false },
    { label: 'Dedicated landing page + interactive demo',  owner: 'Digital / Web',      channel: 'Digital',  tier1: true,  tier2: false, tier3: false, npiBoost: true  },
    { label: 'Partner / ecosystem co-sell brief',          owner: 'Ecosystem',          channel: 'Partner',  tier1: true,  tier2: false, tier3: false },
    { label: 'Sales plays + battle cards uploaded to Seismic', owner: 'PMM',           channel: 'Sales',    tier1: true,  tier2: false, tier3: false },
    { label: 'TechZone demo environment',                  owner: 'PM',                 channel: 'Sales',    tier1: true,  tier2: false, tier3: false },
    { label: 'Customer advisory board (CAB) preview',      owner: 'PMM',                channel: 'Sales',    tier1: true,  tier2: false, tier3: false, npiBoost: true  },
    { label: 'Internal all-hands / Sales kickoff inclusion', owner: 'PMM',             channel: 'Internal', tier1: true,  tier2: false, tier3: false },
  ],
  'Tier 2': [
    { label: 'Launch blog post (ibm.com/blog)',            owner: 'PMM / Digital',      channel: 'Digital',  tier1: false, tier2: true,  tier3: false },
    { label: 'Product webpage update',                     owner: 'Digital / Web',      channel: 'Digital',  tier1: false, tier2: true,  tier3: false },
    { label: 'Targeted email to install base',             owner: 'Demand Gen',         channel: 'Digital',  tier1: false, tier2: true,  tier3: false },
    { label: 'Partner enablement brief',                   owner: 'Ecosystem',          channel: 'Partner',  tier1: false, tier2: true,  tier3: false },
    { label: 'Sales enablement deck + FAQ',                owner: 'PMM',                channel: 'Sales',    tier1: false, tier2: true,  tier3: false },
    { label: 'Internal Slack / newsletter announcement',   owner: 'PMM',                channel: 'Internal', tier1: false, tier2: true,  tier3: false },
  ],
  'Tier 3': [
    { label: 'Release notes published',                    owner: 'PM',                 channel: 'Digital',  tier1: false, tier2: false, tier3: true },
    { label: 'Documentation update',                       owner: 'PM',                 channel: 'Digital',  tier1: false, tier2: false, tier3: true },
    { label: 'Internal Slack / newsletter mention',        owner: 'PMM',                channel: 'Internal', tier1: false, tier2: false, tier3: true },
  ],
};

// ─── Competitive / narrative angle by NFI/NPI ────────────────────────────────
export const COMPETITIVE_ANGLE: Record<string, { headline: string; narrative: string; salesTip: string }> = {
  'NPI': {
    headline: 'Net New Product — Lead with the New Category',
    narrative: 'This is a New Product Introduction. Buyers have never purchased this before. Lead with market problem definition, category creation, and the cost of inaction. Establish why this space matters before introducing IBM\'s solution.',
    salesTip: 'Avoid feature comparisons — there is no established incumbent. Focus on ROI modelling, reference customers, and analyst validation to build buyer confidence in a new category.',
  },
  'NFI': {
    headline: 'Net Feature Introduction — Lead with Competitive Differentiation',
    narrative: 'This is a Net Feature Introduction expanding an existing IBM product. Buyers already know the category. Lead with what changed, why it matters now, and how it closes a gap vs. competitors or expands value for the install base.',
    salesTip: 'Arm Sales with a tight "what\'s new and why it matters" brief. Prioritise upgrade and expansion motions with existing customers before net-new pipeline.',
  },
  'Unknown': {
    headline: 'Classification Pending — Validate Before Positioning',
    narrative: 'NFI/NPI classification is not yet confirmed. The sales narrative and GTM motion will differ significantly depending on whether this is a new product or a feature extension.',
    salesTip: 'Align with PMM to confirm classification before building sales materials or analyst positioning.',
  },
};
