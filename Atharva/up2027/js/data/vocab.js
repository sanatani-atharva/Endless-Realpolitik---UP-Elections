/* ============================================================================
   VOCABULARY — the shared ids every other file uses.
   If you add a jati / group / plank here, everything else picks it up.
   ============================================================================ */

/* ---------- Regions (built from the 75 districts in seats.js) ---------- */
const REGIONS = [
  { id: "west",  name: "Paschim Pradesh", short: "West",        hindi: "पश्चिम",    color: "#f59e0b", icon: "🌾" },
  { id: "rohil", name: "Rohilkhand",       short: "Rohilkhand",  hindi: "रुहेलखंड",  color: "#06b6d4", icon: "🕌" },
  { id: "awadh", name: "Awadh & Central",  short: "Awadh",       hindi: "अवध",      color: "#a855f7", icon: "🏛" },
  { id: "bund",  name: "Bundelkhand",      short: "Bundelkhand", hindi: "बुंदेलखंड",  color: "#ef4444", icon: "🏜" },
  { id: "purva", name: "Purvanchal",       short: "Purvanchal",  hindi: "पूर्वांचल",  color: "#22c55e", icon: "🛕" }
];
const REGION_IDS = REGIONS.map(r => r.id);

/* ---------- Ideology axes: every party, bill and leader lives on these ---------- */
const AXES = [
  { id: "hindutva",      name: "Hindutva ↔ Secular",          pos: "Cultural nationalism", neg: "Minority protection" },
  { id: "socialJustice", name: "Social Justice",              pos: "Caste-based empowerment", neg: "Merit / status quo" },
  { id: "welfare",       name: "Welfare ↔ Fiscal Prudence",   pos: "Big welfare & freebies", neg: "Fiscal discipline" },
  { id: "market",        name: "Market ↔ State",              pos: "Pro-business, privatise", neg: "Statist, pro-labour" },
  { id: "lawOrder",      name: "Hard Policing ↔ Civil Liberty", pos: "Hardline policing", neg: "Civil liberties" },
  { id: "farmer",        name: "Agrarian",                    pos: "Pro-farmer", neg: "Urban-first" },
  { id: "federal",       name: "State Autonomy ↔ Centre",     pos: "State autonomy", neg: "Double-engine / Centre-aligned" }
];
const AXIS_IDS = AXES.map(a => a.id);

