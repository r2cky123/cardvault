// ─── CURRENCY FORMATTING ─────────────────────────────────────────────────────

export function formatCurrency(n) {
  if (!n || isNaN(n)) return '₹0';
  if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return `₹${n}`;
}

export function fmt(n) {
  return `₹${Number(n || 0).toLocaleString('en-IN')}`;
}

// ─── DATE & DUE HELPERS ───────────────────────────────────────────────────────

export function getDaysUntilDue(dueDateStr) {
  if (!dueDateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDateStr);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
}

export function getDueBadge(days) {
  if (days === null) return null;
  if (days < 0)  return { cls: 'due-urgent', label: `Overdue by ${Math.abs(days)}d` };
  if (days === 0) return { cls: 'due-urgent', label: 'Due Today' };
  if (days <= 5)  return { cls: 'due-soon',   label: `Due in ${days}d` };
  return { cls: 'due-ok', label: `Due in ${days}d` };
}

// ─── UTILIZATION ──────────────────────────────────────────────────────────────

export function getUtilColor(pct) {
  if (pct < 30) return '#6B8F71'; // green
  if (pct < 60) return '#C9A84C'; // gold
  return '#C4715A';               // red
}

export function getUtilPct(used, limit) {
  if (!limit || limit === 0) return 0;
  return Math.min(100, Math.round((used / limit) * 100));
}
