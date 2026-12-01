/* ============================================================================
   STATE FINANCE DATA — all money in ₹ crore. Scale follows UP's real budget
   (≈ ₹8 lakh crore spend, GSDP ≈ ₹30 lakh crore in 2027-28) but numbers are
   game-calibrated, not official figures.
   Party money (campaign funds) is a completely separate account.
   ============================================================================ */
const FISCAL_BASE = {
  gsdp: 3000000,        /* ₹30 lakh crore, FY 2027-28 */
  realGrowth: 6.8,      /* % */
  inflation: 4.5,       /* % */
  debt: 920000,         /* outstanding liabilities */
  interestRate: 7.0,    /* average cost of state debt, % */
  frbm: 3.0,            /* fiscal-deficit ceiling, % of GSDP */
  frbmBonus: 0.5,       /* extra borrowing room if power-sector reforms are enacted */
  capReceipts: 3000     /* non-debt capital receipts */
};

/* Revenue. lever: which tax-rate control moves it. elastic: grows with nominal GSDP. */
const REVENUE_HEADS = [
  { id: "sgst",     name: "State GST",                   icon: "🧾", base: 125000, elastic: 1.1 },
  { id: "excise",   name: "State Excise (liquor)",       icon: "🍶", base: 62000,  elastic: .9, lever: "excise" },
  { id: "stamp",    name: "Stamps & Registration",       icon: "🖊️", base: 38000,  elastic: 1.2, lever: "stamp" },
  { id: "vat",      name: "VAT on Fuel",                  icon: "⛽", base: 40000,  elastic: .8, lever: "fuel" },
  { id: "vehicle",  name: "Motor Vehicle Tax",           icon: "🚌", base: 14000,  elastic: 1.0 },
  { id: "power",    name: "Electricity Duty",            icon: "🔌", base: 9000,   elastic: 1.0, lever: "power" },
  { id: "othertax", name: "Land Revenue & Other Taxes",  icon: "📜", base: 6000,   elastic: .7 },
  { id: "central",  name: "Share in Central Taxes",      icon: "🏛️", base: 285000, elastic: 1.0, centre: true },
  { id: "grants",   name: "Grants-in-aid from Centre",   icon: "🤝", base: 85000,  elastic: .6, centre: true },
  { id: "nontax",   name: "Non-tax (mining, user charges)", icon: "⛏️", base: 42000, elastic: .8, lever: "mining" }
];

/* Expenditure. index: the outcome index this line drives. rigid: cannot be cut much.
   groups: who feels a change in this line (+ when you spend more). */
const EXPENSE_HEADS = [
  { id: "education", name: "School & Higher Education",   icon: "📚", base: 120000, index: "education",  groups: { youth: 1.2, homemakers: .4, govtemp: .4 } },
  { id: "health",    name: "Health & Family Welfare",     icon: "🏥", base: 55000,  index: "health",     groups: { labour: .8, homemakers: .8, farmers: .4 } },
  { id: "police",    name: "Police & Home",               icon: "👮", base: 48000,  index: "lawOrder",   groups: { traders: .8, middle: .6, homemakers: .4 } },
  { id: "agri",      name: "Agriculture & Cane",          icon: "🌾", base: 40000,  index: "agriculture", groups: { farmers: 1.5 } },
  { id: "irrigation",name: "Irrigation & Flood Control",  icon: "💧", base: 22000,  index: "agriculture", groups: { farmers: 1 } },
  { id: "rural",     name: "Rural Development & Panchayats", icon: "🏡", base: 60000, index: "welfare",  groups: { labour: 1, farmers: .5 } },
  { id: "urban",     name: "Urban Development & Housing", icon: "🏙️", base: 35000,  index: "urban",      groups: { middle: 1, traders: .5 } },
  { id: "social",    name: "Social Security & Scholarships", icon: "🤲", base: 50000, index: "welfare",  groups: { labour: .8, homemakers: .6, youth: .4 } },
  { id: "women",     name: "Women & Child Development",   icon: "👩‍👧", base: 22000, index: "welfare",    groups: { homemakers: 1.2 } },
  { id: "food",      name: "Food & Civil Supplies",       icon: "🍚", base: 14000,  index: "welfare",    groups: { labour: .8, homemakers: .6 } },
  { id: "energy",    name: "Power Subsidy & Discom Support", icon: "⚡", base: 58000, index: "power",    groups: { farmers: .6, middle: .5, labour: .4, traders: .4 } },
  { id: "infra",     name: "Roads, Expressways & Capital Works", icon: "🛣️", base: 65000, index: "infrastructure", groups: { traders: .8, middle: .6 }, capital: true },
  { id: "industry",  name: "Industry, IT & MSME",         icon: "🏭", base: 15000,  index: "jobs",       groups: { youth: .8, traders: .6 } },
  { id: "admin",     name: "General Administration",      icon: "🗂️", base: 30000,  index: "governance", groups: { govtemp: .6 } },
  { id: "pensions",  name: "Govt Pensions",               icon: "👴", base: 98000,  rigid: true,         groups: { govtemp: .8 } },
  { id: "interest",  name: "Interest Payments",           icon: "💸", base: 64000,  rigid: true, auto: true, groups: {} }
];

