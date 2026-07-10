import { LaunchRecord } from '../types/launch';
import { GTM_ACTIVITIES, LAUNCH_PHASES, TIER_CRITERIA, Activity } from '../data/playbookRules';

interface LaunchRecommendationsProps {
  record: LaunchRecord;
}

// ─── Derive applicable activities from tier + NFI/NPI ────────────────────────
function getActivities(record: LaunchRecord): Activity[] {
  const tier = record.tier?.toLowerCase();
  const nfi  = record.nfiOrNpi?.toUpperCase();

  return GTM_ACTIVITIES.filter(a => {
    if (tier === 'tier 1' && !a.tier1) return false;
    if (tier === 'tier 2' && !a.tier2) return false;
    if (tier === 'tier 3' && !a.tier3) return false;
    // npiOnly activities only show for NPI (not NFI) at Tier 2
    if (a.npiOnly && tier === 'tier 2' && nfi !== 'NPI' && nfi !== 'NFI') return false;
    return true;
  });
}

// ─── Readiness flags ─────────────────────────────────────────────────────────
function getFlags(record: LaunchRecord): string[] {
  const flags: string[] = [];
  const nfi = record.nfiOrNpi?.toUpperCase();
  const tier = record.tier?.toLowerCase();

  if (!nfi || nfi === 'UNKNOWN') flags.push('NFI/NPI classification is required before assigning launch activities.');
  if (!tier || tier === 'unknown') flags.push('Announcement tier must be confirmed before planning can begin.');
  if (!record.announcementDate || record.announcementDate.toLowerCase() === 'tbd') flags.push('Announcement date is TBD — schedule before finalising activities.');
  if (!record.targetQuarter || record.targetQuarter.toLowerCase() === 'unknown' || record.targetQuarter.toLowerCase() === 'tbd') flags.push('Target quarter is unknown — confirm timing to determine phase deadlines.');
  if (tier === 'tier 1') flags.push('Tier 1: Requires acknowledgement from VP PMM (Bruno Aziza) and SVP Product (Dinesh Nirmal).');

  return flags;
}

// ─── Group activities by phase ────────────────────────────────────────────────
function groupByPhase(activities: Activity[]): Record<string, Activity[]> {
  const groups: Record<string, Activity[]> = {};
  for (const a of activities) {
    if (!groups[a.phase]) groups[a.phase] = [];
    groups[a.phase].push(a);
  }
  return groups;
}

// ─── Compute readiness score ─────────────────────────────────────────────────
export function computeReadiness(record: LaunchRecord): { score: number; label: string; color: string } {
  const flags = getFlags(record);
  const tier  = record.tier?.toLowerCase();

  if (tier === 'unknown' || !tier) return { score: 0, label: 'Not ready to plan', color: '#da1e28' };

  const criticalFlags = flags.filter(f =>
    f.includes('NFI/NPI') || f.includes('tier must') || f.includes('date is TBD')
  ).length;

  if (criticalFlags >= 2) return { score: 25, label: 'Needs info',       color: '#da1e28' };
  if (criticalFlags === 1) return { score: 60, label: 'Partially ready', color: '#f1c21b' };
  return { score: 100, label: 'Ready to plan', color: '#198038' };
}

