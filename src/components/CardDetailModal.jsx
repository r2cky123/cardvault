import { useState } from 'react';
import { CARD_DB, BANK_COLORS } from '../data/cardDatabase';
import { fmt, formatCurrency, getDaysUntilDue } from '../utils/helpers';

export default function CardDetailModal({ card, onClose, onUpdatePerkUsage, onUpdateCard, onDeleteCard }) {
  const [tab, setTab] = useState('perks');
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    limit: card.limit,
    totalDue: card.totalDue,
    minDue: card.minDue,
    dueDate: card.dueDate,
    billingDate: card.billingDate,
    usedAmount: card.usedAmount,
  });

  const dbCard = CARD_DB[card.bank]?.cards.find(c => c.id === card.id) || card;
  const usage = card.perkUsage || {};
  const cardGradient = BANK_COLORS[card.bankColor] || BANK_COLORS['color-default'];
  const loungePerks = (dbCard.perks || []).filter(p =>
    p.name.toLowerCase().includes('lounge')
  );

  const saveEdit = () => {
    onUpdateCard(card.id, card.addedAt, {
      limit: Number(editData.limit),
      totalDue: Number(editData.totalDue),
      minDue: Number(editData.minDue),
      dueDate: editData.dueDate,
      billingDate: editData.billingDate,
      usedAmount: Number(editData.usedAmount),
    });
    setEditMode(false);
  };

  const waiverPct = dbCard.waiverSpend > 0
    ? Math.min(100, Math.round(((card.usedAmount || 0) / dbCard.waiverSpend) * 100))
    : null;

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(26,23,20,0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20, animation: 'fadeIn 0.2s ease',
      }}
    >
      <div style={{
        background: 'white', borderRadius: 24,
        width: '100%', maxWidth: 520,
        maxHeight: '90vh', overflowY: 'auto',
        padding: 36, animation: 'fadeUp 0.3s ease',
        position: 'relative',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 20, right: 20,
          width: 32, height: 32, borderRadius: '50%',
          border: 'none', background: 'var(--cream-dark)',
          cursor: 'pointer', fontSize: 16, color: 'var(--ink-muted)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>✕</button>

        {/* Mini card visual */}
        <div style={{
          height: 120, borderRadius: 12, marginBottom: 20,
          background: cardGradient, position: 'relative', overflow: 'hidden',
          padding: '16px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'radial-gradient(circle at 70% 30%, white 0%, transparent 60%)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
            <div style={{ width: 28, height: 20, background: 'rgba(255,255,255,0.3)', borderRadius: 3 }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em' }}>{dbCard.network}</span>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            {card.last4 && <div style={{ fontSize: 12, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.8)', marginBottom: 2 }}>•••• •••• •••• {card.last4}</div>}
            <div style={{ fontSize: 15, fontWeight: 600, color: 'white' }}>{card.nick || dbCard.name}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)' }}>{card.bankName}</div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
          {['perks', 'billing', 'offers'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '8px 14px', fontSize: 13.5, fontWeight: 500,
              cursor: 'pointer', border: 'none', background: 'none',
              color: tab === t ? 'var(--ink)' : 'var(--ink-muted)',
              fontFamily: "'DM Sans', sans-serif",
              borderBottom: `2px solid ${tab === t ? 'var(--ink)' : 'transparent'}`,
              marginBottom: -1, transition: 'all 0.2s',
            }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* ── PERKS TAB ── */}
        {tab === 'perks' && (
          <div>
            {/* Info chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              <Chip color="gold">{dbCard.annualFee === 0 ? 'Lifetime Free' : `₹${dbCard.annualFee.toLocaleString('en-IN')}/yr fee`}</Chip>
              {dbCard.waiverSpend > 0 && <Chip color="green">Waived on {formatCurrency(dbCard.waiverSpend)} spend</Chip>}
              <Chip color="blue">{dbCard.network}</Chip>
            </div>

            {/* Perk list */}
            {(dbCard.perks || []).map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: '10px 0', borderBottom: i < dbCard.perks.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{p.icon}</span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>{p.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.4 }}>{p.desc}</div>
                </div>
              </div>
            ))}

            {/* Lounge tracker */}
            {loungePerks.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Lounge Usage Tracker
                </div>
                {loungePerks.map((p, i) => {
                  const maxMatch = p.desc.match(/(\d+) complimentary/);
                  const max = maxMatch ? parseInt(maxMatch[1]) : 4;
                  const used = usage[`lounge_${i}`] || 0;
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{p.name}</div>
                        <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                          {Array.from({ length: Math.min(max, 12) }).map((_, j) => (
                            <div key={j} style={{ width: 8, height: 8, borderRadius: '50%', background: j < used ? 'var(--sage)' : 'var(--border)', transition: 'background 0.2s' }} />
                          ))}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>{used} of {max} used</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => onUpdatePerkUsage(card.id, card.addedAt, `lounge_${i}`, Math.max(0, used - 1))} style={counterBtn}>−</button>
                        <span style={{ fontSize: 16, fontWeight: 600, minWidth: 24, textAlign: 'center' }}>{used}</span>
                        <button onClick={() => onUpdatePerkUsage(card.id, card.addedAt, `lounge_${i}`, Math.min(max, used + 1))} style={counterBtn}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── BILLING TAB ── */}
        {tab === 'billing' && (
          <div>
            {!editMode ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                  {[
                    { l: 'Credit Limit', v: fmt(card.limit) },
                    { l: 'Amount Used', v: fmt(card.usedAmount || 0) },
                    { l: 'Available', v: fmt(Math.max(0, (card.limit || 0) - (card.usedAmount || 0))) },
                    { l: 'Total Due', v: fmt(card.totalDue || 0) },
                    { l: 'Minimum Due', v: fmt(card.minDue || 0) },
                    { l: 'Billing Date', v: card.billingDate ? `Day ${card.billingDate}` : '—' },
                    { l: 'Due Date', v: card.dueDate || '—' },
                  ].map(({ l, v }) => (
                    <div key={l} style={{ background: 'var(--cream)', borderRadius: 8, padding: '10px 12px' }}>
                      <div style={{ fontSize: 10.5, color: 'var(--ink-muted)', marginBottom: 3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{l}</div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Waiver progress */}
                {waiverPct !== null && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Annual Fee Waiver Progress</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--gold)' }}>{waiverPct}%</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--cream-dark)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${waiverPct}%`, background: 'linear-gradient(90deg, var(--gold), #E8C56A)', borderRadius: 3, transition: 'width 0.8s ease' }} />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 6 }}>
                      {fmt(card.usedAmount || 0)} of {fmt(dbCard.waiverSpend)} · {fmt(Math.max(0, dbCard.waiverSpend - (card.usedAmount || 0)))} remaining
                    </div>
                  </div>
                )}

                <button onClick={() => setEditMode(true)} style={btnSecondary}>Edit Billing Details</button>
                <button onClick={() => { if (window.confirm('Remove this card from CardVault?')) onDeleteCard(card.id, card.addedAt); }} style={{ ...btnSecondary, marginTop: 8, color: 'var(--rose)', borderColor: 'var(--rose-light)' }}>
                  Remove Card
                </button>
              </>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <Field label="Credit Limit (₹)">
                    <input style={inputStyle} type="number" value={editData.limit} onChange={e => setEditData(p => ({ ...p, limit: e.target.value }))} />
                  </Field>
                  <Field label="Amount Used (₹)">
                    <input style={inputStyle} type="number" value={editData.usedAmount} onChange={e => setEditData(p => ({ ...p, usedAmount: e.target.value }))} />
                  </Field>
                  <Field label="Total Due (₹)">
                    <input style={inputStyle} type="number" value={editData.totalDue} onChange={e => setEditData(p => ({ ...p, totalDue: e.target.value }))} />
                  </Field>
                  <Field label="Minimum Due (₹)">
                    <input style={inputStyle} type="number" value={editData.minDue} onChange={e => setEditData(p => ({ ...p, minDue: e.target.value }))} />
                  </Field>
                  <Field label="Billing Date">
                    <input style={inputStyle} type="number" min={1} max={31} value={editData.billingDate} onChange={e => setEditData(p => ({ ...p, billingDate: e.target.value }))} />
                  </Field>
                  <Field label="Due Date">
                    <input style={inputStyle} type="date" value={editData.dueDate} onChange={e => setEditData(p => ({ ...p, dueDate: e.target.value }))} />
                  </Field>
                </div>
                <button onClick={saveEdit} style={btnPrimary}>Save Changes</button>
                <button onClick={() => setEditMode(false)} style={btnSecondary}>Cancel</button>
              </>
            )}
          </div>
        )}

        {/* ── OFFERS TAB ── */}
        {tab === 'offers' && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 10 }}>
              Standing Offers
            </div>
            {(dbCard.offers || []).length === 0 && (
              <p style={{ color: 'var(--ink-muted)', fontSize: 13.5 }}>No standing offers in database for this card.</p>
            )}
            {(dbCard.offers || []).map((o, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 18 }}>🏷️</span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{o.merchant}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{o.discount}</div>
                </div>
              </div>
            ))}

            {(card.customOffers || []).length > 0 && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Your Custom Offers
                </div>
                {card.customOffers.map((o, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 18 }}>⭐</span>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>{o.merchant}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{o.discount}{o.expiry && ` · Expires ${o.expiry}`}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SMALL HELPERS ─────────────────────────────────────────────────────────────

function Chip({ children, color }) {
  const colors = {
    gold:  { bg: 'var(--gold-pale)',  color: '#7A5A1A' },
    green: { bg: 'var(--sage-light)', color: '#2D5E34' },
    blue:  { bg: 'var(--sky-light)',  color: '#2A4F72' },
  };
  const c = colors[color] || colors.blue;
  return (
    <span style={{ padding: '5px 11px', background: c.bg, color: c.color, borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
      {children}
    </span>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 6 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '11px 13px',
  border: '1.5px solid var(--border)', borderRadius: 10,
  fontSize: 14, fontFamily: "'DM Sans', sans-serif",
  color: 'var(--ink)', background: 'var(--cream)', outline: 'none',
};

const btnPrimary = {
  width: '100%', padding: 13, background: 'var(--ink)', color: 'white',
  border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500,
  fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 8,
};

const btnSecondary = {
  width: '100%', padding: 13, background: 'transparent', color: 'var(--ink)',
  border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 14, fontWeight: 500,
  fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 8,
};

const counterBtn = {
  width: 28, height: 28, borderRadius: '50%',
  border: '1.5px solid var(--border)', background: 'none',
  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 16, color: 'var(--ink-soft)', fontFamily: "'DM Sans', sans-serif",
};
