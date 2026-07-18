// Mock database mimicking Alpha Vantage and Financial Modeling Prep APIs
const COMPANY_DATABASE = {
  "RELIANCE": {
    "profile": {
      "name": "Reliance Industries Ltd",
      "ticker": "RELIANCE",
      "isin": "INE002A01018",
      "exchange": "NSE",
      "sector": "Energy & Conglomerate",
      "industry": "Oil & Gas, Retail, Telecom",
      "marketCap": 20450000000000, // INR (20.45 Trillion)
      "enterpriseValue": 23150000000000,
      "currentPrice": 3050.25,
      "high52Week": 3210.00,
      "low52Week": 2220.15,
      "marketCapCategory": "Mega Cap",
      "ceo": "Mukesh Ambani",
      "headquarters": "Mumbai, Maharashtra, India",
      "employees": "389,000",
      "listingExchange": "National Stock Exchange of India (NSE)",
      "promoterHolding": 50.39,
      "institutionalHolding": 38.25,
      "publicHolding": 11.36,
      "dividendYield": 0.33,
      "beta": 1.12,
      "eps": 108.40,
      "bookValue": 1285.50,
      "peRatio": 28.14,
      "pbRatio": 2.37,
      "evEbitda": 18.4
    },
    "financialStatements": {
      "years": ["2023", "2024", "2025"],
      "incomeStatement": [
        { "year": "2023", "revenue": 892520, "ebitda": 142860, "netIncome": 66700, "eps": 98.6 },
        { "year": "2024", "revenue": 974860, "ebitda": 154670, "netIncome": 69620, "eps": 102.9 },
        { "year": "2025", "revenue": 1006110, "ebitda": 178550, "netIncome": 73710, "eps": 108.4 }
      ],
      "balanceSheet": [
        { "year": "2023", "assets": 1640230, "liabilities": 789120, "equity": 851110, "debt": 315400 },
        { "year": "2024", "assets": 1755100, "liabilities": 820100, "equity": 935000, "debt": 328000 },
        { "year": "2025", "assets": 1920500, "liabilities": 880400, "equity": 1040100, "debt": 341000 }
      ],
      "cashFlow": [
        { "year": "2023", "operating": 115200, "investing": -94500, "financing": -18400 },
        { "year": "2024", "operating": 128100, "investing": -102000, "financing": -21000 },
        { "year": "2025", "operating": 145000, "investing": -118000, "financing": -24000 }
      ]
    },
    "ratios": {
      "roe": { "value": 7.08, "health": "moderate", "desc": "Return on Equity measures profitability relative to shareholder's equity." },
      "roce": { "value": 9.30, "health": "moderate", "desc": "Return on Capital Employed shows efficiency in allocating capital." },
      "debtEquity": { "value": 0.33, "health": "healthy", "desc": "A D/E ratio under 1.0 indicates stable leverage." },
      "currentRatio": { "value": 1.18, "health": "moderate", "desc": "Measures short-term liquidity. Ideal is > 1.5." },
      "epsGrowth": { "value": 5.34, "health": "moderate", "desc": "Earnings Per Share growth from previous year." },
      "netProfitMargin": { "value": 7.32, "health": "moderate", "desc": "Net profit generated as a percentage of revenue." }
    },
    "historicalPrices": [
      { "date": "2026-07-10", "close": 3010 },
      { "date": "2026-07-13", "close": 3035 },
      { "date": "2026-07-14", "close": 3020 },
      { "date": "2026-07-15", "close": 3042 },
      { "date": "2026-07-16", "close": 3058 },
      { "date": "2026-07-17", "close": 3050.25 }
    ],
    "aiReport": {
      "recommendation": "BUY",
      "confidence": "High",
      "targetPrice": "3,450",
      "thesis": "Reliance Industries is transitioning from a traditional petrochemical giant to an omni-channel digital and retail powerhouse. Retail and Jio telecommunications are expanding margins, offsetting refining cyclicality. Strong balance sheet leverage profile adds security.",
      "sections": {
        "businessSummary": "Reliance Industries Limited is a diversified conglomerate with market-leading positions in refining, petrochemicals, digital services (Jio), and organized retail. The company's integration from crude oil processing to customer-facing retail outlets creates significant operational synergies.",
        "industryOverview": "The energy sector is cyclical, but India's increasing fuel demand secures consistent refining throughput. Meanwhile, the telecom sector has consolidated into an oligopoly, allowing Jio to increase average revenue per user (ARPU). Organised retail exhibits low penetration nationwide, promising double-digit growth.",
        "competitivePosition": "Jio commands over 440 million subscribers, creating high switching costs. Reliance Retail is larger than the next ten competitors combined, providing immense pricing power. Porter's Five Forces analysis highlights: Threat of New Entrants (Low), Bargaining Power of Buyers (Low to Moderate), Bargaining Power of Suppliers (Moderate), Competitive Rivalry (Moderate).",
        "financialHighlights": "FY2025 revenue hit ₹10.06 Lakh Crore, a 3.2% increase. EBITDA expanded to ₹1,78,550 Crore driven by robust telecom margins. Current net debt/EBITDA stands at a comfortable 1.2x, presenting minimal balance sheet risk.",
        "swot": {
          "strengths": ["Market leader in Telecom & Retail", "Highly integrated oil-to-chemical (O2C) value chain", "Visionary management under Mukesh Ambani"],
          "weaknesses": ["Capital-intensive digital network rollouts", "O2C sector subject to global commodity price volatility"],
          "opportunities": ["Green energy transition (Giga factories in Gujarat)", "Monetization of 5G enterprise services & JioAirFiber"],
          "threats": ["Regulatory shifts in domestic tariff pricing", "Global macroeconomic slowdown affecting petrochemical margins"]
        },
        "keyRisks": "1. Slower-than-expected monetization of green energy gigaprojects.\n2. Unexpected government interventions in pricing of domestic oil or telecom tariffs.",
        "valuationSummary": "Base-case DCF valuation models an intrinsic value of ₹3,450 per share, implying a 13% upside. Under a Bear Case scenario (growth slows to 4%, discount rate 12%), intrinsic value is ₹2,800. In a Bull Case (growth 9%, discount rate 10%), value reaches ₹3,920."
      }
    }
  },
  "TCS": {
    "profile": {
      "name": "Tata Consultancy Services Ltd",
      "ticker": "TCS",
      "isin": "INE467B01029",
      "exchange": "NSE",
      "sector": "Technology",
      "industry": "IT Services & Consulting",
      "marketCap": 14280000000000,
      "enterpriseValue": 13950000000000,
      "currentPrice": 3950.80,
      "high52Week": 4250.00,
      "low52Week": 3150.00,
      "marketCapCategory": "Mega Cap",
      "ceo": "K. Krithivasan",
      "headquarters": "Mumbai, Maharashtra, India",
      "employees": "601,000",
      "listingExchange": "National Stock Exchange of India (NSE)",
      "promoterHolding": 72.41,
      "institutionalHolding": 22.15,
      "publicHolding": 5.44,
      "dividendYield": 1.25,
      "beta": 0.85,
      "eps": 128.50,
      "bookValue": 285.40,
      "peRatio": 30.75,
      "pbRatio": 13.84,
      "evEbitda": 22.1
    },
    "financialStatements": {
      "years": ["2023", "2024", "2025"],
      "incomeStatement": [
        { "year": "2023", "revenue": 225450, "ebitda": 59200, "netIncome": 42150, "eps": 115.2 },
        { "year": "2024", "revenue": 240890, "ebitda": 62100, "netIncome": 45900, "eps": 125.4 },
        { "year": "2025", "revenue": 251800, "ebitda": 66200, "netIncome": 47250, "eps": 128.5 }
      ],
      "balanceSheet": [
        { "year": "2023", "assets": 142500, "liabilities": 41200, "equity": 101300, "debt": 0 },
        { "year": "2024", "assets": 158200, "liabilities": 43500, "equity": 114700, "debt": 0 },
        { "year": "2025", "assets": 172900, "liabilities": 46800, "equity": 126100, "debt": 0 }
      ],
      "cashFlow": [
        { "year": "2023", "operating": 41960, "investing": -8400, "financing": -33500 },
        { "year": "2024", "operating": 44300, "investing": -9200, "financing": -35100 },
        { "year": "2025", "operating": 46800, "investing": -10100, "financing": -36700 }
      ]
    },
    "ratios": {
      "roe": { "value": 37.47, "health": "healthy", "desc": "Exceptional return on equity profile reflecting asset-light services model." },
      "roce": { "value": 52.50, "health": "healthy", "desc": "Outstanding capital return metrics due to low debt and working capital requirements." },
      "debtEquity": { "value": 0.00, "health": "healthy", "desc": "Zero long-term debt delivers a highly secure capital structure." },
      "currentRatio": { "value": 2.69, "health": "healthy", "desc": "Highly liquid, safely exceeding working capital requirements." },
      "epsGrowth": { "value": 2.47, "health": "moderate", "desc": "Moderate EPS expansion reflecting IT spending slowdown in major Western markets." },
      "netProfitMargin": { "value": 18.76, "health": "healthy", "desc": "Industry-leading margins due to offshore talent efficiency." }
    },
    "historicalPrices": [
      { "date": "2026-07-10", "close": 3910 },
      { "date": "2026-07-13", "close": 3925 },
      { "date": "2026-07-14", "close": 3940 },
      { "date": "2026-07-15", "close": 3948 },
      { "date": "2026-07-16", "close": 3955 },
      { "date": "2026-07-17", "close": 3950.80 }
    ],
    "aiReport": {
      "recommendation": "HOLD",
      "confidence": "High",
      "targetPrice": "4,100",
      "thesis": "TCS is a global IT services bellwether with a peerless ROE/ROCE profile. While its structural fundamentals remain outstanding, current valuations represent fair value considering near-term IT spend optimization in US/Europe and lower revenue growth rates.",
      "sections": {
        "businessSummary": "Tata Consultancy Services is India's largest IT service exporter. It assists global enterprise clients across BFSI, retail, manufacturing, and life sciences through cloud migration, cybersecurity consulting, application development, and AI engineering.",
        "industryOverview": "The IT consulting sector faces temporary cyclical headwinds as enterprise clients optimize tech budgets and focus on near-term ROI. However, long-term secular growth in generative AI, cloud infrastructure, and cybersecurity guarantees sustained structural demand.",
        "competitivePosition": "TCS is positioned high in major analyst quadrants (Gartner, Forrester). Its 'MasterCraft' toolsuite and low attrition rate preserve a strong talent pipeline. Porter's Five Forces highlights: Threat of New Entrants (Low), Bargaining Power of Buyers (High - clients negotiating rates), Competitive Rivalry (High - competition with Infosys, Accenture).",
        "financialHighlights": "FY2025 revenue rose 4.5% to ₹2.51 Lakh Crore. Net profit margins remained extremely resilient at 18.76%, showcasing unmatched operating leverage.",
        "swot": {
          "strengths": ["Industry leading return ratios (ROE ~37%)", "Deep strategic partnerships with hyperscalers (AWS, Azure, Google Cloud)", "Zero debt capital structure"],
          "weaknesses": ["Geographic concentration with >50% revenue from North America", "High employee costs relative to local scaling competitors"],
          "opportunities": ["Generative AI consulting and enterprise architecture design", "Vendor consolidation favors large-scale players like TCS"],
          "threats": ["Protectionist immigration changes in primary Western markets", "Wage inflation in India eroding the offshore cost arbitrage"]
        },
        "keyRisks": "1. Persistent macro weakness in US BFSI sector delaying discretionary software spend.\n2. Quick commoditization of initial cloud integration workflows.",
        "valuationSummary": "DCF analysis gives an intrinsic value of ₹4,100, which is only 3.7% above current price. Suggests limited near-term capital appreciation upside."
      }
    }
  },
  "INFY": {
    "profile": {
      "name": "Infosys Ltd",
      "ticker": "INFY",
      "isin": "INE009A01021",
      "exchange": "NSE",
      "sector": "Technology",
      "industry": "IT Services & Consulting",
      "marketCap": 6800000000000,
      "enterpriseValue": 6650000000000,
      "currentPrice": 1640.40,
      "high52Week": 1780.00,
      "low52Week": 1350.00,
      "marketCapCategory": "Large Cap",
      "ceo": "Salil Parekh",
      "headquarters": "Bengaluru, Karnataka, India",
      "employees": "317,000",
      "listingExchange": "National Stock Exchange of India (NSE)",
      "promoterHolding": 14.94,
      "institutionalHolding": 70.80,
      "publicHolding": 14.26,
      "dividendYield": 2.10,
      "beta": 0.95,
      "eps": 62.40,
      "bookValue": 210.80,
      "peRatio": 26.28,
      "pbRatio": 7.78,
      "evEbitda": 18.6
    },
    "financialStatements": {
      "years": ["2023", "2024", "2025"],
      "incomeStatement": [
        { "year": "2023", "revenue": 146760, "ebitda": 35120, "netIncome": 24100, "eps": 57.8 },
        { "year": "2024", "revenue": 153670, "ebitda": 36800, "netIncome": 26230, "eps": 61.1 },
        { "year": "2025", "revenue": 159800, "ebitda": 38100, "netIncome": 27240, "eps": 62.4 }
      ],
      "balanceSheet": [
        { "year": "2023", "assets": 98500, "liabilities": 26400, "equity": 72100, "debt": 0 },
        { "year": "2024", "assets": 108400, "liabilities": 28900, "equity": 79500, "debt": 0 },
        { "year": "2025", "assets": 118600, "liabilities": 31200, "equity": 87400, "debt": 0 }
      ],
      "cashFlow": [
        { "year": "2023", "operating": 23400, "investing": -4100, "financing": -19000 },
        { "year": "2024", "operating": 25200, "investing": -4600, "financing": -20400 },
        { "year": "2025", "operating": 26400, "investing": -5100, "financing": -21100 }
      ]
    },
    "ratios": {
      "roe": { "value": 31.17, "health": "healthy", "desc": "Strong capital efficiency, returning substantial dividends and buybacks to shareholders." },
      "roce": { "value": 43.60, "health": "healthy", "desc": "Excellent return relative to capital employed, indicating premium execution." },
      "debtEquity": { "value": 0.00, "health": "healthy", "desc": "Maintains zero long-term debt, minimizing insolvency threats." },
      "currentRatio": { "value": 2.45, "health": "healthy", "desc": "Healthy liquid buffers to service vendor bills and employee payroll." },
      "epsGrowth": { "value": 2.12, "health": "moderate", "desc": "Muted earnings growth reflection of broader tech spend stabilization." },
      "netProfitMargin": { "value": 17.04, "health": "healthy", "desc": "Highly competitive profit margin for global scale IT." }
    },
    "historicalPrices": [
      { "date": "2026-07-10", "close": 1625 },
      { "date": "2026-07-13", "close": 1630 },
      { "date": "2026-07-14", "close": 1618 },
      { "date": "2026-07-15", "close": 1635 },
      { "date": "2026-07-16", "close": 1642 },
      { "date": "2026-07-17", "close": 1640.40 }
    ],
    "aiReport": {
      "recommendation": "BUY",
      "confidence": "Medium",
      "targetPrice": "1,920",
      "thesis": "Infosys exhibits high relative growth agility. Its digital-first pipeline, particularly in Cloud and Cobalt systems, positions it uniquely to capture digital transformation rebounds faster than peer bellwethers. Dividend yields offer good downside protection.",
      "sections": {
        "businessSummary": "Infosys is a global leader in next-generation digital services and consulting. The company's 'Cobalt' cloud suite and 'Topaz' AI-first set of services are driving client interest in IT system modernization.",
        "industryOverview": "The technology services sector is evolving from standard support applications to custom generative AI orchestrations. Demand is resilient but requires continuous reskilling of labor.",
        "competitivePosition": "Positioned as a Leader in cloud consulting globally. Intense competition requires competitive pricing, which Infosys manages via highly optimized offshore Delivery Centers. Porter's Five Forces highlights: Rivalry (High), Buyer Power (High), Threat of Substitutes (Low).",
        "financialHighlights": "FY2025 revenue stood at ₹1.59 Lakh Crore with net income crossing ₹27,240 Crore. Free cash flows are highly reliable, running at nearly 90% conversion.",
        "swot": {
          "strengths": ["Pre-eminent brand in digital transformation", "High Free Cash Flow conversion rate", "Excellent corporate governance standard"],
          "weaknesses": ["Higher employee attrition volatility compared to TCS", "Vulnerability to US visa policy amendments"],
          "opportunities": ["Topaz AI platform deployment", "Large deals pipeline expansion in European manufacturing clients"],
          "threats": ["Intense wage pressures during demand recoveries", "Client insourcing of core tech capability"]
        },
        "keyRisks": "1. Macro recession in North America causing delay of digital pipeline projects.\n2. Increased pricing pressure in legacy maintenance contracts.",
        "valuationSummary": "DCF analysis implies a fair value of ₹1,920 per share (under 8% discount rate, 6% terminal growth), representing a 17% upside margin of safety."
      }
    }
  },
  "AAPL": {
    "profile": {
      "name": "Apple Inc",
      "ticker": "AAPL",
      "isin": "US0378331005",
      "exchange": "NASDAQ",
      "sector": "Technology",
      "industry": "Consumer Electronics",
      "marketCap": 3250000000000,
      "enterpriseValue": 3290000000000,
      "currentPrice": 218.50,
      "high52Week": 235.00,
      "low52Week": 165.00,
      "marketCapCategory": "Mega Cap",
      "ceo": "Tim Cook",
      "headquarters": "Cupertino, California, USA",
      "employees": "161,000",
      "listingExchange": "NASDAQ Global Select",
      "promoterHolding": 0.00,
      "institutionalHolding": 58.70,
      "publicHolding": 41.30,
      "dividendYield": 0.45,
      "beta": 1.22,
      "eps": 6.60,
      "bookValue": 4.80,
      "peRatio": 33.10,
      "pbRatio": 45.52,
      "evEbitda": 25.8
    },
    "financialStatements": {
      "years": ["2023", "2024", "2025"],
      "incomeStatement": [
        { "year": "2023", "revenue": 383285, "ebitda": 125820, "netIncome": 96995, "eps": 6.13 },
        { "year": "2024", "revenue": 391000, "ebitda": 128500, "netIncome": 98500, "eps": 6.30 },
        { "year": "2025", "revenue": 412000, "ebitda": 137400, "netIncome": 104500, "eps": 6.60 }
      ],
      "balanceSheet": [
        { "year": "2023", "assets": 352580, "liabilities": 290400, "equity": 62180, "debt": 111000 },
        { "year": "2024", "assets": 361000, "liabilities": 294000, "equity": 67000, "debt": 108000 },
        { "year": "2025", "assets": 385000, "liabilities": 308000, "equity": 77000, "debt": 105000 }
      ],
      "cashFlow": [
        { "year": "2023", "operating": 110540, "investing": -3700, "financing": -108500 },
        { "year": "2024", "operating": 115000, "investing": -4200, "financing": -110000 },
        { "year": "2025", "operating": 122000, "investing": -5000, "financing": -115000 }
      ]
    },
    "ratios": {
      "roe": { "value": 135.71, "health": "healthy", "desc": "Astonishing ROE achieved through massive share buyback programs shrinking equity denominator." },
      "roce": { "value": 57.38, "health": "healthy", "desc": "Outstanding capital return reflecting highly optimized global component supply chains." },
      "debtEquity": { "value": 1.36, "health": "moderate", "desc": "Leverage is well-controlled relative to massive operating cash flows." },
      "currentRatio": { "value": 1.25, "health": "moderate", "desc": "Typical tech working capital levels, backed by instant access to bond markets." },
      "epsGrowth": { "value": 4.76, "health": "moderate", "desc": "Earnings growth stabilized by share retirements and services growth." },
      "netProfitMargin": { "value": 25.36, "health": "healthy", "desc": "Premium hardware margins and high-margin services ecosystem." }
    },
    "historicalPrices": [
      { "date": "2026-07-10", "close": 215.10 },
      { "date": "2026-07-13", "close": 217.40 },
      { "date": "2026-07-14", "close": 216.50 },
      { "date": "2026-07-15", "close": 218.00 },
      { "date": "2026-07-16", "close": 219.10 },
      { "date": "2026-07-17", "close": 218.50 }
    ],
    "aiReport": {
      "recommendation": "HOLD",
      "confidence": "High",
      "targetPrice": "225",
      "thesis": "Apple's hardware ecosystem remains highly sticky, driving high-margin Services revenue. However, near-term growth relies heavily on Apple Intelligence adoption cycles, and the current PE ratio of 33x leaves minimal room for execution misses.",
      "sections": {
        "businessSummary": "Apple Inc design, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. Its Services segment includes App Store, Apple Pay, iCloud, and streaming.",
        "industryOverview": "Global smartphone markets are mature, showing low-single-digit volumetric growth. Premiumization and recurring ecosystem services are the primary value drivers.",
        "competitivePosition": "High switching costs via proprietary iOS system lock-in. Unrivaled brand equity allows premium hardware pricing. Porter's Five Forces shows: Supplier Power (Moderate), Buyer Power (Low), Substitution (Low).",
        "financialHighlights": "FY2025 revenue grew to $412 Billion. Net Income hit a historic $104.5 Billion, with Services contributing over 30% to operating profit margins.",
        "swot": {
          "strengths": ["Premium brand pricing power", "Massive active device ecosystem (>2 billion units)", "Extremely strong cash flow generation"],
          "weaknesses": ["Heavy concentration in iPhone sales (~50% of revenue)", "Stagnating unit sales growth in Greater China"],
          "opportunities": ["Apple Intelligence integration driving hardware upgrade cycles", "Expansion of fintech services (Apple Card/Savings)"],
          "threats": ["Antitrust scrutiny in the US and EU regarding App Store commissions", "Supply chain vulnerability to geopolitical friction in East Asia"]
        },
        "keyRisks": "1. Regulatory rulings forcing opening of iOS system to third-party stores without fee collections.\n2. Delays in rolling out generative AI features in foreign language markets.",
        "valuationSummary": "Base DCF valuation indicates a fair value of $225 per share. The stock is currently trading close to this valuation, offering limited margin of safety."
      }
    }
  }
};
window.COMPANY_DATABASE = COMPANY_DATABASE;