const S = {
  section: { marginBottom: '0' } as React.CSSProperties,
  sectionLabel: { fontSize: '11px', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: '#8d8d8d', marginBottom: '10px' } as React.CSSProperties,
  flag: { backgroundColor: '#fdf6dd', borderLeft: '3px solid #f1c21b', padding: '8px 12px', fontSize: '13px', color: '#a56500', lineHeight: 1.4 } as React.CSSProperties,
  phaseHeader: { fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.06em', color: '#525252', padding: '8px 0 4px', borderBottom: '1px solid #e0e0e0', marginBottom: '4px' } as React.CSSProperties,
  activityRow: { display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '5px 0', borderBottom: '1px solid #f4f4f4' } as React.CSSProperties,
  ownerBadge: { fontSize: '10px', fontWeight: 600, color: '#525252', backgroundColor: '#f4f4f4', padding: '1px 6px', whiteSpace: 'nowrap' as const, flexShrink: 0 } as React.CSSProperties,
  activityLabel: { fontSize: '13px', color: '#161616', lineHeight: 1.4 } as React.CSSProperties,
  note: { fontSize: '11px', color: '#8d8d8d', fontStyle: 'italic' as const, marginTop: '1px' } as React.CSSProperties,
};

export default function LaunchRecommendations({ record }: LaunchRecommendationsProps) {
  const activities = getActivities(record);
  const flags      = getFlags(record);
  const byPhase    = groupByPhase(activities);
  const tier       = record.tier?.toLowerCase();
  const tierKey    = (record.tier as keyof typeof TIER_CRITERIA) ?? '';
  const tierInfo   = TIER_CRITERIA[tierKey as keyof typeof TIER_CRITERIA];
  const phases     = tier === 'tier 1' ? LAUNCH_PHASES : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Flags */}
      {flags.length > 0 && (
        <div style={S.section}>
          <p style={S.sectionLabel}>Planning Flags</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {flags.map((f, i) => (
              <div key={i} style={S.flag}>⚠ {f}</div>
            ))}
          </div>
        </div>
      )}

      {/* Tier criteria reminder */}
      {tierInfo && (
        <div style={S.section}>
          <p style={S.sectionLabel}>Tier Criteria — {record.tier}</p>
          <div style={{ backgroundColor: '#f4f4f4', border: '1px solid #e0e0e0', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {[
              { k: 'Money',     v: tierInfo.money },
              { k: 'Markets',   v: tierInfo.markets },
              { k: 'Mindshare', v: tierInfo.mindshare },
            ].map(({ k, v }) => (
              <div key={k} style={{ fontSize: '13px', color: '#161616' }}>
                <span style={{ fontWeight: 600, color: '#525252' }}>{k}: </span>{v}
              </div>
            ))}
            {tierInfo.approval && (
              <div style={{ fontSize: '12px', color: '#0f62fe', marginTop: '4px', fontWeight: 500 }}>
                ✓ Approval: {tierInfo.approval}
              </div>
            )}
          </div>
        </div>
      )}

      {/* GTM activities grouped by phase */}
      {activities.length > 0 && (
        <div style={S.section}>
          <p style={S.sectionLabel}>Recommended Launch Activities</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {Object.entries(byPhase).map(([phase, acts]) => (
              <div key={phase} style={{ marginBottom: '12px' }}>
                <div style={S.phaseHeader}>{phase}</div>
                {acts.map(a => (
                  <div key={a.id} style={S.activityRow}>
                    <span style={S.ownerBadge}>{a.owner}</span>
                    <div>
                      <div style={S.activityLabel}>{a.label}</div>
                      {a.note && <div style={S.note}>{a.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tier 1 — 5-phase timeline */}
      {tier === 'tier 1' && phases.length > 0 && (
        <div style={S.section}>
          <p style={S.sectionLabel}>Tier 1 Launch Workflow — 5 Phases</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: '#e0e0e0' }}>
            {phases.map(p => (
              <div key={p.phase} style={{ backgroundColor: '#ffffff', padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#0f62fe', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{p.phase}: {p.label}</span>
                  <span style={{ fontSize: '11px', color: '#8d8d8d' }}>{p.weeksOut}</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {p.tier1Actions.map((action, i) => (
                    <li key={i} style={{ fontSize: '12px', color: '#393939', lineHeight: 1.5 }}>{action}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {activities.length === 0 && flags.length === 0 && (
        <p style={{ fontSize: '14px', color: '#8d8d8d', fontStyle: 'italic' }}>
          No recommendations available — confirm tier and NFI/NPI classification first.
        </p>
      )}
    </div>
  );
}
