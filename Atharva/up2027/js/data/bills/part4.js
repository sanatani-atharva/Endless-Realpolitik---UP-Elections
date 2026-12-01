/* ============================================================================
   BILLS — part 4: governance, electoral, culture, federal
   Pure data. Each clause has exactly one default option; option `mod`s are
   additive on top of the bill's baseline numbers when that option is chosen.
   cost / oneTime are in ₹ thousand crore (1 = ₹1,000 crore).
   ============================================================================ */
BILLS.push(

/* -------------------------------- GOVERNANCE ------------------------------- */

{
  id: "population_control",
  name: "Uttar Pradesh Population (Control, Stabilisation and Welfare) Bill, 2027",
  short: "Population Control Bill",
  cat: "governance",
  icon: "👪",
  controversy: 84,
  money: false,
  courtRisk: 45,
  presidentRisk: 15,
  cost: 0.2,
  oneTime: 0,
  summary: "Revives the State Law Commission's 2021 draft, which would bar people with more than two children from government jobs, promotions, local elections and some subsidies, while rewarding small families with incentives. Supporters cite pressure on resources; critics note UP's fertility rate is already falling (2.4 in NFHS-5) and fear the burden will fall on women and the poor.",
  real: "Based on the UP State Law Commission's draft Population (Control, Stabilisation and Welfare) Bill, 2021",
  axes: { hindutva: 0.5, welfare: -0.3, lawOrder: 0.3 },
  jati: { brahmin: 2, thakur: 1, vaishya: 2, yadav: -1, jatav: -1, other_sc: -1, pasmanda: -3, ashraf: -2 },
  groups: { middle: 2, labour: -2, homemakers: -1, govtemp: -1 },
  regions: {},
  planks: ["population_control"],
  champions: ["BJP"],
  opponents: ["SP", "INC", "AIMIM", "BSP", "ASP"],
  tags: ["controversial", "flagship", "gender"],
  clauses: [
    { id: "disincentives", name: "Disincentives", options: [
      { id: "incentives", label: "Incentives only, no penalties", desc: "Persuasion model; supporters call it toothless.", mod: { controversy: -25, courtRisk: -20, cost: 0.2, axes: { lawOrder: -0.3 }, jati: { pasmanda: 2, ashraf: 1 }, groups: { labour: 2, homemakers: 1 } } },
      { id: "jobs", label: "Bar from government jobs, promotions, local polls", desc: "As in the 2021 draft.", default: true, mod: {} },
      { id: "welfare", label: "Also cut ration and welfare benefits", desc: "Hits the poorest families hardest.", mod: { controversy: 15, courtRisk: 15, cost: -0.15, jati: { pasmanda: -2, jatav: -1, other_sc: -1 }, groups: { labour: -2, homemakers: -2 } } } ] },
    { id: "incentives", name: "Incentives", options: [
      { id: "none", label: "No incentives", desc: "Penalties only.", mod: { controversy: 4, cost: -0.15 } },
      { id: "increments", label: "Extra increments for small-family staff", desc: "As in the 2021 draft.", default: true, mod: {} },
      { id: "cash", label: "Cash bonus for any one-child family", desc: "Wider reach; costly.", mod: { cost: 0.3, groups: { homemakers: 1, middle: 1 } } } ] },
    { id: "cutoff", name: "Applies from", options: [
      { id: "exempt", label: "Prospective, with exemptions for twins and disability", desc: "Most humane version.", mod: { controversy: -5, courtRisk: -5 } },
      { id: "prospective", label: "Children born a year after notification", desc: "No retrospective effect.", default: true, mod: {} },
      { id: "retro", label: "Retrospective for existing third children", desc: "Litigation certain.", mod: { controversy: 15, courtRisk: 25, groups: { govtemp: -2 } } } ] }
  ]
},

{
  id: "lokayukta_strengthening",
  name: "Uttar Pradesh Lokayukta and Up-Lokayuktas (Amendment) Bill, 2027",
  short: "Strong Lokayukta",
  cat: "governance",
  icon: "🔍",
  controversy: 48,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.05,
  oneTime: 0,
  summary: "Strengthens the 1975 Lokayukta law by bringing the Chief Minister, ministers and senior officials under time-bound inquiry, giving the Lokayukta its own investigation wing and power to attach assets. Ruling parties tend to resist the scope; anti-corruption groups want full independence.",
  real: "Amends the UP Lokayukta and Up-Lokayuktas Act, 1975",
  axes: { lawOrder: 0.2 },
  jati: {},
  groups: { middle: 3, youth: 2, traders: 1, govtemp: -2 },
  regions: {},
  planks: ["lokayukta"],
  champions: ["INC", "ASP", "SP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "cm", name: "Chief Minister", options: [
      { id: "excluded", label: "Chief Minister excluded", desc: "Easier to pass; looks timid.", mod: { controversy: -8, groups: { middle: -2, youth: -1 } } },
      { id: "sanction", label: "CM covered, with full-bench sanction", desc: "Covered with a filter against frivolous cases.", default: true, mod: {} },
      { id: "open", label: "CM covered with no sanction filter", desc: "Maximum reach; ministers alarmed.", mod: { controversy: 10, groups: { middle: 1 } } } ] },
    { id: "wing", name: "Investigation wing", options: [
      { id: "borrow", label: "Borrow police officers on deputation", desc: "Cheaper; depends on the government.", mod: { cost: -0.03, groups: { middle: -1 } } },
      { id: "own", label: "Own investigation wing of 200", desc: "Real independence.", default: true, mod: {} },
      { id: "prosecution", label: "Own investigation and prosecution wings", desc: "Fully self-contained.", mod: { cost: 0.03, groups: { middle: 1 } } } ] },
    { id: "timeline", name: "Timelines", options: [
      { id: "none", label: "No statutory deadline", desc: "Flexible; cases may drag.", mod: { controversy: -3, groups: { middle: -1 } } },
      { id: "fixed", label: "Inquiry in 6 months, trial within a year", desc: "Time-bound justice.", default: true, mod: {} } ] }
  ]
},

{
  id: "journalist_protection",
  name: "Uttar Pradesh Media Persons (Prevention of Violence and Protection) Bill, 2027",
  short: "Journalists' Protection",
  cat: "governance",
  icon: "📰",
  controversy: 56,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.03,
  oneTime: 0,
  summary: "Makes attacks on journalists and damage to media property cognisable and non-bailable, sets up a protection committee to vet complaints and requires senior-officer approval before a journalist is arrested over their reporting. Modelled on Maharashtra's 2017 and Chhattisgarh's 2023 laws.",
  real: "Modelled on the Maharashtra Media Persons Act, 2017 and the Chhattisgarh Media Persons Protection Act, 2023",
  axes: { lawOrder: -0.5 },
  jati: {},
  groups: { middle: 2, youth: 1 },
  regions: {},
  planks: ["journalist_protection"],
  champions: ["INC", "SP", "ASP"],
  opponents: ["BJP"],
  tags: ["civil-liberty", "reform"],
  clauses: [
    { id: "definition", name: "Who is covered", options: [
      { id: "accredited", label: "Accredited journalists only", desc: "Narrow; district reporters left out.", mod: { controversy: -6, groups: { youth: -1 } } },
      { id: "employed", label: "Accredited and regularly employed journalists", desc: "Covers most working reporters.", default: true, mod: {} },
      { id: "digital", label: "Also freelancers and digital journalists", desc: "Broadest; police warn of misuse.", mod: { controversy: 8, groups: { youth: 2 } } } ] },
    { id: "arrest", name: "Arrest safeguard", options: [
      { id: "none", label: "No arrest safeguard", desc: "Protection from attacks only.", mod: { controversy: -8, groups: { middle: -1 } } },
      { id: "dsp", label: "DSP-level approval before arrest over reporting", desc: "A filter within the police.", default: true, mod: {} },
      { id: "magistrate", label: "Magistrate's approval before such arrests", desc: "Judicial check.", mod: { controversy: 6, courtRisk: 3, axes: { lawOrder: -0.2 } } } ] },
    { id: "committee", name: "Complaints committee", options: [
      { id: "home", label: "Home Department handles complaints", desc: "No new body.", mod: { controversy: -4, groups: { middle: -1 } } },
      { id: "mixed", label: "Committee of journalists and officials", desc: "As in Chhattisgarh.", default: true, mod: {} },
      { id: "judge", label: "Committee headed by a retired HC judge", desc: "Most credible.", mod: { controversy: 2, cost: 0.005 } } ] }
  ]
},

