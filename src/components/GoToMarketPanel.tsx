import { LaunchRecord } from '../types/launch';
import {
  USE_CASES_BY_PORTFOLIO,
  INDUSTRIES_BY_PORTFOLIO,
  PROMOTION_PLAN,
  COMPETITIVE_ANGLE,
  PromotionActivity,
} from '../data/playbookRules';

interface Props { record: LaunchRecord }

// ─── Channel colour map ───────────────────────────────────────────────────────
const CHANNEL_STYLE: Record<PromotionActivity['channel'], React.CSSProperties> = {
  PR:       { backgroundColor: '#f6f2ff', color: '#6929c4', border: '1px solid #d4bbff' },
  Digital:  { backgroundColor: '#edf5ff', color: '#0043ce', border: '1px solid #d0e2ff' },
  Event:    { backgroundColor: '#defbe6', color: '#0e6027', border: '1px solid #a7f0ba' },
  Sales:    { backgroundColor: '#ffd6e8', color: '#9f1853', border: '1px solid #ffafd2' },
  Partner:  { backgroundColor: '#fff8e1', color: '#7d4e00', border: '1px solid #f1c21b' },
  Internal: { backgroundColor: '#f4f4f4', color: '#525252', border: '1px solid #e0e0e0' },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
      <div style={{ flex: 1, height: '1px', backgroundColor: '#e0e0e0' }} />
      <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#8d8d8d', whiteSpace: 'nowrap' }}>
        {children}
      </span>
      <div style={{ flex: 1, height: '1px', backgroundColor: '#e0e0e0' }} />
    </div>
  );
}

