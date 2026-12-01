BILLS.push(

/* ============================== YOUTH & JOBS ============================== */
{
  id: "paper_leak_prevention_act",
  name: "Uttar Pradesh Public Examinations (Prevention of Unfair Means) Amendment Bill, 2027",
  short: "Anti Paper-Leak Law",
  cat: "youth", icon: "📝",
  controversy: 30, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 0.3, oneTime: 0,
  summary: "Strengthens the 2024 law against paper leaks and solver gangs in recruitment and board examinations, with punishment of up to life imprisonment and fines of up to ₹1 crore. Bars convicted firms from exam work and lets the state recover the cost of cancelled exams such as the 2024 UP Police constable test.",
  real: "Amends the UP Public Examinations (Prevention of Unfair Means) Act, 2024, passed after the UP Police constable and RO/ARO paper leaks",
  axes: { lawOrder: 0.6 },
  jati: {},
  groups: { youth: 3, middle: 1 },
  regions: {},
  planks: ["paper_leak"],
  champions: ["BJP", "SP", "INC"],
  opponents: [],
  tags: ["youth", "flagship"],
  clauses: [
    { id: "punishment", name: "Punishment for organised leaks", options: [
      { id: "life", label: "Up to life imprisonment", desc: "As in the 2024 Act.", default: true, mod: {} },
      { id: "ten_years", label: "7 to 10 years imprisonment", desc: "Lighter sentencing.", mod: { controversy: -3, groups: { youth: -1 } } },
      { id: "property_attach", label: "Life term + attachment of offenders' property", desc: "Gangster Act-style asset seizure.", mod: { controversy: 8, courtRisk: 10, groups: { youth: 1 }, axes: { lawOrder: 0.3 } } }
    ]},
    { id: "candidates", name: "Candidates caught cheating", options: [
      { id: "debar", label: "Debarment from exams only", desc: "No criminal case for candidates.", default: true, mod: {} },
      { id: "criminal", label: "Candidates also face criminal cases", desc: "Deterrence for beneficiaries of leaks.", mod: { controversy: 8, groups: { youth: -2 } } },
      { id: "counselling", label: "First-time candidates: warning & counselling", desc: "Lenient approach.", mod: { controversy: -2, groups: { youth: 1 } } }
    ]},
    { id: "agency", name: "Exam conduct", options: [
      { id: "blacklist", label: "Blacklist and recover costs from agencies", desc: "Private vendors held liable.", default: true, mod: {} },
      { id: "state_agency", label: "State-run exam agency; no private vendors", desc: "Public control of printing and centres.", mod: { cost: 0.5, oneTime: 0.5, groups: { youth: 1 }, axes: { market: -0.3 } } },
      { id: "tech", label: "CCTV, AI proctoring & tamper-proof packets", desc: "Technology safeguards.", mod: { cost: 0.3, oneTime: 0.5, groups: { youth: 1 } } }
    ]},
    { id: "relief", name: "Relief for affected candidates", options: [
      { id: "none", label: "No special relief", desc: "Re-exam only.", default: true, mod: {} },
      { id: "fee_travel", label: "Fee refund + free bus travel for re-exams", desc: "Compensates aspirants.", mod: { cost: 0.2, groups: { youth: 2 } } },
      { id: "age_relief", label: "Age relaxation after cancelled exams", desc: "Protects overage aspirants.", mod: { controversy: 2, groups: { youth: 2 } } }
    ]}
  ]
},
{
  id: "govt_recruitment_calendar_act",
  name: "Uttar Pradesh Public Services (Time-Bound Recruitment) Bill, 2027",
  short: "5 Lakh Govt Jobs",
  cat: "youth", icon: "🧑‍💼",
  controversy: 45, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 20, oneTime: 0,
  summary: "Requires vacant sanctioned posts to be filled within 18 months through an annual recruitment calendar for UPPSC, UPSSSC, the police recruitment board and the basic education board. Targets five lakh appointments over five years, with results declared within six months of each examination.",
  real: "Fictional proposal reflecting long-running aspirant protests in Prayagraj over delayed UPPSC/UPSSSC recruitment",
  axes: { welfare: 0.5, market: -0.3 },
  jati: { yadav: 1, kurmi: 1, maurya: 1, jatav: 1, brahmin: 1, thakur: 1 },
  groups: { youth: 4, middle: 1, traders: -1 },
  regions: { awadh: 1, purva: 1 },
  planks: ["youth_jobs"],
  champions: ["SP", "INC", "BSP"],
  opponents: [],
  tags: ["youth", "populist", "fiscal"],
  clauses: [
    { id: "target", name: "Recruitment target", options: [
      { id: "l5", label: "5 lakh posts in five years", desc: "Fills existing vacancies.", default: true, mod: {} },
      { id: "l3", label: "3 lakh posts in five years", desc: "Fiscally cautious.", mod: { cost: -8, groups: { youth: -1 } } },
      { id: "l10", label: "10 lakh posts incl. newly sanctioned posts", desc: "Creates new posts.", mod: { cost: 18, controversy: 10, groups: { youth: 2, middle: -1 } } }
    ]},
    { id: "quota", name: "Reservation", options: [
      { id: "roster", label: "Existing reservation roster", desc: "No change.", default: true, mod: {} },
      { id: "backlog", label: "Special drive for SC/ST/OBC backlog posts", desc: "Fills unfilled reserved posts first.", mod: { controversy: 8, jati: { jatav: 2, pasi: 1, other_sc: 1, yadav: 1, other_obc: 1, brahmin: -1, thakur: -1 }, axes: { socialJustice: 0.5 } } },
      { id: "women33", label: "33% horizontal quota for women", desc: "Up from 20%.", mod: { controversy: 3, groups: { homemakers: 1, youth: 1 } } }
    ]},
    { id: "contract", name: "Nature of posts", options: [
      { id: "regular", label: "Regular posts only", desc: "Full pay and pension.", default: true, mod: {} },
      { id: "contract_first", label: "First 3 years on contract (samvida)", desc: "Probation on fixed pay.", mod: { cost: -6, controversy: 12, groups: { youth: -2, govtemp: -1 }, axes: { market: 0.3 } } },
      { id: "agniveer", label: "20% police posts for ex-Agniveers", desc: "Horizontal reservation for Agniveers.", mod: { controversy: 4, groups: { youth: 1 } } }
    ]},
    { id: "accountability", name: "Accountability", options: [
      { id: "deadline", label: "Statutory deadlines for every exam", desc: "Calendar binding on commissions.", default: true, mod: {} },
      { id: "officer_penalty", label: "Penalty on officers for missed deadlines", desc: "Personal accountability.", mod: { controversy: 3, groups: { govtemp: -1, youth: 1 } } },
      { id: "ombudsman", label: "Independent recruitment ombudsman", desc: "Complaints body for aspirants.", mod: { cost: 0.05, groups: { youth: 1, middle: 1 } } }
    ]}
  ]
},
{
  id: "unemployment_allowance_act",
  name: "Uttar Pradesh Berozgari Bhatta (Unemployment Allowance) Bill, 2027",
  short: "Unemployment Allowance",
  cat: "youth", icon: "💸",
  controversy: 50, money: false, courtRisk: 5, presidentRisk: 0,
  cost: 14, oneTime: 0,
  summary: "Pays a monthly allowance through the Sevayojan portal to registered unemployed graduates and diploma holders aged 21 to 35 until they find work. Recipients must attend skill training or apprenticeships to keep receiving it.",
  real: "Revives the Samajwadi government's 2012 Berozgari Bhatta (₹1,000 a month), discontinued soon after",
  axes: { welfare: 0.9 },
  jati: {},
  groups: { youth: 4, middle: -1, traders: -1 },
  regions: {},
  planks: ["unemployment_allowance"],
  champions: ["SP", "INC"],
  opponents: ["BJP"],
  tags: ["youth", "populist", "fiscal"],
  clauses: [
    { id: "amount", name: "Monthly allowance", options: [
      { id: "r3000", label: "₹3,000 per month", desc: "Manifesto amount.", default: true, mod: {} },
      { id: "r1500", label: "₹1,500 per month", desc: "Half the amount.", mod: { cost: -6, groups: { youth: -1 } } },
      { id: "r5000", label: "₹5,000 per month", desc: "Generous allowance.", mod: { cost: 9, controversy: 8, groups: { youth: 1, middle: -1 } } }
    ]},
    { id: "eligibility", name: "Eligibility", options: [
      { id: "grads", label: "Graduates & diploma holders", desc: "Educated unemployed.", default: true, mod: {} },
      { id: "class12", label: "Class 12 pass and above", desc: "Wider coverage.", mod: { cost: 6, groups: { youth: 1 } } },
      { id: "income", label: "Only families below ₹3 lakh income", desc: "Means-tested.", mod: { cost: -4, groups: { middle: -1 }, axes: { socialJustice: 0.2 } } }
    ]},
    { id: "conditions", name: "Conditions", options: [
      { id: "training", label: "Mandatory skill training", desc: "Allowance tied to upskilling.", default: true, mod: {} },
      { id: "none", label: "Unconditional", desc: "Pure cash support.", mod: { controversy: 6, groups: { youth: 1 } } },
      { id: "community_work", label: "20 days of community work a month", desc: "Workfare model.", mod: { cost: -0.5, controversy: 4, groups: { youth: -1 }, axes: { market: 0.1 } } }
    ]},
    { id: "duration", name: "Duration", options: [
      { id: "y2", label: "Up to 2 years", desc: "Time-limited.", default: true, mod: {} },
      { id: "y1", label: "Up to 1 year", desc: "Short support.", mod: { cost: -3, groups: { youth: -1 } } },
      { id: "until_job", label: "Until employed", desc: "Open-ended.", mod: { cost: 3, controversy: 4 } }
    ]}
  ]
},
{
  id: "local_domicile_jobs_act",
  name: "Uttar Pradesh Employment of Local Candidates in the Private Sector Bill, 2027",
  short: "Local Jobs Quota",
  cat: "youth", icon: "🪪",
  controversy: 66, money: false, courtRisk: 70, presidentRisk: 40,
  cost: 0.1, oneTime: 0,
  summary: "Requires private companies, factories and societies in UP to reserve a share of jobs paying under ₹50,000 a month for candidates domiciled in the state. Employers must report hiring every quarter, and designated officers can inspect records and impose fines.",
  real: "Modelled on the Haryana State Employment of Local Candidates Act, 2020, struck down by the Punjab and Haryana High Court in 2023",
  axes: { market: -0.7, federal: 0.5 },
  jati: {},
  groups: { youth: 3, traders: -3, middle: -1 },
  regions: { west: 1 },
  planks: [],
  champions: ["SP", "ASP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "youth", "reform"],
  clauses: [
    { id: "share", name: "Local share", options: [
      { id: "p75", label: "75% of jobs for UP domicile", desc: "Haryana's ratio.", default: true, mod: {} },
      { id: "p50", label: "50% of jobs", desc: "Softer quota.", mod: { controversy: -8, courtRisk: -10, groups: { traders: 1, youth: -1 } } },
      { id: "p90", label: "90% of jobs", desc: "Maximal quota.", mod: { controversy: 10, courtRisk: 15, groups: { traders: -2, youth: 1 } } }
    ]},
    { id: "caste_quota", name: "Sub-quota", options: [
      { id: "none", label: "No caste sub-quota", desc: "Domicile only.", default: true, mod: {} },
      { id: "sc_obc", label: "SC/ST/OBC reservation within the local quota", desc: "Brings caste quotas into private jobs.", mod: { controversy: 12, courtRisk: 10, jati: { jatav: 2, yadav: 2, other_obc: 1, pasi: 1, brahmin: -1, thakur: -1, vaishya: -1 }, axes: { socialJustice: 0.6 } } },
      { id: "district", label: "Priority to applicants from the same district", desc: "Hyper-local preference.", mod: { controversy: 4, courtRisk: 5, regions: { bund: 1, purva: 1 } } }
    ]},
    { id: "exemption", name: "Exemptions & alternatives", options: [
      { id: "exempt_new", label: "New units get a 3-year exemption", desc: "Protects new investment.", default: true, mod: {} },
      { id: "no_exempt", label: "No exemptions", desc: "Applies to all employers.", mod: { controversy: 6, groups: { traders: -1 } } },
      { id: "wage_subsidy", label: "Replace quota with wage subsidy for local hires", desc: "Incentive instead of mandate.", mod: { cost: 1.5, controversy: -15, courtRisk: -40, presidentRisk: -25, groups: { traders: 2 }, axes: { market: 0.4 } } }
    ]}
  ]
},
{
  id: "yuva_udyami_startup_act",
  name: "Uttar Pradesh Mukhyamantri Yuva Udyami (Interest-Free Startup Loan) Bill, 2027",
  short: "Yuva Udyami Loans",
  cat: "youth", icon: "🚀",
  controversy: 20, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 1.5, oneTime: 0,
  summary: "Offers interest-free, collateral-free loans of up to ₹5 lakh to first-time entrepreneurs aged 21 to 40, with the state paying the interest and providing a credit guarantee. Aims to support one lakh micro-enterprises a year across all 75 districts.",
  real: "Based on the Mukhyamantri Yuva Udyami Vikas Abhiyan (CM-YUVA), launched in 2025",
  axes: { market: 0.5, welfare: 0.3 },
  jati: {},
  groups: { youth: 3, traders: 1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: [],
  tags: ["youth", "reform"],
  clauses: [
    { id: "limit", name: "Loan limit", options: [
      { id: "r5lakh", label: "₹5 lakh, interest-free", desc: "CM-YUVA limit.", default: true, mod: {} },
      { id: "r10lakh", label: "₹10 lakh, interest-free", desc: "Bigger ventures.", mod: { cost: 1.2, groups: { youth: 1, traders: 1 } } },
      { id: "r2lakh", label: "₹2 lakh, more beneficiaries", desc: "Micro-loans for vendors and artisans.", mod: { cost: -0.4, groups: { labour: 1 } } }
    ]},
    { id: "quota", name: "Priority groups", options: [
      { id: "open", label: "Open to all", desc: "First come, first served.", default: true, mod: {} },
      { id: "sc_st_obc_women", label: "50% for SC/ST/OBC & women", desc: "Equity earmark.", mod: { controversy: 6, jati: { jatav: 1, pasi: 1, other_obc: 1, nishad: 1, brahmin: -1 }, groups: { homemakers: 1 }, axes: { socialJustice: 0.4 } } },
      { id: "minority_share", label: "Proportional share for minorities", desc: "Population-linked earmark.", mod: { controversy: 8, jati: { pasmanda: 2, ashraf: 1, brahmin: -1, thakur: -1 }, axes: { hindutva: -0.4 } } }
    ]},
    { id: "guarantee", name: "Risk sharing", options: [
      { id: "state100", label: "100% state credit guarantee", desc: "Banks bear no risk.", default: true, mod: {} },
      { id: "bank_risk", label: "Banks bear 25% of the risk", desc: "Tighter screening.", mod: { cost: -0.5, groups: { youth: -1 } } },
      { id: "skill_link", label: "Loans only after a skill certificate", desc: "Training first.", mod: { cost: -0.2, controversy: 2, groups: { youth: -1 } } }
    ]}
  ]
},

/* ============================== EDUCATION (cont.) ============================== */
{
  id: "girls_free_education_act",
  name: "Uttar Pradesh Free Education for Girls (KG to PG) Bill, 2027",
  short: "Free Education for Girls",
  cat: "education", icon: "📚",
  controversy: 30, money: false, courtRisk: 5, presidentRisk: 0,
  cost: 6, oneTime: 0,
  summary: "Waives tuition and examination fees for girls in all government and aided institutions from pre-primary to postgraduate level and reimburses fees in approved private colleges. Gives free bicycles to girls who travel more than 5 km to secondary school.",
  real: "Fictional proposal; echoes 2022 manifesto promises of free education and scooters for girls in UP",
  axes: { welfare: 0.7, socialJustice: 0.2 },
  jati: {},
  groups: { homemakers: 2, youth: 2, middle: 1 },
  regions: {},
  planks: ["free_education"],
  champions: ["INC", "SP", "BJP"],
  opponents: [],
  tags: ["gender", "populist", "youth"],
  clauses: [
    { id: "coverage", name: "Institutions covered", options: [
      { id: "govt_aided_private", label: "Govt & aided + approved private colleges", desc: "Broad coverage.", default: true, mod: {} },
      { id: "govt_only", label: "Government institutions only", desc: "Cheaper.", mod: { cost: -2.5, groups: { middle: -1 } } },
      { id: "all_private", label: "All private institutions reimbursed", desc: "Includes private schools.", mod: { cost: 4, controversy: 5, groups: { traders: 1, middle: 1 } } }
    ]},
    { id: "transport", name: "Transport", options: [
      { id: "cycle", label: "Free bicycle beyond 5 km", desc: "Bihar-style cycle scheme.", default: true, mod: {} },
      { id: "scooter", label: "Free scooter for college girls", desc: "Manifesto-style promise.", mod: { cost: 1.5, controversy: 6, groups: { youth: 1 } } },
      { id: "bus_pass", label: "Free UPSRTC bus pass for girls", desc: "Public transport access.", mod: { cost: 0.6, groups: { homemakers: 1 } } }
    ]},
    { id: "targeting", name: "Targeting", options: [
      { id: "universal", label: "All girls", desc: "No income test.", default: true, mod: {} },
      { id: "income", label: "Family income under ₹8 lakh", desc: "Excludes the affluent.", mod: { cost: -1, axes: { socialJustice: 0.1 } } },
      { id: "extra_stipend", label: "Extra stipend for SC/ST/OBC & minority girls", desc: "Additional support.", mod: { cost: 0.8, controversy: 4, jati: { jatav: 1, other_sc: 1, pasmanda: 1, other_obc: 1 }, axes: { socialJustice: 0.3 } } }
    ]}
  ]
},

/* ============================== WOMEN & CHILD ============================== */
{
  id: "women_monthly_cash_act",
  name: "Uttar Pradesh Mahila Samman Nidhi (Monthly Cash Transfer to Women) Bill, 2027",
  short: "₹1,500/Month for Women",
  cat: "women", icon: "👩",
  controversy: 56, money: false, courtRisk: 5, presidentRisk: 0,
  cost: 40, oneTime: 0,
  summary: "Transfers ₹1,500 a month to the bank accounts of women aged 21 to 60 from families below an income threshold, identified through the Parivar Pehchan Patra database. The money is credited only to the woman's own account.",
  real: "Modelled on Madhya Pradesh's Ladli Behna Yojana (2023) and Maharashtra's Ladki Bahin Yojana (2024)",
  axes: { welfare: 1, socialJustice: 0.2 },
  jati: { jatav: 1, pasmanda: 1, other_sc: 1, nishad: 1, yadav: 1 },
  groups: { homemakers: 4, labour: 2, middle: -2, govtemp: -1 },
  regions: {},
  planks: ["women_cash"],
  champions: ["SP", "INC", "BJP"],
  opponents: [],
  tags: ["gender", "populist", "fiscal", "flagship"],
  clauses: [
    { id: "amount", name: "Monthly amount", options: [
      { id: "r1500", label: "₹1,500 per month", desc: "Ladki Bahin rate.", default: true, mod: {} },
      { id: "r1000", label: "₹1,000 per month", desc: "Smaller transfer.", mod: { cost: -12, groups: { homemakers: -1 } } },
      { id: "r2500", label: "₹2,500 per month", desc: "Very large commitment.", mod: { cost: 27, controversy: 12, groups: { homemakers: 1, middle: -1 } } }
    ]},
    { id: "eligibility", name: "Eligibility", options: [
      { id: "income_2_5", label: "Family income under ₹2.5 lakh", desc: "Most rural households.", default: true, mod: {} },
      { id: "universal", label: "Every adult woman", desc: "No income test.", mod: { cost: 25, controversy: 8, groups: { middle: 1, homemakers: 1 } } },
      { id: "bpl_only", label: "Antyodaya & BPL families only", desc: "Tightly targeted.", mod: { cost: -18, controversy: -8, groups: { homemakers: -2, labour: -1 } } }
    ]},
    { id: "conditions", name: "Conditions", options: [
      { id: "none", label: "No conditions", desc: "Unconditional transfer.", default: true, mod: {} },
      { id: "sc_obc_first", label: "SC/ST/OBC women enrolled in phase one", desc: "Phased by social group.", mod: { controversy: 4, jati: { jatav: 1, pasi: 1, other_sc: 1, yadav: 1, other_obc: 1, brahmin: -1, thakur: -1 }, axes: { socialJustice: 0.3 } } },
      { id: "two_child", label: "Only for families with up to two children", desc: "Links the scheme to population policy.", mod: { cost: -3, controversy: 12, courtRisk: 15, jati: { pasmanda: -2, ashraf: -1, brahmin: 1 }, axes: { hindutva: 0.4 } } }
    ]},
    { id: "funding", name: "Funding", options: [
      { id: "borrowing", label: "Additional borrowing", desc: "Raises the deficit.", default: true, mod: {} },
      { id: "merge_schemes", label: "Merge other cash schemes into it", desc: "Consolidates welfare spending.", mod: { cost: -5, controversy: 6, groups: { labour: -1 } } },
      { id: "liquor_surcharge", label: "10% surcharge on liquor", desc: "Funds part of the cost from excise.", mod: { cost: -3, groups: { homemakers: 1, traders: -1 } } }
    ]}
  ]
},
{
  id: "kanya_sumangala_expansion_act",
  name: "Uttar Pradesh Mukhyamantri Kanya Sumangala (Enhancement) Bill, 2027",
  short: "Kanya Sumangala Plus",
  cat: "women", icon: "👧",
  controversy: 15, money: false, courtRisk: 0, presidentRisk: 0,
  cost: 1.2, oneTime: 0,
  summary: "Raises the staged cash support for girls under the Kanya Sumangala scheme from ₹25,000 to ₹50,000, paid at birth, vaccination, school admissions, Class 10 and college entry. Extends eligibility to families with up to three daughters.",
  real: "Enhances the Mukhyamantri Kanya Sumangala Yojana (2019), raised to ₹25,000 in 2024",
  axes: { welfare: 0.5 },
  jati: {},
  groups: { homemakers: 2, labour: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "SP", "INC"],
  opponents: [],
  tags: ["gender", "populist"],
  clauses: [
    { id: "amount", name: "Total support", options: [
      { id: "r50k", label: "₹50,000 in six stages", desc: "Doubles the scheme.", default: true, mod: {} },
      { id: "r35k", label: "₹35,000 in six stages", desc: "Modest increase.", mod: { cost: -0.5 } },
      { id: "r1lakh", label: "₹1 lakh including a marriage stage", desc: "Large incentive at age 21.", mod: { cost: 1.5, controversy: 4, groups: { homemakers: 1 } } }
    ]},
    { id: "daughters", name: "Daughters per family", options: [
      { id: "three", label: "Up to three daughters", desc: "Expanded eligibility.", default: true, mod: {} },
      { id: "two", label: "Up to two daughters", desc: "Current rule.", mod: { cost: -0.3, controversy: 4, jati: { pasmanda: -1 }, groups: { labour: -1 } } },
      { id: "no_limit", label: "No limit", desc: "Every daughter covered.", mod: { cost: 0.3, groups: { labour: 1 } } }
    ]},
    { id: "income", name: "Income limit", options: [
      { id: "r3lakh", label: "Family income under ₹3 lakh", desc: "Current limit.", default: true, mod: {} },
      { id: "universal", label: "No income limit", desc: "Universal.", mod: { cost: 0.6, groups: { middle: 1 } } },
      { id: "sc_st_bonus", label: "₹10,000 bonus for SC/ST girls", desc: "Targeted top-up.", mod: { cost: 0.2, jati: { jatav: 1, other_sc: 1, pasi: 1 }, axes: { socialJustice: 0.2 } } }
    ]}
  ]
},
{
  id: "women_safety_fast_track_act",
  name: "Uttar Pradesh Women's Safety (Fast-Track Courts and Mission Shakti) Bill, 2027",
  short: "Women Safety Act",
  cat: "women", icon: "🛡️",
  controversy: 45, money: false, courtRisk: 20, presidentRisk: 15,
  cost: 1.5, oneTime: 0,
  summary: "Sets up fast-track courts for crimes against women in every district, a pink police booth in every police-station area and a statutory Mission Shakti directorate. Fixes a 60-day deadline for chargesheets in sexual-offence cases and creates a victim compensation fund.",
  real: "Builds on UP's Mission Shakti campaign (2020), anti-Romeo squads (2017) and fast-track POCSO courts",
  axes: { lawOrder: 0.5, welfare: 0.2 },
  jati: {},
  groups: { homemakers: 3, youth: 1, middle: 1 },
  regions: {},
  planks: ["women_safety"],
  champions: ["BJP", "INC"],
  opponents: [],
  tags: ["gender", "flagship"],
  clauses: [
    { id: "policing", name: "Policing model", options: [
      { id: "pink_booth", label: "Pink booths & women beat officers", desc: "Visible women police.", default: true, mod: {} },
      { id: "anti_romeo", label: "Anti-Romeo squads with statutory powers", desc: "Critics cite moral-policing concerns.", mod: { controversy: 12, courtRisk: 10, groups: { youth: -1, middle: 1 }, axes: { lawOrder: 0.4 } } },
      { id: "community", label: "Community safety committees with women panchs", desc: "Local, non-police model.", mod: { cost: 0.2, controversy: -3, axes: { lawOrder: -0.2 } } }
    ]},
    { id: "courts", name: "Courts", options: [
      { id: "ftc_district", label: "One fast-track court per district", desc: "75 new courts.", default: true, mod: {} },
      { id: "ftc_tehsil", label: "Fast-track courts at tehsil level", desc: "Closer to victims.", mod: { cost: 1, groups: { homemakers: 1 } } },
      { id: "priority_list", label: "Existing courts with a priority list", desc: "No new courts.", mod: { cost: -1, controversy: 3, groups: { homemakers: -1 } } }
    ]},
    { id: "accused", name: "Measures against accused", options: [
      { id: "standard", label: "Normal bail & trial provisions", desc: "Due process unchanged.", default: true, mod: {} },
      { id: "posters_attach", label: "Public posters & property attachment of absconders", desc: "Name-and-shame approach.", mod: { controversy: 12, courtRisk: 20, axes: { lawOrder: 0.3 } } },
      { id: "registry", label: "Public sex-offender registry", desc: "Convicts listed online.", mod: { controversy: 6, courtRisk: 10, axes: { lawOrder: 0.2 } } }
    ]},
    { id: "compensation", name: "Victim support", options: [
      { id: "fund", label: "₹500 crore victim compensation fund", desc: "Dedicated state fund.", default: true, mod: {} },
      { id: "job", label: "Govt job for acid-attack & rape survivors", desc: "Rehabilitation through employment.", mod: { cost: 0.1, controversy: 2, groups: { homemakers: 1 } } },
      { id: "nalsa_only", label: "Only the existing NALSA scheme", desc: "No new fund.", mod: { cost: -0.4, groups: { homemakers: -1 } } }
    ]}
  ]
},
{
  id: "liquor_prohibition_act",
  name: "Uttar Pradesh Madya Nishedh (Liquor Prohibition) Bill, 2027",
  short: "Liquor Prohibition",
  cat: "women", icon: "🚱",
  controversy: 68, money: false, courtRisk: 25, presidentRisk: 5,
  cost: 45, oneTime: 0,
  summary: "Bans the manufacture, sale and consumption of liquor across Uttar Pradesh, closing country-liquor shops first. The state would forgo excise revenue of roughly ₹45,000-50,000 crore a year, while adding spending on enforcement and de-addiction.",
  real: "Modelled on the Bihar Prohibition and Excise Act, 2016",
  axes: { lawOrder: 0.3, welfare: -0.3, hindutva: 0.1, market: -0.4 },
  jati: {},
  groups: { homemakers: 4, traders: -2, labour: -1, middle: -1, farmers: -1 },
  regions: { west: -1 },
  planks: ["liquor_ban"],
  champions: ["SBSP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "gender", "fiscal", "tax"],
  clauses: [
    { id: "scope", name: "Scope", options: [
      { id: "total", label: "Total prohibition", desc: "Bihar model.", default: true, mod: {} },
      { id: "country_only", label: "Ban only country liquor (deshi)", desc: "IMFL and beer continue.", mod: { cost: -30, controversy: -15, groups: { homemakers: -2, traders: 1 } } },
      { id: "dry_zones", label: "Dry zones near pilgrim towns & schools", desc: "Ayodhya, Kashi, Mathura and school areas.", mod: { cost: -39, controversy: -25, groups: { homemakers: -3 }, axes: { hindutva: 0.3 } } }
    ]},
    { id: "penalty", name: "Penalties", options: [
      { id: "fine_jail", label: "Fines; jail on repeat offence", desc: "Graded penalties.", default: true, mod: {} },
      { id: "strict", label: "Mandatory jail & property seizure", desc: "Bihar's original 2016 version.", mod: { controversy: 10, courtRisk: 15, groups: { labour: -2 }, axes: { lawOrder: 0.3 } } },
      { id: "decriminalised", label: "Fines only, no arrest for consumption", desc: "Focus on suppliers.", mod: { controversy: -6, axes: { lawOrder: -0.3 } } }
    ]},
    { id: "offset", name: "Replacing lost revenue", options: [
      { id: "none", label: "No replacement tax", desc: "Deficit widens.", default: true, mod: {} },
      { id: "sin_tax", label: "Tobacco & luxury goods surcharges", desc: "Partial offset.", mod: { cost: -5, groups: { traders: -1, middle: -1 } } },
      { id: "cut_spending", label: "Cut discretionary spending", desc: "Spending squeeze across departments.", mod: { cost: -4, controversy: 3, groups: { govtemp: -1, middle: -1 } } }
    ]},
    { id: "rehab", name: "Rehabilitation", options: [
      { id: "de_addiction", label: "District de-addiction centres", desc: "Health-led approach.", default: true, mod: {} },
      { id: "worker_rehab", label: "Rehabilitation for liquor-trade workers", desc: "Jobs for shop and distillery staff.", mod: { cost: 0.5, groups: { labour: 1 } } },
      { id: "none", label: "No rehabilitation spending", desc: "Cheapest.", mod: { cost: -0.3, groups: { homemakers: -1 } } }
    ]}
  ]
},
{
  id: "anganwadi_nutrition_act",
  name: "Uttar Pradesh Poshan (Anganwadi Nutrition and Workers' Welfare) Bill, 2027",
  short: "Anganwadi & Nutrition",
  cat: "women", icon: "🍼",
  controversy: 20, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 2, oneTime: 0,
  summary: "Gives a statutory right to hot-cooked meals and take-home rations for pregnant women, lactating mothers and children under six at UP's roughly 1.9 lakh anganwadi centres. Raises the honorarium of anganwadi workers and helpers and keeps take-home ration production with women's self-help groups.",
  real: "Builds on ICDS/Poshan 2.0 and UP's 2021 decision to have women SHGs produce take-home ration",
  axes: { welfare: 0.6 },
  jati: {},
  groups: { homemakers: 3, labour: 1, govtemp: 1 },
  regions: {},
  planks: [],
  champions: ["INC", "SP", "BJP"],
  opponents: [],
  tags: ["gender", "rural"],
  clauses: [
    { id: "honorarium", name: "Worker honorarium", options: [
      { id: "r8000", label: "₹8,000 a month for workers", desc: "Moderate raise.", default: true, mod: {} },
      { id: "r12000", label: "₹12,000 a month + pension", desc: "Long-standing union demand.", mod: { cost: 1, groups: { homemakers: 1, govtemp: 1 } } },
      { id: "no_change", label: "No honorarium change", desc: "Nutrition only.", mod: { cost: -0.6, groups: { homemakers: -1 } } }
    ]},
    { id: "supply", name: "Food supply", options: [
      { id: "shg", label: "Women SHGs produce rations", desc: "Local livelihoods.", default: true, mod: {} },
      { id: "central_kitchen", label: "Centralised private kitchens", desc: "Economies of scale.", mod: { cost: -0.3, controversy: 8, groups: { homemakers: -1 }, axes: { market: 0.3 } } },
      { id: "eggs", label: "Add eggs three times a week", desc: "Protein boost; dietary objections expected.", mod: { cost: 0.4, controversy: 10, axes: { hindutva: -0.2 } } }
    ]},
    { id: "monitoring", name: "Monitoring", options: [
      { id: "app", label: "Poshan Tracker app", desc: "Digital monitoring.", default: true, mod: {} },
      { id: "social_audit", label: "Gram sabha social audit", desc: "Community oversight.", mod: { controversy: 2, axes: { federal: 0.2 } } },
      { id: "face_attendance", label: "Face-recognition attendance", desc: "Tighter checks on workers.", mod: { cost: 0.05, controversy: 4, groups: { govtemp: -1 } } }
    ]}
  ]
},

/* ============================== URBAN ============================== */
{
  id: "urban_tenancy_amendment_act",
  name: "Uttar Pradesh Regulation of Urban Premises Tenancy (Amendment) Bill, 2027",
  short: "Urban Tenancy Reform",
  cat: "urban", icon: "🔑",
  controversy: 60, money: false, courtRisk: 30, presidentRisk: 10,
  cost: 0.05, oneTime: 0,
  summary: "Requires all tenancies to be registered with a rent authority, caps annual rent increases and sets up rent tribunals that must decide eviction cases within 60 days. Long-standing tenants in old city markets such as Lucknow's Aminabad and Kanpur's Birhana Road who pay frozen rents face a phased revision.",
  real: "Amends the UP Regulation of Urban Premises Tenancy Act, 2021, which replaced the 1972 rent control law",
  axes: { market: 0.4 },
  jati: {},
  groups: { middle: 1, traders: -1, labour: -1 },
  regions: { awadh: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC"],
  tags: ["controversial", "urban", "reform"],
  clauses: [
    { id: "rent_cap", name: "Rent increase cap", options: [
      { id: "r5", label: "5% residential, 7% commercial per year", desc: "As in the 2021 Act.", default: true, mod: {} },
      { id: "market", label: "Free market rents for new leases", desc: "Landlords set rents.", mod: { controversy: 6, groups: { middle: -1, traders: 1 }, axes: { market: 0.3 } } },
      { id: "r3", label: "3% annual cap", desc: "Tenant-friendly.", mod: { controversy: 4, courtRisk: 10, groups: { middle: 1, labour: 1 }, axes: { market: -0.3 } } }
    ]},
    { id: "old_tenants", name: "Old tenancies", options: [
      { id: "phased", label: "Old rents revised over 5 years", desc: "Gradual correction.", default: true, mod: {} },
      { id: "protect", label: "Pre-1972 tenants fully protected", desc: "Status quo for old shops.", mod: { controversy: -10, groups: { traders: 2 }, axes: { market: -0.4 } } },
      { id: "immediate", label: "Market rent within 1 year or eviction", desc: "Landlord-friendly.", mod: { controversy: 15, courtRisk: 15, groups: { traders: -2, middle: 1 }, axes: { market: 0.3 } } }
    ]},
    { id: "eviction", name: "Eviction process", options: [
      { id: "tribunal60", label: "Rent tribunal, 60-day decision", desc: "Fast but judicial.", default: true, mod: {} },
      { id: "summary", label: "Summary eviction by police on complaint", desc: "Fastest; weak tenant safeguards.", mod: { controversy: 15, courtRisk: 25, groups: { labour: -2 }, axes: { lawOrder: 0.3 } } },
      { id: "civil", label: "Civil court route retained", desc: "Slow but familiar.", mod: { controversy: -6, courtRisk: -10, groups: { traders: 1 } } }
    ]},
    { id: "registration", name: "Registration", options: [
      { id: "mandatory", label: "Mandatory online registration", desc: "All tenancies on record.", default: true, mod: {} },
      { id: "voluntary", label: "Voluntary registration", desc: "Light touch.", mod: { controversy: -4 } },
      { id: "police_verify", label: "Registration + police verification of tenants", desc: "Security vetting of every tenant.", mod: { controversy: 4, groups: { labour: -1, youth: -1 }, axes: { lawOrder: 0.3 } } }
    ]}
  ]
},
{
  id: "ganga_riverfront_eviction_act",
  name: "Uttar Pradesh Ganga-Gomti Riverfront Development and Floodplain Clearance Bill, 2027",
  short: "Riverfront & Evictions",
  cat: "urban", icon: "🌊",
  controversy: 76, money: false, courtRisk: 40, presidentRisk: 15,
  cost: 0.8, oneTime: 6,
  summary: "Notifies a no-construction zone along the high-flood line of the Ganga in Kanpur, Prayagraj and Varanasi and of the Gomti in Lucknow, and clears encroachments for riverfront promenades. Families and boat-workers' settlements in the zone are to be relocated under a rehabilitation package.",
  real: "Fictional proposal inspired by the Gomti Riverfront project, Kashi ghat redevelopment and NGT floodplain orders",
  axes: { market: 0.5, welfare: -0.3, hindutva: 0.2 },
  jati: { nishad: -3, pasmanda: -2, valmiki: -1, other_sc: -1, vaishya: 1, brahmin: 1 },
  groups: { labour: -3, middle: 2, traders: 1 },
  regions: { purva: -1, awadh: -1 },
  planks: ["ganga_clean"],
  champions: ["BJP"],
  opponents: ["SP", "NISHAD", "INC", "AIMIM"],
  tags: ["controversial", "urban", "environment"],
  clauses: [
    { id: "zone", name: "No-construction zone", options: [
      { id: "m200", label: "200 m from the high-flood line", desc: "NGT-style buffer.", default: true, mod: {} },
      { id: "m100", label: "100 m zone", desc: "Fewer evictions.", mod: { controversy: -12, oneTime: -2, groups: { labour: 1 }, jati: { nishad: 1 } } },
      { id: "m500", label: "500 m zone including old bazaars", desc: "Large-scale clearance.", mod: { controversy: 10, courtRisk: 15, oneTime: 4, groups: { traders: -2, labour: -1 } } }
    ]},
    { id: "rehab", name: "Rehabilitation", options: [
      { id: "colony", label: "Flats in colonies 10-15 km away", desc: "Cheapest resettlement.", default: true, mod: {} },
      { id: "in_situ", label: "Rehousing within 2 km", desc: "Preserves livelihoods.", mod: { cost: 0.5, oneTime: 3, controversy: -12, groups: { labour: 2 }, jati: { nishad: 1, pasmanda: 1 } } },
      { id: "cash", label: "₹5 lakh cash per family", desc: "Families find their own housing.", mod: { oneTime: -1, controversy: -2, groups: { labour: 1 } } }
    ]},
    { id: "boatmen", name: "Boatmen & ghat workers", options: [
      { id: "none", label: "No special provision", desc: "General rules apply.", default: true, mod: {} },
      { id: "nishad_rights", label: "Boating & ghat rights for Nishad community", desc: "Traditional livelihood protected by law.", mod: { controversy: -8, jati: { nishad: 3 }, axes: { socialJustice: 0.3 } } },
      { id: "licensed_fleet", label: "Licensed boats only; fleet modernisation", desc: "Cruise and e-boat operators allowed.", mod: { cost: 0.2, controversy: 4, jati: { nishad: -1 }, groups: { traders: 1 } } }
    ]},
    { id: "religious", name: "Religious structures", options: [
      { id: "exempt_all", label: "All religious structures exempt", desc: "Shrines of every faith untouched.", default: true, mod: {} },
      { id: "remove_all", label: "Encroaching shrines of all faiths removed", desc: "No exemptions.", mod: { controversy: 10, courtRisk: 15, jati: { brahmin: -1, pasmanda: -1, ashraf: -1 }, axes: { hindutva: -0.3 } } },
      { id: "heritage", label: "Heritage committee decides case by case", desc: "Expert review.", mod: { cost: 0.05, controversy: -3, courtRisk: -5 } }
    ]}
  ]
},
{
  id: "street_vendor_protection_act",
  name: "Uttar Pradesh Street Vendors (Protection of Livelihood and Regulation) Amendment Bill, 2027",
  short: "Street Vendor Rights",
  cat: "urban", icon: "🛒",
  controversy: 35, money: false, courtRisk: 10, presidentRisk: 5,
  cost: 0.3, oneTime: 0,
  summary: "Requires every town to complete a vendor survey, issue vending certificates and notify vending zones before any eviction drive. Links vendors to PM SVANidhi loans and bars confiscation of goods without written notice.",
  real: "Builds on the Street Vendors (Protection of Livelihood and Regulation of Street Vending) Act, 2014 and UP's rules under it",
  axes: { welfare: 0.4, lawOrder: -0.3 },
  jati: { pasmanda: 1, other_obc: 1, other_sc: 1 },
  groups: { labour: 2, traders: 1, middle: -1 },
  regions: { awadh: 1, west: 1 },
  planks: [],
  champions: ["SP", "INC", "AIMIM"],
  opponents: [],
  tags: ["urban", "labour"],
  clauses: [
    { id: "zones", name: "Vending zones", options: [
      { id: "survey_first", label: "No eviction before survey & zoning", desc: "As the 2014 Act intends.", default: true, mod: {} },
      { id: "hubs", label: "Vending hubs; road vending banned", desc: "Decongests roads.", mod: { cost: 0.3, oneTime: 0.5, controversy: 8, groups: { labour: -1, middle: 1 } } },
      { id: "open", label: "Vending allowed except on a no-vending list", desc: "Maximum freedom.", mod: { controversy: 4, groups: { labour: 1, middle: -1 } } }
    ]},
    { id: "nameplates", name: "Stall identification", options: [
      { id: "none", label: "No nameplate rule", desc: "Certificates only.", default: true, mod: {} },
      { id: "owner_name", label: "Owner's name mandatory on every stall", desc: "Recalls the 2024 Kanwar route order stayed by the Supreme Court.", mod: { controversy: 15, courtRisk: 15, jati: { pasmanda: -2, ashraf: -1 }, axes: { hindutva: 0.4 } } },
      { id: "qr_id", label: "QR-coded vending ID card", desc: "Digital identity without names on display.", mod: { cost: 0.05, controversy: 2 } }
    ]},
    { id: "loans", name: "Credit", options: [
      { id: "svanidhi", label: "PM SVANidhi linkage", desc: "Central micro-loans.", default: true, mod: {} },
      { id: "state_top_up", label: "State interest subvention + insurance", desc: "Extra state support.", mod: { cost: 0.4, groups: { labour: 1 } } },
      { id: "none", label: "No credit scheme", desc: "Regulation only.", mod: { cost: -0.1, groups: { labour: -1 } } }
    ]}
  ]
},
{
  id: "unauthorised_colony_regularisation_act",
  name: "Uttar Pradesh Unauthorised Colonies and Constructions (Regularisation and Compounding) Bill, 2027",
  short: "Colony Regularisation",
  cat: "urban", icon: "🏚️",
  controversy: 55, money: false, courtRisk: 30, presidentRisk: 5,
  cost: -1.2, oneTime: 2,
  summary: "Regularises unauthorised colonies built before a cut-off date in Lucknow, Ghaziabad, Kanpur, Agra and other development authority areas on payment of compounding fees. Requires development authorities to extend water, sewer lines and roads to regularised colonies within three years.",
  real: "Builds on UP development authority compounding schemes and Delhi's PM-UDAY colony regularisation (2019)",
  axes: { welfare: 0.3, market: 0.2, lawOrder: -0.2 },
  jati: { other_obc: 1, pasmanda: 1 },
  groups: { middle: 2, labour: 2, traders: 1 },
  regions: { west: 1, awadh: 1 },
  planks: [],
  champions: ["SP", "BJP"],
  opponents: [],
  tags: ["urban", "populist"],
  clauses: [
    { id: "cutoff", name: "Cut-off date", options: [
      { id: "y2022", label: "Built before 2022", desc: "Recent cut-off.", default: true, mod: {} },
      { id: "y2015", label: "Built before 2015", desc: "Fewer colonies regularised.", mod: { cost: 0.4, controversy: -6, groups: { middle: -1, labour: -1 } } },
      { id: "present", label: "Up to the Act's notification", desc: "Rewards fresh encroachment, critics say.", mod: { cost: -0.5, controversy: 12, courtRisk: 15, groups: { middle: 1, labour: 1, traders: 1 } } }
    ]},
    { id: "fees", name: "Compounding fee", options: [
      { id: "circle10", label: "10% of circle rate", desc: "Moderate fee.", default: true, mod: {} },
      { id: "nominal_ews", label: "Nominal fee for plots under 100 sq m", desc: "Relief for poor households.", mod: { cost: 0.6, groups: { labour: 2 }, axes: { welfare: 0.2 } } },
      { id: "circle25", label: "25% of circle rate", desc: "More revenue.", mod: { cost: -0.8, controversy: 4, groups: { middle: -2 } } }
    ]},
    { id: "exclusions", name: "Excluded areas", options: [
      { id: "green_exclude", label: "Exclude floodplains & green belts", desc: "Environmental safeguard.", default: true, mod: {} },
      { id: "include_all", label: "No exclusion zones", desc: "Regularise everything.", mod: { controversy: 12, courtRisk: 20, groups: { middle: 1 }, axes: { market: 0.1 } } },
      { id: "demolish_post_cutoff", label: "Demolish all post-cutoff illegal buildings", desc: "Strict enforcement drive.", mod: { controversy: 15, courtRisk: 15, groups: { labour: -2, middle: -1 }, axes: { lawOrder: 0.5 } } }
    ]},
    { id: "colonisers", name: "Action on colonisers", options: [
      { id: "no_action", label: "No action against colonisers", desc: "Focus on residents.", default: true, mod: {} },
      { id: "recover", label: "Recover infrastructure cost from colonisers", desc: "Developers pay for services.", mod: { cost: -0.3, controversy: 3, groups: { traders: -1 }, axes: { lawOrder: 0.2 } } }
    ]}
  ]
},
{
  id: "slum_redevelopment_act",
  name: "Uttar Pradesh Slum Rehabilitation and Redevelopment (PPP) Bill, 2027",
  short: "Slum Redevelopment",
  cat: "urban", icon: "🏢",
  controversy: 58, money: false, courtRisk: 25, presidentRisk: 5,
  cost: 0.6, oneTime: 3,
  summary: "Lets private developers rebuild notified slums in Lucknow, Kanpur, Agra, Prayagraj and Meerut, giving residents free flats on site in exchange for extra floor area to sell on the open market. Residents with proof of occupation before a cut-off date are eligible.",
  real: "Fictional proposal inspired by the Mumbai Slum Rehabilitation Authority model and PMAY-Urban in-situ redevelopment",
  axes: { market: 0.6, welfare: 0.3 },
  jati: {},
  groups: { labour: 1, traders: 2, middle: 1 },
  regions: {},
  planks: ["housing_for_all"],
  champions: ["BJP"],
  opponents: [],
  tags: ["urban", "privatisation"],
  clauses: [
    { id: "consent", name: "Resident consent", options: [
      { id: "c51", label: "51% resident consent", desc: "Simple majority.", default: true, mod: {} },
      { id: "c70", label: "70% resident consent", desc: "Mumbai SRA norm.", mod: { controversy: -8, groups: { labour: 1, traders: -1 } } },
      { id: "no_consent", label: "Authority may notify without consent", desc: "Fastest, most contested.", mod: { controversy: 15, courtRisk: 15, groups: { labour: -2, traders: 1 } } }
    ]},
    { id: "cutoff", name: "Eligibility cut-off", options: [
      { id: "y2020", label: "Occupation before 2020", desc: "Middle option.", default: true, mod: {} },
      { id: "y2025", label: "Occupation before 2025", desc: "Inclusive.", mod: { cost: 0.2, controversy: -4, groups: { labour: 1 } } },
      { id: "y2010", label: "Occupation before 2010", desc: "Excludes many recent migrants.", mod: { controversy: 8, groups: { labour: -2 } } }
    ]},
    { id: "flat_size", name: "Flat size", options: [
      { id: "sqm30", label: "30 sq m flats", desc: "PMAY-U standard.", default: true, mod: {} },
      { id: "sqm40", label: "40 sq m flats", desc: "Larger homes.", mod: { cost: 0.1, controversy: -4, groups: { labour: 1, traders: -1 } } },
      { id: "sqm25", label: "25 sq m flats", desc: "More saleable area for builders.", mod: { controversy: 6, groups: { labour: -1, traders: 1 } } }
    ]},
    { id: "transit", name: "During construction", options: [
      { id: "rent", label: "Rent allowance for residents", desc: "Families rent nearby.", default: true, mod: {} },
      { id: "transit_camp", label: "Transit camps nearby", desc: "Temporary housing on site.", mod: { oneTime: 1, groups: { labour: 1 } } },
      { id: "none", label: "No transit support", desc: "Cheapest for developers.", mod: { controversy: 8, groups: { labour: -2 } } }
    ]}
  ]
},

/* ============================== INFRASTRUCTURE ============================== */
{
  id: "expressway_every_division_act",
  name: "Uttar Pradesh Expressways and Regional Airports (Every Division) Bill, 2027",
  short: "Expressway per Division",
  cat: "infra", icon: "🛣️",
  controversy: 40, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 4, oneTime: 25,
  summary: "Commits UPEIDA to connect all 18 divisional headquarters to the expressway grid and to a functional airport by 2032, adding routes such as the proposed Gorakhpur-Shamli expressway. Projects are financed through annuity-based PPP, tolls and a dedicated infrastructure fund.",
  real: "Extends UPEIDA's Purvanchal, Bundelkhand, Gorakhpur Link and Ganga expressways and the UDAN regional airport programme",
  axes: { market: 0.6, farmer: -0.2 },
  jati: {},
  groups: { traders: 3, middle: 2, youth: 1, farmers: -1 },
  regions: { bund: 1, purva: 1, rohil: 1 },
  planks: ["expressways"],
  champions: ["BJP", "SP"],
  opponents: [],
  tags: ["flagship", "fiscal"],
  clauses: [
    { id: "finance", name: "Financing", options: [
      { id: "ppp_annuity", label: "Hybrid annuity PPP", desc: "State pays annuities over 15 years.", default: true, mod: {} },
      { id: "epc_budget", label: "Fully budget-funded EPC", desc: "State bears the capital cost.", mod: { oneTime: 15, cost: -1, axes: { market: -0.3 } } },
      { id: "toll_bot", label: "Toll-based BOT with higher tolls", desc: "Users pay.", mod: { oneTime: -12, cost: -1, controversy: 8, groups: { middle: -1, traders: -1 }, axes: { market: 0.3 } } }
    ]},
    { id: "land", name: "Land", options: [
      { id: "negotiated", label: "Negotiated purchase at 4x circle rate", desc: "UPEIDA's usual approach.", default: true, mod: {} },
      { id: "pooling", label: "Land pooling with developed plots", desc: "Less cash up front.", mod: { oneTime: -6, controversy: 8, groups: { farmers: -1 } } },
      { id: "lease_rent", label: "Annual lease rent to landowners", desc: "Farmers keep ownership.", mod: { cost: 1, oneTime: -6, controversy: -4, groups: { farmers: 2 } } }
    ]},
    { id: "priority", name: "Priority", options: [
      { id: "lagging_first", label: "Bundelkhand & Purvanchal first", desc: "Backward regions first.", default: true, mod: {} },
      { id: "west_first", label: "Western UP & NCR links first", desc: "Highest traffic first.", mod: { regions: { west: 2, bund: -1, purva: -1 }, groups: { traders: 1 } } },
      { id: "parallel", label: "All regions in parallel", desc: "Fastest, most expensive.", mod: { oneTime: 10, cost: 1 } }
    ]},
    { id: "airports", name: "Airports", options: [
      { id: "udan", label: "UDAN airports at divisional HQs", desc: "Regional air links.", default: true, mod: {} },
      { id: "roads_only", label: "Roads only, no new airports", desc: "Saves money.", mod: { oneTime: -4, groups: { middle: -1 } } }
    ]}
  ]
},
{
  id: "discom_privatisation_act",
  name: "Uttar Pradesh Electricity Distribution (Purvanchal and Dakshinanchal) Restructuring and Privatisation Bill, 2027",
  short: "Discom Privatisation",
  cat: "infra", icon: "⚡",
  controversy: 78, money: false, courtRisk: 30, presidentRisk: 25,
  cost: -4, oneTime: 10,
  summary: "Transfers power distribution in the Purvanchal and Dakshinanchal discom areas, covering 42 districts, to private licensees under a PPP model with the state keeping a minority stake. The state takes over accumulated discom debt and guarantees service conditions for existing employees.",
  real: "Based on UPPCL's 2024-25 proposal to privatise Purvanchal and Dakshinanchal Vidyut Vitran Nigams, opposed by power employee unions",
  axes: { market: 0.9, welfare: -0.3 },
  jati: { vaishya: 1 },
  groups: { govtemp: -4, labour: -1, farmers: -2, traders: 1, middle: 1 },
  regions: { purva: -2, bund: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "BSP", "RLD", "ASP"],
  tags: ["controversial", "privatisation", "labour", "fiscal"],
  clauses: [
    { id: "scope", name: "Scope", options: [
      { id: "two_discoms", label: "Purvanchal & Dakshinanchal only", desc: "42 districts.", default: true, mod: {} },
      { id: "all_discoms", label: "All discoms incl. Madhyanchal & Paschimanchal", desc: "Statewide privatisation.", mod: { cost: -3, oneTime: 6, controversy: 6, groups: { govtemp: -1 } } },
      { id: "urban_franchise", label: "Only urban input-based franchisees", desc: "Agra-style franchise in big cities.", mod: { cost: 2, oneTime: -8, controversy: -20, groups: { govtemp: 2, farmers: 1 } } }
    ]},
    { id: "stake", name: "State stake", options: [
      { id: "s49", label: "State keeps 49%", desc: "Private majority.", default: true, mod: {} },
      { id: "s26", label: "State keeps 26%", desc: "Delhi-style model.", mod: { controversy: 4, groups: { govtemp: -1 }, axes: { market: 0.1 } } },
      { id: "s74", label: "State keeps 74%; private manages", desc: "Management contract only.", mod: { cost: 1.5, controversy: -10, groups: { govtemp: 1 }, axes: { market: -0.3 } } }
    ]},
    { id: "tariff", name: "Tariff protection", options: [
      { id: "frozen3", label: "Domestic & farm tariffs frozen 3 years", desc: "Consumer reassurance.", default: true, mod: {} },
      { id: "regulator", label: "Tariffs set by UPERC only", desc: "No political freeze.", mod: { cost: -1, controversy: 6, groups: { farmers: -1, labour: -1 } } },
      { id: "subsidy_dbt", label: "Farm power subsidy via DBT to farmers", desc: "Subsidy follows the farmer.", mod: { controversy: 4, groups: { farmers: -1 }, axes: { market: 0.2 } } }
    ]},
    { id: "employees", name: "Employees", options: [
      { id: "protected", label: "Jobs & pensions protected", desc: "Existing staff keep terms.", default: true, mod: {} },
      { id: "vrs", label: "Voluntary retirement scheme", desc: "Generous exit package.", mod: { oneTime: 3, controversy: -3, groups: { govtemp: 1 } } },
      { id: "transfer", label: "Staff transferred to private firms", desc: "New employer, new terms.", mod: { cost: -0.5, controversy: 6, groups: { govtemp: -2 } } }
    ]}
  ]
},
{
  id: "smart_prepaid_meter_act",
  name: "Uttar Pradesh Smart Prepaid Electricity Meters (Mandatory Installation) Bill, 2027",
  short: "Smart Prepaid Meters",
  cat: "infra", icon: "📟",
  controversy: 62, money: false, courtRisk: 20, presidentRisk: 10,
  cost: 0.5, oneTime: 6,
  summary: "Makes smart prepaid meters compulsory for all domestic and commercial electricity connections, replacing post-paid billing over three years under the Revamped Distribution Sector Scheme. Consumers recharge in advance, and supply is cut automatically when the balance runs out after a grace period.",
  real: "Based on UP's RDSS smart prepaid meter rollout (2023-25), which drew consumer complaints about billing",
  axes: { market: 0.6, welfare: -0.2 },
  jati: {},
  groups: { labour: -2, middle: -1, govtemp: -1, traders: -1 },
  regions: { purva: -1, rohil: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "BSP"],
  tags: ["controversial", "privatisation", "urban"],
  clauses: [
    { id: "coverage", name: "Coverage", options: [
      { id: "all", label: "All domestic & commercial connections", desc: "Universal rollout.", default: true, mod: {} },
      { id: "govt_commercial", label: "Govt offices & commercial users first", desc: "Households later.", mod: { controversy: -15, groups: { traders: -1, labour: 2 } } },
      { id: "opt_in", label: "Optional for domestic consumers", desc: "Households choose.", mod: { oneTime: -3, controversy: -25, groups: { labour: 2, middle: 1 } } }
    ]},
    { id: "disconnection", name: "Disconnection rules", options: [
      { id: "grace3", label: "3-day grace, then automatic cut-off", desc: "Standard prepaid rule.", default: true, mod: {} },
      { id: "no_night", label: "No cut-offs at night or on holidays", desc: "Consumer protection.", mod: { controversy: -8, groups: { labour: 1, middle: 1 } } },
      { id: "emergency_credit", label: "₹200 emergency credit for poor homes", desc: "Buffer for BPL families.", mod: { cost: 0.2, controversy: -5, groups: { labour: 1 } } }
    ]},
    { id: "meter_cost", name: "Who pays for meters", options: [
      { id: "discom", label: "Discom bears the cost", desc: "No charge to consumers.", default: true, mod: {} },
      { id: "consumer", label: "Consumers pay ₹6,000 in instalments", desc: "Recovered through bills.", mod: { oneTime: -3, controversy: 12, groups: { labour: -2, middle: -1 } } },
      { id: "centre", label: "Seek full central RDSS grant", desc: "Depends on the Centre.", mod: { oneTime: -2, presidentRisk: 5, axes: { federal: -0.2 } } }
    ]},
    { id: "testing", name: "Meter accuracy", options: [
      { id: "third_party", label: "Third-party testing on complaint", desc: "Complaint-driven checks.", default: true, mod: {} },
      { id: "check_meters", label: "Check meters in 5% of homes", desc: "Proactive audits.", mod: { oneTime: 0.3, controversy: -6, groups: { middle: 1 } } },
      { id: "none", label: "No independent testing", desc: "Discom self-certifies.", mod: { controversy: 8, groups: { middle: -1 } } }
    ]}
  ]
},
{
  id: "digital_village_wifi_act",
  name: "Uttar Pradesh Digital Gram (Free Village Wi-Fi and e-Services) Bill, 2027",
  short: "Free Village Wi-Fi",
  cat: "infra", icon: "📶",
  controversy: 15, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 1.5, oneTime: 2,
  summary: "Provides free public Wi-Fi at all of UP's roughly 57,000 gram panchayat secretariats and delivers state services through panchayat-level Common Service Centres. Uses BharatNet fibre and requires electricity poles to carry telecom cables at a fixed rent.",
  real: "Builds on BharatNet, panchayat-level Common Service Centres and UP's e-District services",
  axes: { market: 0.3, welfare: 0.2 },
  jati: {},
  groups: { youth: 2, farmers: 1, middle: 1 },
  regions: {},
  planks: ["digital_up"],
  champions: ["BJP", "INC"],
  opponents: [],
  tags: ["rural", "youth"],
  clauses: [
    { id: "data", name: "Free data", options: [
      { id: "gb1", label: "1 GB free per user per day", desc: "Fair-use limit.", default: true, mod: {} },
      { id: "unlimited", label: "Unlimited free data", desc: "No cap.", mod: { cost: 1, groups: { youth: 1 } } },
      { id: "time_limited", label: "Free 30 minutes, then paid", desc: "Cheapest.", mod: { cost: -0.8, groups: { youth: -1 } } }
    ]},
    { id: "operator", name: "Operator", options: [
      { id: "bharatnet", label: "BharatNet / BSNL", desc: "Public network.", default: true, mod: {} },
      { id: "private", label: "Private telecom operator via tender", desc: "Faster rollout.", mod: { cost: -0.3, controversy: 4, axes: { market: 0.3 } } },
      { id: "panchayat_shg", label: "Panchayat-run with women SHG operators", desc: "Local ownership.", mod: { cost: 0.2, groups: { homemakers: 1 }, axes: { federal: 0.2 } } }
    ]},
    { id: "csc", name: "CSC operators", options: [
      { id: "open", label: "Selected through open process", desc: "No quota.", default: true, mod: {} },
      { id: "sc_obc_quota", label: "Half of CSC posts for SC/OBC youth", desc: "Reserved operator licences.", mod: { controversy: 5, jati: { jatav: 1, pasi: 1, other_obc: 1, nishad: 1, brahmin: -1 }, axes: { socialJustice: 0.3 } } },
      { id: "women_only", label: "Women operators only", desc: "BC Sakhi-style model.", mod: { groups: { homemakers: 1, youth: -1 } } }
    ]}
  ]
},
{
  id: "toll_exemption_local_act",
  name: "Uttar Pradesh State Highways and Expressways (Local Resident Toll Exemption) Bill, 2027",
  short: "Local Toll Exemption",
  cat: "infra", icon: "🚧",
  controversy: 42, money: false, courtRisk: 25, presidentRisk: 10,
  cost: 0.6, oneTime: 0,
  summary: "Exempts private vehicles registered nearby from tolls on state highways and UPEIDA expressways within 20 km of the owner's residence, with the state compensating concessionaires. Tractors and two-wheelers are exempted statewide.",
  real: "Fictional proposal reflecting farmer-union demands at toll plazas on the Yamuna and Purvanchal expressways",
  axes: { farmer: 0.4, welfare: 0.3, market: -0.3 },
  jati: {},
  groups: { farmers: 2, middle: 1, traders: 1 },
  regions: { west: 1 },
  planks: [],
  champions: ["RLD", "SP"],
  opponents: [],
  tags: ["populist", "rural"],
  clauses: [
    { id: "radius", name: "Exemption radius", options: [
      { id: "km20", label: "20 km from residence", desc: "Local commuters.", default: true, mod: {} },
      { id: "district", label: "Entire home district", desc: "Wider exemption.", mod: { cost: 0.5, controversy: 3, groups: { middle: 1 } } },
      { id: "km10", label: "10 km from residence", desc: "Narrow exemption.", mod: { cost: -0.1, groups: { farmers: -1 } } }
    ]},
    { id: "vehicles", name: "Vehicles", options: [
      { id: "private", label: "Private cars, tractors & two-wheelers", desc: "Personal vehicles.", default: true, mod: {} },
      { id: "tractors_only", label: "Only tractors & farm vehicles", desc: "Farm-focused.", mod: { cost: -0.1, groups: { middle: -1 } } },
      { id: "commercial_too", label: "Include local taxis & commercial vehicles", desc: "Benefits transporters.", mod: { cost: 0.6, groups: { traders: 1 } } }
    ]},
    { id: "compensation", name: "Concessionaire compensation", options: [
      { id: "state_pays", label: "State compensates concessionaires", desc: "Budget cost.", default: true, mod: {} },
      { id: "extend_concession", label: "Extend concession period instead", desc: "Longer tolling later.", mod: { cost: -0.4, controversy: 4, courtRisk: 10, axes: { market: 0.2 } } },
      { id: "none", label: "No compensation", desc: "Likely to be challenged in court.", mod: { cost: -0.4, courtRisk: 25, presidentRisk: 5 } }
    ]}
  ]
},

/* ============================== ENVIRONMENT ============================== */
{
  id: "groundwater_regulation_act",
  name: "Uttar Pradesh Ground Water (Management and Regulation) Amendment Bill, 2027",
  short: "Groundwater Regulation",
  cat: "environment", icon: "🚰",
  controversy: 62, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 0.3, oneTime: 0,
  summary: "Requires registration and metering of borewells in over-exploited blocks of districts such as Meerut, Baghpat, Agra, Mathura and Lucknow, and bans new commercial borewells without a permit. Industry and builders pay an extraction charge, and farmers in notified blocks get support to move from paddy to less water-intensive crops.",
  real: "Amends the UP Ground Water (Management and Regulation) Act, 2019",
  axes: { farmer: -0.3, market: -0.2 },
  jati: { jat: -1 },
  groups: { farmers: -2, traders: -1, middle: 1 },
  regions: { west: -2, awadh: -1 },
  planks: [],
  champions: ["INC"],
  opponents: ["RLD"],
  tags: ["controversial", "environment", "rural"],
  clauses: [
    { id: "farm_wells", name: "Farm borewells", options: [
      { id: "register_only", label: "Registration only", desc: "No charge on farmers.", default: true, mod: {} },
      { id: "meter_charge", label: "Metering & charge on large farm borewells", desc: "Prices water for big users.", mod: { cost: -0.5, controversy: 15, jati: { jat: -2, gujjar: -1 }, groups: { farmers: -2 }, axes: { farmer: -0.3 } } },
      { id: "exempt", label: "Farm borewells fully exempt", desc: "Farmers outside the law.", mod: { controversy: -15, groups: { farmers: 2 }, axes: { farmer: 0.3 } } }
    ]},
    { id: "industry", name: "Industry & builders", options: [
      { id: "charge", label: "Extraction charge on industry & builders", desc: "Per kilolitre charge.", default: true, mod: {} },
      { id: "double_charge", label: "Double charge in over-exploited blocks", desc: "Higher price where water is scarce.", mod: { cost: -0.4, controversy: 4, groups: { traders: -2 } } },
      { id: "ban_new", label: "Ban new industrial borewells in critical blocks", desc: "Hard limit.", mod: { controversy: 8, groups: { traders: -2 }, axes: { market: -0.3 } } }
    ]},
    { id: "crop_shift", name: "Crop diversification", options: [
      { id: "paddy_incentive", label: "₹7,000 per acre to switch from paddy", desc: "Voluntary incentive.", default: true, mod: {} },
      { id: "summer_paddy_ban", label: "Ban summer paddy in critical blocks", desc: "Mandatory restriction.", mod: { controversy: 12, jati: { jat: -1 }, groups: { farmers: -2 } } },
      { id: "none", label: "No diversification support", desc: "Saves money.", mod: { cost: -0.3, groups: { farmers: -1 } } }
    ]},
    { id: "recharge", name: "Recharge", options: [
      { id: "amrit_sarovar", label: "Amrit Sarovar ponds in every panchayat", desc: "Village ponds.", default: true, mod: {} },
      { id: "rooftop", label: "Mandatory rooftop harvesting in cities", desc: "Urban homes and offices.", mod: { oneTime: 0.3, controversy: 3, groups: { middle: -1 } } },
      { id: "check_dams", label: "MGNREGA-linked check dams in Bundelkhand", desc: "Targets the driest region.", mod: { cost: 0.4, regions: { bund: 2 }, groups: { labour: 1 } } }
    ]}
  ]
},
{
  id: "ganga_tannery_relocation_act",
  name: "Uttar Pradesh Ganga Pollution Control (Tanneries and Industrial Effluent) Bill, 2027",
  short: "Tannery Relocation",
  cat: "environment", icon: "🧪",
  controversy: 64, money: false, courtRisk: 25, presidentRisk: 5,
  cost: 0.4, oneTime: 3,
  summary: "Orders tanneries in Jajmau (Kanpur) and Unnao to relocate to a new leather park with a common effluent treatment plant and bans untreated discharge into the Ganga and Ramganga. Units that fail to comply face closure, and seasonal shutdowns are required during major bathing festivals such as the Magh Mela at Prayagraj.",
  real: "Draws on NGT orders on Kanpur tanneries (2017), Namami Gange and tannery closures ahead of the 2019 Kumbh",
  axes: { hindutva: 0.3, market: -0.2 },
  jati: { pasmanda: -3, jatav: -2, ashraf: -1, brahmin: 1 },
  groups: { labour: -3, traders: -2, middle: 1 },
  regions: { awadh: -1, rohil: -1 },
  planks: ["ganga_clean"],
  champions: ["BJP"],
  opponents: ["SP", "AIMIM", "BSP"],
  tags: ["controversial", "environment", "labour"],
  clauses: [
    { id: "relocation", name: "Relocation", options: [
      { id: "leather_park", label: "Move to a new leather park within 3 years", desc: "Clean slate.", default: true, mod: {} },
      { id: "upgrade_in_place", label: "Upgrade in place with zero-discharge CETP", desc: "Keeps the cluster intact.", mod: { oneTime: 1, controversy: -15, jati: { pasmanda: 2, jatav: 1 }, groups: { labour: 2, traders: 1 } } },
      { id: "close", label: "Close non-compliant tanneries within 1 year", desc: "Fast but harsh.", mod: { controversy: 15, jati: { pasmanda: -1, jatav: -1 }, groups: { labour: -2, traders: -1 }, axes: { hindutva: 0.2 } } }
    ]},
    { id: "workers", name: "Worker support", options: [
      { id: "package", label: "Retraining & 6-month wage support", desc: "Transition package.", default: true, mod: {} },
      { id: "none", label: "No worker package", desc: "Cheapest.", mod: { cost: -0.2, controversy: 8, groups: { labour: -2 } } },
      { id: "priority_plots", label: "Priority plots for SC & Pasmanda artisan units", desc: "Workers become owners in the new park.", mod: { cost: 0.1, controversy: 3, jati: { pasmanda: 2, jatav: 2, brahmin: -1 }, axes: { socialJustice: 0.3 } } }
    ]},
    { id: "festival_shutdown", name: "Seasonal shutdowns", options: [
      { id: "magh_kumbh", label: "Shutdown during Magh Mela & Kumbh", desc: "Cleaner river for snan days.", default: true, mod: {} },
      { id: "none", label: "No seasonal shutdowns", desc: "Year-round operation.", mod: { controversy: -6, jati: { brahmin: -1 }, groups: { traders: 1 }, axes: { hindutva: -0.2 } } },
      { id: "monthly_audit", label: "Shutdowns plus monthly discharge audits", desc: "Continuous monitoring.", mod: { cost: 0.1, controversy: 3, groups: { traders: -1 } } }
    ]}
  ]
},
{
  id: "stubble_burning_act",
  name: "Uttar Pradesh Crop Residue Management and Prevention of Stubble Burning Bill, 2027",
  short: "Stubble Burning Curbs",
  cat: "environment", icon: "🔥",
  controversy: 55, money: false, courtRisk: 15, presidentRisk: 10,
  cost: 0.8, oneTime: 0,
  summary: "Prohibits burning paddy and wheat residue, with fines linked to landholding and enforcement based on satellite fire alerts sent to lekhpals in western and central districts. Supplies residue machines and bio-decomposer to farmer groups and pays for stubble delivered to compressed biogas plants.",
  real: "Builds on the Commission for Air Quality Management Act, 2021 and UP's crop residue management scheme",
  axes: { farmer: -0.3, market: 0.1 },
  jati: { jat: -1, gujjar: -1 },
  groups: { farmers: -2, middle: 2 },
  regions: { west: -1 },
  planks: [],
  champions: ["BJP", "INC"],
  opponents: ["RLD"],
  tags: ["environment", "rural"],
  clauses: [
    { id: "penalty", name: "Penalty", options: [
      { id: "fine", label: "Fines of ₹2,500-15,000 by landholding", desc: "Environmental compensation.", default: true, mod: {} },
      { id: "fir_benefits", label: "FIR & loss of scheme benefits", desc: "Criminal and welfare sanctions.", mod: { controversy: 15, courtRisk: 10, jati: { jat: -1 }, groups: { farmers: -2 }, axes: { lawOrder: 0.3 } } },
      { id: "incentive_only", label: "No fines; ₹2,500 per acre for not burning", desc: "Carrot instead of stick.", mod: { cost: 1.2, controversy: -15, groups: { farmers: 3, middle: -1 } } }
    ]},
    { id: "machinery", name: "Machinery", options: [
      { id: "crhc", label: "Custom hiring centre in every block", desc: "Rent-a-machine model.", default: true, mod: {} },
      { id: "free_fpo", label: "Free machines to all FPOs", desc: "Fully subsidised.", mod: { cost: 0.6, oneTime: 1, groups: { farmers: 1 } } },
      { id: "subsidy50", label: "50% subsidy only", desc: "Farmers share the cost.", mod: { cost: -0.3, groups: { farmers: -1 } } }
    ]},
    { id: "market", name: "Stubble market", options: [
      { id: "cbg_purchase", label: "₹1,500 per tonne at biogas plants", desc: "Assured buyer.", default: true, mod: {} },
      { id: "ethanol", label: "Contracts with stubble-to-ethanol plants", desc: "Industrial demand.", mod: { cost: 0.2, oneTime: 1, groups: { traders: 1, farmers: 1 } } },
      { id: "none", label: "No purchase guarantee", desc: "Market decides.", mod: { cost: -0.3, groups: { farmers: -1 } } }
    ]}
  ]
},
{
  id: "plastic_ban_act",
  name: "Uttar Pradesh Plastic and Non-Biodegradable Waste (Ban and Extended Producer Responsibility) Bill, 2027",
  short: "Plastic Ban",
  cat: "environment", icon: "🛍️",
  controversy: 35, money: false, courtRisk: 15, presidentRisk: 10,
  cost: 0.1, oneTime: 0,
  summary: "Extends the ban on single-use plastic bags, cutlery and thermocol to all urban and rural local bodies and makes manufacturers and brand owners responsible for collecting packaging waste. Gives municipal bodies in cities such as Lucknow and Varanasi powers to seal shops and levy spot fines.",
  real: "Amends the UP Plastic and Other Non-Biodegradable Garbage (Regulation of Use and Disposal) Act, 2000 and builds on the 2018 ban",
  axes: { market: -0.2 },
  jati: {},
  groups: { traders: -2, middle: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "INC"],
  opponents: [],
  tags: ["environment", "urban"],
  clauses: [
    { id: "fines", name: "Penalties", options: [
      { id: "graded", label: "₹1,000-25,000 graded fines", desc: "Scaled to offence.", default: true, mod: {} },
      { id: "jail", label: "Jail for repeat bulk violators", desc: "Stronger deterrent.", mod: { controversy: 8, courtRisk: 5, groups: { traders: -1 }, axes: { lawOrder: 0.2 } } },
      { id: "warning_first", label: "Warning first, then fines", desc: "Softer start.", mod: { controversy: -5, groups: { traders: 1 } } }
    ]},
    { id: "small_traders", name: "Small traders", options: [
      { id: "same_rules", label: "Same rules for all", desc: "No exceptions.", default: true, mod: {} },
      { id: "cloth_bag_subsidy", label: "Cloth-bag subsidy for small vendors", desc: "Eases transition.", mod: { cost: 0.2, controversy: -4, groups: { traders: 1, labour: 1 } } },
      { id: "wholesale_only", label: "Enforce at manufacturer & wholesale level", desc: "Spares street vendors.", mod: { controversy: -6, groups: { traders: 1 } } }
    ]},
    { id: "epr", name: "Producer responsibility", options: [
      { id: "strict", label: "Brand owners collect 70% of packaging", desc: "High target.", default: true, mod: {} },
      { id: "soft", label: "Brand owners collect 40%", desc: "Gentler target.", mod: { controversy: -3, groups: { traders: 1 } } },
      { id: "waste_picker_coops", label: "Waste-picker cooperatives paid for collection", desc: "Formalises informal recyclers.", mod: { cost: 0.2, groups: { labour: 2 }, axes: { welfare: 0.1 } } }
    ]}
  ]
},
{
  id: "forest_rights_land_titles_act",
  name: "Uttar Pradesh Forest Dwellers and Tenant Cultivators (Land Titles) Bill, 2027",
  short: "Land Titles for Dwellers",
  cat: "environment", icon: "📜",
  controversy: 50, money: false, courtRisk: 25, presidentRisk: 20,
  cost: 0.4, oneTime: 0,
  summary: "Fast-tracks titles under the Forest Rights Act for Gond, Kol, Tharu, Baiga and Vantangiya communities in Sonbhadra, Mirzapur, Chandauli, Lakhimpur Kheri and Maharajganj. Orders a review of disputed land held by cooperative societies and opens a path to ownership for long-term tenant cultivators.",
  real: "Builds on the Forest Rights Act, 2006, revenue-village status for Vantangiya settlements (2017) and the 2019 Ubha (Sonbhadra) land dispute",
  axes: { socialJustice: 0.7, market: -0.3 },
  jati: { other_sc: 3, jatav: 1, nishad: 1, thakur: -1, brahmin: -1 },
  groups: { labour: 2, farmers: 1 },
  regions: { purva: 2, bund: 1 },
  planks: ["land_rights"],
  champions: ["SP", "BSP", "ASP", "INC"],
  opponents: [],
  tags: ["environment", "rural", "caste"],
  clauses: [
    { id: "claims", name: "Claims covered", options: [
      { id: "fra_only", label: "FRA claims decided by gram sabhas in 1 year", desc: "Forest-dweller titles only.", default: true, mod: {} },
      { id: "plus_tenants", label: "Plus bhumidhari for long-term tenants", desc: "Tenants after 12 years of cultivation gain ownership.", mod: { controversy: 12, courtRisk: 10, jati: { thakur: -1, brahmin: -1, yadav: -1, jatav: 1, other_sc: 1 }, groups: { labour: 1, farmers: -1 }, axes: { socialJustice: 0.2 } } },
      { id: "forest_dept", label: "Forest department verifies all claims", desc: "Slower, stricter verification.", mod: { controversy: -6, jati: { other_sc: -2 }, groups: { labour: -1 } } }
    ]},
    { id: "societies", name: "Cooperative-society land", options: [
      { id: "probe", label: "SIT probe into disputed society land", desc: "Investigation first.", default: true, mod: {} },
      { id: "cancel", label: "Cancel all questionable society transfers", desc: "Land returned to cultivators.", mod: { controversy: 10, courtRisk: 15, jati: { other_sc: 1, thakur: -1, brahmin: -1 } } },
      { id: "status_quo", label: "Leave society titles untouched", desc: "No reopening of old records.", mod: { controversy: -6, jati: { other_sc: -2 } } }
    ]},
    { id: "conservation", name: "Conservation areas", options: [
      { id: "community_forest", label: "Community forest management rights", desc: "Villagers manage forests.", default: true, mod: {} },
      { id: "exclude_reserves", label: "Exclude Dudhwa & Pilibhit tiger reserves", desc: "Wildlife areas off-limits.", mod: { controversy: -2, jati: { other_sc: -1 } } },
      { id: "plantation", label: "Compensatory plantation for every title", desc: "Green offset.", mod: { cost: 0.2, groups: { labour: 1 } } }
    ]}
  ]
},

/* ============================== FINANCE & TAXATION ============================== */
{
  id: "fuel_vat_hike_act",
  name: "Uttar Pradesh Value Added Tax (Petrol and Diesel Rate Revision) Bill, 2027",
  short: "Fuel VAT Hike",
  cat: "finance", icon: "⛽",
  controversy: 68, money: true, courtRisk: 5, presidentRisk: 0,
  cost: -4.5, oneTime: 0,
  summary: "Raises the VAT on petrol and diesel sold in UP to close a revenue gap, while keeping rates below neighbouring Rajasthan and Madhya Pradesh. Part of the additional revenue may be earmarked for specific purposes.",
  real: "Fictional proposal; UP levies VAT of roughly 19% on petrol and 17% on diesel under the UP VAT Act, 2008",
  axes: { welfare: -0.3, market: -0.1 },
  jati: {},
  groups: { farmers: -2, traders: -2, middle: -3, labour: -1 },
  regions: { west: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "RLD", "BSP"],
  tags: ["controversial", "tax", "fiscal"],
  clauses: [
    { id: "rate", name: "Increase", options: [
      { id: "pp3", label: "+3 percentage points", desc: "About ₹3 a litre.", default: true, mod: {} },
      { id: "pp1", label: "+1 percentage point", desc: "Token increase.", mod: { cost: 3, controversy: -15, groups: { middle: 1, farmers: 1 } } },
      { id: "pp5", label: "+5 percentage points", desc: "Large increase.", mod: { cost: -3, controversy: 12, groups: { middle: -1, traders: -1, farmers: -1 } } }
    ]},
    { id: "diesel", name: "Diesel", options: [
      { id: "both", label: "Petrol & diesel", desc: "Both fuels.", default: true, mod: {} },
      { id: "petrol_only", label: "Petrol only; diesel spared", desc: "Protects farmers and transporters.", mod: { cost: 1.5, controversy: -12, groups: { farmers: 2, traders: 1 } } },
      { id: "tractor_rebate", label: "Diesel rebate for tractors via DBT", desc: "Refund to registered farmers.", mod: { cost: 0.8, controversy: -5, groups: { farmers: 2 } } }
    ]},
    { id: "earmark", name: "Use of revenue", options: [
      { id: "general", label: "General revenue", desc: "No earmark.", default: true, mod: {} },
      { id: "rural_roads", label: "50% earmarked for rural roads", desc: "Visible use of the money.", mod: { controversy: -4, groups: { farmers: 1 }, axes: { farmer: 0.1 } } },
      { id: "pension_fund", label: "Earmarked for the pension fund", desc: "Funds employee pensions.", mod: { controversy: -2, groups: { govtemp: 2, middle: -1 } } }
    ]},
    { id: "sunset", name: "Duration", options: [
      { id: "permanent", label: "Permanent", desc: "No sunset.", default: true, mod: {} },
      { id: "sunset2", label: "Automatic sunset after 2 years", desc: "Temporary measure.", mod: { cost: 1, controversy: -6 } },
      { id: "crude_linked", label: "Auto-reduced when crude exceeds $90", desc: "Cushions price spikes.", mod: { cost: 0.8, controversy: -6, groups: { middle: 1 } } }
    ]}
  ]
},
{
  id: "gau_cess_fuel_act",
  name: "Uttar Pradesh Gau Kalyan Upkar (Cow Welfare Cess) Bill, 2027",
  short: "Gau Kalyan Cess",
  cat: "finance", icon: "🐮",
  controversy: 70, money: true, courtRisk: 20, presidentRisk: 10,
  cost: -0.2, oneTime: 0,
  summary: "Levies a cow-welfare cess of ₹1 a litre on petrol and diesel to fund gaushalas and the stray-cattle adoption scheme. Proceeds go into a dedicated Gau Seva Kosh audited annually, with district-wise grants to shelters.",
  real: "Inspired by UP's 2019 decision to raise funds for cow shelters through a special fee on liquor and a share of mandi and toll revenues",
  axes: { hindutva: 0.7, welfare: -0.1, farmer: 0.2 },
  jati: { brahmin: 2, thakur: 1, vaishya: 1, pasmanda: -2, ashraf: -2 },
  groups: { middle: -2, traders: -2, farmers: 1 },
  regions: { bund: 1 },
  planks: ["stray_cattle", "cow_protection"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "AIMIM", "INC"],
  tags: ["controversial", "tax", "communal"],
  clauses: [
    { id: "base", name: "What is taxed", options: [
      { id: "fuel_r1", label: "₹1 a litre on petrol & diesel", desc: "Broad base.", default: true, mod: {} },
      { id: "liquor_only", label: "On liquor sales only", desc: "As in the 2019 approach.", mod: { cost: 0.6, controversy: -12, groups: { middle: 1, traders: 1 } } },
      { id: "mandi_toll", label: "0.5% on mandi trade + toll revenue", desc: "Farmers and transport pay.", mod: { cost: 0.2, controversy: -5, groups: { farmers: -1, traders: -1 } } }
    ]},
    { id: "use", name: "Use of proceeds", options: [
      { id: "gaushala", label: "Gaushalas & adoption allowance", desc: "Shelter-focused.", default: true, mod: {} },
      { id: "farmer_comp", label: "Half to crop-damage compensation", desc: "Directly helps farmers.", mod: { controversy: -6, groups: { farmers: 2 }, axes: { farmer: 0.2, hindutva: -0.1 } } },
      { id: "cow_economy", label: "Cow-based industries & natural farming", desc: "Biogas, compost and dairy.", mod: { cost: 0.1, axes: { hindutva: 0.2, market: 0.1 } } }
    ]},
    { id: "governance", name: "Who gets grants", options: [
      { id: "trust_grants", label: "Registered gaushala trusts", desc: "Private and religious trusts.", default: true, mod: {} },
      { id: "govt_run", label: "Only government-run shelters", desc: "Public control.", mod: { controversy: -4, courtRisk: -5, axes: { market: -0.2 } } },
      { id: "headcount_audit", label: "Geo-tagged headcount audit before release", desc: "Anti-leakage check.", mod: { cost: 0.05, controversy: -3, groups: { middle: 1 } } }
    ]}
  ]
},
{
  id: "liquor_excise_privatisation_act",
  name: "Uttar Pradesh Excise (Retail Licensing Reform and Liberalisation) Bill, 2027",
  short: "Excise Liberalisation",
  cat: "finance", icon: "🍾",
  controversy: 65, money: false, courtRisk: 20, presidentRisk: 5,
  cost: -5, oneTime: 0,
  summary: "Replaces the annual lottery of country-liquor, beer and model shops with multi-year e-auctioned retail licences, allows premium vends in malls and permits home delivery in Noida, Ghaziabad and Lucknow. Lowers duty on low-alcohol beverages and raises it on country liquor to shift consumption.",
  real: "Builds on UP's 2025-26 excise policy of e-lottery for composite shops and recalls the Delhi Excise Policy 2021-22 controversy",
  axes: { market: 0.8, hindutva: -0.2, lawOrder: -0.1 },
  jati: {},
  groups: { traders: 2, middle: 1, homemakers: -3, labour: -1 },
  regions: { west: 1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SBSP", "INC", "SP"],
  tags: ["controversial", "privatisation", "tax", "urban"],
  clauses: [
    { id: "allocation", name: "Licence allocation", options: [
      { id: "e_auction", label: "Multi-year e-auction of licences", desc: "Maximises revenue.", default: true, mod: {} },
      { id: "e_lottery", label: "Annual e-lottery (status quo)", desc: "Wider spread of licensees.", mod: { cost: 2, controversy: -10, groups: { traders: -1 } } },
      { id: "state_wholesale", label: "State wholesale corporation + private retail", desc: "Tamil Nadu-style control of supply.", mod: { cost: -1, controversy: 5, axes: { market: -0.2 } } }
    ]},
    { id: "home_delivery", name: "Home delivery", options: [
      { id: "metros", label: "Home delivery in Noida, Ghaziabad & Lucknow", desc: "Urban pilot.", default: true, mod: {} },
      { id: "none", label: "No home delivery", desc: "Shops only.", mod: { cost: 0.5, controversy: -12, groups: { homemakers: 2, middle: -1 } } },
      { id: "statewide", label: "Statewide home delivery", desc: "Full liberalisation.", mod: { cost: -0.5, controversy: 12, groups: { homemakers: -2, middle: 1 } } }
    ]},
    { id: "shop_location", name: "Shop location rules", options: [
      { id: "distance", label: "No shops within 500 m of temples & schools", desc: "Standard distance rule.", default: true, mod: {} },
      { id: "pilgrim_dry", label: "Dry zones in Ayodhya, Mathura-Vrindavan & Kashi", desc: "Extends existing pilgrim-town bans.", mod: { cost: 0.4, controversy: -5, jati: { brahmin: 1 }, axes: { hindutva: 0.4 } } },
      { id: "relaxed", label: "Distance rule relaxed in malls & highways", desc: "More outlets.", mod: { cost: -0.4, controversy: 8, groups: { traders: 1, homemakers: -1 } } }
    ]},
    { id: "reservation", name: "Licence reservation", options: [
      { id: "none", label: "No licence reservation", desc: "Open to all bidders.", default: true, mod: {} },
      { id: "sc_obc_quota", label: "Licence quota for SC/OBC applicants", desc: "Reserved retail licences.", mod: { controversy: 6, jati: { jatav: 1, pasi: 1, other_obc: 1 }, axes: { socialJustice: 0.3 } } }
    ]}
  ]
},
{
  id: "state_lottery_act",
  name: "Uttar Pradesh State Lotteries (Regulation and Welfare Fund) Bill, 2027",
  short: "State Lottery",
  cat: "finance", icon: "🎟️",
  controversy: 64, money: false, courtRisk: 15, presidentRisk: 15,
  cost: -1.5, oneTime: 0,
  summary: "Authorises a state-run paper lottery sold through licensed agents, as permitted under the Lotteries (Regulation) Act, 1998, with public draws in Lucknow. Net proceeds go to a welfare fund for health and education schemes.",
  real: "Fictional proposal modelled on the Kerala State Lotteries; UP does not currently run a state lottery",
  axes: { market: 0.4, welfare: 0.2 },
  jati: {},
  groups: { homemakers: -2, labour: -1, middle: -1, traders: 1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SBSP", "SP", "AIMIM"],
  tags: ["controversial", "fiscal"],
  clauses: [
    { id: "format", name: "Format", options: [
      { id: "paper", label: "Paper tickets only", desc: "Traditional lottery.", default: true, mod: {} },
      { id: "online", label: "Online & app-based lottery", desc: "Higher sales, higher addiction risk.", mod: { cost: -1.5, controversy: 15, presidentRisk: 10, groups: { youth: -1, homemakers: -1 } } },
      { id: "bumper_only", label: "Festival bumper draws only", desc: "A few big draws a year.", mod: { cost: 0.5, controversy: -5 } }
    ]},
    { id: "use_of_funds", name: "Use of proceeds", options: [
      { id: "health_edu", label: "Health & education welfare fund", desc: "Earmarked fund.", default: true, mod: {} },
      { id: "medical_aid", label: "Medical aid fund for poor patients", desc: "Kerala Karunya-style aid.", mod: { controversy: -6, groups: { labour: 1, homemakers: 1 } } },
      { id: "general", label: "General revenue", desc: "No earmark.", mod: { cost: -0.3, controversy: 5 } }
    ]},
    { id: "agents", name: "Agents", options: [
      { id: "open_licence", label: "Open agent licensing", desc: "Anyone may apply.", default: true, mod: {} },
      { id: "divyang_widow", label: "Agent licences reserved for divyang & widows", desc: "Livelihood for vulnerable groups.", mod: { controversy: -6, groups: { labour: 1, homemakers: 1 }, axes: { welfare: 0.1 } } },
      { id: "coop", label: "Sold through cooperative societies", desc: "No private agents.", mod: { controversy: -2, axes: { market: -0.2 } } }
    ]},
    { id: "limits", name: "Safeguards", options: [
      { id: "ticket_cap", label: "Maximum ticket price ₹100", desc: "Limits losses.", default: true, mod: {} },
      { id: "no_cap", label: "No ticket price cap", desc: "Higher revenue.", mod: { cost: -0.5, controversy: 6 } },
      { id: "age21", label: "Sales only to 21+, none near schools", desc: "Stricter safeguards.", mod: { cost: 0.2, controversy: -4 } }
    ]}
  ]
},
{
  id: "fiscal_responsibility_amendment_act",
  name: "Uttar Pradesh Fiscal Responsibility and Budget Management (Amendment) Bill, 2027",
  short: "Fiscal Responsibility",
  cat: "finance", icon: "📊",
  controversy: 35, money: false, courtRisk: 0, presidentRisk: 10,
  cost: 0, oneTime: 0,
  summary: "Revises the state's fiscal deficit target and debt ceiling under the 2004 FRBM law and requires a medium-term fiscal plan, disclosure of off-budget borrowing by state corporations and a cap on guarantees. An independent fiscal council reports to the Vidhan Sabha on whether targets are met.",
  real: "Amends the UP Fiscal Responsibility and Budget Management Act, 2004",
  axes: { welfare: -0.5, market: 0.4, federal: 0.1 },
  jati: {},
  groups: { middle: 1, traders: 1, govtemp: -1 },
  regions: {},
  planks: [],
  champions: ["BJP", "INC"],
  opponents: [],
  tags: ["fiscal", "reform"],
  clauses: [
    { id: "deficit", name: "Deficit target", options: [
      { id: "d3", label: "Fiscal deficit target 3% of GSDP", desc: "Finance Commission norm.", default: true, mod: {} },
      { id: "d3_5", label: "3.5% with an escape clause for capex", desc: "More room for spending.", mod: { controversy: -5, groups: { govtemp: 1 }, axes: { welfare: 0.2 } } },
      { id: "d2_5", label: "2.5% hard ceiling", desc: "Forces spending cuts.", mod: { cost: -3, controversy: 10, groups: { govtemp: -1, labour: -1 }, axes: { welfare: -0.2 } } }
    ]},
    { id: "disclosure", name: "Disclosure", options: [
      { id: "full", label: "Disclose off-budget & PSU borrowings", desc: "Full transparency.", default: true, mod: {} },
      { id: "guarantees_only", label: "Disclose only guaranteed borrowings", desc: "Partial transparency.", mod: { controversy: -3 } }
    ]},
    { id: "council", name: "Oversight body", options: [
      { id: "independent", label: "Independent fiscal council", desc: "Experts appointed for fixed terms.", default: true, mod: {} },
      { id: "finance_dept", label: "Finance department committee", desc: "Internal review.", mod: { cost: -0.02, controversy: -4 } },
      { id: "retired_auditor", label: "Council chaired by a retired audit official", desc: "Audit-led oversight.", mod: { cost: 0.02, controversy: 2 } }
    ]},
    { id: "new_schemes", name: "New schemes", options: [
      { id: "none", label: "No restriction on new schemes", desc: "Government discretion.", default: true, mod: {} },
      { id: "cost_note", label: "Fiscal-impact note for every new scheme", desc: "Costing tabled in the House.", mod: { controversy: 4, groups: { middle: 1 }, axes: { welfare: -0.2 } } },
      { id: "cash_cap", label: "New cash schemes capped at 5% of revenue", desc: "Limits freebies.", mod: { cost: -2, controversy: 12, groups: { labour: -1, homemakers: -1 }, axes: { welfare: -0.3 } } }
    ]}
  ]
},
{
  id: "stamp_duty_women_rebate_act",
  name: "Indian Stamp (Uttar Pradesh Amendment) Bill, 2027",
  short: "Stamp Duty Rebate",
  cat: "finance", icon: "🏠",
  controversy: 20, money: true, courtRisk: 0, presidentRisk: 5,
  cost: 0.6, oneTime: 0,
  summary: "Raises the stamp duty concession on property registered in a woman's name and lifts the property-value ceiling for the concession. Also caps stamp duty on partition and gift deeds between close relatives to encourage registration of family land.",
  real: "Builds on UP's 1% stamp duty rebate for women buyers and its capped duty on gift deeds within families",
  axes: { welfare: 0.2, market: 0.2 },
  jati: {},
  groups: { homemakers: 2, middle: 2, traders: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "INC"],
  opponents: [],
  tags: ["gender", "tax", "urban"],
  clauses: [
    { id: "rebate", name: "Rebate for women", options: [
      { id: "pp2", label: "2% rebate for women buyers", desc: "Doubles the concession.", default: true, mod: {} },
      { id: "pp1", label: "Keep 1% rebate, raise ceiling only", desc: "Smaller change.", mod: { cost: -0.3 } },
      { id: "pp3", label: "3% rebate", desc: "Large concession.", mod: { cost: 0.4, controversy: 3, groups: { homemakers: 1 } } }
    ]},
    { id: "ceiling", name: "Property value ceiling", options: [
      { id: "l50", label: "Property up to ₹50 lakh", desc: "Covers most urban flats.", default: true, mod: {} },
      { id: "l10", label: "Up to ₹10 lakh only", desc: "Targets small properties.", mod: { cost: -0.4, groups: { middle: -1 }, axes: { socialJustice: 0.1 } } },
      { id: "none", label: "No ceiling", desc: "Benefits wealthier buyers too.", mod: { cost: 0.5, controversy: 4, groups: { middle: 1 } } }
    ]},
    { id: "family_deeds", name: "Family deeds", options: [
      { id: "cap5000", label: "Partition & gift deeds capped at ₹5,000", desc: "Cheap family transfers.", default: true, mod: {} },
      { id: "full_duty", label: "Full duty on family deeds", desc: "More revenue.", mod: { cost: -0.5, groups: { farmers: -1, middle: -1 } } },
      { id: "zero_daughters", label: "Zero duty on land transferred to daughters", desc: "Encourages daughters' inheritance.", mod: { cost: 0.2, controversy: 6, groups: { homemakers: 2, farmers: -1 }, jati: { jat: -1 } } }
    ]}
  ]
}

);