/* ---------- Parties ---------- */
/* base2022: real 2022 vote % ; ideology on AXES ; alliance: default 2027 front */
const PARTIES = {
  BJP:    { name: "Bharatiya Janata Party",          short: "BJP",    color: "#ff7a1a", dark: "#c2410c", symbol: "lotus",    front: "NDA",   base2022: 41.29, tagline: "Double-engine government, Hindutva and welfare delivery.", ideology: { hindutva: .9, socialJustice: .1, welfare: .4, market: .6, lawOrder: .9, farmer: .3, federal: -.8 } },
  SP:     { name: "Samajwadi Party",                 short: "SP",     color: "#e11d48", dark: "#9f1239", symbol: "cycle",    front: "INDIA", base2022: 32.06, tagline: "PDA — Pichde, Dalit, Alpsankhyak. The main challenger.", ideology: { hindutva: -.5, socialJustice: .8, welfare: .7, market: -.1, lawOrder: -.3, farmer: .7, federal: .6 } },
  BSP:    { name: "Bahujan Samaj Party",             short: "BSP",    color: "#2563eb", dark: "#1e3a8a", symbol: "elephant", front: "SOLO",  base2022: 12.88, tagline: "Sarvajan hitay — the Jatav core goes solo.", ideology: { hindutva: -.3, socialJustice: 1, welfare: .5, market: 0, lawOrder: .4, farmer: .3, federal: .3 } },
  INC:    { name: "Indian National Congress",        short: "INC",    color: "#0ea5e9", dark: "#075985", symbol: "hand",     front: "INDIA", base2022: 2.33,  tagline: "Rebuilding from Raebareli and Amethi.", ideology: { hindutva: -.6, socialJustice: .6, welfare: .8, market: .1, lawOrder: -.4, farmer: .6, federal: .3 } },
  RLD:    { name: "Rashtriya Lok Dal",               short: "RLD",    color: "#16a34a", dark: "#14532d", symbol: "handpump", front: "NDA",   base2022: 2.85,  tagline: "Kisan and Jat kingmaker of the West.", ideology: { hindutva: .1, socialJustice: .3, welfare: .4, market: .1, lawOrder: 0, farmer: 1, federal: .3 } },
  SBSP:   { name: "Suheldev Bharatiya Samaj Party",  short: "SBSP",   color: "#facc15", dark: "#a16207", symbol: "stick",    front: "NDA",   base2022: 1.36,  tagline: "Rajbhar pride of Purvanchal.", ideology: { hindutva: .2, socialJustice: .9, welfare: .6, market: -.2, lawOrder: .1, farmer: .3, federal: .2 } },
  NISHAD: { name: "Nishad Party",                    short: "NISHAD", color: "#14b8a6", dark: "#115e59", symbol: "thali",    front: "NDA",   base2022: 0.91,  tagline: "Riverine communities demand SC status.", ideology: { hindutva: .3, socialJustice: .9, welfare: .6, market: -.1, lawOrder: .2, farmer: .4, federal: .1 } },
  ADS:    { name: "Apna Dal (Sonelal)",              short: "AD(S)",  color: "#9333ea", dark: "#581c87", symbol: "cup",      front: "NDA",   base2022: 1.62,  tagline: "Kurmi heartland partner of the NDA.", ideology: { hindutva: .2, socialJustice: .8, welfare: .5, market: .2, lawOrder: .3, farmer: .5, federal: -.3 } },
  ADK:    { name: "Apna Dal (Kamerawadi)",           short: "AD(K)",  color: "#db2777", dark: "#831843", symbol: "jeep",     front: "INDIA", base2022: 0.35,  tagline: "The other Apna Dal.", ideology: { hindutva: -.3, socialJustice: .9, welfare: .6, market: -.2, lawOrder: -.2, farmer: .6, federal: .4 } },
  JDL:    { name: "Jansatta Dal (Loktantrik)",       short: "JS(D)",  color: "#7c3aed", dark: "#4c1d95", symbol: "lamp",     front: "SOLO",  base2022: 0.20,  tagline: "Kunda's own — Thakur strongman politics.", ideology: { hindutva: .6, socialJustice: -.3, welfare: .3, market: .2, lawOrder: .5, farmer: .3, federal: .3 } },
  AIMIM:  { name: "AIMIM",                           short: "AIMIM",  color: "#047857", dark: "#064e3b", symbol: "kite",     front: "SOLO",  base2022: 0.49,  tagline: "A minority voice that refuses to be a vote bank.", ideology: { hindutva: -1, socialJustice: .6, welfare: .6, market: -.2, lawOrder: -.7, farmer: .2, federal: .6 } },
  ASP:    { name: "Azad Samaj Party (Kanshi Ram)",   short: "ASP",    color: "#1d4ed8", dark: "#172554", symbol: "kettle",   front: "SOLO",  base2022: 0.30,  tagline: "A young Ambedkarite challenger after Nagina 2024.", ideology: { hindutva: -.5, socialJustice: 1, welfare: .7, market: -.3, lawOrder: -.5, farmer: .3, federal: .4 } },
  IND:    { name: "Independents",                    short: "IND",    color: "#94a3b8", dark: "#475569", symbol: "star",     front: "SOLO",  base2022: 3.2,   tagline: "Rebels, strongmen and local notables.", ideology: { hindutva: 0, socialJustice: 0, welfare: .3, market: 0, lawOrder: 0, farmer: .2, federal: 0 } }
};
const PARTY_IDS = Object.keys(PARTIES);                       /* includes IND */
const REAL_PARTIES = PARTY_IDS.filter(p => p !== "IND");       /* playable + AI */

/* Historical labels that appear in 2012/2017 results but are not active parties now */
const HISTORIC_PARTIES = {
  PECP: { name: "Peace Party of India", color: "#65a30d" },
  QED:  { name: "Quami Ekta Dal", color: "#0f766e" },
  IEMC: { name: "Ittehad-e-Millat Council", color: "#15803d" },
  NCP:  { name: "Nationalist Congress Party", color: "#0891b2" },
  AD:   { name: "Apna Dal (undivided)", color: "#9333ea" }
};