export default function GoToMarketPanel({ record }: Props) {
  const portfolio  = record.portfolio ?? 'Data & AI';
  const tierKey    = (record.tier ?? '').trim();
  const nfiNpiKey  = (record.nfiOrNpi ?? 'Unknown').trim();

  // The two canonical portfolio keys — fall back to Data & AI if somehow unmatched
  const useCases   = USE_CASES_BY_PORTFOLIO[portfolio] ?? USE_CASES_BY_PORTFOLIO['Data & AI'];
  const industries = INDUSTRIES_BY_PORTFOLIO[portfolio] ?? INDUSTRIES_BY_PORTFOLIO['Data & AI'];

  // Resolve promotion plan: Tier 1 gets everything, Tier 2 gets Tier 2, Tier 3 / unknown gets Tier 3
  const promoKey =
    tierKey === 'Tier 1' ? 'Tier 1' :
    tierKey === 'Tier 2' ? 'Tier 2' : 'Tier 3';
  const promotionActivities = PROMOTION_PLAN[promoKey] ?? PROMOTION_PLAN['Tier 3'];

  // For Tier 1 NPI, flag npiBoost items
  const isNpi = nfiNpiKey.toUpperCase() === 'NPI';
  const competitiveAngle = COMPETITIVE_ANGLE[nfiNpiKey] ?? COMPETITIVE_ANGLE['Unknown'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', fontSize: '13px' }}>

      {/* ── 1. Competitive / Narrative Angle ────────────────────────── */}
      <div>
        <SectionHeading>Positioning Angle</SectionHeading>
        <div style={{ border: '1px solid #e0e0e0', backgroundColor: '#fafafa', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <span style={{ fontSize: '16px', flexShrink: 0 }}>🎯</span>
            <div>
              <p style={{ fontWeight: 600, color: '#161616', marginBottom: '6px', fontSize: '13px' }}>
                {competitiveAngle.headline}
              </p>
              <p style={{ color: '#393939', lineHeight: 1.6, marginBottom: '10px' }}>
                {competitiveAngle.narrative}
              </p>
              <div style={{ backgroundColor: '#edf5ff', borderLeft: '3px solid #0f62fe', padding: '10px 12px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0043ce' }}>Sales Tip</span>
                <p style={{ color: '#0043ce', marginTop: '4px', lineHeight: 1.5 }}>{competitiveAngle.salesTip}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. Promotion Planning ────────────────────────────────────── */}
      <div>
        <SectionHeading>Promotion Planning — {promoKey}</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {promotionActivities.map((act, i) => (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 12px',
                backgroundColor: (isNpi && act.npiBoost) ? '#f6f2ff' : '#ffffff',
                border: (isNpi && act.npiBoost) ? '1px solid #d4bbff' : '1px solid #e0e0e0',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
                <div style={{
                  width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
                  backgroundColor: (isNpi && act.npiBoost) ? '#6929c4' : '#0f62fe',
                }} />
                <span style={{ color: '#161616', lineHeight: 1.4 }}>
                  {act.label}
                  {isNpi && act.npiBoost && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', fontWeight: 700, color: '#6929c4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>NPI priority</span>
                  )}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <span style={{ fontSize: '11px', color: '#8d8d8d', whiteSpace: 'nowrap' }}>{act.owner}</span>
                <span style={{ ...CHANNEL_STYLE[act.channel], fontSize: '10px', fontWeight: 600, padding: '2px 7px', whiteSpace: 'nowrap' }}>
                  {act.channel}
                </span>
              </div>
            </div>
          ))}
        </div>
        {tierKey === 'Tier 1' && (
          <p style={{ fontSize: '11px', color: '#8d8d8d', marginTop: '8px' }}>
            Tier 1 launches include the full promotional suite. Items marked <span style={{ color: '#6929c4', fontWeight: 600 }}>NPI priority</span> should be treated as highest-effort for NPI launches.
          </p>
        )}
      </div>

      {/* ── 3. Use Cases to Go After ─────────────────────────────────── */}
      <div>
        <SectionHeading>Use Cases to Go After</SectionHeading>
        <p style={{ fontSize: '12px', color: '#8d8d8d', marginBottom: '12px' }}>
          Mapped to <strong style={{ color: '#161616' }}>{portfolio}</strong> portfolio. Lead with the use cases that match the buyer's stated pain.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {useCases.map((uc, i) => (
            <div key={i} style={{ border: '1px solid #e0e0e0', backgroundColor: '#ffffff', padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600, color: '#161616', fontSize: '13px' }}>{uc.label}</span>
                <span style={{
                  fontSize: '10px', fontWeight: 600, padding: '2px 8px', flexShrink: 0,
                  backgroundColor: '#edf5ff', color: '#0043ce', border: '1px solid #d0e2ff',
                }}>
                  {uc.buyerPersona}
                </span>
              </div>
              <p style={{ color: '#525252', lineHeight: 1.5, fontSize: '12px' }}>
                <span style={{ fontWeight: 600, color: '#a56500' }}>Pain point: </span>
                {uc.painPoint}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 4. Industries to Chase ───────────────────────────────────── */}
      <div>
        <SectionHeading>Industries to Chase</SectionHeading>
        <p style={{ fontSize: '12px', color: '#8d8d8d', marginBottom: '12px' }}>
          Priority ranking for <strong style={{ color: '#161616' }}>{portfolio}</strong>. Primary verticals first, secondary verticals for pipeline expansion.
        </p>

        {/* Primary */}
        <div style={{ marginBottom: '12px' }}>
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0e6027', marginBottom: '8px' }}>
            Primary
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            {industries.filter(ind => ind.priority === 'primary').map((ind, i) => (
              <span key={i} style={{
                fontSize: '12px', fontWeight: 600, padding: '4px 12px',
                backgroundColor: '#defbe6', color: '#0e6027', border: '1px solid #a7f0ba',
              }}>
                {ind.name}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {industries.filter(ind => ind.priority === 'primary').map((ind, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px' }}>
                <span style={{ color: '#0e6027', flexShrink: 0, marginTop: '1px' }}>→</span>
                <span style={{ color: '#393939' }}><strong>{ind.name}:</strong> {ind.rationale}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary */}
        <div>
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#525252', marginBottom: '8px' }}>
            Secondary
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            {industries.filter(ind => ind.priority === 'secondary').map((ind, i) => (
              <span key={i} style={{
                fontSize: '12px', fontWeight: 600, padding: '4px 12px',
                backgroundColor: '#f4f4f4', color: '#525252', border: '1px solid #e0e0e0',
              }}>
                {ind.name}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {industries.filter(ind => ind.priority === 'secondary').map((ind, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px' }}>
                <span style={{ color: '#8d8d8d', flexShrink: 0, marginTop: '1px' }}>→</span>
                <span style={{ color: '#525252' }}><strong>{ind.name}:</strong> {ind.rationale}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
