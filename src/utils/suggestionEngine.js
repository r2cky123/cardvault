import { CARD_DB } from '../data/cardDatabase';

// ─── CATEGORY KEYWORD MAP ────────────────────────────────────────────────────
// Maps keywords from natural language input to spend categories

const CATEGORY_MAP = {
  fuel: [
    'fuel', 'petrol', 'diesel', 'gas', 'pump', 'filling station',
    'hp', 'hpcl', 'iocl', 'indian oil', 'bpcl', 'bharat petroleum',
    'shell', 'essar', 'cng', 'refuel',
  ],
  travel: [
    'flight', 'flights', 'air', 'airline', 'airport', 'indigo', 'vistara',
    'air india', 'spicejet', 'goair', 'akasa', 'train', 'irctc', 'railway',
    'hotel', 'hotels', 'oyo', 'booking.com', 'airbnb', 'makemytrip', 'mmt',
    'goibibo', 'cleartrip', 'yatra', 'cab', 'taxi', 'uber', 'ola', 'rapido',
    'bus', 'redbus', 'travel', 'trip', 'vacation', 'holiday', 'metro',
    'toll', 'parking', 'cruise', 'visa fee',
  ],
  dining: [
    'food', 'restaurant', 'dining', 'dinner', 'lunch', 'breakfast', 'brunch',
    'cafe', 'coffee', 'zomato', 'swiggy', 'eatsure', 'dineout', 'barbeque',
    'pizza', 'burger', 'biryani', 'sushi', 'mcdonalds', 'kfc', 'dominos',
    'subway', 'starbucks', 'ccd', 'chaayos', 'chai', 'eat', 'meal', 'dine',
    'takeaway', 'delivery', 'order food', 'magicpin', 'thali',
  ],
  groceries: [
    'grocery', 'groceries', 'supermarket', 'vegetables', 'fruits', 'milk',
    'bigbasket', 'big basket', 'blinkit', 'zepto', 'jiomart', 'dmart',
    'reliance fresh', 'more', 'star bazaar', 'nature basket', 'provisions',
    'kirana', 'household', 'daily needs', 'instamart', 'swiggy instamart',
  ],
  shopping: [
    'shopping', 'clothes', 'clothing', 'fashion', 'shoes', 'apparel',
    'myntra', 'ajio', 'nykaa', 'meesho', 'snapdeal', 'tatacliq', 'westside',
    'zara', 'h&m', 'lifestyle', 'shoppers stop', 'pantaloons', 'max fashion',
    'accessories', 'jewellery', 'watch', 'bag', 'purse', 'mall', 'retail',
    'department store', '2gud', 'firstcry',
  ],
  online: [
    'amazon', 'flipkart', 'online', 'ecommerce', 'website', 'app',
    'paytm', 'phonepe', 'gpay', 'google pay', 'mobikwik', 'freecharge',
    'electronics', 'laptop', 'mobile', 'phone', 'gadget', 'appliance',
    'croma', 'reliance digital', 'vijay sales', 'headphones', 'tablet',
    'internet', 'subscription', 'netflix', 'hotstar', 'prime video',
    'spotify', 'youtube premium', 'zee5', 'sonyliv', 'jiocinema',
  ],
  entertainment: [
    'movie', 'movies', 'cinema', 'theatre', 'theater', 'pvr', 'inox',
    'cinepolis', 'bookmyshow', 'bms', 'concert', 'show', 'event', 'sports',
    'ipl', 'ticket', 'amusement', 'theme park', 'gaming', 'game', 'esports',
    'bowling', 'go-karting', 'escape room', 'comedy show', 'play',
  ],
};

// ─── MERCHANT DIRECT MAP ─────────────────────────────────────────────────────
// Specific merchant → category overrides for accuracy

const MERCHANT_MAP = {
  'amazon':         'online',
  'flipkart':       'online',
  'swiggy':         'dining',
  'zomato':         'dining',
  'instamart':      'groceries',
  'blinkit':        'groceries',
  'zepto':          'groceries',
  'bigbasket':      'groceries',
  'dmart':          'groceries',
  'myntra':         'shopping',
  'ajio':           'shopping',
  'nykaa':          'shopping',
  'meesho':         'shopping',
  'makemytrip':     'travel',
  'goibibo':        'travel',
  'cleartrip':      'travel',
  'yatra':          'travel',
  'irctc':          'travel',
  'indigo':         'travel',
  'uber':           'travel',
  'ola':            'travel',
  'rapido':         'travel',
  'redbus':         'travel',
  'pvr':            'entertainment',
  'inox':           'entertainment',
  'cinepolis':      'entertainment',
  'bookmyshow':     'entertainment',
  'netflix':        'online',
  'hotstar':        'online',
  'spotify':        'online',
  'hpcl':           'fuel',
  'iocl':           'fuel',
  'bpcl':           'fuel',
  'indian oil':     'fuel',
  'starbucks':      'dining',
  'mcdonalds':      'dining',
  'kfc':            'dining',
  'dominos':        'dining',
  'subway':         'dining',
  'ccd':            'dining',
};

// ─── DETECT CATEGORY ─────────────────────────────────────────────────────────