/* ---------- Jatis (voter communities). share = % of UP electorate ---------- */
/* regionMult: relative density by region (normalised at runtime) */
const JATIS = [
  { id: "brahmin",   name: "Brahmin",                 bloc: "upper", share: 9.0,  regionMult: { west: .7, rohil: .7, awadh: 1.15, bund: 1.1, purva: 1.3 } },
  { id: "thakur",    name: "Thakur / Rajput",          bloc: "upper", share: 6.5,  regionMult: { west: .9, rohil: .6, awadh: 1.1, bund: 1.4, purva: 1.2 } },
  { id: "vaishya",   name: "Vaishya, Kayastha & Bhumihar", bloc: "upper", share: 3.5, regionMult: { west: 1.1, rohil: .8, awadh: 1.1, bund: .9, purva: 1.0 } },
  { id: "yadav",     name: "Yadav",                    bloc: "yadav", share: 8.5,  regionMult: { west: .7, rohil: 1.2, awadh: 1.15, bund: .8, purva: 1.15 } },
  { id: "kurmi",     name: "Kurmi / Patel",            bloc: "obc",   share: 4.5,  regionMult: { west: .3, rohil: 1.3, awadh: 1.35, bund: 1.2, purva: 1.05 } },
  { id: "maurya",    name: "Maurya, Kushwaha, Shakya, Saini", bloc: "obc", share: 5.0, regionMult: { west: 1.2, rohil: 1.4, awadh: 1.0, bund: 1.1, purva: .85 } },
  { id: "lodh",      name: "Lodh / Lodhi",             bloc: "obc",   share: 2.8,  regionMult: { west: 1.6, rohil: 1.0, awadh: .9, bund: 2.2, purva: .3 } },
  { id: "jat",       name: "Jat",                      bloc: "obc",   share: 1.7,  regionMult: { west: 4.2, rohil: 1.0, awadh: .08, bund: .05, purva: .03 } },
  { id: "gujjar",    name: "Gujjar",                   bloc: "obc",   share: .8,   regionMult: { west: 3.6, rohil: .9, awadh: .1, bund: .4, purva: .05 } },
  { id: "nishad",    name: "Nishad, Mallah, Kashyap, Bind", bloc: "obc", share: 4.0, regionMult: { west: .6, rohil: .6, awadh: .9, bund: 1.0, purva: 1.75 } },
  { id: "rajbhar",   name: "Rajbhar",                  bloc: "obc",   share: 1.8,  regionMult: { west: .03, rohil: .05, awadh: .45, bund: .1, purva: 3.3 } },
  { id: "pal",       name: "Pal, Baghel, Gadariya",    bloc: "obc",   share: 2.0,  regionMult: { west: 1.1, rohil: 1.0, awadh: 1.0, bund: 1.2, purva: .9 } },
  { id: "prajapati", name: "Prajapati, Vishwakarma & artisans", bloc: "obc", share: 2.4, regionMult: { west: 1.0, rohil: 1.0, awadh: 1.0, bund: 1.0, purva: 1.0 } },
  { id: "chauhan",   name: "Nonia Chauhan",            bloc: "obc",   share: 1.2,  regionMult: { west: .2, rohil: .2, awadh: .5, bund: .3, purva: 2.7 } },
  { id: "other_obc", name: "Other OBCs (Teli, Sahu, Kahar, Jaiswal…)", bloc: "obc", share: 5.3, regionMult: { west: 1.0, rohil: 1.0, awadh: 1.0, bund: 1.0, purva: 1.05 } },
  { id: "jatav",     name: "Jatav / Chamar",           bloc: "sc",    share: 11.0, regionMult: { west: 1.4, rohil: 1.0, awadh: .85, bund: 1.1, purva: .9 } },
  { id: "pasi",      name: "Pasi",                     bloc: "sc",    share: 3.3,  regionMult: { west: .2, rohil: .4, awadh: 2.0, bund: .6, purva: .85 } },
  { id: "valmiki",   name: "Valmiki",                  bloc: "sc",    share: 1.0,  regionMult: { west: 1.9, rohil: 1.1, awadh: .8, bund: .6, purva: .6 } },
  { id: "other_sc",  name: "Kori, Dhobi, Khatik, Kol & ST", bloc: "sc", share: 5.1, regionMult: { west: .7, rohil: .8, awadh: 1.0, bund: 2.0, purva: 1.15 } },
  { id: "pasmanda",  name: "Pasmanda Muslim",          bloc: "muslim", share: 13.5, regionMult: { west: 1.6, rohil: 2.1, awadh: .9, bund: .35, purva: .7 } },
  { id: "ashraf",    name: "Ashraf Muslim",            bloc: "muslim", share: 5.8,  regionMult: { west: 1.5, rohil: 1.9, awadh: 1.0, bund: .35, purva: .7 } },
  { id: "others",    name: "Sikh, Punjabi, Christian & others", bloc: "other", share: 1.3, regionMult: { west: 1.6, rohil: 2.6, awadh: 1.0, bund: .4, purva: .4 } }
];
const JATI_IDS = JATIS.map(j => j.id);