{
  id: "mla_pay_pension_hike",
  name: "Uttar Pradesh State Legislature (Members' Emoluments and Pension) (Amendment) Bill, 2027",
  short: "MLA Pay & Pension Hike",
  cat: "governance",
  icon: "💼",
  controversy: 62,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.12,
  oneTime: 0,
  summary: "Raises salaries, constituency allowances and pensions of MLAs and MLCs and revises pensions of former members, citing inflation since the last revision. Members across parties usually back it in private; public and media reaction is usually hostile.",
  real: "Amends the UP State Legislature (Members' Emoluments and Pension) Act, 1980",
  axes: { welfare: -0.1 },
  jati: {},
  groups: { middle: -3, youth: -2, labour: -1 },
  regions: {},
  planks: [],
  champions: ["BJP", "SP"],
  opponents: ["ASP"],
  tags: ["controversial", "fiscal"],
  clauses: [
    { id: "hike", name: "Size of hike", options: [
      { id: "indexed", label: "15% now, then indexed to inflation", desc: "Defensible and dull.", mod: { controversy: -15, cost: -0.08, groups: { middle: 2 } } },
      { id: "40", label: "40% rise in salary and allowances", desc: "What most members want.", default: true, mod: {} },
      { id: "double", label: "Double salaries and allowances", desc: "Headline-grabbing, for the wrong reasons.", mod: { controversy: 15, cost: 0.12, groups: { middle: -2 } } } ] },
    { id: "pension", name: "Pensions", options: [
      { id: "end", label: "No pensions for future MLAs", desc: "Popular outside; members resist.", mod: { controversy: -12, cost: -0.04, groups: { middle: 2, youth: 1 } } },
      { id: "single", label: "Revise pensions, one pension per member", desc: "No multiple-term stacking.", default: true, mod: {} },
      { id: "stacked", label: "Pension increases with each term served", desc: "Rewards veterans; costly.", mod: { controversy: 10, cost: 0.05 } } ] },
    { id: "tax", name: "Income tax", options: [
      { id: "own", label: "Members pay their own income tax", desc: "Status quo since 2019.", default: true, mod: {} },
      { id: "state", label: "State pays members' income tax", desc: "Revives the practice UP ended in 2019 after public outrage.", mod: { controversy: 12, cost: 0.01, groups: { middle: -2 } } } ] },
    { id: "attendance", name: "Attendance link", options: [
      { id: "none", label: "No link to attendance", desc: "Status quo.", default: true, mod: {} },
      { id: "linked", label: "Daily allowance tied to House attendance", desc: "Good optics.", mod: { controversy: -5, groups: { middle: 1 } } } ] }
  ]
},

{
  id: "janhit_guarantee_eservices",
  name: "Uttar Pradesh Janhit Guarantee (Time-Bound Digital Services) (Amendment) Bill, 2027",
  short: "Time-Bound e-Services",
  cat: "governance",
  icon: "💻",
  controversy: 12,
  money: false,
  courtRisk: 0,
  presidentRisk: 0,
  cost: 0.1,
  oneTime: 0.3,
  summary: "Expands the 2011 Janhit Guarantee law so that caste, income and domicile certificates, land mutation, pensions and licences are delivered online within fixed deadlines, with automatic penalties on officers who miss them. Integrates e-District, Nivesh Mitra and the IGRS grievance portal.",
  real: "Amends the UP Janhit Guarantee Adhiniyam, 2011",
  axes: { market: 0.3 },
  jati: {},
  groups: { middle: 2, youth: 2, traders: 2, farmers: 1, govtemp: -1 },
  regions: {},
  planks: ["digital_up"],
  champions: ["BJP", "INC", "SP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "services", name: "Services covered", options: [
      { id: "core", label: "Certificates and pensions only", desc: "Small start.", mod: { oneTime: -0.15, groups: { traders: -1 } } },
      { id: "50", label: "50 core services", desc: "Covers the most-used services.", default: true, mod: {} },
      { id: "120", label: "120 services across all departments", desc: "Ambitious integration.", mod: { oneTime: 0.2, groups: { middle: 1, farmers: 1, govtemp: -1 } } } ] },
    { id: "penalty", name: "Penalty on officers", options: [
      { id: "escalate", label: "No fine, only escalation", desc: "Staff unions prefer it.", mod: { groups: { govtemp: 1, middle: -1 } } },
      { id: "fine", label: "₹250 a day fine, capped at ₹5,000", desc: "Modest deterrent.", default: true, mod: {} },
      { id: "record", label: "Fine plus adverse service entry", desc: "Real pressure on the bureaucracy.", mod: { controversy: 4, groups: { govtemp: -2, middle: 1 } } } ] },
    { id: "offline", name: "Access", options: [
      { id: "online", label: "Online only", desc: "Cheapest; excludes the less connected.", mod: { oneTime: -0.1, groups: { farmers: -1, labour: -1 } } },
      { id: "csc", label: "Jan Seva Kendra in every gram panchayat", desc: "Assisted access.", default: true, mod: {} },
      { id: "doorstep", label: "Doorstep delivery for elderly and disabled", desc: "Inclusive; adds cost.", mod: { cost: 0.05, groups: { homemakers: 1 } } } ] }
  ]
},

{
  id: "rti_disclosure_reform",
  name: "Uttar Pradesh Right to Information (Proactive Disclosure and Online Filing) Bill, 2027",
  short: "RTI Online & Disclosure",
  cat: "governance",
  icon: "📂",
  controversy: 22,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.02,
  oneTime: 0.05,
  summary: "Requires every public authority in UP to accept RTI applications and appeals online, proactively publish budgets, tenders and transfer orders under Section 4, and fill vacancies in the State Information Commission. Also revisits word limits and fees in the UP RTI Rules, 2015.",
  real: "Revises the UP Right to Information Rules, 2015 under the RTI Act, 2005",
  axes: { lawOrder: -0.2 },
  jati: {},
  groups: { middle: 2, youth: 1, govtemp: -1 },
  regions: {},
  planks: [],
  champions: ["INC", "SP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "fee", name: "Fee and word limit", options: [
      { id: "free", label: "Free for BPL applicants, no word limit", desc: "Most accessible.", mod: { cost: 0.005, groups: { labour: 1, middle: 1 } } },
      { id: "2015", label: "₹10 fee, 500-word limit (2015 rules)", desc: "Status quo.", default: true, mod: {} },
      { id: "50", label: "₹50 fee, 250-word limit", desc: "Cuts frivolous queries; activists object.", mod: { controversy: 8, groups: { middle: -2, youth: -1 } } } ] },
    { id: "disclosure", name: "Proactive disclosure", options: [
      { id: "budget", label: "Budgets only", desc: "Minimal.", mod: { groups: { middle: -1 } } },
      { id: "standard", label: "Budgets, tenders and transfer orders", desc: "Covers the main graft points.", default: true, mod: {} },
      { id: "mlalad", label: "Plus MLA fund and CSR spending", desc: "Members of all parties uneasy.", mod: { controversy: 4, groups: { middle: 1 } } } ] },
    { id: "commission", name: "Information Commission", options: [
      { id: "fill", label: "Fill vacancies within 3 months", desc: "Clears the appeals backlog.", default: true, mod: {} },
      { id: "judge", label: "Fill vacancies and add a judicial member", desc: "Stronger benches.", mod: { cost: 0.005 } } ] }
  ]
},



{
  id: "civil_services_board",
  name: "Uttar Pradesh Civil Services (Fixed Tenure and Civil Services Board) Bill, 2027",
  short: "Fixed Tenure for Officers",
  cat: "governance",
  icon: "🗂️",
  controversy: 30,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.005,
  oneTime: 0,
  summary: "Sets a minimum tenure for district magistrates, police chiefs and other key officers and routes transfers through a Civil Services Board, as directed in T.S.R. Subramanian (2013). Aims to curb frequent politically driven transfers.",
  real: "Implements T.S.R. Subramanian v. Union of India (Supreme Court, 2013)",
  axes: { lawOrder: 0.1 },
  jati: {},
  groups: { govtemp: 3, middle: 2 },
  regions: {},
  planks: [],
  champions: ["INC"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "tenure", name: "Minimum tenure", options: [
      { id: "1y", label: "1 year", desc: "Barely changes practice.", mod: { controversy: -3, groups: { govtemp: -1 } } },
      { id: "2y", label: "2 years", desc: "As the Supreme Court suggested.", default: true, mod: {} },
      { id: "3y", label: "3 years", desc: "Strong stability; ministers lose leverage.", mod: { controversy: 4, groups: { govtemp: 1 } } } ] },
    { id: "board", name: "Civil Services Board", options: [
      { id: "cs", label: "Chief Secretary-led board", desc: "Inside the system.", default: true, mod: {} },
      { id: "independent", label: "Board with a retired judge and UPSC nominee", desc: "More independent.", mod: { controversy: 4, courtRisk: -2, groups: { middle: 1 } } } ] },
    { id: "oral", name: "Oral instructions", options: [
      { id: "record", label: "Oral orders from ministers must be recorded", desc: "Paper trail for every instruction.", default: true, mod: {} },
      { id: "none", label: "No such rule", desc: "Ministers' preference.", mod: { controversy: -3, groups: { govtemp: -1 } } } ] }
  ]
},

{
  id: "panchayat_devolution",
  name: "Uttar Pradesh Panchayat Raj (Devolution of Funds, Functions and Functionaries) Bill, 2027",
  short: "Panchayat Devolution",
  cat: "governance",
  icon: "🏡",
  controversy: 38,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 2.5,
  oneTime: 0,
  summary: "Transfers the 29 subjects in the Eleventh Schedule to UP's three tiers of panchayats with untied funds equal to a fixed share of state revenue, and places village-level staff under panchayat supervision. Pradhans welcome it; bureaucrats and some MLAs fear loss of control.",
  real: "Implements the 73rd Constitutional Amendment (1992) through the UP Panchayat Raj Act, 1947",
  axes: { federal: 0.5, welfare: 0.3, farmer: 0.3 },
  jati: {},
  groups: { farmers: 2, labour: 1, govtemp: -2 },
  regions: { bund: 1, purva: 1 },
  planks: ["panchayat_power"],
  champions: ["SP", "INC", "RLD"],
  opponents: [],
  tags: ["reform", "rural"],
  clauses: [
    { id: "share", name: "Share of state revenue", options: [
      { id: "5", label: "5% of state own revenue", desc: "Cautious.", mod: { cost: -0.8, groups: { farmers: -1 } } },
      { id: "7", label: "7.5% of state own revenue", desc: "Meaningful untied funds.", default: true, mod: {} },
      { id: "10", label: "10% of state own revenue", desc: "Kerala-style ambition.", mod: { controversy: 2, cost: 0.8, groups: { farmers: 1, labour: 1 } } } ] },
    { id: "staff", name: "Village staff", options: [
      { id: "line", label: "Line departments keep control", desc: "Funds without functionaries.", mod: { controversy: -6, groups: { govtemp: 2, farmers: -1 } } },
      { id: "supervise", label: "Panchayats supervise village staff", desc: "ASHAs, teachers, lekhpals answer locally.", default: true, mod: {} },
      { id: "hire", label: "Panchayats hire and fire contract staff", desc: "Full control; patronage fears.", mod: { controversy: 8, groups: { govtemp: -2 } } } ] },
    { id: "audit", name: "Audit", options: [
      { id: "none", label: "No new audit", desc: "Critics fear funds will leak.", mod: { controversy: 4 } },
      { id: "social", label: "Social audit by the gram sabha twice a year", desc: "Community oversight.", default: true, mod: {} },
      { id: "cag", label: "CAG-supervised audit", desc: "Professional oversight.", mod: { cost: 0.01 } } ] }
  ]
},

