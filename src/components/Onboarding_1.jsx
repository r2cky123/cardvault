import { useState } from 'react';
import { CARD_DB, BANK_META } from '../data/cardDatabase';

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selBank, setSelBank] = useState(null);
  const [selCard, setSelCard] = useState(null);
  const [details, setDetails] = useState({
    nick: '', last4: '', limit: '', billingDate: '',
    dueDate: '', totalDue: '', minDue: '',
  });

  const bankKeys = Object.keys(CARD_DB);
  const cards = selBank ? CARD_DB[selBank].cards : [];
  const set = (k, v) => setDetails(p => ({ ...p, [k]: v }));

  const handleFinish = () => {
    onComplete([{
      ...selCard,
      bank: selBank,
      bankName: CARD_DB[selBank].name,
      bankColor: CARD_DB[selBank].color,
      ...details,
      limit: Number(details.limit),
      totalDue: Number(details.totalDue),
      minDue: Number(details.minDue),
      usedAmount: Number(details.totalDue) || 0,
      perkUsage: {},
      customOffers: [],
      addedAt: Date.now(),
    }]);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px 20px', background: 'var(--cream)',
    }}>
      <div style={{
        background: 'white', borderRadius: 24, padding: '48px',
        width: '100%', maxWidth: 560,
        boxShadow: '0 8px 40px rgba(26,23,20,0.12)',
        animation: 'fadeUp 0.6s ease forwards',
      }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 36 }}>
          <div style={{
            width: 44, height: 44, background: 'var(--ink)', borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" width={24} height={24}>
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <line x1="2" y1="10" x2="22" y2="10" />
              <line x1="6" y1="15" x2="10" y2="15" />
            </svg>
          </div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>CardVault</span>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: s < step ? 'var(--gold)' : s === step ? 'var(--ink)' : 'var(--border)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {/* Step 1 — Pick Bank */}
        {step === 1 && (
          <div className="fade-up">
            <h1 style={{ fontSize: 32, lineHeight: 1.15, marginBottom: 8 }}>
              Which bank<br /><em>issued your card?</em>
            </h1>
            <p style={{ color: 'var(--ink-muted)', fontSize: 15, marginBottom: 28 }}>
              Select your bank and we'll show all their cards with complete perk details.
            </p>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10, marginBottom: 24,
            }}>
              {bankKeys.map(bk => {
                const m = BANK_META[bk];
                return (
                  <div key={bk} onClick={() => setSelBank(bk)} style={{
                    aspectRatio: '1', border: `1.5px solid ${selBank === bk ? 'var(--ink)' : 'var(--border)'}`,
                    borderRadius: 10, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 6,
                    cursor: 'pointer', background: selBank === bk ? 'var(--cream-dark)' : 'white',
                    padding: 12, transition: 'all 0.2s',
                    boxShadow: selBank === bk ? '0 0 0 3px rgba(26,23,20,0.08)' : 'none',
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: m.bg, color: m.fg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 13,
                    }}>{m.abbr}</div>
                    <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--ink-soft)' }}>{m.label}</span>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setStep(2)} disabled={!selBank} style={btnPrimary(!selBank)}>
              Continue →
            </button>
          </div>
        )}

        {/* Step 2 — Pick Card */}
        {step === 2 && (
          <div className="fade-up">
            <button onClick={() => { setStep(1); setSelCard(null); }} style={btnBack}>← Back</button>
            <h1 style={{ fontSize: 28, lineHeight: 1.2, marginBottom: 6 }}>
              Select your<br /><em>{CARD_DB[selBank]?.name} card</em>
            </h1>
            <p style={{ color: 'var(--ink-muted)', fontSize: 14, marginBottom: 16 }}>
              All perks and reward rates will be auto-filled.
            </p>
            <div style={{ maxHeight: 360, overflowY: 'auto', paddingRight: 4 }}>
              {cards.map(c => (
                <div key={c.id} onClick={() => setSelCard(c)} style={{
                  padding: '14px 16px', border: `1.5px solid ${selCard?.id === c.id ? 'var(--ink)' : 'var(--border)'}`,
                  borderRadius: 10, cursor: 'pointer', marginBottom: 8,
                  background: selCard?.id === c.id ? 'var(--cream-dark)' : 'white',
                  transition: 'all 0.2s',
                }}>
                  <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 2 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                    {c.annualFee === 0 ? 'Lifetime Free' : `₹${c.annualFee.toLocaleString('en-IN')}/yr`}
                    {c.waiverSpend > 0 && ` · Waived on ₹${(c.waiverSpend / 100000).toFixed(1)}L spend`}
                    {' · '}{c.network}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setStep(3)} disabled={!selCard} style={btnPrimary(!selCard)}>
              Select {selCard?.name} →
            </button>
          </div>
        )}

        {/* Step 3 — Card Details */}
        {step === 3 && (
          <div className="fade-up">
            <button onClick={() => setStep(2)} style={btnBack}>← Back</button>
            <h1 style={{ fontSize: 28, lineHeight: 1.2, marginBottom: 6 }}>Your card<br /><em>details</em></h1>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 20 }}>
              <strong>{selCard?.name}</strong> by {CARD_DB[selBank]?.name} — perks auto-loaded ✓
            </p>

            <Field label="Card Nickname (optional)">
              <input style={inputStyle} placeholder="e.g. My Regalia"
                value={details.nick} onChange={e => set('nick', e.target.value)} />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Last 4 Digits">
                <input style={inputStyle} placeholder="1234" maxLength={4}
                  value={details.last4}
                  onChange={e => set('last4', e.target.value.replace(/\D/g, ''))} />
              </Field>
              <Field label="Credit Limit (₹)">
                <input style={inputStyle} type="number" placeholder="500000"
                  value={details.limit} onChange={e => set('limit', e.target.value)} />
              </Field>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Billing Date (day of month)">
                <input style={inputStyle} type="number" placeholder="1–31" min={1} max={31}
                  value={details.billingDate} onChange={e => set('billingDate', e.target.value)} />
              </Field>
              <Field label="Payment Due Date">
                <input style={inputStyle} type="date"
                  value={details.dueDate} onChange={e => set('dueDate', e.target.value)} />
              </Field>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Total Due (₹)">
                <input style={inputStyle} type="number" placeholder="0"
                  value={details.totalDue} onChange={e => set('totalDue', e.target.value)} />
              </Field>
              <Field label="Minimum Due (₹)">
                <input style={inputStyle} type="number" placeholder="0"
                  value={details.minDue} onChange={e => set('minDue', e.target.value)} />
              </Field>
            </div>

            <button onClick={handleFinish} disabled={!details.limit} style={btnPrimary(!details.limit)}>
              Add Card to CardVault →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SMALL HELPERS ────────────────────────────────────────────────────────────

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{
        display: 'block', fontSize: 11, fontWeight: 700,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        color: 'var(--ink-muted)', marginBottom: 6,
      }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '11px 13px',
  border: '1.5px solid var(--border)', borderRadius: 10,
  fontSize: 15, fontFamily: "'DM Sans', sans-serif",
  color: 'var(--ink)', background: 'var(--cream)',
  outline: 'none', transition: 'all 0.2s',
};

const btnPrimary = (disabled) => ({
  width: '100%', padding: 14,
  background: disabled ? 'var(--ink-faint)' : 'var(--ink)',
  color: 'white', border: 'none', borderRadius: 10,
  fontSize: 15, fontWeight: 500,
  fontFamily: "'DM Sans', sans-serif",
  cursor: disabled ? 'not-allowed' : 'pointer',
  marginTop: 8, transition: 'all 0.2s',
});

const btnBack = {
  display: 'flex', alignItems: 'center', gap: 6,
  color: 'var(--ink-muted)', fontSize: 13.5,
  background: 'none', border: 'none',
  cursor: 'pointer', padding: 0, marginBottom: 20,
  fontFamily: "'DM Sans', sans-serif",
};