const BLOCS = [
  { id: "upper",  name: "Savarna (Upper Castes)", color: "#f97316" },
  { id: "yadav",  name: "Yadav",                  color: "#e11d48" },
  { id: "obc",    name: "Non-Yadav OBC",          color: "#eab308" },
  { id: "sc",     name: "Dalit (SC/ST)",          color: "#3b82f6" },
  { id: "muslim", name: "Muslim",                 color: "#10b981" },
  { id: "other",  name: "Others",                 color: "#94a3b8" }
];

/* ---------- Socio-economic groups: a PARTITION of the electorate by primary
   occupation, so jati / region / group views always add up to the same total. ---------- */
const GROUPS = [
  { id: "farmers",    name: "Farmers (Kisan)",           icon: "🌾", share: 24, color: "#65a30d" },
  { id: "labour",     name: "Labourers (Mazdoor)",       icon: "⛏️", share: 18, color: "#dc2626" },
  { id: "homemakers", name: "Women homemakers",          icon: "🏠", share: 20, color: "#ec4899" },
  { id: "youth",      name: "Students & job-seekers",    icon: "🎓", share: 12, color: "#f59e0b" },
  { id: "middle",     name: "Salaried middle class",     icon: "💼", share: 10, color: "#0ea5e9" },
  { id: "traders",    name: "Traders & small business",  icon: "🏪", share: 9,  color: "#8b5cf6" },
  { id: "govtemp",    name: "Govt employees & pensioners", icon: "🏛️", share: 7, color: "#14b8a6" }
];
const GROUP_IDS = GROUPS.map(g => g.id);