/* -------------------------- ELECTIONS & LOCAL BODIES ------------------------ */

{
  id: "two_child_local_polls",
  name: "Uttar Pradesh Panchayat Raj and Municipalities (Two-Child Norm for Candidates) (Amendment) Bill, 2027",
  short: "Two-Child Norm: Polls",
  cat: "electoral",
  icon: "👨‍👩‍👧",
  controversy: 74,
  money: false,
  courtRisk: 25,
  presidentRisk: 5,
  cost: 0,
  oneTime: 0,
  summary: "Disqualifies anyone with more than two children from contesting panchayat and municipal elections, as Haryana and other states have done and the Supreme Court upheld in Javed v. State of Haryana (2003). Critics say it hits Dalit, OBC, Muslim and women candidates hardest.",
  real: "Modelled on the two-child norm upheld in Javed v. State of Haryana (2003)",
  axes: { hindutva: 0.4, socialJustice: -0.4 },
  jati: { brahmin: 2, thakur: 1, vaishya: 2, yadav: -1, nishad: -1, rajbhar: -1, jatav: -2, other_sc: -2, pasmanda: -3, ashraf: -1 },
  groups: { middle: 2, labour: -2, homemakers: -1, farmers: -1 },
  regions: {},
  planks: ["population_control"],
  champions: ["BJP"],
  opponents: ["SP", "BSP", "INC", "AIMIM", "ASP", "SBSP"],
  tags: ["controversial", "electoral", "rural"],
  clauses: [
    { id: "cutoff", name: "Applies from", options: [
      { id: "2031", label: "From the 2031 local elections", desc: "Long notice period.", mod: { controversy: -10 } },
      { id: "oneyear", label: "Children born a year after enactment", desc: "Prospective.", default: true, mod: {} },
      { id: "now", label: "Immediately, including sitting members", desc: "Disqualifies many incumbents.", mod: { controversy: 14, courtRisk: 15 } } ] },
    { id: "posts", name: "Posts covered", options: [
      { id: "chairs", label: "Only pradhans, chairs and mayors", desc: "Narrower.", mod: { controversy: -6, jati: { pasmanda: 1, jatav: 1 } } },
      { id: "all", label: "All panchayat and municipal posts", desc: "Comprehensive.", default: true, mod: {} },
      { id: "coops", label: "Also cooperative society elections", desc: "Reaches farmers' bodies.", mod: { controversy: 6, groups: { farmers: -1 } } } ] },
    { id: "exemptions", name: "Exemptions", options: [
      { id: "none", label: "No exemptions", desc: "Strict.", mod: { controversy: 4, courtRisk: 5 } },
      { id: "twins", label: "Exemptions for twins and a disabled child", desc: "Humane carve-outs.", default: true, mod: {} },
      { id: "scst", label: "Also exempt SC/ST candidates", desc: "Softens the social-justice critique; equality challenge likely.", mod: { controversy: 4, courtRisk: 10, jati: { jatav: 2, other_sc: 2, brahmin: -1 } } } ] }
  ]
},

{
  id: "local_polls_education",
  name: "Uttar Pradesh Panchayat Raj (Minimum Educational Qualification for Candidates) (Amendment) Bill, 2027",
  short: "Education Bar for Polls",
  cat: "electoral",
  icon: "📘",
  controversy: 66,
  money: false,
  courtRisk: 25,
  presidentRisk: 5,
  cost: 0,
  oneTime: 0,
  summary: "Sets minimum schooling for panchayat candidates — for example Class 10 for general candidates and Class 8 for women and SC candidates — as upheld for Haryana in Rajbala (2015). Rajasthan introduced and then repealed a similar rule; critics say it shuts out older, poorer and women candidates.",
  real: "Modelled on the Haryana Panchayati Raj (Amendment) Act, 2015, upheld in Rajbala v. State of Haryana",
  axes: { socialJustice: -0.5, market: 0.1 },
  jati: { brahmin: 2, thakur: 1, vaishya: 2, nishad: -2, rajbhar: -1, jatav: -2, valmiki: -2, other_sc: -3, pasmanda: -2 },
  groups: { youth: 2, middle: 2, homemakers: -2, labour: -2, farmers: -1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "BSP", "ASP", "INC", "AIMIM", "NISHAD", "SBSP"],
  tags: ["controversial", "electoral", "rural"],
  clauses: [
    { id: "level", name: "Minimum level", options: [
      { id: "class8", label: "Class 8 for all candidates", desc: "Lower bar.", mod: { controversy: -10, jati: { other_sc: 1, jatav: 1 }, groups: { homemakers: 1 } } },
      { id: "haryana", label: "Class 10 general; Class 8 women and SC", desc: "Haryana model.", default: true, mod: {} },
      { id: "class12", label: "Class 12 for zila panchayat, Class 10 pradhan", desc: "Highest bar; excludes many.", mod: { controversy: 10, courtRisk: 8, jati: { other_sc: -1 }, groups: { homemakers: -1, youth: 1 } } } ] },
    { id: "posts", name: "Posts covered", options: [
      { id: "all", label: "All panchayat posts", desc: "Uniform rule.", default: true, mod: {} },
      { id: "upper", label: "Only zila and kshetra panchayat chiefs", desc: "Village posts stay open to all.", mod: { controversy: -8, jati: { other_sc: 1, pasmanda: 1 } } } ] },
    { id: "support", name: "Support", options: [
      { id: "none", label: "No transition support", desc: "Bar applies at once.", default: true, mod: {} },
      { id: "literacy", label: "Free adult-education drive before polls", desc: "Softens exclusion.", mod: { controversy: -4, cost: 0.1, groups: { homemakers: 1 } } } ] }
  ]
},

{
  id: "local_body_anti_defection",
  name: "Uttar Pradesh Local Authorities (Disqualification for Defection) Bill, 2027",
  short: "Local Body Anti-Defection",
  cat: "electoral",
  icon: "🔗",
  controversy: 38,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0,
  oneTime: 0,
  summary: "Extends anti-defection rules to zila panchayat, kshetra panchayat and municipal members elected on party symbols, to curb the horse-trading seen in indirect elections for zila panchayat chairpersons. Modelled on Maharashtra's 1986 law for local authorities.",
  real: "Modelled on the Maharashtra Local Authority Members' Disqualification Act, 1986",
  axes: { lawOrder: 0.1 },
  jati: {},
  groups: { middle: 2 },
  regions: {},
  planks: [],
  champions: ["SP", "INC", "BSP"],
  opponents: [],
  tags: ["reform", "electoral"],
  clauses: [
    { id: "scope", name: "Who is bound", options: [
      { id: "symbol", label: "Members elected on party symbols", desc: "Mirrors the Tenth Schedule.", default: true, mod: {} },
      { id: "independents", label: "Also independents who later join a party", desc: "Closes a loophole.", mod: { controversy: 4 } } ] },
    { id: "authority", name: "Who decides", options: [
      { id: "commissioner", label: "Divisional Commissioner", desc: "Executive authority.", mod: { controversy: 2 } },
      { id: "collector", label: "District Collector", desc: "As in Maharashtra.", default: true, mod: {} },
      { id: "sec", label: "State Election Commission", desc: "More neutral.", mod: { controversy: -2, courtRisk: -4 } } ] },
    { id: "chairs", name: "Chair elections", options: [
      { id: "secret", label: "Secret ballot retained", desc: "Status quo.", default: true, mod: {} },
      { id: "open", label: "Open ballot in indirect elections", desc: "Exposes cross-voting.", mod: { controversy: 6, courtRisk: 6 } },
      { id: "direct", label: "Direct election of zila panchayat chairs", desc: "Ends horse-trading; costlier polls.", mod: { controversy: 10, cost: 0.02, groups: { farmers: 1 } } } ] }
  ]
},

