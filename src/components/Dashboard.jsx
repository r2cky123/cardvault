import { useState } from 'react';
import CardItem from './CardItem';
import CardDetailModal from './CardDetailModal';
import AddCardModal from './AddCardModal';
import SuggestionBar from './SuggestionBar';
import { fmt, formatCurrency, getDaysUntilDue } from '../utils/helpers';

export default function Dashboard({ cards, setCards }) {
  const [detailCard, setDetailCard] = useState(null);
  const [detailTab, setDetailTab] = useState('perks');
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState(null);

  // ── COMPUTED TOTALS ──────────────────────────────────────────────────────────
  const totalLimit   = cards.reduce((s, c) => s + (c.limit || 0), 0);
  const totalUsed    = cards.reduce((s, c) => s + (c.usedAmount || 0), 0);
  const totalDue     = cards.reduce((s, c) => s + (c.totalDue || 0), 0);
  const overallUtil  = totalLimit > 0 ? Math.round((totalUsed / totalLimit) * 100) : 0;

  const urgentCards = cards.filter(c => {
    const d = getDaysUntilDue(c.dueDate);
    return d !== null && d <= 5;
  });

  // ── CARD ACTIONS ─────────────────────────────────────────────────────────────

  const safeCards = (prev) => Array.isArray(prev) ? prev : (prev ? [prev] : []);

  const handleAddCard = (newCard) => {
    setCards(prev => [...safeCards(prev), newCard]);
    showToast(`${newCard.nick || newCard.name} added ✓`);
  };

  const handleUpdatePerkUsage = (cardId, addedAt, perkKey, value) => {
    setCards(prev => safeCards(prev).map(c =>
      c.addedAt === addedAt
        ? { ...c, perkUsage: { ...(c.perkUsage || {}), [perkKey]: value } }
        : c
    ));
  };

  const handleUpdateCard = (cardId, addedAt, updates) => {
    setCards(prev => safeCards(prev).map(c =>
      c.addedAt === addedAt ? { ...c, ...updates } : c
    ));
    setDetailCard(prev => prev ? { ...prev, ...updates } : prev);
    showToast('Card updated ✓');
  };

  const handleDeleteCard = (cardId, addedAt) => {
    setCards(prev => safeCards(prev).filter(c => c.addedAt !== addedAt));
    setDetailCard(null);
    showToast('Card removed');
  };

  const openDetail = (card, tab = 'perks') => {
    setDetailCard(card);
    setDetailTab(tab);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // ── RENDER ───────────────────────────────────────────────────────────────────

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', padding: '28px 20px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: 28,
          flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, background: 'var(--ink)', borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" width={20} height={20}>
                <rect x="2" y="5" width="20" height="14" rx="3" />
                <line x1="2" y1="10" x2="22" y2="10" />
                <line x1="6" y1="15" x2="10" y2="15" />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, lineHeight: 1.1 }}>CardVault</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{cards.length} card{cards.length !== 1 ? 's' : ''} tracked</div>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 18px', background: 'var(--ink)', color: 'white',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500,
              fontFamily: "'DM Sans', sans-serif", cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Card
          </button>
        </div>

        {/* Summary tiles */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12, marginBottom: 24,
        }}>
          {[
            { label: 'Total Credit Limit', value: formatCurrency(totalLimit), sub: `${cards.length} cards`, icon: '💳' },
            { label: 'Total Used', value: formatCurrency(totalUsed), sub: `${overallUtil}% utilization`, icon: '📊', alert: overallUtil > 60 },
            { label: 'Total Due', value: fmt(totalDue), sub: 'across all cards', icon: '📋', alert: totalDue > 0 },
            { label: 'Urgent Payments', value: urgentCards.length, sub: urgentCards.length === 0 ? 'All clear' : `due in ≤5 days`, icon: '⚠️', alert: urgentCards.length > 0 },
          ].map(({ label, value, sub, icon, alert }) => (
            <div key={label} style={{
              background: 'white', borderRadius: 12,
              padding: '16px 18px',
              border: `1px solid ${alert ? 'var(--rose-light)' : 'var(--border)'}`,
              animation: 'fadeUp 0.5s ease both',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
                <span style={{ fontSize: 18 }}>{icon}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: alert ? 'var(--rose)' : 'var(--ink)', marginBottom: 2 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Suggestion bar */}
        <SuggestionBar cards={cards} />

        {/* Cards grid */}
        {cards.length === 0 ? (
          <EmptyState onAdd={() => setShowAddModal(true)} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 16,
          }}>
            {cards.map((card, i) => (
              <CardItem
                key={card.addedAt}
                card={card}
                idx={i}
                onOpenDetail={openDetail}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {detailCard && (
        <CardDetailModal
          card={detailCard}
          onClose={() => setDetailCard(null)}
          onUpdatePerkUsage={handleUpdatePerkUsage}
          onUpdateCard={handleUpdateCard}
          onDeleteCard={handleDeleteCard}
        />
      )}

      {showAddModal && (
        <AddCardModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCard}
        />
      )}

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 28, left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--ink)', color: 'white',
          padding: '12px 22px', borderRadius: 10,
          fontSize: 14, fontWeight: 500,
          boxShadow: '0 4px 20px rgba(26,23,20,0.2)',
          animation: 'fadeUp 0.3s ease',
          zIndex: 999, whiteSpace: 'nowrap',
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}

// ── EMPTY STATE ───────────────────────────────────────────────────────────────

function EmptyState({ onAdd }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '60px 20px', textAlign: 'center',
      background: 'white', borderRadius: 16,
      border: '1px solid var(--border)',
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 16,
        background: 'var(--cream-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 28, marginBottom: 16,
      }}>💳</div>
      <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>No cards yet</h3>
      <p style={{ color: 'var(--ink-muted)', fontSize: 14, marginBottom: 20, maxWidth: 300 }}>
        Add your first credit card to start tracking perks, utilization, and due dates.
      </p>
      <button onClick={onAdd} style={{
        padding: '12px 24px', background: 'var(--ink)', color: 'white',
        border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500,
        fontFamily: "'DM Sans', sans-serif", cursor: 'pointer',
      }}>
        + Add Your First Card
      </button>
    </div>
  );
}