/* ---------- Manifesto planks. Bills fulfil planks; parties promise planks. ---------- */
/* appeal: who likes it (jati / group utility, -3..+3). axes: where it sits ideologically. */
const PLANKS = [
  { id: "farm_loan_waiver", name: "Farm loan waiver up to ₹2 lakh", icon: "🌾", cat: "agri", cost: 30, appeal: { groups: { farmers: 3, labour: 1 } }, axes: { welfare: .8, farmer: 1 } },
  { id: "msp_guarantee", name: "Legal MSP guarantee", icon: "⚖️", cat: "agri", cost: 12, appeal: { groups: { farmers: 3 }, jati: { jat: 2 } }, axes: { farmer: 1, market: -.4 } },
  { id: "sugarcane_dues", name: "Sugarcane dues in 14 days", icon: "🎋", cat: "agri", cost: 4, appeal: { groups: { farmers: 2 }, jati: { jat: 2, gujjar: 1 } }, axes: { farmer: .9 } },
  { id: "stray_cattle", name: "End the stray-cattle menace", icon: "🐄", cat: "agri", cost: 3, appeal: { groups: { farmers: 2 } }, axes: { farmer: .6, hindutva: .2 } },
  { id: "free_irrigation", name: "Free tubewell power for farmers", icon: "💧", cat: "agri", cost: 6, appeal: { groups: { farmers: 2 } }, axes: { farmer: .8, welfare: .5 } },
  { id: "free_power", name: "300 units free electricity", icon: "💡", cat: "welfare", cost: 18, appeal: { groups: { labour: 2, homemakers: 1, middle: 1 } }, axes: { welfare: 1 } },
  { id: "women_cash", name: "₹1,500/month to every woman", icon: "👩", cat: "women", cost: 45, appeal: { groups: { homemakers: 3, labour: 1 } }, axes: { welfare: 1 } },
  { id: "old_age_pension", name: "Double old-age & widow pensions", icon: "👵", cat: "welfare", cost: 8, appeal: { groups: { labour: 1, homemakers: 1 } }, axes: { welfare: .8 } },
  { id: "free_ration", name: "Free ration + edible oil & dal", icon: "🍚", cat: "welfare", cost: 10, appeal: { groups: { labour: 2, homemakers: 1 } }, axes: { welfare: .9 } },
  { id: "housing_for_all", name: "Pucca house for every poor family", icon: "🏘️", cat: "welfare", cost: 9, appeal: { groups: { labour: 2 } }, axes: { welfare: .7 } },
  { id: "youth_jobs", name: "5 lakh government jobs", icon: "🧑‍💼", cat: "youth", cost: 20, appeal: { groups: { youth: 3, middle: 1 } }, axes: { welfare: .5, market: -.3 } },
  { id: "paper_leak", name: "Life term for exam paper leaks", icon: "📝", cat: "youth", cost: 1, appeal: { groups: { youth: 3, middle: 1 } }, axes: { lawOrder: .6 } },
  { id: "unemployment_allowance", name: "₹3,000 unemployment allowance", icon: "💸", cat: "youth", cost: 14, appeal: { groups: { youth: 3 } }, axes: { welfare: .9 } },
  { id: "free_laptops", name: "Free laptops & tablets to students", icon: "💻", cat: "education", cost: 4, appeal: { groups: { youth: 2 } }, axes: { welfare: .6 } },
  { id: "old_pension", name: "Restore the Old Pension Scheme", icon: "🏛️", cat: "labour", cost: 22, appeal: { groups: { govtemp: 3, middle: 1 } }, axes: { welfare: .8, market: -.5 } },
  { id: "contract_regularise", name: "Regularise contract & shiksha mitra staff", icon: "📋", cat: "labour", cost: 9, appeal: { groups: { govtemp: 2, youth: 1 } }, axes: { welfare: .6, market: -.4 } },
  { id: "caste_census", name: "State caste census", icon: "📊", cat: "reservation", cost: 1, appeal: { jati: { yadav: 2, kurmi: 2, maurya: 2, other_obc: 2, nishad: 1, rajbhar: 1, brahmin: -1, thakur: -1 } }, axes: { socialJustice: 1 } },
  { id: "obc_subquota", name: "Sub-categorise the OBC quota", icon: "🧩", cat: "reservation", cost: 0, appeal: { jati: { nishad: 2, rajbhar: 2, pal: 2, prajapati: 2, chauhan: 2, maurya: 1, yadav: -3, kurmi: -1 } }, axes: { socialJustice: .7 } },
  { id: "sc_st_promotion", name: "Quota in promotions for SC/ST", icon: "📈", cat: "reservation", cost: 1, appeal: { jati: { jatav: 3, pasi: 2, valmiki: 2, other_sc: 2, brahmin: -2, thakur: -2, vaishya: -1 } }, axes: { socialJustice: 1 } },
  { id: "private_quota", name: "Reservation in private jobs", icon: "🏭", cat: "reservation", cost: 0, appeal: { jati: { jatav: 2, yadav: 2, other_obc: 1, pasi: 1 }, groups: { traders: -2 } }, axes: { socialJustice: 1, market: -.8 } },
  { id: "nishad_sc_status", name: "SC status for Nishad sub-castes", icon: "🛶", cat: "reservation", cost: 0, appeal: { jati: { nishad: 3, jatav: -1, other_sc: -1 } }, axes: { socialJustice: .6 } },
  { id: "minority_welfare", name: "Minority scholarships & Sachar-style plan", icon: "☪️", cat: "minority", cost: 3, appeal: { jati: { pasmanda: 3, ashraf: 2, brahmin: -1, thakur: -1 } }, axes: { hindutva: -.9 } },
  { id: "pasmanda_outreach", name: "Pasmanda artisan & weaver package", icon: "🧵", cat: "minority", cost: 2, appeal: { jati: { pasmanda: 2 } }, axes: { hindutva: -.2, socialJustice: .5 } },
  { id: "madrasa_reform", name: "Madrasa survey & modernisation", icon: "🏫", cat: "minority", cost: 1, appeal: { jati: { pasmanda: -2, ashraf: -2, brahmin: 1, thakur: 1 } }, axes: { hindutva: .7 } },
  { id: "temple_corridors", name: "Temple corridors: Kashi, Mathura, Ayodhya", icon: "🛕", cat: "culture", cost: 5, appeal: { jati: { brahmin: 2, thakur: 2, vaishya: 2, pasmanda: -2, ashraf: -2 } }, axes: { hindutva: 1 } },
  { id: "anti_conversion", name: "Stricter anti-conversion law", icon: "✝️", cat: "religion", cost: 0, appeal: { jati: { brahmin: 2, thakur: 2, vaishya: 1, pasmanda: -3, ashraf: -3, others: -2 } }, axes: { hindutva: 1, lawOrder: .5 } },
  { id: "cow_protection", name: "Gau-raksha & cow sanctuaries", icon: "🐮", cat: "religion", cost: 2, appeal: { jati: { brahmin: 2, thakur: 1, pasmanda: -2, ashraf: -1 }, groups: { farmers: -1 } }, axes: { hindutva: .9 } },
  { id: "population_control", name: "Two-child policy for govt benefits", icon: "👪", cat: "governance", cost: 0, appeal: { jati: { brahmin: 1, vaishya: 1, pasmanda: -3, ashraf: -2 }, groups: { labour: -1 } }, axes: { hindutva: .8, lawOrder: .3 } },
  { id: "ucc", name: "Uniform Civil Code for UP", icon: "📕", cat: "religion", cost: 0, appeal: { jati: { brahmin: 2, thakur: 2, vaishya: 2, pasmanda: -3, ashraf: -3 } }, axes: { hindutva: 1 } },
  { id: "rename_places", name: "Restore historic place names", icon: "🪧", cat: "culture", cost: 1, appeal: { jati: { brahmin: 1, thakur: 1, ashraf: -2, pasmanda: -1 } }, axes: { hindutva: .8 } },
  { id: "bulldozer", name: "Zero tolerance for mafia (bulldozer action)", icon: "🚜", cat: "law", cost: 1, appeal: { jati: { brahmin: 2, thakur: 1, vaishya: 2, pasmanda: -2, ashraf: -2 }, groups: { traders: 2, middle: 1 } }, axes: { lawOrder: 1, hindutva: .4 } },
  { id: "police_reform", name: "Police accountability commission", icon: "👮", cat: "law", cost: 2, appeal: { jati: { pasmanda: 2, yadav: 1, jatav: 1 }, groups: { youth: 1 } }, axes: { lawOrder: -.8 } },
  { id: "women_safety", name: "Women safety: fast-track courts & pink police", icon: "🛡️", cat: "women", cost: 3, appeal: { groups: { homemakers: 2, youth: 1, middle: 1 } }, axes: { lawOrder: .5 } },
  { id: "lokayukta", name: "Strong Lokayukta & anti-graft law", icon: "🔍", cat: "governance", cost: 1, appeal: { groups: { middle: 2, youth: 1, traders: 1 } }, axes: { lawOrder: .2 } },
  { id: "panchayat_power", name: "Funds & powers to panchayats", icon: "🏡", cat: "governance", cost: 4, appeal: { groups: { farmers: 1, labour: 1 } }, axes: { federal: .6 } },
  { id: "new_states", name: "Split UP: Harit Pradesh, Purvanchal, Bundelkhand", icon: "🗺️", cat: "federal", cost: 0, appeal: { jati: { jat: 2, gujjar: 1 }, groups: {} }, axes: { federal: .9 } },
  { id: "expressways", name: "Expressway & airport for every division", icon: "🛣️", cat: "infra", cost: 12, appeal: { groups: { traders: 2, middle: 2 } }, axes: { market: .6 } },
  { id: "industrial_corridor", name: "₹10 lakh-crore investment & industrial corridors", icon: "🏭", cat: "economy", cost: 6, appeal: { groups: { traders: 2, middle: 2, youth: 1 } }, axes: { market: 1 } },
  { id: "ease_business", name: "Single-window clearances & labour flexibility", icon: "📑", cat: "economy", cost: 0, appeal: { groups: { traders: 2, middle: 1, labour: -2 } }, axes: { market: 1 } },
  { id: "health_for_all", name: "₹10 lakh free health cover for all", icon: "🏥", cat: "health", cost: 12, appeal: { groups: { labour: 2, homemakers: 2, farmers: 1 } }, axes: { welfare: .8 } },
  { id: "medical_colleges", name: "A medical college in every district", icon: "🩺", cat: "health", cost: 5, appeal: { groups: { youth: 1, middle: 1 } }, axes: { welfare: .4 } },
  { id: "free_education", name: "Free education KG to PG for girls", icon: "📚", cat: "education", cost: 6, appeal: { groups: { homemakers: 1, youth: 2 } }, axes: { welfare: .7 } },
  { id: "ganga_clean", name: "Clean Ganga & Yamuna mission", icon: "🌊", cat: "environment", cost: 4, appeal: { groups: { middle: 1 }, jati: { nishad: 1 } }, axes: { hindutva: .2 } },
  { id: "liquor_ban", name: "Prohibition of liquor", icon: "🚱", cat: "governance", cost: -0, appeal: { groups: { homemakers: 2, traders: -1 } }, axes: { lawOrder: .3, welfare: -.3 } },
  { id: "journalist_protection", name: "Journalists' protection law", icon: "📰", cat: "governance", cost: 0, appeal: { groups: { middle: 1, youth: 1 } }, axes: { lawOrder: -.6 } },
  { id: "digital_up", name: "Free Wi-Fi villages & Digital UP", icon: "📶", cat: "infra", cost: 3, appeal: { groups: { youth: 2, middle: 1 } }, axes: { market: .3 } },
  { id: "tourism_heritage", name: "Heritage & spiritual tourism circuits", icon: "🕌", cat: "culture", cost: 3, appeal: { groups: { traders: 2 } }, axes: { market: .4, hindutva: .3 } },
  { id: "land_rights", name: "Land titles for tenants & forest dwellers", icon: "📜", cat: "agri", cost: 2, appeal: { jati: { other_sc: 2, jatav: 1, nishad: 1 }, groups: { labour: 2 } }, axes: { socialJustice: .7, market: -.3 } },
  { id: "labour_rights", name: "Minimum wage ₹500/day & gig-worker law", icon: "🧰", cat: "labour", cost: 3, appeal: { groups: { labour: 3, traders: -2 } }, axes: { market: -.9, welfare: .5 } }
];
const PLANK_IDS = PLANKS.map(p => p.id);