{
  id: "simultaneous_polls_resolution",
  name: "Resolution Supporting Simultaneous Elections (One Nation, One Election), 2027",
  short: "One Nation One Election",
  cat: "electoral",
  icon: "🗓️",
  controversy: 64,
  money: false,
  courtRisk: 5,
  presidentRisk: 0,
  cost: -0.05,
  oneTime: 0,
  summary: "Urges Parliament to pass the Constitution (129th Amendment) Bill, 2024 for synchronised Lok Sabha and Assembly polls, following the Kovind committee's 2024 report, and offers to align UP's urban and rural local polls. Opponents fear national issues will drown out state ones and Assembly terms will be cut short.",
  real: "Responds to the Kovind High-Level Committee report (2024) and the Constitution (129th Amendment) Bill, 2024",
  axes: { federal: -0.8 },
  jati: {},
  groups: { middle: 1, traders: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "RLD", "ADS"],
  opponents: ["SP", "INC", "BSP", "AIMIM", "ASP"],
  tags: ["controversial", "electoral", "centre-state"],
  clauses: [
    { id: "local", name: "Local bodies", options: [
      { id: "none", label: "Lok Sabha and Assembly only", desc: "Local polls unchanged.", mod: { controversy: -6 } },
      { id: "100days", label: "Align local polls within 100 days", desc: "Kovind committee model.", default: true, mod: {} },
      { id: "sameday", label: "All three tiers on the same day", desc: "Cheapest; heaviest logistics.", mod: { controversy: 6, cost: -0.03 } } ] },
    { id: "term", name: "Assembly term", options: [
      { id: "curtail", label: "Accept a curtailed Assembly term if needed", desc: "Full support for the Centre's timetable.", default: true, mod: {} },
      { id: "after2032", label: "Only after the current UP term ends", desc: "Protects the elected House's term.", mod: { controversy: -10, axes: { federal: 0.3 } } } ] },
    { id: "hung", name: "Hung House", options: [
      { id: "remainder", label: "Fresh poll only for the remainder of the term", desc: "As proposed.", default: true, mod: {} },
      { id: "constructive", label: "Constructive no-confidence: name a successor", desc: "German-style stability rule.", mod: { controversy: 4 } } ] }
  ]
},

{
  id: "local_body_obc_quota",
  name: "Uttar Pradesh Local Bodies (Dedicated Backward Classes Commission and Reservation) Bill, 2027",
  short: "OBC Quota in Local Bodies",
  cat: "electoral",
  icon: "🏘️",
  controversy: 66,
  money: false,
  courtRisk: 35,
  presidentRisk: 5,
  cost: 0.02,
  oneTime: 0,
  summary: "Creates a permanent dedicated commission to run the Supreme Court's 'triple test' before every panchayat and municipal election, after the Allahabad High Court in December 2022 ordered urban polls without OBC quota. Decides how much of the quota goes to Most Backward castes and how seats rotate.",
  real: "Responds to the Allahabad HC order of December 2022 and the triple test in Vikas Kishanrao Gawali (2021)",
  axes: { socialJustice: 0.6 },
  jati: { brahmin: -2, thakur: -2, vaishya: -1, yadav: 2, kurmi: 2, maurya: 2, lodh: 1, nishad: 2, rajbhar: 2, pal: 1, prajapati: 1, chauhan: 1, other_obc: 2 },
  groups: {},
  regions: {},
  planks: [],
  champions: ["SP", "SBSP", "ADS", "NISHAD"],
  opponents: [],
  tags: ["controversial", "caste", "electoral"],
  clauses: [
    { id: "quota", name: "OBC share", options: [
      { id: "flat", label: "Flat 27% everywhere", desc: "Simple; fails the triple test.", mod: { controversy: -4, courtRisk: 20 } },
      { id: "data", label: "Up to 27% based on commission data", desc: "Court-compliant.", default: true, mod: {} },
      { id: "pop", label: "In proportion to OBC population, 50% total cap", desc: "Higher shares in OBC-heavy districts.", mod: { controversy: 6, courtRisk: 5, jati: { yadav: 1, brahmin: -1 } } } ] },
    { id: "mbc", name: "Most Backward share", options: [
      { id: "none", label: "No sub-quota", desc: "Single OBC pool.", default: true, mod: {} },
      { id: "half", label: "Half of OBC seats for Most Backward castes", desc: "Breaks dominant-caste hold on pradhan posts.", mod: { controversy: 8, jati: { yadav: -2, kurmi: -1, nishad: 2, rajbhar: 2, chauhan: 1, prajapati: 1 } } } ] },
    { id: "rotation", name: "Seat rotation", options: [
      { id: "every", label: "Rotate every election", desc: "Frequent turnover.", mod: { controversy: 4 } },
      { id: "two", label: "Rotate every two elections", desc: "Balanced.", default: true, mod: {} },
      { id: "fixed", label: "Fixed for 15 years", desc: "Incumbents entrenched.", mod: { controversy: 6, courtRisk: 4 } } ] }
  ]
},

{
  id: "compulsory_voting_local",
  name: "Uttar Pradesh Local Authorities (Compulsory Voting) Bill, 2027",
  short: "Compulsory Voting",
  cat: "electoral",
  icon: "☑️",
  controversy: 60,
  money: false,
  courtRisk: 50,
  presidentRisk: 15,
  cost: 0.02,
  oneTime: 0,
  summary: "Makes voting compulsory in panchayat and municipal elections, with small penalties for failing to vote without a valid reason, as in Gujarat's law, which the Gujarat High Court stayed. Supporters cite low urban turnout; critics cite the freedom not to vote and the burden on migrant workers.",
  real: "Modelled on the Gujarat Local Authorities Laws (Amendment) Act, 2009 (notified 2015, stayed by the Gujarat HC)",
  axes: { lawOrder: 0.3 },
  jati: {},
  groups: { middle: -2, labour: -2, youth: -1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "AIMIM"],
  tags: ["controversial", "electoral", "civil-liberty"],
  clauses: [
    { id: "penalty", name: "Penalty", options: [
      { id: "incentive", label: "No penalty; incentives for voting", desc: "Nudge, not compulsion.", mod: { controversy: -15, courtRisk: -30, cost: 0.03, groups: { middle: 1 } } },
      { id: "fine", label: "₹100 fine, waivable on valid reason", desc: "Token penalty.", default: true, mod: {} },
      { id: "benefits", label: "Loss of ration and scheme benefits", desc: "Coercive; hits the poor.", mod: { controversy: 15, courtRisk: 15, groups: { labour: -2, homemakers: -1 } } } ] },
    { id: "exemptions", name: "Exemptions", options: [
      { id: "broad", label: "Exempt migrants, the sick and those over 75", desc: "Reasonable carve-outs.", default: true, mod: {} },
      { id: "narrow", label: "Narrow medical exemptions only", desc: "Migrant workers penalised.", mod: { controversy: 6, groups: { labour: -2 } } } ] },
    { id: "nota", name: "NOTA", options: [
      { id: "nota", label: "NOTA option on every ballot", desc: "Allows a protest vote.", default: true, mod: {} },
      { id: "repoll", label: "NOTA plus a re-poll if NOTA wins", desc: "Gives NOTA teeth.", mod: { controversy: 4, cost: 0.02, groups: { youth: 1 } } } ] }
  ]
},

{
  id: "right_to_recall_local",
  name: "Uttar Pradesh Municipalities and Panchayats (Right to Recall) Bill, 2027",
  short: "Right to Recall",
  cat: "electoral",
  icon: "↩️",
  controversy: 45,
  money: false,
  courtRisk: 15,
  presidentRisk: 5,
  cost: 0.03,
  oneTime: 0,
  summary: "Lets voters recall mayors, municipal chairpersons and gram pradhans midway through their term by petition and recall vote, as Madhya Pradesh and Chhattisgarh allow for municipal chairs. Supporters cite accountability; critics warn of instability and misuse by losing factions.",
  real: "Modelled on recall provisions in the Madhya Pradesh and Chhattisgarh municipal laws",
  axes: { lawOrder: -0.1 },
  jati: {},
  groups: { middle: 2, youth: 2 },
  regions: {},
  planks: [],
  champions: ["INC", "ASP"],
  opponents: [],
  tags: ["reform", "electoral"],
  clauses: [
    { id: "threshold", name: "Petition threshold", options: [
      { id: "quarter", label: "One-fourth of voters", desc: "Easy to trigger.", mod: { controversy: 6 } },
      { id: "third", label: "One-third of voters", desc: "Balanced.", default: true, mod: {} },
      { id: "half", label: "Half of voters", desc: "Rarely triggered.", mod: { controversy: -6 } } ] },
    { id: "window", name: "Recall window", options: [
      { id: "1y", label: "Any time after the first year", desc: "Frequent churn possible.", mod: { controversy: 6 } },
      { id: "2y", label: "After two years of the term", desc: "Time to perform first.", default: true, mod: {} },
      { id: "once", label: "Only once per term, after 2.5 years", desc: "Most stable.", mod: { controversy: -4 } } ] },
    { id: "posts", name: "Posts covered", options: [
      { id: "pradhan", label: "Gram pradhans only", desc: "Rural focus.", mod: { groups: { middle: -1, farmers: 1 } } },
      { id: "chairs", label: "Mayors, chairpersons and pradhans", desc: "Executive heads only.", default: true, mod: {} },
      { id: "wards", label: "Also ward councillors", desc: "Widest scope.", mod: { controversy: 4, cost: 0.02 } } ] }
  ]
},