/* Tax-rate controls. value is the setting, effects scale with deviation from default. */
const TAX_LEVERS = [
  { id: "fuel",   name: "VAT on petrol & diesel", unit: "%",  def: 19.4, min: 12, max: 28, step: .5, revPerUnit: 0.045, groups: { middle: -1.2, farmers: -.9, traders: -.8, labour: -.4 }, note: "Each point moves pump prices ~₹0.9/litre." },
  { id: "excise", name: "Liquor excise level",    unit: "idx", def: 100, min: 70, max: 140, step: 5, revPerUnit: 0.008, groups: { homemakers: .25, traders: -.3, labour: -.3 }, note: "High excise raises revenue but breeds illicit hooch." },
  { id: "stamp",  name: "Stamp duty on property", unit: "%",  def: 7,    min: 4,  max: 10, step: .5, revPerUnit: 0.12, groups: { middle: -1.4, traders: -.6 }, note: "Women buyers get a 1% concession by default." },
  { id: "power",  name: "Electricity duty & tariff", unit: "idx", def: 100, min: 70, max: 140, step: 5, revPerUnit: 0.01, groups: { middle: -.7, farmers: -.8, labour: -.6, traders: -.5 }, note: "Higher tariffs cut discom losses and the subsidy bill." },
  { id: "mining", name: "Mining royalty enforcement", unit: "idx", def: 100, min: 60, max: 150, step: 5, revPerUnit: 0.006, groups: { labour: -.2 }, note: "Strict enforcement raises royalty but angers the sand lobby." }
];

/* Outcome indices (0-100, 50 = where UP starts). Driven by spending vs need and by laws. */
const INDICES = [
  { id: "education",      name: "Education",        icon: "📚" },
  { id: "health",         name: "Health",           icon: "🏥" },
  { id: "lawOrder",       name: "Law & Order",      icon: "👮" },
  { id: "agriculture",    name: "Farm Economy",     icon: "🌾" },
  { id: "infrastructure", name: "Infrastructure",   icon: "🛣️" },
  { id: "welfare",        name: "Welfare Delivery", icon: "🤲" },
  { id: "jobs",           name: "Jobs",             icon: "🧑‍💼" },
  { id: "power",          name: "Power Supply",     icon: "⚡" },
  { id: "urban",          name: "Urban Services",   icon: "🏙️" },
  { id: "governance",     name: "Governance",       icon: "🗂️" }
];
/* Which groups care about which index (sentiment points per month per 10 index points above/below 50) */
const INDEX_GROUP_CARE = {
  education: { youth: .5, middle: .3, homemakers: .2 },
  health: { labour: .3, homemakers: .4, farmers: .2 },
  lawOrder: { traders: .5, middle: .4, homemakers: .4 },
  agriculture: { farmers: .7, labour: .2 },
  infrastructure: { traders: .4, middle: .3 },
  welfare: { labour: .5, homemakers: .4 },
  jobs: { youth: .7, labour: .3, middle: .2 },
  power: { farmers: .3, middle: .3, traders: .3, labour: .2 },
  urban: { middle: .4, traders: .2 },
  governance: { govtemp: .3, middle: .2 }
};

/* Portfolios in the Council of Ministers. index: outcome they influence; heads: budget lines. */
const PORTFOLIOS = [
  { id: "home",     name: "Home",                    icon: "🛡️", weight: 10, index: "lawOrder" },
  { id: "finance",  name: "Finance",                 icon: "💰", weight: 9,  index: "governance" },
  { id: "pwd",      name: "Public Works (PWD)",      icon: "🛣️", weight: 8,  index: "infrastructure" },
  { id: "health",   name: "Health",                  icon: "🏥", weight: 7,  index: "health" },
  { id: "basicedu", name: "Basic & Secondary Education", icon: "📚", weight: 7, index: "education" },
  { id: "agri",     name: "Agriculture",             icon: "🌾", weight: 7,  index: "agriculture" },
  { id: "cane",     name: "Sugarcane Development",   icon: "🎋", weight: 5,  index: "agriculture" },
  { id: "rural",    name: "Rural Development",       icon: "🏡", weight: 6,  index: "welfare" },
  { id: "urban",    name: "Urban Development",       icon: "🏙️", weight: 6,  index: "urban" },
  { id: "energy",   name: "Energy",                  icon: "⚡", weight: 6,  index: "power" },
  { id: "irrigation", name: "Jal Shakti (Irrigation)", icon: "💧", weight: 5, index: "agriculture" },
  { id: "social",   name: "Social Welfare",          icon: "🤲", weight: 5,  index: "welfare" },
  { id: "obcwelfare", name: "Backward Classes Welfare", icon: "🧩", weight: 4, index: "welfare" },
  { id: "minority", name: "Minority Welfare",        icon: "☪️", weight: 3,  index: "welfare" },
  { id: "women",    name: "Women & Child Development", icon: "👩‍👧", weight: 4, index: "welfare" },
  { id: "industry", name: "Industrial Development",  icon: "🏭", weight: 6,  index: "jobs" },
  { id: "transport", name: "Transport",              icon: "🚌", weight: 4,  index: "infrastructure" },
  { id: "revenue",  name: "Revenue",                 icon: "📜", weight: 5,  index: "governance" },
  { id: "parl",     name: "Parliamentary Affairs",   icon: "🏛️", weight: 6,  index: null },
  { id: "food",     name: "Food & Civil Supplies",   icon: "🍚", weight: 4,  index: "welfare" }
];
