export const CARD_DB = {
  HDFC: {
    name: "HDFC Bank",
    color: "color-hdfc",
    cards: [
      {
        id: "hdfc-regalia",
        name: "Regalia",
        variant: "Credit Card",
        network: "Visa",
        annualFee: 2500,
        waiverSpend: 300000,
        rewardRate: { default: 4, travel: 5, dining: 5, shopping: 4, fuel: 1, groceries: 4, entertainment: 4, online: 4 },
        perks: [
          { icon: "✈️", name: "Airport Lounge Access", desc: "12 complimentary visits per year (domestic + international via Priority Pass)" },
          { icon: "🎬", name: "Movie Tickets", desc: "2 free tickets per month via BookMyShow" },
          { icon: "🛡️", name: "Travel Insurance", desc: "Air accident cover up to ₹1 crore, lost baggage cover" },
          { icon: "🎁", name: "Milestone Rewards", desc: "10,000 bonus points on spending ₹5L/year" },
          { icon: "🍽️", name: "Dining Privileges", desc: "Up to 20% off at 2,000+ partner restaurants" },
          { icon: "💰", name: "Reward Points", desc: "4 points per ₹150 spent; 1 point = ₹0.50" },
        ],
        offers: [
          { merchant: "Nykaa", discount: "10% off", category: "shopping" },
          { merchant: "BookMyShow", discount: "2 free movies/month", category: "entertainment" },
        ]
      },
      {
        id: "hdfc-millennia",
        name: "Millennia",
        variant: "Credit Card",
        network: "Visa",
        annualFee: 1000,
        waiverSpend: 100000,
        rewardRate: { default: 1, travel: 2, dining: 5, shopping: 5, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "💸", name: "5% Cashback", desc: "On Amazon, Flipkart, Myntra, Sony LIV, Swiggy, Uber, BookMyShow, Cult.fit" },
          { icon: "💳", name: "1% Cashback", desc: "On all other spends (excluding fuel, EMI, wallet load)" },
          { icon: "🎬", name: "Movie Tickets", desc: "2 free tickets per month via BookMyShow" },
          { icon: "✈️", name: "Lounge Access", desc: "8 complimentary domestic lounge visits/year" },
        ],
        offers: [
          { merchant: "Amazon", discount: "5% cashback", category: "online" },
          { merchant: "Swiggy", discount: "5% cashback", category: "dining" },
        ]
      },
      {
        id: "hdfc-diners-black",
        name: "Diners Club Black",
        variant: "Credit Card",
        network: "Diners",
        annualFee: 10000,
        waiverSpend: 500000,
        rewardRate: { default: 5, travel: 10, dining: 10, shopping: 5, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "✈️", name: "Unlimited Lounge Access", desc: "Unlimited visits to 1000+ airport lounges worldwide via Priority Pass" },
          { icon: "🏌️", name: "Golf Program", desc: "Complimentary golf rounds and lessons in India" },
          { icon: "🎁", name: "SmartBuy 10X", desc: "10X reward points on flights, hotels via SmartBuy" },
          { icon: "🛡️", name: "Insurance Cover", desc: "Emergency medical + travel insurance worth ₹2 crore" },
          { icon: "🍽️", name: "Fine Dining", desc: "Exclusive access to Diners Club member restaurants globally" },
        ],
        offers: []
      },
      {
        id: "hdfc-moneyback",
        name: "MoneyBack+",
        variant: "Credit Card",
        network: "Mastercard",
        annualFee: 500,
        waiverSpend: 50000,
        rewardRate: { default: 2, travel: 2, dining: 3, shopping: 5, fuel: 1, groceries: 3, entertainment: 2, online: 5 },
        perks: [
          { icon: "💸", name: "CashBack", desc: "5% cashback on EMI transactions at partner merchants" },
          { icon: "💳", name: "2X Rewards", desc: "2X CashPoints on online spends" },
          { icon: "🎁", name: "Milestone Bonus", desc: "500 CashPoints on spending ₹5,000/month" },
        ],
        offers: []
      },
      {
        id: "hdfc-tata-neu",
        name: "Tata Neu HDFC Bank",
        variant: "Credit Card",
        network: "Rupay",
        annualFee: 1499,
        waiverSpend: 100000,
        rewardRate: { default: 1, travel: 2, dining: 2, shopping: 5, fuel: 1, groceries: 5, entertainment: 2, online: 5 },
        perks: [
          { icon: "⭐", name: "NeuCoins", desc: "5% NeuCoins on Tata Neu app purchases" },
          { icon: "💳", name: "1.5% NeuCoins", desc: "On non-Tata brand spends" },
          { icon: "✈️", name: "Lounge Access", desc: "4 complimentary domestic lounge visits/year" },
        ],
        offers: [
          { merchant: "BigBasket", discount: "5% NeuCoins", category: "groceries" },
        ]
      },
      {
        id: "hdfc-swiggy",
        name: "Swiggy HDFC Bank",
        variant: "Credit Card",
        network: "Visa",
        annualFee: 500,
        waiverSpend: 200000,
        rewardRate: { default: 1, travel: 1, dining: 10, shopping: 3, fuel: 1, groceries: 3, entertainment: 3, online: 3 },
        perks: [
          { icon: "🍜", name: "10% on Swiggy", desc: "10% cashback on Swiggy Food, Instamart & Dineout" },
          { icon: "💳", name: "3% Online", desc: "3% cashback on other online spends" },
          { icon: "🎬", name: "Swiggy One", desc: "3-month complimentary Swiggy One membership" },
        ],
        offers: [
          { merchant: "Swiggy", discount: "10% cashback", category: "dining" },
        ]
      },
      {
        id: "hdfc-bizgrow",
        name: "BizGrow",
        variant: "Business Credit Card",
        network: "Mastercard",
        annualFee: 500,
        waiverSpend: 100000,
        rewardRate: { default: 2, travel: 3, dining: 2, shopping: 5, fuel: 1, groceries: 5, entertainment: 2, online: 5 },
        perks: [
          { icon: "💼", name: "10X on Business Spends", desc: "10X CashPoints on select business spends via SmartBuy BizDeals" },
          { icon: "🛒", name: "10% SmartBuy Cashback", desc: "Up to 10% cashback on travel and online shopping via HDFC SmartBuy" },
          { icon: "💻", name: "Business Software Deals", desc: "Up to 40% off on Tally Prime, Google Workspace, Microsoft Azure, AWS via SmartBuy BizDeals" },
          { icon: "🍽️", name: "Dining Discount", desc: "10% extra off on dining at 35,000+ restaurants via Swiggy Dineout" },
          { icon: "⛽", name: "Fuel Surcharge Waiver", desc: "1% waiver on fuel transactions between ₹400–₹5,000 (max ₹250/cycle)" },
          { icon: "🎁", name: "Milestone CashPoints", desc: "2,000 CashPoints every quarter on spending ₹1,00,000" },
          { icon: "🛡️", name: "Business Insurance", desc: "Optional fire & burglary cover up to ₹5L for shop, starting ₹3,785/yr" },
        ],
        offers: [
          { merchant: "Amazon", discount: "Via SmartBuy cashback", category: "online" },
          { merchant: "Swiggy Dineout", discount: "10% extra off dining", category: "dining" },
        ]
      },
    ]
  },

  SBI: {
    name: "SBI Card",
    color: "color-sbi",
    cards: [
      {
        id: "sbi-simplyclick",
        name: "SimplyCLICK",
        variant: "SBI Card",
        network: "Visa",
        annualFee: 499,
        waiverSpend: 100000,
        rewardRate: { default: 1, travel: 5, dining: 5, shopping: 10, fuel: 1, groceries: 1, entertainment: 5, online: 10 },
        perks: [
          { icon: "🛒", name: "10X Rewards Online", desc: "10X points on Amazon, BookMyShow, Cleartrip, Lenskart, Netmeds, Zomato" },
          { icon: "💳", name: "5X Rewards", desc: "5X points on all other online spends" },
          { icon: "🎁", name: "Milestone", desc: "e-voucher worth ₹2,000 on spending ₹1L/year" },
        ],
        offers: [
          { merchant: "Amazon", discount: "10X rewards", category: "online" },
          { merchant: "Zomato", discount: "10X rewards", category: "dining" },
        ]
      },
      {
        id: "sbi-cashback",
        name: "Cashback",
        variant: "SBI Card",
        network: "Visa",
        annualFee: 999,
        waiverSpend: 200000,
        rewardRate: { default: 1, travel: 5, dining: 5, shopping: 5, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "💸", name: "5% Cashback Online", desc: "5% cashback on all online transactions" },
          { icon: "💳", name: "1% Cashback Offline", desc: "1% cashback on all offline transactions" },
          { icon: "🚫", name: "No Category Restriction", desc: "Cashback applies across all online merchants" },
        ],
        offers: []
      },
      {
        id: "sbi-elite",
        name: "ELITE",
        variant: "SBI Card",
        network: "Visa",
        annualFee: 4999,
        waiverSpend: 1000000,
        rewardRate: { default: 2, travel: 5, dining: 5, shopping: 5, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "✈️", name: "Lounge Access", desc: "6 complimentary airport lounge visits/year (domestic)" },
          { icon: "🎬", name: "Movie Benefit", desc: "Up to ₹6,000 off on BookMyShow annually" },
          { icon: "🛡️", name: "Travel Insurance", desc: "Overseas travel medical insurance up to ₹1 crore" },
          { icon: "🎁", name: "Milestone", desc: "10,000 bonus reward points on spending ₹3L+/year" },
        ],
        offers: []
      },
      {
        id: "sbi-prime",
        name: "PRIME",
        variant: "SBI Card",
        network: "Visa",
        annualFee: 2999,
        waiverSpend: 300000,
        rewardRate: { default: 2, travel: 10, dining: 10, shopping: 10, fuel: 1, groceries: 10, entertainment: 10, online: 10 },
        perks: [
          { icon: "🎁", name: "Welcome Gift", desc: "e-voucher worth ₹3,000 on joining" },
          { icon: "✈️", name: "Lounge Access", desc: "8 complimentary domestic airport lounge visits/year" },
          { icon: "🍽️", name: "Dining Benefits", desc: "Complimentary membership at Club Vistara & more" },
          { icon: "💰", name: "10X Rewards", desc: "10X points on dining, groceries, movies, dept stores" },
        ],
        offers: []
      }
    ]
  },

  AXIS: {
    name: "Axis Bank",
    color: "color-axis",
    cards: [
      {
        id: "axis-flipkart",
        name: "Flipkart",
        variant: "Axis Bank Credit Card",
        network: "Visa",
        annualFee: 500,
        waiverSpend: 200000,
        rewardRate: { default: 1.5, travel: 2, dining: 4, shopping: 5, fuel: 1, groceries: 4, entertainment: 4, online: 5 },
        perks: [
          { icon: "🛒", name: "5% on Flipkart", desc: "5% unlimited cashback on Flipkart, Myntra & 2GUD" },
          { icon: "💳", name: "4% Preferred", desc: "4% cashback on Swiggy, PVR, Uber and other preferred merchants" },
          { icon: "🎁", name: "Welcome Benefit", desc: "₹500 Flipkart voucher on first transaction" },
          { icon: "✈️", name: "Lounge Access", desc: "4 complimentary domestic airport lounge visits/year" },
        ],
        offers: [
          { merchant: "Flipkart", discount: "5% cashback", category: "online" },
          { merchant: "Uber", discount: "4% cashback", category: "travel" },
        ]
      },
      {
        id: "axis-ace",
        name: "ACE",
        variant: "Axis Bank Credit Card",
        network: "Visa",
        annualFee: 499,
        waiverSpend: 200000,
        rewardRate: { default: 2, travel: 4, dining: 5, shopping: 4, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "💸", name: "5% on Partner Apps", desc: "5% cashback on Google Pay transactions at partner merchants" },
          { icon: "💳", name: "4% Utilities", desc: "4% cashback on utility bills, mobile & internet recharge" },
          { icon: "🎬", name: "Movie Tickets", desc: "2 free tickets/month via Paytm Movies" },
          { icon: "✈️", name: "Lounge Access", desc: "4 domestic lounge visits/year" },
        ],
        offers: [
          { merchant: "Google Pay", discount: "5% cashback", category: "online" },
        ]
      },
      {
        id: "axis-magnus",
        name: "Magnus",
        variant: "Axis Bank Credit Card",
        network: "Mastercard",
        annualFee: 10000,
        waiverSpend: 1500000,
        rewardRate: { default: 6, travel: 12, dining: 12, shopping: 6, fuel: 1, groceries: 6, entertainment: 12, online: 6 },
        perks: [
          { icon: "✈️", name: "Unlimited Lounge", desc: "Complimentary Priority Pass with unlimited lounge access worldwide" },
          { icon: "💰", name: "12 EDGE Miles", desc: "12 EDGE Miles per ₹200 on travel via Travel Edge portal" },
          { icon: "🎬", name: "Movie & Dining", desc: "2 free movie tickets + 4 complimentary Zomato Gold memberships/year" },
          { icon: "🎁", name: "Welcome Benefit", desc: "25,000 EDGE Miles on first year fee payment" },
          { icon: "🏌️", name: "Golf Access", desc: "Complimentary golf games at premier clubs" },
        ],
        offers: []
      },
      {
        id: "axis-indianoil",
        name: "IndianOil",
        variant: "Axis Bank Credit Card (RuPay)",
        network: "RuPay",
        annualFee: 500,
        waiverSpend: 350000,
        rewardRate: { default: 1, travel: 1, dining: 1, shopping: 1, fuel: 20, groceries: 1, entertainment: 1, online: 5 },
        perks: [
          { icon: "⛽", name: "4% on IOCL Fuel", desc: "20 EDGE Reward Points per ₹100 at Indian Oil outlets (capped at ₹5,000/month)" },
          { icon: "🛒", name: "1% on Online Shopping", desc: "5 EDGE Reward Points per ₹100 on online spends (capped at ₹5,000/month)" },
          { icon: "🎟️", name: "Movie Discounts", desc: "Instant 10% off on movie tickets via BookMyShow" },
          { icon: "🍽️", name: "Dining Delights", desc: "Up to 15% off at partner restaurants; 10% off on Swiggy on Wednesdays" },
          { icon: "⛽", name: "Fuel Surcharge Waiver", desc: "1% waiver on IOCL fuel transactions between ₹400–₹4,000 (max ₹50/cycle)" },
        ],
        offers: [
          { merchant: "Indian Oil (IOCL)", discount: "4% value-back", category: "fuel" },
          { merchant: "BookMyShow", discount: "10% instant discount", category: "entertainment" },
        ]
      },
      {
        id: "axis-indianoil-premium",
        name: "IndianOil Premium",
        variant: "Axis Bank Credit Card",
        network: "Mastercard",
        annualFee: 1000,
        waiverSpend: 100000,
        rewardRate: { default: 1, travel: 6, dining: 2, shopping: 2, fuel: 6, groceries: 2, entertainment: 2, online: 2 },
        perks: [
          { icon: "⛽", name: "5% on IOCL Fuel", desc: "6 EDGE Miles per ₹150 at IOCL outlets + 1% surcharge waiver (capped at ₹15,000 spend/month)" },
          { icon: "🛒", name: "Grocery Rewards", desc: "2 EDGE Miles per ₹150 on grocery & supermarket spends (capped at ₹5,000/month)" },
          { icon: "✈️", name: "Airport Lounge Access", desc: "2 complimentary domestic lounge visits per quarter (8/year) on spending ₹30,000+ in previous quarter" },
          { icon: "🍕", name: "Zomato Discount", desc: "30% off (up to ₹150/order) twice a month on Zomato using code AXISIOCL" },
          { icon: "⛽", name: "Unlimited Fuel Surcharge Waiver", desc: "1% unlimited fuel surcharge waiver at all IOCL outlets across India" },
          { icon: "✈️", name: "EDGE Miles Transfer", desc: "Transfer EDGE Miles to 15+ partner airlines & hotels (2:1 ratio)" },
        ],
        offers: [
          { merchant: "Indian Oil (IOCL)", discount: "~5% total value-back", category: "fuel" },
          { merchant: "Zomato", discount: "30% off (code: AXISIOCL)", category: "dining" },
        ]
      },
      {
        id: "axis-myzone",
        name: "MY Zone",
        variant: "Axis Bank Credit Card",
        network: "Mastercard",
        annualFee: 500,
        waiverSpend: 200000,
        rewardRate: { default: 1, travel: 2, dining: 5, shopping: 5, fuel: 1, groceries: 2, entertainment: 10, online: 2 },
        perks: [
          { icon: "🎬", name: "Movie Benefit", desc: "1 complimentary ticket/month (up to ₹100) via BookMyShow" },
          { icon: "💸", name: "BOGO Movies", desc: "Buy 1 Get 1 on movies via BookMyShow on weekends" },
          { icon: "🍽️", name: "Dining Discount", desc: "15% off at 1500+ partner restaurants" },
        ],
        offers: []
      }
    ]
  },

  ICICI: {
    name: "ICICI Bank",
    color: "color-icici",
    cards: [
      {
        id: "icici-amazon",
        name: "Amazon Pay",
        variant: "ICICI Bank Credit Card",
        network: "Visa",
        annualFee: 0,
        waiverSpend: 0,
        rewardRate: { default: 1, travel: 2, dining: 2, shopping: 5, fuel: 1, groceries: 2, entertainment: 2, online: 5 },
        perks: [
          { icon: "🛒", name: "5% on Amazon", desc: "5% cashback on Amazon.in for Prime members (3% for non-Prime)" },
          { icon: "💳", name: "2% Partner Merchants", desc: "2% cashback at 100+ Amazon Pay partner merchants" },
          { icon: "💸", name: "1% Everywhere", desc: "1% cashback on all other transactions" },
          { icon: "🚫", name: "No Annual Fee", desc: "Lifetime free credit card with no joining or annual fee" },
        ],
        offers: [
          { merchant: "Amazon", discount: "5% cashback (Prime)", category: "online" },
        ]
      },
      {
        id: "icici-coral",
        name: "Coral",
        variant: "ICICI Bank Credit Card",
        network: "Visa / Mastercard / RuPay",
        annualFee: 500,
        waiverSpend: 150000,
        rewardRate: { default: 2, travel: 2, dining: 2, shopping: 4, fuel: 1, groceries: 4, entertainment: 2, online: 2 },
        perks: [
          { icon: "✈️", name: "Airport Lounge Access", desc: "1 complimentary domestic airport lounge visit per quarter (spend ₹75,000 in previous quarter to unlock)" },
          { icon: "🚉", name: "Railway Lounge Access", desc: "1 complimentary railway lounge visit per quarter (no spend condition required)" },
          { icon: "🎬", name: "Movie Benefit", desc: "25% off (up to ₹100) on minimum 2 movie tickets via BookMyShow — twice per month" },
          { icon: "🍽️", name: "Culinary Treats", desc: "Minimum 15% discount at 2,500+ partner restaurants" },
          { icon: "🎁", name: "Milestone Rewards", desc: "2,000 bonus points on ₹2L spend/year; 1,000 per extra ₹1L (max 10,000 pts/year)" },
          { icon: "⛽", name: "Fuel Surcharge Waiver", desc: "1% waiver on fuel transactions at HPCL pumps between ₹400–₹4,000" },
          { icon: "💳", name: "Reward Points", desc: "2 PAYBACK points per ₹100 retail spend; 1 point per ₹100 on utilities & insurance" },
        ],
        offers: [
          { merchant: "BookMyShow", discount: "25% off (up to ₹100) on 2 tickets", category: "entertainment" },
        ]
      },
      {
        id: "icici-mmt",
        name: "MakeMyTrip",
        variant: "ICICI Bank Credit Card",
        network: "Mastercard",
        annualFee: 2500,
        waiverSpend: 300000,
        rewardRate: { default: 1.5, travel: 6, dining: 2, shopping: 2, fuel: 1, groceries: 2, entertainment: 2, online: 2 },
        perks: [
          { icon: "✈️", name: "Travel Cashback", desc: "6% cashback on MakeMyTrip app for flight/hotel bookings" },
          { icon: "🏨", name: "Complimentary Night", desc: "1 complimentary hotel night stay via MakeMyTrip every year" },
          { icon: "💰", name: "My Cash Reward", desc: "MyCash points redeemable for MakeMyTrip bookings" },
          { icon: "🛡️", name: "Insurance", desc: "Travel insurance covering cancellations and medical emergencies" },
        ],
        offers: [
          { merchant: "MakeMyTrip", discount: "6% cashback", category: "travel" },
        ]
      },
      {
        id: "icici-sapphiro",
        name: "Sapphiro",
        variant: "ICICI Bank Credit Card",
        network: "Visa",
        annualFee: 6500,
        waiverSpend: 600000,
        rewardRate: { default: 2, travel: 5, dining: 5, shopping: 5, fuel: 1, groceries: 5, entertainment: 5, online: 5 },
        perks: [
          { icon: "✈️", name: "Lounge Access", desc: "2 complimentary international lounge visits/quarter via Priority Pass" },
          { icon: "🎬", name: "Movie Benefit", desc: "2 complimentary tickets/month via BookMyShow" },
          { icon: "⛳", name: "Golf Privilege", desc: "2 complimentary green fees/month at select golf courses" },
          { icon: "🛡️", name: "Insurance", desc: "Air accident insurance cover of ₹3 crore" },
          { icon: "🍽️", name: "Dining", desc: "15% off at 2500+ partner restaurants under Culinary Treats program" },
        ],
        offers: []
      },
    ]
  },

  AMEX: {
    name: "American Express",
    color: "color-amex",
    cards: [
      {
        id: "amex-gold",
        name: "Gold Card",
        variant: "American Express",
        network: "Amex",
        annualFee: 4500,
        waiverSpend: 0,
        rewardRate: { default: 1, travel: 3, dining: 5, shopping: 3, fuel: 1, groceries: 2, entertainment: 3, online: 3 },
        perks: [
          { icon: "🍽️", name: "Dining Rewards", desc: "5X Membership Rewards points on dining worldwide" },
          { icon: "🛒", name: "Shopping Rewards", desc: "3X points on online shopping and department stores" },
          { icon: "🎁", name: "Welcome Bonus", desc: "5,000 MR points on first transaction within 90 days" },
          { icon: "✈️", name: "Lounge Access", desc: "Complimentary domestic lounge access with Priority Pass" },
        ],
        offers: []
      },
      {
        id: "amex-platinum-travel",
        name: "Platinum Travel",
        variant: "American Express",
        network: "Amex",
        annualFee: 3500,
        waiverSpend: 190000,
        rewardRate: { default: 1, travel: 5, dining: 3, shopping: 3, fuel: 1, groceries: 2, entertainment: 2, online: 3 },
        perks: [
          { icon: "✈️", name: "Milestone Travel Voucher", desc: "IndiGo/Vistara voucher on spending ₹1.9L and ₹4L in a year" },
          { icon: "🏨", name: "Hotel Upgrade", desc: "Room upgrades and late checkout at Taj, SeleQtions & Vivanta" },
          { icon: "💰", name: "Travel Rewards", desc: "5X points on IndiGo via Amex Travel Online" },
          { icon: "🎁", name: "Welcome Bonus", desc: "10,000 bonus points on spending ₹50,000 in first 90 days" },
        ],
        offers: [
          { merchant: "IndiGo", discount: "5X points", category: "travel" },
        ]
      },
      {
        id: "amex-mrcc",
        name: "Membership Rewards Credit Card",
        variant: "American Express",
        network: "Amex",
        annualFee: 4500,
        waiverSpend: 150000,
        rewardRate: { default: 1, travel: 2, dining: 2, shopping: 2, fuel: 1, groceries: 1, entertainment: 2, online: 2 },
        perks: [
          { icon: "🎁", name: "1000 Bonus Points/month", desc: "1000 MR points on 4 transactions of ₹1,000+ each month" },
          { icon: "🛒", name: "18 Karat Program", desc: "18,000 bonus points on ₹1.5L spend in first 6 months" },
          { icon: "💰", name: "1:1 Reward Transfer", desc: "Transfer MR points to airline miles/hotel points 1:1" },
          { icon: "🍽️", name: "Dining Rewards", desc: "Access to Amex Experiences dining program" },
        ],
        offers: []
      }
    ]
  },

  RBL: {
    name: "RBL Bank",
    color: "color-rbl",
    cards: [
      {
        id: "rbl-binge-supercard",
        name: "Binge SuperCard",
        variant: "Bajaj Finserv Co-branded",
        network: "Mastercard",
        annualFee: 999,
        waiverSpend: 100000,
        rewardRate: { default: 1, travel: 1, dining: 1, shopping: 12, fuel: 1, groceries: 1, entertainment: 12, online: 12 },
        perks: [
          { icon: "🛒", name: "12X Rewards Online", desc: "12 Reward Points per ₹100 on online spends & Bajaj Finserv app (capped at 800 pts/month)" },
          { icon: "🎬", name: "BOGO Movie Tickets", desc: "Buy 1 Get 1 free movie ticket on BookMyShow (up to ₹200/ticket) — once per month" },
          { icon: "💳", name: "4-in-1 SuperCard", desc: "Functions as credit card + EMI card + loan card + cash card; interest-free cash withdrawal up to 50 days" },
          { icon: "🛍️", name: "Bajaj Partner Cashback", desc: "5% cashback on down payments at any Bajaj Finserv partner store" },
          { icon: "⛽", name: "Fuel Surcharge Waiver", desc: "Up to ₹100 off per month on fuel spends" },
          { icon: "🎁", name: "Welcome Benefit", desc: "4,000 Reward Points on spending ₹2,000 within 30 days of card issuance" },
          { icon: "⚠️", name: "Lounge Access Discontinued", desc: "Note: Complimentary lounge access was discontinued effective July 1, 2025" },
        ],
        offers: [
          { merchant: "Bajaj Finserv App", discount: "12X reward points", category: "online" },
          { merchant: "BookMyShow", discount: "BOGO movie tickets (up to ₹200)", category: "entertainment" },
        ]
      }
    ]
  }
};

export const BANK_META = {
  HDFC:  { label: "HDFC",  abbr: "H", bg: "#003087", fg: "white" },
  SBI:   { label: "SBI",   abbr: "S", bg: "#1A4B8C", fg: "white" },
  AXIS:  { label: "Axis",  abbr: "A", bg: "#97144D", fg: "white" },
  ICICI: { label: "ICICI", abbr: "I", bg: "#B5262C", fg: "white" },
  AMEX:  { label: "Amex",  abbr: "✦", bg: "#007BC1", fg: "white" },
  RBL:   { label: "RBL",   abbr: "R", bg: "#C41230", fg: "white" },
};

export const BANK_COLORS = {
  "color-hdfc": "linear-gradient(135deg, #003087, #0053B3)",
  "color-sbi":  "linear-gradient(135deg, #1A4B8C, #2E6DB4)",
  "color-axis": "linear-gradient(135deg, #97144D, #C41C5E)",
  "color-icici":"linear-gradient(135deg, #B5262C, #E03036)",
  "color-amex": "linear-gradient(135deg, #007BC1, #009EE0)",
  "color-rbl":  "linear-gradient(135deg, #C41230, #E8192C)",
  "color-default":"linear-gradient(135deg, #3D3A35, #5A5650)",
};