{
  id: "municipal_voting_mode",
  name: "Uttar Pradesh Municipal Elections (Mode of Voting and Paper Audit) Bill, 2027",
  short: "EVM vs Ballot (Local)",
  cat: "electoral",
  icon: "🗳️",
  controversy: 55,
  money: false,
  courtRisk: 15,
  presidentRisk: 5,
  cost: 0.05,
  oneTime: 0,
  summary: "Decides how urban local body elections are conducted by the State Election Commission — which uses EVMs for municipal polls while UP panchayat polls still use paper ballots — including a return to ballots or a paper-slip audit. The Supreme Court in 2024 rejected a return to paper ballots for national polls.",
  real: "Fictional proposal; references ADR v. Election Commission of India (Supreme Court, April 2024)",
  axes: {},
  jati: {},
  groups: {},
  regions: {},
  planks: [],
  champions: ["SP"],
  opponents: ["BJP"],
  tags: ["electoral"],
  clauses: [
    { id: "mode", name: "Mode of voting", options: [
      { id: "evm", label: "EVMs without a paper trail (status quo)", desc: "Fast counting.", mod: { controversy: -5, cost: -0.05 } },
      { id: "vvpat", label: "EVMs with VVPAT-style paper slips", desc: "Adds a verifiable trail.", default: true, mod: {} },
      { id: "ballot", label: "Return to paper ballots", desc: "Opposition demand; slower counting.", mod: { controversy: 10, cost: 0.03 } } ] },
    { id: "audit", name: "Paper audit", options: [
      { id: "none", label: "No mandatory audit", desc: "Trust the machines.", mod: { controversy: 6 } },
      { id: "5pc", label: "Count 5% of paper slips at random", desc: "Statistical check.", default: true, mod: {} },
      { id: "100pc", label: "Count 100% of paper slips", desc: "Maximum assurance; slow results.", mod: { controversy: 4, cost: 0.03 } } ] },
    { id: "strongroom", name: "Strong rooms", options: [
      { id: "agents", label: "Party agents at strong rooms round the clock", desc: "Traditional vigilance.", default: true, mod: {} },
      { id: "cctv", label: "CCTV livestream of strong rooms", desc: "Transparency for all parties.", mod: { controversy: -2, cost: 0.01 } } ] }
  ]
},

{
  id: "women_half_local_bodies",
  name: "Uttar Pradesh Panchayat Raj and Municipalities (Fifty Per Cent Reservation for Women) Bill, 2027",
  short: "50% Women in Local Bodies",
  cat: "electoral",
  icon: "👩",
  controversy: 34,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.01,
  oneTime: 0,
  summary: "Raises reservation for women in panchayats and urban local bodies from one-third to one-half, as Bihar, Madhya Pradesh, Rajasthan and many other states have done, and adds measures against proxy rule by male relatives. Complements the Nari Shakti Vandan Adhiniyam, 2023 for legislatures.",
  real: "Amends the UP Panchayat Raj Act, 1947 and UP Municipalities Act, 1916; complements the Constitution (106th Amendment) Act, 2023",
  axes: { socialJustice: 0.3 },
  jati: {},
  groups: { homemakers: 4, youth: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "INC", "SP"],
  opponents: [],
  tags: ["gender", "electoral", "reform"],
  clauses: [
    { id: "share", name: "Share of seats", options: [
      { id: "40", label: "40% of seats and chairs", desc: "Incremental.", mod: { controversy: -3, groups: { homemakers: -2 } } },
      { id: "50", label: "50% of seats and chairs", desc: "Parity.", default: true, mod: {} } ] },
    { id: "proxy", name: "Proxy rule", options: [
      { id: "none", label: "No provision", desc: "Easy to pass.", mod: { controversy: -4, groups: { homemakers: -1 } } },
      { id: "ban", label: "Relatives barred from official meetings", desc: "Targets proxy representation.", default: true, mod: {} },
      { id: "disqualify", label: "Fines and disqualification for proxy rule", desc: "Strictest; rural families resist.", mod: { controversy: 6, groups: { homemakers: 1 } } } ] },
    { id: "support", name: "Support for women members", options: [
      { id: "training", label: "Training academy for women representatives", desc: "Capacity building.", default: true, mod: {} },
      { id: "honorarium", label: "Training plus higher monthly honorarium", desc: "Costs more.", mod: { cost: 0.1, groups: { homemakers: 1 } } } ] },
    { id: "subquota", name: "Sub-quota", options: [
      { id: "rotate", label: "Women's seats rotate within SC/OBC/general", desc: "Existing method.", default: true, mod: {} },
      { id: "obc", label: "Separate sub-quota for OBC women", desc: "A long-pending OBC demand.", mod: { controversy: 4, jati: { yadav: 1, maurya: 1, other_obc: 1 } } } ] }
  ]
},

/* ---------------------------- CULTURE & HERITAGE ---------------------------- */

{
  id: "rename_places",
  name: "Uttar Pradesh Renaming of Districts, Cities and Places (Restoration of Historic Names) Bill, 2027",
  short: "Renaming Districts",
  cat: "culture",
  icon: "✏️",
  controversy: 72,
  money: false,
  courtRisk: 15,
  presidentRisk: 10,
  cost: 0.05,
  oneTime: 0.3,
  summary: "Creates a commission and procedure to rename districts, cities, railway stations and roads after what it terms historic names, following the 2018 renaming of Allahabad as Prayagraj and Faizabad as Ayodhya, with local proposals pending for Aligarh, Firozabad and others. Critics cite cost, confusion and the erasure of composite heritage.",
  real: "Follows the 2018 renaming of Allahabad (Prayagraj) and Faizabad (Ayodhya); renaming cities needs the Centre's no-objection",
  axes: { hindutva: 0.9 },
  jati: { brahmin: 3, thakur: 3, vaishya: 2, pasmanda: -3, ashraf: -4, others: -1 },
  groups: { traders: -1 },
  regions: { west: 1 },
  planks: ["rename_places"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "BSP"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "scope", name: "Scope", options: [
      { id: "minor", label: "Roads, stations and localities only", desc: "Lower cost and temperature.", mod: { controversy: -15, oneTime: -0.2, jati: { ashraf: 1, pasmanda: 1 } } },
      { id: "commission", label: "Districts and cities on commission advice", desc: "Case-by-case.", default: true, mod: {} },
      { id: "schedule", label: "Named list: Aligarh, Firozabad and others", desc: "Decisive; protests in the named cities.", mod: { controversy: 12, oneTime: 0.3, jati: { brahmin: 1, ashraf: -1, pasmanda: -1 } } } ] },
    { id: "consultation", name: "Consultation", options: [
      { id: "gazette", label: "Gazette notice inviting objections", desc: "Minimal process.", default: true, mod: {} },
      { id: "local", label: "District panchayat or corporation resolution needed", desc: "Local consent.", mod: { controversy: -4, courtRisk: -2 } },
      { id: "experts", label: "A historians' panel must concur", desc: "Evidence-based; slower.", mod: { controversy: -6, jati: { brahmin: -1 } } } ] },
    { id: "names", name: "New names honour", options: [
      { id: "historic", label: "Ancient and pre-medieval names", desc: "Core of the proposal.", default: true, mod: {} },
      { id: "icons", label: "Also icons like Suheldev, Nishadraj, Ambedkar", desc: "Broadens the coalition.", mod: { controversy: -2, jati: { rajbhar: 2, nishad: 2, jatav: 1 } } } ] }
  ]
},

{
  id: "ayodhya_heritage_zone",
  name: "Ayodhya Dham Heritage Zone and Pilgrim Development Authority Bill, 2027",
  short: "Ayodhya Heritage Zone",
  cat: "culture",
  icon: "🏹",
  controversy: 48,
  money: false,
  courtRisk: 15,
  presidentRisk: 5,
  cost: 0.4,
  oneTime: 2,
  summary: "Declares a heritage zone around the Ram temple in Ayodhya, consecrated in January 2024, with a special authority for building controls, pilgrim facilities, the Saryu riverfront and compensation for displaced shopkeepers. Local traders complained about demolitions and compensation during the 2023–24 road widening.",
  real: "Fictional proposal; builds on the Ayodhya Development Authority and the Ram Path widening (2023–24)",
  axes: { hindutva: 0.7, market: 0.3 },
  jati: { brahmin: 3, thakur: 2, vaishya: 2, pasmanda: -1, ashraf: -1 },
  groups: { traders: 1 },
  regions: { awadh: 2 },
  planks: ["temple_corridors", "tourism_heritage"],
  champions: ["BJP"],
  opponents: ["SP"],
  tags: ["flagship", "urban"],
  clauses: [
    { id: "radius", name: "Zone size", options: [
      { id: "1km", label: "1 km core zone only", desc: "Limited disruption.", mod: { controversy: -6, oneTime: -0.8 } },
      { id: "2km", label: "2 km heritage zone", desc: "Balanced.", default: true, mod: {} },
      { id: "5km", label: "5 km with strict building controls", desc: "Grand vision; locals lose building rights.", mod: { controversy: 8, oneTime: 1, groups: { traders: -2 }, regions: { awadh: -1 } } } ] },
    { id: "displacement", name: "Displaced residents", options: [
      { id: "circle", label: "Circle-rate compensation only", desc: "Cheap; angry shopkeepers.", mod: { controversy: 10, oneTime: -0.5, groups: { traders: -2 } } },
      { id: "market", label: "Market-rate compensation plus a new shop", desc: "Fair deal.", default: true, mod: {} },
      { id: "4x", label: "4x circle rate plus full rehabilitation", desc: "Generous.", mod: { controversy: -4, oneTime: 0.6, groups: { traders: 1 } } } ] },
    { id: "sales", name: "Liquor and meat", options: [
      { id: "zone", label: "No liquor or meat sales within the zone", desc: "Pilgrim-zone norms.", default: true, mod: {} },
      { id: "500m", label: "Restriction only within 500 m of the temple", desc: "Narrower.", mod: { controversy: -4, jati: { pasmanda: 1 }, groups: { traders: 1 } } },
      { id: "none", label: "No restrictions", desc: "Saints' bodies object.", mod: { controversy: -2, axes: { hindutva: -0.2 }, jati: { brahmin: -1 } } } ] }
  ]
},

