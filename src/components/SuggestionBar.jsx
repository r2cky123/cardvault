import { useState } from 'react';
import { getSuggestions, CATEGORY_META } from '../utils/suggestionEngine';
import { CARD_DB, BANK_COLORS } from '../data/cardDatabase';
import { fmt } from '../utils/helpers';

export default function SuggestionBar({ cards }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSuggest = () => {
    if (!input.trim()) return;
    setLoading(true);
    // Small delay for feel
    setTimeout(() => {
      const suggestions = getSuggestions(input, cards);
      setResult(suggestions);
      setLoading(false);
    }, 300);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSuggest();
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
  };

  const categoryMeta = result ? (CATEGORY_META[result.category] || CATEGORY_META.default) : null;

  return (
    <div style={{
      background: 'white',
      border: '1.5px solid var(--border)',
      borderRadius: 16,
      padding: '18px 20px',
      marginBottom: 28,
      transition: 'border-color 0.2s, box-shadow 0.2s',
    }}>
      {/* Label */}
      <div style={{
        fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--ink-muted)',
        marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span>✨</span> Smart Card Suggester
      </div>

      {/* Input row */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input
          value={input}
          onChange={e => { setInput(e.target.value); if (!e.target.value) setResult(null); }}
          onKeyDown={handleKeyDown}
          placeholder='e.g. "dinner at Zomato ₹800" or "flight on IndiGo" or "Amazon shopping"'
          style={{
            flex: 1, padding: '11px 14px',
            border: '1.5px solid var(--border)',
            borderRadius: 10, fontSize: 14.5,
            fontFamily: "'DM Sans', sans-serif",
            color: 'var(--ink)', background: 'var(--cream)',
            outline: 'none', transition: 'all 0.2s',
          }}
          onFocus={e => {
            e.target.style.borderColor = 'var(--ink)';
            e.target.style.background = 'white';
            e.target.style.boxShadow = '0 0 0 3px rgba(26,23,20,0.06)';
          }}
          onBlur={e => {
            e.target.style.borderColor = 'var(--border)';
            e.target.style.background = 'var(--cream)';
            e.target.style.boxShadow = 'none';
          }}
        />
        {input && (
          <button onClick={handleClear} style={{
            padding: '11px 14px', background: 'var(--cream-dark)',
            border: 'none', borderRadius: 10, fontSize: 13,
            color: 'var(--ink-muted)', cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
          }}>✕</button>
        )}
        <button
          onClick={handleSuggest}
          disabled={!input.trim() || loading}
          style={{
            padding: '11px 20px',
            background: !input.trim() || loading ? 'var(--ink-faint)' : 'var(--ink)',
            color: 'white', border: 'none', borderRadius: 10,
            fontSize: 14, fontWeight: 500,
            fontFamily: "'DM Sans', sans-serif",
            cursor: !input.trim() || loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s', whiteSpace: 'nowrap',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          {loading ? '...' : '→ Suggest'}
        </button>
      </div>

      {/* No cards warning */}
      {cards.length === 0 && (
        <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 10 }}>
          Add cards first to get suggestions.
        </p>
      )}

      {/* Results */}
      {result && result.results.length > 0 && (
        <div style={{ marginTop: 16, animation: 'fadeUp 0.3s ease' }}>

          {/* Detected intent */}
          <div style={{
            fontSize: 12.5, color: 'var(--ink-muted)',
            marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
          }}>
            <span>Detected category:</span>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '3px 10px', borderRadius: 20,
              background: 'var(--cream-dark)', color: 'var(--ink-soft)',
              fontSize: 12, fontWeight: 600,
            }}>
              {categoryMeta.emoji} {categoryMeta.label}
            </span>
            {result.amount && (
              <>
                <span>·</span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '3px 10px', borderRadius: 20,
                  background: 'var(--sky-light)', color: 'var(--sky)',
                  fontSize: 12, fontWeight: 600,
                }}>
                  {fmt(result.amount)}
                </span>
              </>
            )}
          </div>

          {/* Card results */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {result.results.map((item, i) => (
              <SuggestionCard key={item.userCard.addedAt} item={item} rank={i + 1} />
            ))}
          </div>
        </div>
      )}

      {/* No results */}
      {result && result.results.length === 0 && (
        <div style={{ marginTop: 12, fontSize: 13.5, color: 'var(--ink-muted)' }}>
          No cards available for this spend. Check utilization or add more cards.
        </div>
      )}
    </div>
  );
}

// ─── SUGGESTION CARD ROW ──────────────────────────────────────────────────────

function SuggestionCard({ item, rank }) {
  const { userCard, dbCard, reason, flags, rate, category } = item;
  const cardGradient = BANK_COLORS[userCard.bankColor] || BANK_COLORS['color-default'];

  const rankColors = {
    1: { bg: 'var(--gold-pale)', border: 'var(--gold)', badge: 'var(--gold)' },
    2: { bg: 'var(--cream)',     border: 'var(--border)', badge: 'var(--ink-faint)' },
    3: { bg: 'var(--cream)',     border: 'var(--border)', badge: 'var(--border)' },
  };
  const rc = rankColors[rank] || rankColors[3];

  const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉';

  // Find matching offer for this category
  const matchingOffer = (dbCard.offers || []).find(o => o.category === category);

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 16px',
      border: `1.5px solid ${rc.border}`,
      borderRadius: 10,
      background: rc.bg,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Rank badge */}
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: rc.badge, fontSize: 14, flexShrink: 0,
      }}>
        {rankLabel}
      </div>

      {/* Card swatch */}
      <div style={{
        width: 38, height: 26, borderRadius: 5, flexShrink: 0,
        background: cardGradient,
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
      }} />

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>
          {userCard.nick || dbCard.name}
          <span style={{ fontSize: 12, fontWeight: 400, color: 'var(--ink-muted)', marginLeft: 6 }}>
            {userCard.bankName}
          </span>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.4 }}>
          {reason}
          {matchingOffer && (
            <span style={{ marginLeft: 6, color: 'var(--sage)', fontWeight: 500 }}>
              · {matchingOffer.discount} on {matchingOffer.merchant}
            </span>
          )}
        </div>
        {/* Flags */}
        {flags && flags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 5 }}>
            {flags.map((f, i) => (
              <span key={i} style={{
                fontSize: 11, padding: '2px 8px', borderRadius: 20,
                background: f.includes('✓') ? 'var(--sage-light)' : 'var(--rose-light)',
                color: f.includes('✓') ? 'var(--sage)' : 'var(--rose)',
                fontWeight: 500,
              }}>{f}</span>
            ))}
          </div>
        )}
      </div>

      {/* Reward rate */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>
          {rate}X
        </div>
        <div style={{ fontSize: 11, color: 'var(--ink-muted)', marginTop: 2 }}>
          rewards
        </div>
      </div>

      {/* Best pick ribbon */}
      {rank === 1 && (
        <div style={{
          position: 'absolute', top: 0, right: 0,
          background: 'var(--gold)', color: 'white',
          fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
          padding: '3px 10px',
          borderBottomLeftRadius: 8,
        }}>
          BEST PICK
        </div>
      )}
    </div>
  );
}