/* ---------- Bill categories ---------- */
const BILL_CATS = {
  agri:        { name: "Agriculture",           icon: "🌾", color: "#65a30d" },
  economy:     { name: "Economy & Industry",    icon: "🏭", color: "#0ea5e9" },
  welfare:     { name: "Welfare",               icon: "🤝", color: "#22c55e" },
  education:   { name: "Education",             icon: "📚", color: "#f59e0b" },
  health:      { name: "Health",                icon: "🏥", color: "#ef4444" },
  law:         { name: "Law & Order",           icon: "⚖️", color: "#64748b" },
  religion:    { name: "Religion & Society",    icon: "🕉️", color: "#f97316" },
  reservation: { name: "Reservation & Caste",   icon: "🧩", color: "#a855f7" },
  governance:  { name: "Governance",            icon: "🏛️", color: "#14b8a6" },
  electoral:   { name: "Elections & Local Bodies", icon: "🗳️", color: "#6366f1" },
  urban:       { name: "Urban Development",     icon: "🏙️", color: "#06b6d4" },
  infra:       { name: "Infrastructure",        icon: "🛣️", color: "#0284c7" },
  labour:      { name: "Labour & Employees",    icon: "🧰", color: "#dc2626" },
  environment: { name: "Environment",           icon: "🌳", color: "#16a34a" },
  women:       { name: "Women & Child",         icon: "👩", color: "#ec4899" },
  culture:     { name: "Culture & Heritage",    icon: "🛕", color: "#ea580c" },
  federal:     { name: "Federal & Statehood",   icon: "🗺️", color: "#8b5cf6" },
  finance:     { name: "Finance & Taxation",    icon: "💰", color: "#eab308" },
  minority:    { name: "Minority Affairs",      icon: "☪️", color: "#10b981" },
  youth:       { name: "Youth & Jobs",          icon: "🎓", color: "#f59e0b" }
};