{
  id: "kashi_braj_heritage_zones",
  name: "Kashi and Braj (Mathura–Vrindavan) Heritage Zones Development Bill, 2027",
  short: "Kashi–Mathura Zones",
  cat: "culture",
  icon: "🛕",
  controversy: 76,
  money: false,
  courtRisk: 50,
  presidentRisk: 15,
  cost: 0.4,
  oneTime: 3,
  summary: "Extends the Kashi Vishwanath Dham model to Mathura–Vrindavan through corridor projects, land acquisition around crowded shrines such as the Banke Bihari temple, and a heritage authority for both cities. Because disputes over the Gyanvapi and Shahi Idgah sites are before the courts, critics fear the zones could prejudice those cases.",
  real: "Builds on the Kashi Vishwanath Dham (2021) and the UP Braj Teerth Vikas Parishad Act, 2015; the Gyanvapi and Mathura suits remain sub judice",
  axes: { hindutva: 0.9, market: 0.2 },
  jati: { brahmin: 3, thakur: 2, vaishya: 3, pasmanda: -3, ashraf: -3, others: -1 },
  groups: {},
  regions: { purva: 1, west: 1 },
  planks: ["temple_corridors", "tourism_heritage"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "BSP"],
  tags: ["controversial", "communal", "flagship"],
  clauses: [
    { id: "disputed", name: "Disputed sites", options: [
      { id: "buffer", label: "Excluded, with a 300 m status-quo buffer", desc: "Reassures both communities.", mod: { controversy: -8, courtRisk: -10, jati: { pasmanda: 1, ashraf: 1, brahmin: -1 } } },
      { id: "excluded", label: "Excluded until the courts decide", desc: "Respects pending litigation.", default: true, mod: {} },
      { id: "included", label: "Included in the zone master plan", desc: "Seen as pre-empting the courts.", mod: { controversy: 18, courtRisk: 25, presidentRisk: 5, jati: { brahmin: 1, pasmanda: -2, ashraf: -2 } } } ] },
    { id: "land", name: "Land acquisition", options: [
      { id: "public", label: "Public land only, no private acquisition", desc: "Smaller corridors.", mod: { controversy: -8, oneTime: -1.5 } },
      { id: "negotiated", label: "Negotiated purchase at twice market rate", desc: "Kashi model.", default: true, mod: {} },
      { id: "compulsory", label: "Compulsory acquisition", desc: "Faster; sevayat families and shopkeepers resist.", mod: { controversy: 10, courtRisk: 10, oneTime: -0.5, jati: { brahmin: -1 }, groups: { traders: -2 } } } ] },
    { id: "authority", name: "Authority", options: [
      { id: "joint", label: "Joint authority chaired by the Chief Minister", desc: "Central control.", default: true, mod: {} },
      { id: "local", label: "Separate trusts with seats for local priests", desc: "Sevayats placated.", mod: { controversy: -2, jati: { brahmin: 2 } } } ] }
  ]
},

{
  id: "lok_nayak_memorials",
  name: "Uttar Pradesh Samaj Sudharak and Lok Nayak Memorials Bill, 2027",
  short: "Community Icons Memorials",
  cat: "culture",
  icon: "🗿",
  controversy: 46,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.15,
  oneTime: 1.5,
  summary: "Funds memorials, museums and annual state functions for social reformers and community icons such as Maharaja Suheldev, Nishadraj Guha, Sant Ravidas, Dr B.R. Ambedkar, Kanshi Ram and Ram Manohar Lohia. Recalls the memorial parks built in Lucknow and Noida in 2007–12, which drew criticism over cost.",
  real: "Fictional proposal; recalls the Lucknow and Noida memorial parks (2007–12) and the Suheldev memorial at Bahraich (2021)",
  axes: { socialJustice: 0.5 },
  jati: { yadav: 1, kurmi: 1, maurya: 1, nishad: 3, rajbhar: 3, pal: 1, jatav: 2, pasi: 2 },
  groups: { middle: -2, youth: -1 },
  regions: {},
  planks: [],
  champions: ["SBSP", "NISHAD", "BSP"],
  opponents: [],
  tags: ["caste", "populist"],
  clauses: [
    { id: "icons", name: "Which icons", options: [
      { id: "balanced", label: "Balanced list across OBC, Dalit and upper castes", desc: "Something for everyone.", default: true, mod: {} },
      { id: "bahujan", label: "Dalit-Bahujan icons only", desc: "Ambedkarite focus; upper castes feel left out.", mod: { controversy: 6, jati: { jatav: 2, pasi: 1, brahmin: -2, thakur: -2 } } },
      { id: "savarna", label: "Also Maharana Pratap and Parshuram memorials", desc: "Woos Thakur and Brahmin voters.", mod: { controversy: 2, jati: { thakur: 2, brahmin: 2, jatav: -1 } } } ] },
    { id: "scale", name: "Budget", options: [
      { id: "500", label: "₹500 crore, district-level memorials", desc: "Modest.", mod: { oneTime: -1, jati: { rajbhar: -1, nishad: -1 } } },
      { id: "1500", label: "₹1,500 crore over five years", desc: "Mid-size programme.", default: true, mod: {} },
      { id: "5000", label: "₹5,000 crore grand memorial parks", desc: "Monumental; critics cite 2007–12.", mod: { controversy: 10, oneTime: 3.5, groups: { middle: -2 } } } ] },
    { id: "holidays", name: "Public holidays", options: [
      { id: "none", label: "No new holidays", desc: "Avoids holiday inflation.", default: true, mod: {} },
      { id: "jayanti", label: "Holidays for each icon's jayanti", desc: "Popular with communities; traders object.", mod: { controversy: 4, jati: { rajbhar: 1, nishad: 1 }, groups: { govtemp: 2, traders: -1 } } } ] }
  ]
},

{
  id: "heritage_tourism_circuits",
  name: "Uttar Pradesh Heritage and Spiritual Tourism Circuits Bill, 2027",
  short: "Tourism Circuits",
  cat: "culture",
  icon: "🧭",
  controversy: 15,
  money: false,
  courtRisk: 0,
  presidentRisk: 0,
  cost: 0.3,
  oneTime: 1.5,
  summary: "Creates a tourism authority to develop Ramayana, Krishna, Buddhist, Sufi and Bundelkhand fort circuits with homestays, trained guides and air links, building on the UP Tourism Policy, 2022. Aims to turn pilgrim footfall into local jobs.",
  real: "Builds on the UP Tourism Policy, 2022",
  axes: { market: 0.4, hindutva: 0.2 },
  jati: {},
  groups: { traders: 3, youth: 2 },
  regions: { bund: 1, purva: 1, awadh: 1 },
  planks: ["tourism_heritage"],
  champions: ["BJP", "SP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "circuits", name: "Circuits", options: [
      { id: "all", label: "Ramayana, Krishna, Buddhist, Sufi and forts", desc: "Composite heritage.", default: true, mod: {} },
      { id: "pilgrim", label: "Hindu pilgrimage circuits only", desc: "Focused branding; others feel excluded.", mod: { controversy: 10, axes: { hindutva: 0.3 }, jati: { brahmin: 1, pasmanda: -1, ashraf: -1, others: -1 } } },
      { id: "buddhist", label: "Priority to Buddhist and Sufi heritage", desc: "Kushinagar, Sarnath, Dewa Sharif.", mod: { controversy: 6, axes: { hindutva: -0.3 }, jati: { jatav: 1, pasmanda: 1, ashraf: 1, brahmin: -1 } } } ] },
    { id: "stays", name: "Accommodation", options: [
      { id: "none", label: "No subsidy", desc: "Market-led.", mod: { cost: -0.15, groups: { traders: -1 } } },
      { id: "homestay", label: "₹2 lakh homestay subsidy per unit", desc: "Spreads income to families.", default: true, mod: {} },
      { id: "hotels", label: "Tax holiday for new hotels", desc: "Big-ticket investment.", mod: { cost: -0.1, oneTime: 0.2, axes: { market: 0.2 }, groups: { traders: 1 } } } ] },
    { id: "local", name: "Local hiring", options: [
      { id: "none", label: "No hiring mandate", desc: "Investor-friendly.", default: true, mod: {} },
      { id: "70", label: "70% local hiring in new projects", desc: "Jobs for local youth.", mod: { controversy: 3, groups: { youth: 1, traders: -1 } } } ] }
  ]
},

{
  id: "regional_languages",
  name: "Uttar Pradesh Regional Languages (Bhojpuri, Awadhi, Braj and Bundeli) Promotion Bill, 2027",
  short: "Bhojpuri–Awadhi Promotion",
  cat: "culture",
  icon: "🗣️",
  controversy: 20,
  money: false,
  courtRisk: 0,
  presidentRisk: 0,
  cost: 0.08,
  oneTime: 0.1,
  summary: "Sets up state academies and optional school subjects for Bhojpuri, Awadhi, Braj and Bundeli, and urges inclusion of Bhojpuri in the Eighth Schedule. Some Hindi scholars worry about fragmenting Hindi; regional groups call it overdue.",
  real: "Fictional proposal; Bhojpuri's inclusion in the Eighth Schedule is a long-pending demand",
  axes: { federal: 0.3 },
  jati: {},
  groups: { youth: 1 },
  regions: { purva: 2, awadh: 1, bund: 1 },
  planks: [],
  champions: ["SBSP", "SP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "languages", name: "Languages", options: [
      { id: "all", label: "All four regional languages", desc: "Every region gains.", default: true, mod: {} },
      { id: "bhojpuri", label: "Bhojpuri only", desc: "Purvanchal focus.", mod: { regions: { purva: 1, awadh: -1, bund: -1 } } } ] },
    { id: "school", name: "Role in schools", options: [
      { id: "academies", label: "Academies only, no school role", desc: "Cheapest.", mod: { cost: -0.04, groups: { youth: -1 } } },
      { id: "optional", label: "Optional subject from Class 6", desc: "Light-touch.", default: true, mod: {} },
      { id: "medium", label: "Medium of instruction up to Class 5", desc: "Mother-tongue education; parents divided.", mod: { controversy: 8, cost: 0.05, groups: { middle: -1 } } } ] },
    { id: "schedule", name: "Eighth Schedule", options: [
      { id: "none", label: "No resolution", desc: "Avoids a Centre fight.", mod: { regions: { purva: -1 } } },
      { id: "bhojpuri", label: "Resolution for Bhojpuri", desc: "Long-standing demand.", default: true, mod: {} },
      { id: "four", label: "Resolution for all four languages", desc: "Hindi scholars object.", mod: { controversy: 4 } } ] }
  ]
},