export function detectCategory(input) {
  const lower = input.toLowerCase().trim();

  // 1. Check merchant direct map first (highest precision)
  for (const [merchant, category] of Object.entries(MERCHANT_MAP)) {
    if (lower.includes(merchant)) return category;
  }

  // 2. Score each category by keyword matches
  const scores = {};
  for (const [category, keywords] of Object.entries(CATEGORY_MAP)) {
    scores[category] = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        // Longer keyword matches score higher (more specific)
        scores[category] += kw.split(' ').length;
      }
    }
  }

  // 3. Return highest scoring category, fallback to 'online'
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] > 0 ? best[0] : 'online';
}

// ─── EXTRACT AMOUNT ──────────────────────────────────────────────────────────

export function extractAmount(input) {
  // Match ₹1000, Rs.500, 2500, 1.5k, 1L etc.
  const patterns = [
    /[₹rs\.]*\s*(\d+(?:\.\d+)?)\s*l(?:akh)?/i,   // 1L, 1.5 lakh
    /[₹rs\.]*\s*(\d+(?:\.\d+)?)\s*k/i,            // 2k, 1.5k
    /[₹rs\.]*\s*(\d{3,})/,                         // 500, 1000, 25000
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) {
      let val = parseFloat(match[1]);
      if (pattern.source.includes('l(?:akh)?')) val *= 100000;
      if (pattern.source.includes('\\s*k')) val *= 1000;
      return val;
    }
  }
  return null;
}

// ─── SCORING LOGIC ────────────────────────────────────────────────────────────

function scoreCard(userCard, dbCard, category, amount) {
  let score = 0;
  const reasons = [];
  const flags = [];

  // 1. Base reward rate for detected category
  const rate = dbCard.rewardRate?.[category] ?? dbCard.rewardRate?.default ?? 1;
  score += rate * 10;

  // 2. Merchant-specific offer bonus
  const lowerInput = category; // already resolved
  const matchingOffer = (dbCard.offers || []).find(o => o.category === category);
  if (matchingOffer) {
    score += 15;
    reasons.push(`${matchingOffer.discount} on ${matchingOffer.merchant}`);
  }

  // 3. Waiver progress nudge — favor cards close to fee waiver threshold
  if (dbCard.waiverSpend > 0) {
    const used = userCard.usedAmount || 0;
    const remaining = dbCard.waiverSpend - used;
    const progress = used / dbCard.waiverSpend;

    if (progress >= 0.7 && progress < 1) {
      // In the 70–100% window — nudge to complete it
      score += 20;
      const amountNeeded = Math.max(0, remaining);
      reasons.push(`₹${Math.round(amountNeeded / 1000)}K away from annual fee waiver`);
    } else if (progress >= 1) {
      // Already waived — no nudge needed
      flags.push('Fee already waived ✓');
    }
  }

  // 4. Penalize high utilization (> 80% used)
  const limit = userCard.limit || 1;
  const used = userCard.usedAmount || 0;
  const utilPct = (used / limit) * 100;

  if (utilPct > 80) {
    score -= 30;
    flags.push('High utilization — low available balance');
  } else if (utilPct > 60) {
    score -= 10;
  }

  // 5. Available limit check against amount
  const available = limit - used;
  if (amount && available < amount) {
    score -= 50;
    flags.push(`Insufficient limit (available: ₹${Math.round(available).toLocaleString('en-IN')})`);
  }

  // 6. Payment overdue penalty
  if (userCard.dueDate) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const due = new Date(userCard.dueDate); due.setHours(0, 0, 0, 0);
    const days = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    if (days < 0) {
      score -= 20;
      flags.push('Payment overdue');
    }
  }

  // Build primary reason if none from offers
  if (reasons.length === 0) {
    const categoryLabels = {
      fuel: 'fuel', travel: 'travel', dining: 'dining & food',
      groceries: 'groceries', shopping: 'shopping', online: 'online spends',
      entertainment: 'entertainment', default: 'general spends',
    };
    reasons.push(`${rate}X rewards on ${categoryLabels[category] || category}`);
  }

  return { score, reason: reasons[0], flags };
}

// ─── MAIN SUGGEST FUNCTION ───────────────────────────────────────────────────

export function getSuggestions(input, userCards) {
  if (!input.trim() || userCards.length === 0) return null;

  const category = detectCategory(input);
  const amount = extractAmount(input);

  const results = userCards
    .map(userCard => {
      const dbCard = CARD_DB[userCard.bank]?.cards.find(c => c.id === userCard.id);
      if (!dbCard) return null;

      const { score, reason, flags } = scoreCard(userCard, dbCard, category, amount);
      const rate = dbCard.rewardRate?.[category] ?? dbCard.rewardRate?.default ?? 1;

      return {
        userCard,
        dbCard,
        score,
        reason,
        flags,
        rate,
        category,
        amount,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);

  return {
    category,
    amount,
    results: results.slice(0, 3), // top 3
  };
}

// ─── CATEGORY DISPLAY META ────────────────────────────────────────────────────

export const CATEGORY_META = {
  fuel:          { label: 'Fuel',          emoji: '⛽' },
  travel:        { label: 'Travel',        emoji: '✈️' },
  dining:        { label: 'Dining',        emoji: '🍽️' },
  groceries:     { label: 'Groceries',     emoji: '🛒' },
  shopping:      { label: 'Shopping',      emoji: '🛍️' },
  online:        { label: 'Online',        emoji: '💻' },
  entertainment: { label: 'Entertainment', emoji: '🎬' },
  default:       { label: 'General',       emoji: '💳' },
};
