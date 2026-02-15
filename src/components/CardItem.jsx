import { CARD_DB, BANK_COLORS } from '../data/cardDatabase';
import { fmt, formatCurrency, getDaysUntilDue, getDueBadge, getUtilColor, getUtilPct } from '../utils/helpers';

export default function CardItem({ card, idx, onOpenDetail }) {
  const dbCard = CARD_DB[card.bank]?.cards.find(c => c.id === card.id) || card;
  const used = card.usedAmount || 0;
  const limit = card.limit || 1;
  const utilPct = getUtilPct(used, limit);
  const dueDays = getDaysUntilDue(card.dueDate);
  const badge = getDueBadge(dueDays);
  const waiverPct = dbCard.waiverSpend > 0
    ? Math.min(100, Math.round((used / dbCard.waiverSpend) * 100))
    : null;

  const topPerks = (dbCard.perks || [])
    .slice(0, 3)
    .map(p => `${p.icon} ${p.name.split(' ').slice(0, 2).join(' ')}`);

  const cardGradient = BANK_COLORS[card.bankColor] || BANK_COLORS['color-default'];

  return (
    <div
      className={`fade-up delay-${Math.min(idx + 1, 6)}`}
      onClick={() => onOpenDetail(card)}
      style={{
        background: 'white',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow 0.2s, transform 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(26,23,20,0.08)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Card Visual */}
      <div style={{
        height: 140, position: 'relative', overflow: 'hidden',
        padding: 20, display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
        background: cardGradient,
      }}>
        {/* Pattern overlay */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.08,
          backgroundImage: 'radial-gradient(circle at 70% 30%, white 0%, transparent 60%), repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.15) 20px, rgba(255,255,255,0.15) 21px)',
        }} />

        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
          <div style={{
            width: 32, height: 24, background: 'rgba(255,255,255,0.3)',
            borderRadius: 4, border: '1px solid rgba(255,255,255,0.2)',
          }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em' }}>
            {dbCard.network}
          </span>
        </div>

        {/* Bottom row */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {card.last4 && (
            <div style={{ fontSize: 13, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.8)', marginBottom: 4, fontWeight: 300 }}>
              •••• •••• •••• {card.last4}
            </div>
          )}
          <div style={{ fontSize: 16, fontWeight: 600, color: 'white' }}>
            {card.nick || dbCard.name}
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>
            {card.bankName}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '16px 18px' }}>

        {/* Utilization bar */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Credit Used</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: getUtilColor(utilPct) }}>
              {utilPct}% · {formatCurrency(used)} of {formatCurrency(limit)}
            </span>
          </div>
          <div style={{ height: 5, background: 'var(--cream-dark)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 3,
              width: `${utilPct}%`,
              background: getUtilColor(utilPct),
              transition: 'width 0.8s ease',
            }} />
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Total Due', value: fmt(card.totalDue || 0) },
            { label: 'Min Due', value: fmt(card.minDue || 0) },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: 'var(--cream)', borderRadius: 8, padding: '10px 12px' }}>
              <div style={{ fontSize: 10.5, color: 'var(--ink-muted)', marginBottom: 3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Waiver progress */}
        {waiverPct !== null && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Fee Waiver Progress</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--gold)' }}>{waiverPct}%</span>
            </div>
            <div style={{ height: 4, background: 'var(--cream-dark)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 2,
                width: `${waiverPct}%`,
                background: 'linear-gradient(90deg, var(--gold), #E8C56A)',
                transition: 'width 0.8s ease',
              }} />
            </div>
          </div>
        )}

        {/* Due badge */}
        {badge && (
          <div style={{ marginBottom: 10 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '5px 10px', borderRadius: 6, fontSize: 12, fontWeight: 500,
              background: badge.cls === 'due-ok' ? 'var(--sage-light)' : badge.cls === 'due-soon' ? '#FEF3C7' : 'var(--rose-light)',
              color: badge.cls === 'due-ok' ? 'var(--sage)' : badge.cls === 'due-soon' ? '#92400E' : 'var(--rose)',
            }}>
              {badge.cls === 'due-ok' ? '🟢' : badge.cls === 'due-soon' ? '🟡' : '🔴'} {badge.label}
            </span>
          </div>
        )}

        {/* Perks tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {topPerks.map((p, i) => (
            <span key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '4px 10px', background: 'var(--cream-dark)',
              borderRadius: 20, fontSize: 11.5, color: 'var(--ink-soft)', fontWeight: 500,
            }}>{p}</span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div style={{
        padding: '12px 18px', borderTop: '1px solid var(--border)',
        display: 'flex', gap: 8,
      }}>
        {['Billing', 'Perks', 'Offers'].map(label => (
          <button
            key={label}
            onClick={e => { e.stopPropagation(); onOpenDetail(card, label.toLowerCase()); }}
            style={{
              flex: 1, padding: 8, background: 'var(--cream)',
              border: 'none', borderRadius: 8, fontSize: 12.5, fontWeight: 500,
              color: 'var(--ink-soft)', cursor: 'pointer', transition: 'all 0.15s',
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--cream-dark)'; e.currentTarget.style.color = 'var(--ink)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--cream)'; e.currentTarget.style.color = 'var(--ink-soft)'; }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