{
  id: "mass_gathering_safety",
  name: "Uttar Pradesh Melas, Satsangs and Mass Gatherings (Crowd Safety) Bill, 2027",
  short: "Crowd Safety at Melas",
  cat: "culture",
  icon: "🎪",
  controversy: 28,
  money: false,
  courtRisk: 5,
  presidentRisk: 0,
  cost: 0.1,
  oneTime: 0,
  summary: "Requires permits, crowd-capacity plans, exits and medical cover for religious congregations and fairs above a set size, with organisers liable for lapses, after the Hathras satsang stampede of July 2024 and the Maha Kumbh crowd crush of January 2025. Extends the Prayagraj Mela Authority model to other major melas.",
  real: "Fictional proposal; follows the Hathras stampede (2024) and builds on the Prayagraj Mela Pradhikaran Act, 2017",
  axes: { lawOrder: 0.3 },
  jati: {},
  groups: { homemakers: 1, middle: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "SP", "INC"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "threshold", name: "Permit needed above", options: [
      { id: "1000", label: "1,000 attendees", desc: "Small satsangs and urs gatherings covered too.", mod: { controversy: 8, cost: 0.03 } },
      { id: "5000", label: "5,000 attendees", desc: "Covers large events.", default: true, mod: {} },
      { id: "20000", label: "20,000 attendees", desc: "Only the biggest melas.", mod: { controversy: -4, cost: -0.03 } } ] },
    { id: "liability", name: "Organiser liability", options: [
      { id: "state", label: "State bears liability for state-run melas", desc: "Government accepts responsibility.", mod: { cost: 0.02 } },
      { id: "civil", label: "Civil liability plus security deposit", desc: "Balanced.", default: true, mod: {} },
      { id: "criminal", label: "Criminal liability for organisers and preachers", desc: "Strong deterrent; religious bodies object.", mod: { controversy: 8, axes: { lawOrder: 0.1 } } } ] },
    { id: "tech", name: "Crowd technology", options: [
      { id: "basic", label: "Barricades and manual counts", desc: "Cheap.", mod: { controversy: 2, cost: -0.05 } },
      { id: "ai", label: "AI cameras and crowd counters at big melas", desc: "Kumbh-style monitoring.", default: true, mod: {} } ] }
  ]
},

/* --------------------------- FEDERAL & STATEHOOD --------------------------- */

{
  id: "up_reorganisation_resolution",
  name: "Resolution for the Reorganisation of Uttar Pradesh into Smaller States, 2027",
  short: "Split UP into States",
  cat: "federal",
  icon: "✂️",
  controversy: 80,
  money: false,
  courtRisk: 5,
  presidentRisk: 0,
  cost: 0,
  oneTime: 0,
  summary: "Asks the Union government to reorganise UP under Article 3, as the Assembly first resolved in November 2011 when it proposed Purvanchal, Bundelkhand, Awadh Pradesh and Paschim Pradesh. Supporters cite UP's size and uneven development; opponents cite cultural unity and UP's national political weight.",
  real: "Revives the UP Assembly resolution of 21 November 2011",
  axes: { federal: 0.9 },
  jati: { brahmin: -1, yadav: -2, jat: 3, gujjar: 2, lodh: 1, rajbhar: 1 },
  groups: {},
  regions: { west: 2, bund: 2, purva: 1, awadh: -2 },
  planks: ["new_states"],
  champions: ["RLD", "BSP"],
  opponents: ["SP", "BJP", "INC"],
  tags: ["controversial", "federal", "centre-state"],
  clauses: [
    { id: "map", name: "New states", options: [
      { id: "four", label: "Four states (2011 plan)", desc: "Paschim, Awadh, Bundelkhand, Purvanchal.", default: true, mod: {} },
      { id: "harit", label: "Harit Pradesh (Western UP) only", desc: "RLD's core demand.", mod: { controversy: -6, jati: { jat: 1, gujjar: 1 }, regions: { west: 1, bund: -2, purva: -1 } } },
      { id: "bund", label: "Bundelkhand only, with MP's districts", desc: "Needs MP's agreement.", mod: { controversy: -10, jati: { jat: -2 }, regions: { bund: 1, west: -2, purva: -1 } } } ] },
    { id: "capital", name: "Lucknow", options: [
      { id: "awadh", label: "Lucknow stays capital of Awadh state", desc: "Clean split.", default: true, mod: {} },
      { id: "shared", label: "Lucknow as shared capital for 10 years", desc: "Smoother transition.", mod: { controversy: -4, regions: { awadh: 1 } } } ] },
    { id: "assets", name: "Debt and assets", options: [
      { id: "population", label: "Share debt by population", desc: "Standard formula.", default: true, mod: {} },
      { id: "revenue", label: "Share debt by revenue generated", desc: "Favours poorer regions; West objects.", mod: { controversy: 4, regions: { west: -1, purva: 1, bund: 1 } } } ] }
  ]
},

{
  id: "legislative_council_abolition",
  name: "Resolution for the Abolition of the Uttar Pradesh Legislative Council under Article 169, 2027",
  short: "Abolish Vidhan Parishad",
  cat: "federal",
  icon: "🏛️",
  controversy: 78,
  money: false,
  courtRisk: 10,
  presidentRisk: 0,
  cost: -0.08,
  oneTime: 0,
  summary: "Moves a resolution under Article 169, which needs a majority of the House and two-thirds of members present and voting, asking Parliament to abolish the 100-member Vidhan Parishad. Supporters say it delays bills and accommodates defeated leaders; critics say it gives teachers, graduates and experts a voice.",
  real: "Article 169 procedure; Andhra Pradesh passed a similar resolution in 2020 and withdrew it in 2021",
  axes: { federal: 0.1 },
  jati: {},
  groups: { middle: -1, govtemp: -1 },
  regions: {},
  planks: [],
  champions: [],
  opponents: ["SP", "BSP", "INC"],
  tags: ["controversial", "federal"],
  clauses: [
    { id: "timing", name: "Effective from", options: [
      { id: "now", label: "As soon as Parliament legislates", desc: "Sitting MLCs lose seats.", default: true, mod: {} },
      { id: "terms", label: "After current members' terms end", desc: "Softer landing for MLCs.", mod: { controversy: -10, groups: { govtemp: 1 } } } ] },
    { id: "teachers", name: "Teachers' and graduates' voice", options: [
      { id: "none", label: "No replacement", desc: "Clean abolition.", default: true, mod: {} },
      { id: "advisory", label: "Nominated advisory council instead", desc: "Keeps a forum for teachers and graduates.", mod: { controversy: -8, cost: 0.02, groups: { govtemp: 2, middle: 1 } } } ] },
    { id: "committees", name: "Assembly reform", options: [
      { id: "standalone", label: "Standalone resolution", desc: "Abolition only.", default: true, mod: {} },
      { id: "committees", label: "Pair with stronger Assembly committees", desc: "Answers the 'second look' argument.", mod: { controversy: -5, cost: 0.01, groups: { middle: 1 } } } ] }
  ]
},

{
  id: "governor_assent_resolution",
  name: "Resolution on Timelines for Gubernatorial Assent and the Office of Governor, 2027",
  short: "Governor Assent Timelines",
  cat: "federal",
  icon: "📜",
  controversy: 66,
  money: false,
  courtRisk: 5,
  presidentRisk: 10,
  cost: 0,
  oneTime: 0,
  summary: "Urges Parliament to amend Articles 200 and 201 to set time limits for the Governor to act on bills passed by the Assembly and to require consultation with the state before a Governor is appointed, after the Supreme Court's 2025 rulings on delayed assent. Opposition-ruled states have pressed for this; a double-engine government rarely would.",
  real: "Draws on State of Tamil Nadu v. Governor of Tamil Nadu (2025) and the Sarkaria (1988) and Punchhi (2010) Commissions",
  axes: { federal: 1 },
  jati: {},
  groups: {},
  regions: {},
  planks: [],
  champions: ["SP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "federal", "centre-state"],
  clauses: [
    { id: "timeline", name: "Assent timeline", options: [
      { id: "advisory", label: "Advisory timeline only", desc: "Symbolic.", mod: { controversy: -10 } },
      { id: "3m", label: "3 months to assent, return or reserve", desc: "Echoes the 2025 Tamil Nadu ruling.", default: true, mod: {} },
      { id: "1m", label: "1 month", desc: "Strictest.", mod: { controversy: 6 } } ] },
    { id: "appointment", name: "Appointment", options: [
      { id: "nochange", label: "No change to appointment", desc: "Focus only on assent.", mod: { controversy: -8 } },
      { id: "consult", label: "Appointment after consulting the CM", desc: "Sarkaria recommendation.", default: true, mod: {} },
      { id: "panel", label: "Governor chosen from an Assembly panel", desc: "Radical federalism.", mod: { controversy: 10, axes: { federal: 0.2 } } } ] },
    { id: "removal", name: "Removal", options: [
      { id: "nochange", label: "No change", desc: "At the President's pleasure.", default: true, mod: {} },
      { id: "impeach", label: "Assembly-initiated removal process", desc: "Punchhi Commission idea.", mod: { controversy: 8 } } ] }
  ]
},

{
  id: "neet_exemption",
  name: "Uttar Pradesh Admission to Undergraduate Medical Courses (Exemption from NEET) Bill, 2027",
  short: "NEET Exemption",
  cat: "federal",
  icon: "🩺",
  controversy: 62,
  money: false,
  courtRisk: 55,
  presidentRisk: 70,
  cost: 0.03,
  oneTime: 0,
  summary: "Seeks exemption from NEET-UG for state-quota medical seats, replacing it with a state entrance test or Class 12 marks, like Tamil Nadu's 2021 Bill, citing the 2024 NEET paper-leak controversy and coaching costs. The Bill needs the President's assent, which was declined for Tamil Nadu's.",
  real: "Modelled on the Tamil Nadu Admission to Undergraduate Medical Degree Courses Bill, 2021 (assent withheld)",
  axes: { federal: 0.8, socialJustice: 0.3 },
  jati: {},
  groups: { youth: 2, middle: -1 },
  regions: {},
  planks: [],
  champions: ["SP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "centre-state", "youth"],
  clauses: [
    { id: "basis", name: "Admission basis", options: [
      { id: "reform", label: "Keep NEET; reform state counselling", desc: "No Centre clash; activists unhappy.", mod: { controversy: -20, courtRisk: -50, presidentRisk: -65, axes: { federal: -0.6 }, groups: { youth: -1 } } },
      { id: "state", label: "State entrance test", desc: "UP-run exam.", default: true, mod: {} },
      { id: "class12", label: "Class 12 board marks", desc: "Tamil Nadu model; urban coaching students lose edge.", mod: { controversy: 6, groups: { youth: 1, middle: -2 } } } ] },
    { id: "rural", name: "Government-school students", options: [
      { id: "none", label: "No special quota", desc: "Simple.", default: true, mod: {} },
      { id: "7pc", label: "7.5% horizontal quota for govt-school students", desc: "Tamil Nadu precedent.", mod: { controversy: 4, courtRisk: 5, groups: { youth: 1, farmers: 1 } } } ] },
    { id: "coverage", name: "Seats covered", options: [
      { id: "state", label: "State-quota seats only", desc: "Narrower.", default: true, mod: {} },
      { id: "private", label: "Also private-college seats", desc: "Private colleges litigate.", mod: { controversy: 6, courtRisk: 10, groups: { traders: -1 } } } ] }
  ]
},

{
  id: "cbi_consent_withdrawal",
  name: "Uttar Pradesh (Regulation of General Consent to Central Investigating Agencies) Bill, 2027",
  short: "CBI Consent Withdrawal",
  cat: "federal",
  icon: "🚫",
  controversy: 70,
  money: false,
  courtRisk: 20,
  presidentRisk: 20,
  cost: 0,
  oneTime: 0,
  summary: "Withdraws the general consent that lets the CBI register cases in UP without case-by-case state permission under Section 6 of the Delhi Special Police Establishment Act, 1946, as West Bengal, Punjab, Karnataka and other states have done. Supporters cite misuse of central agencies; critics say it shields the corrupt.",
  real: "Fictional for UP; uses Section 6 of the Delhi Special Police Establishment Act, 1946",
  axes: { federal: 0.9, lawOrder: -0.2 },
  jati: {},
  groups: { middle: -1 },
  regions: {},
  planks: [],
  champions: ["SP", "INC"],
  opponents: ["BJP", "RLD", "ADS"],
  tags: ["controversial", "centre-state", "federal"],
  clauses: [
    { id: "scope", name: "Scope", options: [
      { id: "central", label: "Exempt cases against central employees", desc: "Narrower; less 'shield' criticism.", mod: { controversy: -8, groups: { middle: 1 } } },
      { id: "all", label: "Case-by-case consent for all new cases", desc: "Standard withdrawal.", default: true, mod: {} },
      { id: "raids", label: "Also restrict state police aid to central raids", desc: "Confrontational; legal clash likely.", mod: { controversy: 15, courtRisk: 25, presidentRisk: 15 } } ] },
    { id: "deadline", name: "Decision time", options: [
      { id: "30d", label: "State decides on consent within 30 days", desc: "Prevents indefinite stalling.", default: true, mod: {} },
      { id: "open", label: "No time limit", desc: "Maximum discretion.", mod: { controversy: 8, courtRisk: 5, groups: { middle: -1 } } } ] },
    { id: "review", name: "Review", options: [
      { id: "none", label: "No review", desc: "Executive decides.", default: true, mod: {} },
      { id: "committee", label: "Annual review by an Assembly committee", desc: "Some oversight.", mod: { controversy: -3 } } ] }
  ]
},

{
  id: "delimitation_resolution",
  name: "Resolution on Post-2026 Delimitation and Uttar Pradesh's Representation, 2027",
  short: "Delimitation Resolution",
  cat: "federal",
  icon: "📏",
  controversy: 58,
  money: false,
  courtRisk: 0,
  presidentRisk: 0,
  cost: 0,
  oneTime: 0,
  summary: "Sets out UP's position on delimitation of Lok Sabha and Assembly seats after the first census after 2026, which could raise UP's share of Lok Sabha seats while southern states object. Also seeks more seats for fast-growing districts such as Gautam Buddh Nagar, Ghaziabad and Lucknow.",
  real: "Fictional resolution; Article 82 freezes seat allocation until the first census after 2026",
  axes: { federal: -0.2 },
  jati: {},
  groups: { middle: 1 },
  regions: { west: 1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["INC"],
  tags: ["federal", "centre-state", "electoral"],
  clauses: [
    { id: "stance", name: "Stance", options: [
      { id: "freeze", label: "Freeze shares, raise seats proportionally", desc: "Conciliatory to the South.", mod: { controversy: -10, axes: { federal: 0.3 } } },
      { id: "population", label: "Population-based seats for UP", desc: "Maximises UP's share.", default: true, mod: {} },
      { id: "more", label: "More seats and smaller Assembly constituencies", desc: "Ambitious; national backlash.", mod: { controversy: 8, regions: { west: 1 } } } ] },
    { id: "reserved", name: "Reserved seats", options: [
      { id: "rotate", label: "Redraw SC/ST seats by new census data", desc: "Standard practice.", default: true, mod: {} },
      { id: "fixed", label: "Keep current reserved seats fixed", desc: "Incumbents prefer it.", mod: { controversy: -2, jati: { jatav: 1 } } } ] },
    { id: "urban", name: "Urban vs rural", options: [
      { id: "urban", label: "More seats for urban districts", desc: "Reflects growth.", default: true, mod: {} },
      { id: "rural", label: "Protect rural seat counts", desc: "Farmers and small districts gain.", mod: { groups: { farmers: 2, middle: -1 }, regions: { bund: 1, purva: 1, west: -1 } } } ] }
  ]
},

{
  id: "caa_resolution",
  name: "Resolution on Implementation of the Citizenship (Amendment) Act, 2019, 2027",
  short: "CAA Resolution",
  cat: "federal",
  icon: "🪪",
  controversy: 88,
  money: false,
  courtRisk: 5,
  presidentRisk: 0,
  cost: 0.01,
  oneTime: 0,
  summary: "Records the Assembly's support for implementing the Citizenship (Amendment) Act, 2019, whose rules were notified in March 2024, and sets out its view on the National Population Register. Several states passed resolutions against the law in 2019–20; UP saw intense protests and police action in December 2019.",
  real: "Responds to the Citizenship (Amendment) Act, 2019 and the Citizenship (Amendment) Rules, 2024",
  axes: { hindutva: 0.9, federal: -0.6 },
  jati: { brahmin: 2, thakur: 2, vaishya: 2, jatav: -1, pasmanda: -4, ashraf: -5, others: 1 },
  groups: { youth: -1 },
  regions: {},
  planks: [],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "BSP", "ASP"],
  tags: ["controversial", "communal", "centre-state"],
  clauses: [
    { id: "stance", name: "Assembly position", options: [
      { id: "nonrc", label: "Endorse CAA but oppose a nationwide NRC", desc: "Separates the two issues; hardliners unhappy.", mod: { controversy: -10, axes: { hindutva: -0.2 }, jati: { pasmanda: 1, ashraf: 1 } } },
      { id: "endorse", label: "Endorse CAA and seek fast processing", desc: "Supports the Centre's timetable.", default: true, mod: {} },
      { id: "nrc", label: "Endorse CAA and call for an NRC", desc: "Maximal position; fresh protests likely.", mod: { controversy: 10, axes: { hindutva: 0.1 }, jati: { pasmanda: -1, ashraf: -1 } } } ] },
    { id: "npr", name: "Population Register", options: [
      { id: "2010", label: "NPR only with the 2010 questionnaire", desc: "Drops the contested new questions.", mod: { controversy: -8, jati: { pasmanda: 1, ashraf: 1 } } },
      { id: "2020", label: "NPR with the 2020 questionnaire", desc: "Includes parents' birthplace questions.", default: true, mod: {} } ] },
    { id: "cases", name: "2019 protest cases", options: [
      { id: "none", label: "No review", desc: "Cases continue.", default: true, mod: {} },
      { id: "review", label: "Review and withdraw minor protest cases", desc: "A conciliatory gesture.", mod: { controversy: -6, axes: { lawOrder: -0.2 }, jati: { pasmanda: 2, ashraf: 1 }, groups: { youth: 1 } } } ] }
  ]
}

);
