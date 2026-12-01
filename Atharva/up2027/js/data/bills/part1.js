const BILLS = [

/* ============================== AGRICULTURE ============================== */
{
  id: "msp_guarantee_act",
  name: "Uttar Pradesh Minimum Support Price (Legal Guarantee) Bill, 2027",
  short: "MSP Guarantee",
  cat: "agri", icon: "🌾",
  controversy: 70, money: false, courtRisk: 25, presidentRisk: 30,
  cost: 8, oneTime: 0,
  summary: "Makes it a legal right for UP farmers to receive at least the Centre-notified Minimum Support Price for notified crops, whether sold at a government purchase centre or to a private buyer. Creates a state Price Assurance Fund and a price-deficiency mechanism run through mandis from Shamli to Ghazipur.",
  real: "Fictional proposal, drawing on the 2020-21 farmer agitation's demand for a statutory MSP",
  axes: { farmer: 1, market: -0.5, welfare: 0.4, federal: 0.3 },
  jati: { jat: 3, gujjar: 2, yadav: 2, kurmi: 2, maurya: 1, lodh: 1 },
  groups: { farmers: 4, traders: -3, middle: -1 },
  regions: { west: 2, rohil: 1 },
  planks: ["msp_guarantee"],
  champions: ["RLD", "SP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "flagship", "populist", "fiscal", "rural"],
  clauses: [
    { id: "coverage", name: "Crops covered", options: [
      { id: "wheat_paddy", label: "Wheat & paddy only", desc: "Cheapest; leaves out cane, pulses and oilseeds.", default: true, mod: {} },
      { id: "all_notified", label: "All 22 notified crops", desc: "Every crop with a central MSP gets a legal floor, including Bundelkhand pulses.", mod: { cost: 6, controversy: 5, groups: { farmers: 2 }, axes: { welfare: 0.2 }, regions: { bund: 1 } } },
      { id: "plus_cane", label: "Wheat, paddy + sugarcane FRP-linked floor", desc: "Adds a statutory cane price floor tied to the FRP.", mod: { cost: 2, jati: { jat: 1, gujjar: 1 }, regions: { west: 1 } } }
    ]},
    { id: "enforcement", name: "Enforcement", options: [
      { id: "price_deficiency", label: "State pays the gap below MSP", desc: "Farmers selling below MSP get the difference by DBT.", default: true, mod: {} },
      { id: "criminal_penalty", label: "Buying below MSP made an offence", desc: "Traders face prosecution for purchases below MSP.", mod: { controversy: 12, courtRisk: 20, groups: { traders: -3, farmers: 1 }, axes: { market: -0.3 } } },
      { id: "state_procurement", label: "State agencies buy all produce offered", desc: "Open-ended procurement through PCF, UPSS and mandi samitis.", mod: { cost: 7, oneTime: 3, groups: { farmers: 2 }, axes: { market: -0.3, welfare: 0.2 } } }
    ]},
    { id: "funding", name: "Funding source", options: [
      { id: "general_budget", label: "State budget", desc: "Paid from general revenue.", default: true, mod: {} },
      { id: "mandi_cess", label: "2% cess on private mandi purchases", desc: "Traders and processors fund the price floor.", mod: { cost: -1.5, controversy: 3, groups: { traders: -2 } } },
      { id: "centre_share", label: "Seek 50% central share", desc: "Bill conditions full rollout on central co-funding.", mod: { cost: -3, controversy: 2, presidentRisk: 10, axes: { federal: 0.3 } } }
    ]},
    { id: "rollout", name: "Rollout", options: [
      { id: "immediate", label: "From the next rabi season", desc: "Applies statewide immediately.", default: true, mod: {} },
      { id: "phased", label: "Phased over three seasons", desc: "Starts with wheat, then paddy, then other crops.", mod: { cost: -3, controversy: -5, groups: { farmers: -1 } } },
      { id: "smallholder_first", label: "Only farmers below 5 acres", desc: "Targets small and marginal growers.", mod: { cost: -2.5, jati: { jat: -1 }, groups: { farmers: -1 }, axes: { socialJustice: 0.2 } } }
    ]}
  ]
},
{
  id: "farm_loan_waiver_act",
  name: "Uttar Pradesh Kisan Rin Mochan (Farm Loan Waiver) Bill, 2027",
  short: "Farm Loan Waiver",
  cat: "agri", icon: "💸",
  controversy: 64, money: false, courtRisk: 10, presidentRisk: 15,
  cost: 0.6, oneTime: 36,
  summary: "Waives outstanding crop loans of small and marginal farmers with commercial, regional rural and cooperative banks, with the state repaying lenders in instalments. Follows the template of the 2017 Fasal Rin Mochan Yojana, which covered about 86 lakh farmers.",
  real: "Modelled on UP's Fasal Rin Mochan Yojana, 2017 (about ₹36,000 crore, waiver up to ₹1 lakh)",
  axes: { welfare: 0.8, farmer: 1, market: -0.3 },
  jati: { yadav: 2, kurmi: 2, maurya: 2, lodh: 2, jat: 2, gujjar: 1, nishad: 1, pal: 1 },
  groups: { farmers: 4, labour: 1, middle: -2, traders: -1, govtemp: -1 },
  regions: { bund: 2, purva: 1 },
  planks: ["farm_loan_waiver"],
  champions: ["SP", "INC", "RLD"],
  opponents: ["BJP"],
  tags: ["controversial", "flagship", "populist", "fiscal", "rural"],
  clauses: [
    { id: "ceiling", name: "Waiver ceiling", options: [
      { id: "upto_1lakh", label: "Up to ₹1 lakh per farmer", desc: "Same ceiling as 2017.", default: true, mod: {} },
      { id: "upto_2lakh", label: "Up to ₹2 lakh per farmer", desc: "Doubles the ceiling, covering most tractor-owning families.", mod: { oneTime: 22, controversy: 4, groups: { farmers: 2 }, jati: { jat: 1 } } },
      { id: "full_waiver", label: "All crop loans, no ceiling", desc: "Complete write-off of outstanding crop loans.", mod: { oneTime: 45, controversy: 10, groups: { farmers: 2, middle: -2 }, axes: { welfare: 0.2 } } }
    ]},
    { id: "eligibility", name: "Who is eligible", options: [
      { id: "small_marginal", label: "Small & marginal farmers (up to 2 ha)", desc: "Excludes larger landholders.", default: true, mod: {} },
      { id: "all_farmers", label: "All farmers regardless of landholding", desc: "Includes large landowners.", mod: { oneTime: 8, jati: { jat: 1, thakur: 1 }, groups: { farmers: 1 }, axes: { socialJustice: -0.2 } } },
      { id: "sc_st_obc_priority", label: "First tranche for SC/ST/OBC farmers", desc: "Dalit and backward farmers paid first.", mod: { jati: { jatav: 2, pasi: 1, other_sc: 1, thakur: -1, brahmin: -1 }, axes: { socialJustice: 0.4 } } }
    ]},
    { id: "lenders", name: "Loans covered", options: [
      { id: "all_banks", label: "All banks & cooperatives", desc: "Commercial, RRB and cooperative loans.", default: true, mod: {} },
      { id: "coop_only", label: "Cooperative bank loans only", desc: "Limits the waiver to state-controlled lenders.", mod: { oneTime: -20, controversy: -6, presidentRisk: -10, groups: { farmers: -2 } } },
      { id: "plus_moneylender", label: "Also settle moneylender debts via tribunals", desc: "Debt-relief tribunals scale down informal loans.", mod: { oneTime: 6, courtRisk: 20, controversy: 6, groups: { traders: -2, labour: 2, farmers: 1 } } }
    ]},
    { id: "funding", name: "Funding", options: [
      { id: "budget_borrowing", label: "Budget plus market borrowing", desc: "Paid over two budgets.", default: true, mod: {} },
      { id: "kisan_bonds", label: "Special Kisan bonds over five years", desc: "Spreads the cost into annual interest and repayments.", mod: { oneTime: -15, cost: 2.5, axes: { welfare: 0.1 } } },
      { id: "cut_capex", label: "Cut expressway capex to pay", desc: "Defers infrastructure projects.", mod: { oneTime: -10, groups: { traders: -2, middle: -1 }, axes: { market: -0.2 } } }
    ]}
  ]
},
{
  id: "contract_farming_act",
  name: "Uttar Pradesh Agricultural Produce and Livestock Contract Farming (Promotion and Facilitation) Amendment Bill, 2027",
  short: "Contract Farming",
  cat: "agri", icon: "📝",
  controversy: 66, money: false, courtRisk: 20, presidentRisk: 25,
  cost: 0.2, oneTime: 0.3,
  summary: "Allows agribusinesses, food processors and exporters to sign pre-sowing purchase contracts with farmers and farmer producer organisations, registered with an authority in each district. Disputes go to a sub-divisional mechanism rather than civil courts, and contracted produce is exempt from mandi fee.",
  real: "Builds on the Centre's Model Agricultural Produce and Livestock Contract Farming Act, 2018, which UP was among the first states to adopt",
  axes: { market: 0.8, farmer: -0.3, federal: -0.2 },
  jati: { jat: -2, gujjar: -1, yadav: -1, kurmi: 1, maurya: 1 },
  groups: { farmers: -2, traders: 2, middle: 1 },
  regions: { west: -2 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "RLD", "INC", "ASP"],
  tags: ["controversial", "reform", "rural", "privatisation"],
  clauses: [
    { id: "price_floor", name: "Contract price floor", options: [
      { id: "none", label: "No price floor", desc: "Price fixed freely in the contract.", default: true, mod: {} },
      { id: "msp_floor", label: "Contract price never below MSP", desc: "Meets the core demand of farm unions.", mod: { controversy: -12, groups: { farmers: 2, traders: -2 }, axes: { market: -0.3 } } },
      { id: "market_linked", label: "Floor plus share of market upside", desc: "Guaranteed price with a bonus if mandi rates rise.", mod: { controversy: -6, groups: { farmers: 1 } } }
    ]},
    { id: "disputes", name: "Dispute resolution", options: [
      { id: "sdm_board", label: "SDM-level conciliation board", desc: "Fast but administrative.", default: true, mod: {} },
      { id: "civil_courts", label: "Farmers may approach civil courts", desc: "Restores the right to sue.", mod: { controversy: -6, courtRisk: -10, groups: { farmers: 1, traders: -1 } } },
      { id: "arbitration", label: "Binding private arbitration", desc: "Industry-preferred route.", mod: { controversy: 6, groups: { farmers: -1, traders: 1 }, axes: { market: 0.2 } } }
    ]},
    { id: "land_safeguard", name: "Land safeguard", options: [
      { id: "no_land_transfer", label: "No lease or mortgage of farmer land", desc: "Sponsors can buy produce only.", default: true, mod: {} },
      { id: "allow_lease", label: "Sponsors may lease land up to 5 years", desc: "Enables corporate farming blocks.", mod: { controversy: 10, jati: { jat: -1, thakur: 1 }, groups: { farmers: -1 }, axes: { market: 0.3 } } },
      { id: "fpo_only", label: "Contracts only through FPOs", desc: "Farmers bargain collectively.", mod: { controversy: -5, groups: { farmers: 1, traders: -1 }, axes: { market: -0.2, socialJustice: 0.1 } } }
    ]},
    { id: "mandi_fee", name: "Mandi fee on contracted produce", options: [
      { id: "exempt", label: "Fully exempt", desc: "Cheaper for buyers; mandis lose income.", default: true, mod: {} },
      { id: "levy_half", label: "Half mandi fee", desc: "Shares the burden.", mod: { cost: -0.3, controversy: -2, groups: { traders: -1 } } },
      { id: "full_fee", label: "Full mandi fee applies", desc: "Protects mandi samiti revenue.", mod: { cost: -0.6, groups: { traders: -2, farmers: 1 }, axes: { market: -0.2 } } }
    ]}
  ]
},
{
  id: "sugarcane_dues_act",
  name: "Uttar Pradesh Sugarcane (Regulation of Supply and Purchase) Amendment Bill, 2027",
  short: "Cane Dues in 14 Days",
  cat: "agri", icon: "🎋",
  controversy: 42, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 1.5, oneTime: 4,
  summary: "Requires sugar mills to clear the cane price within 14 days of purchase, with 15% annual interest on delays and recovery action against defaulting mills. A state Cane Price Stabilisation Fund lends to mills in crisis so that growers in Meerut, Muzaffarnagar, Bijnor and Lakhimpur Kheri are paid on time.",
  real: "Amends the UP Sugarcane (Regulation of Supply and Purchase) Act, 1953; cane arrears are a recurring West UP issue",
  axes: { farmer: 0.9, market: -0.3 },
  jati: { jat: 3, gujjar: 2, maurya: 1, kurmi: 1, pasmanda: 1 },
  groups: { farmers: 3, traders: -1 },
  regions: { west: 3, rohil: 1, awadh: 1 },
  planks: ["sugarcane_dues"],
  champions: ["RLD", "SP"],
  opponents: [],
  tags: ["populist", "rural"],
  clauses: [
    { id: "deadline", name: "Payment deadline", options: [
      { id: "d14", label: "Within 14 days", desc: "Matches the 1953 Act's intent.", default: true, mod: {} },
      { id: "d7", label: "Within 7 days", desc: "Stricter; mills will need working capital.", mod: { cost: 0.5, controversy: 4, groups: { farmers: 1, traders: -1 } } },
      { id: "d30", label: "30 days, interest from day 15", desc: "Gives mills breathing room.", mod: { cost: -0.5, controversy: -4, groups: { farmers: -1 } } }
    ]},
    { id: "sap_hike", name: "State Advised Price", options: [
      { id: "no_hike", label: "SAP unchanged this season", desc: "Payment discipline only.", default: true, mod: {} },
      { id: "hike_25", label: "Raise SAP by ₹25 per quintal", desc: "Moderate hike.", mod: { cost: 1.2, groups: { farmers: 1 }, jati: { jat: 1 }, regions: { west: 1 } } },
      { id: "hike_50", label: "Raise SAP by ₹50 per quintal", desc: "Big hike; mills protest.", mod: { cost: 2.5, controversy: 3, groups: { farmers: 2, traders: -1 }, jati: { jat: 2, gujjar: 1 }, axes: { farmer: 0.1 } } }
    ]},
    { id: "penalty", name: "Action against defaulting mills", options: [
      { id: "interest_only", label: "15% interest on delayed dues", desc: "Financial penalty only.", default: true, mod: {} },
      { id: "stock_attachment", label: "Attach sugar stocks & issue recovery", desc: "District collectors may seize stock.", mod: { controversy: 6, courtRisk: 10, groups: { farmers: 1, traders: -1 }, axes: { lawOrder: 0.2 } } },
      { id: "take_over", label: "State may take over chronic defaulters", desc: "Management handed to the cane department.", mod: { cost: 0.8, controversy: 10, courtRisk: 15, axes: { market: -0.4 } } }
    ]},
    { id: "fund", name: "Stabilisation fund", options: [
      { id: "state_fund", label: "₹4,000 crore state revolving fund", desc: "Budget-funded bridge loans to mills.", default: true, mod: {} },
      { id: "mill_levy", label: "Fund financed by levy on molasses & ethanol", desc: "Mills pay into the fund.", mod: { oneTime: -3, controversy: 3, courtRisk: 5, groups: { traders: -1 } } },
      { id: "no_fund", label: "No fund; rely on penalties", desc: "Saves money but risks arrears.", mod: { oneTime: -4, groups: { farmers: -1 } } }
    ]}
  ]
},
{
  id: "stray_cattle_compensation_act",
  name: "Uttar Pradesh Nirashrit Govansh (Stray Cattle) Crop Damage Compensation and Gaushala Bill, 2027",
  short: "Stray Cattle Relief",
  cat: "agri", icon: "🐄",
  controversy: 60, money: false, courtRisk: 15, presidentRisk: 5,
  cost: 3, oneTime: 1.5,
  summary: "Entitles farmers to compensation from the district administration for crops destroyed by stray cattle, assessed by the lekhpal within 72 hours. Expands block-level cow shelters, makes ear-tagging compulsory and fines owners who abandon cattle.",
  real: "Builds on the Mukhyamantri Nirashrit/Besahara Govansh Sahbhagita Yojana (2019) and the UP Prevention of Cow Slaughter (Amendment) Act, 2020",
  axes: { farmer: 0.6, hindutva: 0.2, welfare: 0.3 },
  jati: { lodh: 2, kurmi: 1, yadav: 1, pal: 1, maurya: 1, thakur: 1, brahmin: 1 },
  groups: { farmers: 3, labour: 1 },
  regions: { bund: 3, awadh: 1, purva: 1 },
  planks: ["stray_cattle"],
  champions: ["SP", "BJP", "RLD"],
  opponents: [],
  tags: ["controversial", "rural", "populist"],
  clauses: [
    { id: "compensation", name: "Compensation rate", options: [
      { id: "per_bigha", label: "₹3,000 per bigha damaged, capped", desc: "Simple flat rate.", default: true, mod: {} },
      { id: "full_value", label: "Full crop value at MSP", desc: "Generous; needs field verification.", mod: { cost: 2.5, controversy: 3, groups: { farmers: 2 } } },
      { id: "insurance_link", label: "Via a PM Fasal Bima add-on cover", desc: "Shifts risk to insurers.", mod: { cost: -1.5, groups: { farmers: -1 }, axes: { federal: -0.2 } } }
    ]},
    { id: "shelters", name: "Cow shelters", options: [
      { id: "block_gaushala", label: "One large gaushala per block", desc: "State-run shelters.", default: true, mod: {} },
      { id: "village_cluster", label: "Shelter for every 5 gram panchayats", desc: "Dense network, higher cost.", mod: { cost: 1.5, oneTime: 2, groups: { farmers: 1 }, axes: { hindutva: 0.1 } } },
      { id: "ngo_run", label: "Hand shelters to trusts and NGOs", desc: "Per-head grant to private operators.", mod: { cost: -1, controversy: 4, axes: { market: 0.2, hindutva: 0.2 } } }
    ]},
    { id: "cattle_trade", name: "Cattle trade rules", options: [
      { id: "status_quo", label: "Existing trade restrictions remain", desc: "No change to the 2020 Act.", default: true, mod: {} },
      { id: "permit_bull_sale", label: "Regulated sale of unproductive bulls", desc: "Licensed inter-state sale for draught and breeding.", mod: { controversy: 15, courtRisk: 5, jati: { brahmin: -2, thakur: -1, pasmanda: 1 }, groups: { farmers: 2 }, axes: { hindutva: -0.4 } } },
      { id: "stricter_transport", label: "Stricter transport rules & vigilance", desc: "More checkposts and seizures.", mod: { controversy: 8, jati: { pasmanda: -2, ashraf: -1, brahmin: 1 }, groups: { farmers: -1 }, axes: { hindutva: 0.3, lawOrder: 0.3 } } }
    ]},
    { id: "owner_duty", name: "Owner responsibility", options: [
      { id: "ear_tag_fine", label: "Ear-tagging and fines for abandonment", desc: "Owners traced through tags.", default: true, mod: {} },
      { id: "no_fine", label: "No penalty; state bears the cost", desc: "Avoids penalising poor herders.", mod: { cost: 0.5, controversy: -5, groups: { farmers: 1 } } },
      { id: "sahbhagita_raise", label: "Raise adoption allowance to ₹1,500/head", desc: "Pays villagers to keep cattle.", mod: { cost: 2, groups: { farmers: 1, labour: 1 }, axes: { welfare: 0.2 } } }
    ]}
  ]
},
{
  id: "free_tubewell_power_act",
  name: "Uttar Pradesh Kisan Free Tubewell Electricity Bill, 2027",
  short: "Free Tubewell Power",
  cat: "agri", icon: "💧",
  controversy: 38, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 2.4, oneTime: 0,
  summary: "Makes free electricity for metered private tubewells of farmers a statutory entitlement, with the state reimbursing discoms through an annual subsidy line. Sets minimum daily supply hours for rural feeders during the irrigation season.",
  real: "Modelled on UP's 2023 decision to make electricity free for farmers' private tubewells",
  axes: { farmer: 0.8, welfare: 0.5, market: -0.2 },
  jati: { jat: 2, gujjar: 1, yadav: 1, kurmi: 1, maurya: 1, lodh: 1 },
  groups: { farmers: 3, middle: -1 },
  regions: { west: 2, awadh: 1, rohil: 1 },
  planks: ["free_irrigation"],
  champions: ["RLD", "SP", "BJP"],
  opponents: [],
  tags: ["populist", "rural", "fiscal"],
  clauses: [
    { id: "connections", name: "Connections covered", options: [
      { id: "metered_only", label: "Metered connections only", desc: "Encourages metering.", default: true, mod: {} },
      { id: "all_connections", label: "Include unmetered & new connections", desc: "Wider coverage, weaker accounting.", mod: { cost: 1.2, controversy: 3, groups: { farmers: 1 } } },
      { id: "solar_shift", label: "Free only via PM-KUSUM solar pumps", desc: "Moves farmers off the grid.", mod: { cost: -1.2, oneTime: 3, groups: { farmers: -1 }, axes: { market: 0.1 } } }
    ]},
    { id: "supply_hours", name: "Assured supply", options: [
      { id: "h10", label: "10 hours assured supply", desc: "Current rural roster.", default: true, mod: {} },
      { id: "h18", label: "18 hours three-phase supply", desc: "Requires costly power purchase.", mod: { cost: 1.5, groups: { farmers: 2, middle: -1 } } },
      { id: "h8_night", label: "8 hours, mainly at night", desc: "Cheaper off-peak power.", mod: { cost: -0.5, groups: { farmers: -2 } } }
    ]},
    { id: "cap", name: "Pump size cap", options: [
      { id: "hp_cap", label: "Pumps up to 7.5 HP", desc: "Excludes large commercial pumps.", default: true, mod: {} },
      { id: "no_cap", label: "No horsepower cap", desc: "Benefits large landholders most.", mod: { cost: 0.8, jati: { jat: 1, thakur: 1 }, groups: { farmers: 1 }, axes: { socialJustice: -0.2 } } },
      { id: "small_farmers", label: "Only farmers below 2 ha", desc: "Targets smallholders.", mod: { cost: -0.7, jati: { jat: -1 }, groups: { farmers: -1 }, axes: { socialJustice: 0.2 } } }
    ]}
  ]
},

/* ============================== ECONOMY ============================== */
{
  id: "industrial_corridor_land_pooling_act",
  name: "Uttar Pradesh Industrial Corridor Land Pooling and Development Bill, 2027",
  short: "Corridor Land Pooling",
  cat: "economy", icon: "🏭",
  controversy: 72, money: false, courtRisk: 40, presidentRisk: 35,
  cost: 1, oneTime: 8,
  summary: "Lets UPEIDA and industrial development authorities pool farmland along the Ganga, Purvanchal and Bundelkhand expressways for industrial corridors, returning developed plots to landowners instead of cash. Simplifies social impact assessment and consent requirements for pooled land.",
  real: "Inspired by UP's expressway-side industrial corridor plans and land-pooling models in Andhra Pradesh (Amaravati) and Punjab",
  axes: { market: 0.9, farmer: -0.6, welfare: -0.1 },
  jati: { jat: -1, yadav: -1, kurmi: -1, lodh: -1, thakur: -1, vaishya: 2 },
  groups: { farmers: -3, traders: 3, middle: 2, youth: 1 },
  regions: { purva: -1, awadh: -1, bund: 1 },
  planks: ["industrial_corridor"],
  champions: ["BJP"],
  opponents: ["SP", "RLD", "INC", "BSP"],
  tags: ["controversial", "reform", "rural", "privatisation"],
  clauses: [
    { id: "return_share", name: "Landowner return", options: [
      { id: "plot25", label: "25% of land returned as developed plots", desc: "Standard pooling ratio.", default: true, mod: {} },
      { id: "plot35", label: "35% returned as developed plots", desc: "More generous to landowners.", mod: { cost: 0.5, controversy: -8, groups: { farmers: 2, traders: -1 } } },
      { id: "cash_option", label: "Choice of 4x circle-rate cash", desc: "Farmers may opt out for cash.", mod: { oneTime: 6, controversy: -10, groups: { farmers: 2 } } }
    ]},
    { id: "consent", name: "Consent threshold", options: [
      { id: "consent60", label: "60% landowner consent per village", desc: "Lower than the central LARR Act.", default: true, mod: {} },
      { id: "consent80", label: "80% consent as in the LARR Act, 2013", desc: "Aligns with central law.", mod: { controversy: -12, courtRisk: -20, presidentRisk: -20, groups: { farmers: 1, traders: -1 }, axes: { market: -0.2 } } },
      { id: "no_consent", label: "Notified zones need no consent", desc: "Fastest; most litigation.", mod: { controversy: 15, courtRisk: 25, groups: { farmers: -2 }, axes: { market: 0.2, lawOrder: 0.2 } } }
    ]},
    { id: "landless", name: "Landless workers & tenants", options: [
      { id: "none", label: "No package for landless families", desc: "Only titleholders compensated.", default: true, mod: {} },
      { id: "landless_package", label: "Jobs & stipend for landless labour", desc: "Covers sharecroppers and farm workers.", mod: { cost: 0.8, controversy: -5, groups: { labour: 2 }, jati: { jatav: 1, pasi: 1, other_sc: 1 }, axes: { socialJustice: 0.3 } } },
      { id: "sc_plot_quota", label: "21% of return plots reserved for SC families", desc: "Proportional to SC population.", mod: { controversy: 2, jati: { jatav: 2, pasi: 1, valmiki: 1, thakur: -1 }, axes: { socialJustice: 0.4 } } }
    ]},
    { id: "local_jobs", name: "Local employment", options: [
      { id: "no_quota", label: "No local hiring rule", desc: "Investors hire freely.", default: true, mod: {} },
      { id: "jobs50", label: "50% jobs for project-affected families", desc: "Binding on units in the corridor.", mod: { controversy: -4, courtRisk: 10, groups: { youth: 1, traders: -1 } } },
      { id: "skill_centre", label: "Skill centre in every corridor", desc: "Training instead of quotas.", mod: { cost: 0.3, groups: { youth: 1 } } }
    ]}
  ]
},
{
  id: "jewar_noida_land_acquisition_act",
  name: "Uttar Pradesh (Gautam Buddh Nagar and Ghaziabad Region) Urgent Land Acquisition for Airport and Industrial Development Bill, 2027",
  short: "Jewar-Noida Land Acq.",
  cat: "economy", icon: "✈️",
  controversy: 70, money: false, courtRisk: 45, presidentRisk: 40,
  cost: 0.3, oneTime: 12,
  summary: "Invokes urgency provisions to acquire farmland in Gautam Buddh Nagar, Bulandshahr and Ghaziabad for later phases of the Noida International Airport, YEIDA sectors and the film city. Fixes compensation through a single negotiated rate and limits post-award litigation to a special tribunal.",
  real: "Draws on YEIDA acquisitions for the Noida International Airport, Jewar, and the 2011 Bhatta-Parsaul and Noida Extension land disputes",
  axes: { market: 0.8, farmer: -0.7, federal: -0.2 },
  jati: { gujjar: -3, jat: -2, thakur: -1, jatav: -1, vaishya: 2 },
  groups: { farmers: -3, traders: 2, middle: 2, youth: 1 },
  regions: { west: -2 },
  planks: ["industrial_corridor"],
  champions: ["BJP"],
  opponents: ["RLD", "SP", "INC", "ASP"],
  tags: ["controversial", "rural", "urban", "centre-state"],
  clauses: [
    { id: "compensation", name: "Compensation", options: [
      { id: "rate4x", label: "4x circle rate (LARR rural formula)", desc: "Statutory minimum.", default: true, mod: {} },
      { id: "negotiated_plus", label: "Negotiated rate plus 10% abadi plot", desc: "Higher payout to buy peace.", mod: { oneTime: 4, controversy: -8, jati: { gujjar: 1, jat: 1 }, groups: { farmers: 1 } } },
      { id: "annuity", label: "Lower cash plus 33-year annuity", desc: "Spreads payments over time.", mod: { oneTime: -4, cost: 0.6, controversy: 3, groups: { farmers: -1 } } }
    ]},
    { id: "urgency", name: "Social impact assessment", options: [
      { id: "urgency_clause", label: "Urgency clause: SIA waived", desc: "Fast but legally risky.", default: true, mod: {} },
      { id: "sia_full", label: "Full social impact assessment", desc: "Slower; follows central law.", mod: { controversy: -12, courtRisk: -25, presidentRisk: -15, groups: { traders: -1 } } },
      { id: "sia_partial", label: "SIA only for villages above 100 families", desc: "Middle path.", mod: { controversy: -5, courtRisk: -10 } }
    ]},
    { id: "litigation", name: "Legal remedy", options: [
      { id: "tribunal", label: "Special tribunal, no civil suit", desc: "Speeds up possession.", default: true, mod: {} },
      { id: "high_court", label: "Normal High Court remedy retained", desc: "Full access to courts.", mod: { controversy: -6, courtRisk: -15, groups: { traders: -1 } } },
      { id: "ombudsman", label: "Farmer ombudsman with fast-track hearing", desc: "Grievance body before tribunal.", mod: { cost: 0.05, controversy: -3 } }
    ]},
    { id: "rehab", name: "Rehabilitation", options: [
      { id: "plot7", label: "7% abadi plot to each family", desc: "Existing YEIDA norm.", default: true, mod: {} },
      { id: "plot10", label: "10% developed plot to each family", desc: "Long-standing farmer demand.", mod: { oneTime: 2, controversy: -5, jati: { gujjar: 1, jat: 1 }, groups: { farmers: 1 } } },
      { id: "airport_jobs", label: "One job per family at airport/YEIDA units", desc: "Binding on concessionaires.", mod: { controversy: -4, courtRisk: 10, groups: { youth: 2, farmers: 1, traders: -1 } } }
    ]}
  ]
},
{
  id: "nivesh_mitra_single_window_act",
  name: "Uttar Pradesh Nivesh Mitra (Single Window Clearance and Deemed Approval) Bill, 2027",
  short: "Single-Window Clearance",
  cat: "economy", icon: "📑",
  controversy: 32, money: false, courtRisk: 15, presidentRisk: 10,
  cost: 0.2, oneTime: 0,
  summary: "Gives statutory force to the Nivesh Mitra portal, setting time limits for more than 300 state approvals and treating applications as approved if officers miss the deadline. Creates an investment facilitation authority to track MoUs signed at the UP Global Investors Summit.",
  real: "Builds on the Nivesh Mitra portal and the UP Industrial Investment and Employment Promotion Policy, 2022",
  axes: { market: 0.8, federal: 0.1 },
  jati: { vaishya: 2, others: 1 },
  groups: { traders: 3, middle: 1, youth: 1, govtemp: -1 },
  regions: { west: 1, awadh: 1 },
  planks: ["ease_business"],
  champions: ["BJP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "deemed", name: "Deemed approval", options: [
      { id: "deemed30", label: "Deemed approval after 30 days", desc: "Balanced timeline.", default: true, mod: {} },
      { id: "deemed15", label: "Deemed approval after 15 days", desc: "Aggressive timeline.", mod: { controversy: 6, groups: { traders: 1, govtemp: -1 }, axes: { market: 0.1 } } },
      { id: "no_deemed", label: "No deemed approval; officer penalties", desc: "Accountability instead of auto-approval.", mod: { controversy: -4, groups: { traders: -1, govtemp: -1 } } }
    ]},
    { id: "env_noc", name: "Environment & fire NOCs", options: [
      { id: "excluded", label: "Environment & fire NOCs excluded", desc: "Safety clearances keep normal process.", default: true, mod: {} },
      { id: "included", label: "Include pollution & fire NOCs", desc: "Fastest, but criticised by green groups.", mod: { controversy: 12, courtRisk: 15, groups: { traders: 1, middle: -1 }, axes: { market: 0.2 } } },
      { id: "self_cert", label: "Self-certification for MSMEs", desc: "Small units certify their own compliance.", mod: { controversy: 5, groups: { traders: 2 } } }
    ]},
    { id: "inspection", name: "Inspections", options: [
      { id: "random", label: "Computerised random inspections", desc: "Limits discretion.", default: true, mod: {} },
      { id: "inspection_holiday", label: "3-year inspection holiday for new units", desc: "Popular with investors, opposed by unions.", mod: { controversy: 8, groups: { traders: 1, labour: -2 }, axes: { market: 0.2 } } },
      { id: "joint", label: "Joint inspection with union observers", desc: "Labour-friendly.", mod: { controversy: -2, groups: { labour: 1, traders: -1 }, axes: { market: -0.2 } } }
    ]},
    { id: "incentive", name: "Regional incentives", options: [
      { id: "none", label: "No new incentives", desc: "Procedural reform only.", default: true, mod: {} },
      { id: "lagging_subsidy", label: "25% capital subsidy in Bundelkhand & Purvanchal", desc: "Pushes investment east and south.", mod: { cost: 1.5, regions: { bund: 2, purva: 2, west: -1 }, groups: { traders: 1 } } },
      { id: "mega_anchor", label: "Custom packages for ₹5,000 crore+ projects", desc: "Courts mega-investors.", mod: { cost: 1, controversy: 4, groups: { traders: 1, middle: 1 }, axes: { market: 0.2 } } }
    ]}
  ]
},
{
  id: "odop_artisan_promotion_act",
  name: "Uttar Pradesh One District One Product (Artisan Promotion and Marketing) Bill, 2027",
  short: "ODOP Artisan Act",
  cat: "economy", icon: "🧵",
  controversy: 25, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 0.8, oneTime: 0,
  summary: "Places the ODOP scheme on a statutory footing with a dedicated board, cheap credit and GI-tag marketing for products such as Bhadohi carpets, Moradabad brassware, Banarasi silk and Firozabad glass. Gives ODOP goods a purchase preference in state government procurement.",
  real: "Builds on UP's One District One Product scheme, launched in 2018",
  axes: { market: 0.4, socialJustice: 0.3, welfare: 0.2 },
  jati: { pasmanda: 3, prajapati: 2, other_obc: 1, ashraf: 1, vaishya: 1 },
  groups: { traders: 2, labour: 2 },
  regions: { rohil: 1, purva: 1, west: 1 },
  planks: ["pasmanda_outreach"],
  champions: ["BJP", "SP", "INC"],
  opponents: [],
  tags: ["reform", "urban"],
  clauses: [
    { id: "credit", name: "Credit support", options: [
      { id: "margin_money", label: "25% margin-money subsidy", desc: "Existing ODOP pattern.", default: true, mod: {} },
      { id: "interest_free", label: "Interest-free loans up to ₹10 lakh", desc: "Generous working capital.", mod: { cost: 0.8, groups: { traders: 1, labour: 1 } } },
      { id: "credit_guarantee", label: "State credit guarantee only", desc: "Cheapest option.", mod: { cost: -0.4, groups: { traders: -1 } } }
    ]},
    { id: "target", name: "Priority beneficiaries", options: [
      { id: "all_artisans", label: "All registered artisans", desc: "No earmarking.", default: true, mod: {} },
      { id: "pasmanda_weavers", label: "Earmark for Pasmanda weavers & karigars", desc: "Ansari, Qureshi and other artisan communities.", mod: { cost: 0.2, controversy: 6, jati: { pasmanda: 2, brahmin: -1, thakur: -1 }, axes: { hindutva: -0.2, socialJustice: 0.2 } } },
      { id: "vishwakarma", label: "Earmark for Vishwakarma & Prajapati artisans", desc: "Potters, carpenters and smiths first.", mod: { jati: { prajapati: 2, other_obc: 1, pasmanda: -1 }, axes: { socialJustice: 0.2 } } }
    ]},
    { id: "procurement", name: "Government purchase", options: [
      { id: "preference15", label: "15% purchase preference", desc: "Price preference in tenders.", default: true, mod: {} },
      { id: "reserve25", label: "25% of state procurement reserved", desc: "Guaranteed market.", mod: { controversy: 6, courtRisk: 10, groups: { traders: 1 } } },
      { id: "marketing_only", label: "Marketing support only", desc: "Exhibitions and e-commerce tie-ups.", mod: { cost: -0.2, groups: { traders: -1, labour: -1 } } }
    ]}
  ]
},
{
  id: "mining_lease_auction_act",
  name: "Uttar Pradesh Minor Minerals (Auction, Concession and River Sand) Bill, 2027",
  short: "Sand Mining Auctions",
  cat: "economy", icon: "⛏️",
  controversy: 63, money: false, courtRisk: 30, presidentRisk: 10,
  cost: -2.5, oneTime: 0,
  summary: "Moves all sand, morang and stone leases in the Ken, Betwa, Yamuna and Ganga beds to e-auctions with drone monitoring and GPS tracking of trucks. Ends traditional manual mining permits and sets up a mining task force in Banda, Hamirpur, Jalaun, Mahoba and Sonbhadra.",
  real: "Builds on the UP Minor Minerals (Concession) Rules and the e-auction regime for Bundelkhand sand blocks",
  axes: { market: 0.6, lawOrder: 0.4 },
  jati: { nishad: -3, other_sc: -1, thakur: -1, yadav: -1, vaishya: 1 },
  groups: { labour: -2, traders: 1, middle: 1 },
  regions: { bund: -2, purva: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["NISHAD", "SP"],
  tags: ["controversial", "privatisation", "environment"],
  clauses: [
    { id: "traditional", name: "Traditional mining rights", options: [
      { id: "abolish", label: "End traditional manual mining permits", desc: "All extraction by auctioned leaseholders.", default: true, mod: {} },
      { id: "nishad_reserve", label: "Reserve stretches for Nishad/Mallah cooperatives", desc: "Riverine communities keep manual rights.", mod: { cost: 0.5, controversy: -8, jati: { nishad: 3 }, groups: { labour: 1 }, axes: { socialJustice: 0.3 } } },
      { id: "coop_share", label: "20% of leases to local cooperatives", desc: "Partial community share.", mod: { cost: 0.3, controversy: -4, jati: { nishad: 2 }, groups: { labour: 1 } } }
    ]},
    { id: "lease_model", name: "Lease model", options: [
      { id: "big_blocks", label: "Large blocks, 5-year leases", desc: "Maximises auction revenue.", default: true, mod: {} },
      { id: "small_blocks", label: "Small blocks to curb monopolies", desc: "More bidders, less revenue.", mod: { cost: 0.5, controversy: -4, groups: { traders: 1 } } },
      { id: "state_corp", label: "State mining corporation runs all mining", desc: "Public monopoly on sand.", mod: { cost: 1.5, controversy: 4, groups: { traders: -1 }, axes: { market: -0.6 } } }
    ]},
    { id: "enforcement", name: "Enforcement", options: [
      { id: "drones_gps", label: "Drones, GPS & e-transit passes", desc: "Technology-led monitoring.", default: true, mod: {} },
      { id: "gangster_act", label: "Illegal mining under the Gangster Act", desc: "Property attachment for mining mafias.", mod: { controversy: 8, courtRisk: 10, jati: { yadav: -1, thakur: -1 }, axes: { lawOrder: 0.4 } } },
      { id: "monsoon_ban", label: "Total monsoon ban + river health audit", desc: "Environmental safeguards.", mod: { cost: 0.4, controversy: -2, axes: { market: -0.1 } } }
    ]},
    { id: "royalty_use", name: "Use of royalty", options: [
      { id: "treasury", label: "Royalty to state treasury", desc: "General revenue.", default: true, mod: {} },
      { id: "district_fund", label: "50% to District Mineral Foundations", desc: "Funds roads and water in mining districts.", mod: { cost: 1.2, regions: { bund: 2 }, groups: { labour: 1 } } },
      { id: "panchayat_share", label: "Share to gram panchayats near mines", desc: "Direct local dividend.", mod: { cost: 0.8, regions: { bund: 1, purva: 1 }, groups: { farmers: 1 } } }
    ]}
  ]
},
{
  id: "industrial_township_act",
  name: "Uttar Pradesh Industrial Township (Self-Governance) Bill, 2027",
  short: "Industrial Townships",
  cat: "economy", icon: "🏗️",
  controversy: 52, money: false, courtRisk: 35, presidentRisk: 15,
  cost: 0.1, oneTime: 0,
  summary: "Allows large industrial estates and private industrial parks to be notified as industrial townships under Article 243Q, governed by a township authority instead of an elected municipal body. The authority collects service charges and runs water, roads and sanitation in places such as the Lucknow-Kanpur corridor and Gorakhpur's GIDA.",
  real: "Based on the Article 243Q(1) proviso, under which Noida and Greater Noida are run as industrial townships by authorities under the UP Industrial Area Development Act, 1976",
  axes: { market: 0.8, federal: -0.1, welfare: -0.2 },
  jati: { vaishya: 1 },
  groups: { traders: 2, middle: 1, labour: -1 },
  regions: { west: 1 },
  planks: ["industrial_corridor"],
  champions: ["BJP"],
  opponents: ["SP", "INC", "ASP"],
  tags: ["reform", "urban", "privatisation"],
  clauses: [
    { id: "governance", name: "Township governance", options: [
      { id: "nominated_board", label: "Board nominated by developer & state", desc: "No elected representatives.", default: true, mod: {} },
      { id: "elected_wards", label: "Elected resident wards on the board", desc: "Partial democratic control.", mod: { controversy: -10, courtRisk: -15, groups: { labour: 1 }, axes: { market: -0.2 } } },
      { id: "state_ceo", label: "State-appointed CEO only", desc: "Noida-style bureaucratic control.", mod: { controversy: 3, axes: { federal: -0.1 } } }
    ]},
    { id: "size", name: "Minimum area", options: [
      { id: "area500", label: "Minimum 500 acres", desc: "Only large estates qualify.", default: true, mod: {} },
      { id: "area100", label: "Minimum 100 acres", desc: "Many more townships.", mod: { controversy: 8, groups: { traders: 1, labour: -1 } } },
      { id: "area1000", label: "Minimum 1,000 acres", desc: "Very few qualify.", mod: { controversy: -5, groups: { traders: -1 } } }
    ]},
    { id: "workers", name: "Worker housing", options: [
      { id: "no_housing", label: "No worker housing mandate", desc: "Left to the market.", default: true, mod: {} },
      { id: "worker_housing", label: "15% of land for worker housing", desc: "Dormitories and rental flats.", mod: { cost: 0.2, controversy: -6, groups: { labour: 2, traders: -1 }, axes: { welfare: 0.2 } } },
      { id: "quota_housing", label: "Worker housing with SC/OBC allotment quota", desc: "Reserved allotment in worker flats.", mod: { cost: 0.2, controversy: -2, jati: { jatav: 1, pasi: 1, other_obc: 1 }, groups: { labour: 1, traders: -1 }, axes: { socialJustice: 0.3 } } }
    ]}
  ]
},

/* ============================== WELFARE ============================== */
{
  id: "two_child_welfare_norm_act",
  name: "Uttar Pradesh Population (Control, Stabilisation and Welfare) Bill, 2027",
  short: "Two-Child Welfare Norm",
  cat: "welfare", icon: "👪",
  controversy: 82, money: false, courtRisk: 50, presidentRisk: 25,
  cost: -1.5, oneTime: 0,
  summary: "Links eligibility for state welfare schemes, government jobs and local-body elections to a two-child norm for children born after the Act takes effect. Offers incentives such as extra increments and housing-loan subsidies to public servants who adopt the norm voluntarily.",
  real: "Modelled on the draft UP Population (Control, Stabilisation and Welfare) Bill, 2021 prepared by the UP State Law Commission",
  axes: { hindutva: 0.6, lawOrder: 0.3, welfare: -0.4 },
  jati: { brahmin: 1, vaishya: 1, thakur: 1, pasmanda: -3, ashraf: -2, jatav: -1, other_sc: -1, nishad: -1, yadav: -1 },
  groups: { labour: -2, homemakers: -1, middle: 1 },
  regions: { rohil: -1 },
  planks: ["population_control"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "AIMIM", "INC", "BSP", "ASP"],
  tags: ["controversial", "communal", "fiscal"],
  clauses: [
    { id: "scope", name: "What the norm applies to", options: [
      { id: "welfare_jobs_polls", label: "Welfare schemes + govt jobs + local polls", desc: "Broadest scope, as in the 2021 draft.", default: true, mod: {} },
      { id: "jobs_polls_only", label: "Only govt jobs & local-body elections", desc: "Welfare schemes untouched.", mod: { controversy: -15, courtRisk: -15, groups: { labour: 1 }, jati: { pasmanda: 1 } } },
      { id: "incentives_only", label: "Voluntary incentives only, no penalties", desc: "Rewards small families without denying benefits.", mod: { controversy: -35, courtRisk: -40, cost: 0.8, jati: { pasmanda: 2, ashraf: 2, brahmin: -1 }, axes: { hindutva: -0.4, welfare: 0.3 } } }
    ]},
    { id: "ration_cap", name: "Ration entitlement", options: [
      { id: "four_units", label: "Ration capped at four units per family", desc: "Mirrors the 2021 draft.", default: true, mod: {} },
      { id: "no_cap", label: "No cap on ration or food schemes", desc: "Food security kept outside the norm.", mod: { controversy: -10, courtRisk: -5, cost: 0.5, groups: { labour: 2 }, jati: { pasmanda: 1 } } },
      { id: "deny_all", label: "All subsidies denied after the third child", desc: "Strictest version.", mod: { controversy: 8, courtRisk: 15, cost: -0.8, groups: { labour: -2, homemakers: -1 }, jati: { pasmanda: -1 } } }
    ]},
    { id: "exemptions", name: "Exemptions", options: [
      { id: "standard", label: "Exemption for twins & disability", desc: "Narrow exemptions.", default: true, mod: {} },
      { id: "sc_st_landless", label: "Exempt SC/ST & landless families", desc: "Protects the poorest.", mod: { controversy: -5, jati: { jatav: 1, other_sc: 1, pasi: 1 }, axes: { socialJustice: 0.3 } } },
      { id: "no_exemption", label: "No exemptions", desc: "Uniform application.", mod: { controversy: 5, courtRisk: 10 } }
    ]},
    { id: "timeline", name: "Commencement", options: [
      { id: "one_year", label: "Applies one year after notification", desc: "Grace period.", default: true, mod: {} },
      { id: "immediate", label: "Immediate effect", desc: "No grace period.", mod: { controversy: 5, courtRisk: 10 } },
      { id: "five_year", label: "Phased in over five years", desc: "Slow rollout.", mod: { controversy: -8, courtRisk: -5 } }
    ]}
  ]
},
{
  id: "free_power_300_units_act",
  name: "Uttar Pradesh Gharelu Muft Bijli (Free Domestic Electricity) Bill, 2027",
  short: "300 Units Free Power",
  cat: "welfare", icon: "💡",
  controversy: 50, money: false, courtRisk: 5, presidentRisk: 10,
  cost: 14, oneTime: 0,
  summary: "Makes the first 300 units of monthly household electricity free for domestic consumers, with the state paying UPPCL a direct subsidy. Requires discoms to publish monthly reimbursement data so that the cost is not shifted onto commercial tariffs.",
  real: "Modelled on the Samajwadi Party's 2022 manifesto promise and free-power schemes in Delhi and Punjab",
  axes: { welfare: 1, market: -0.3 },
  jati: { yadav: 1, jatav: 1, pasmanda: 1, other_obc: 1, other_sc: 1 },
  groups: { labour: 2, homemakers: 2, middle: 1, traders: -1, govtemp: -1 },
  regions: { purva: 1, awadh: 1 },
  planks: ["free_power"],
  champions: ["SP", "INC", "AIMIM"],
  opponents: ["BJP"],
  tags: ["populist", "fiscal", "flagship"],
  clauses: [
    { id: "units", name: "Free units per month", options: [
      { id: "u300", label: "300 units free", desc: "The full manifesto promise.", default: true, mod: {} },
      { id: "u200", label: "200 units free", desc: "Cheaper; still covers most rural homes.", mod: { cost: -5, groups: { labour: -1, middle: -1 } } },
      { id: "u100_bpl", label: "100 units free for BPL families only", desc: "Tightly targeted.", mod: { cost: -9, controversy: -10, groups: { labour: -1, middle: -2 }, axes: { welfare: -0.4 } } }
    ]},
    { id: "cliff", name: "Above the limit", options: [
      { id: "full_bill", label: "Exceed the limit, pay the full bill", desc: "Discourages heavy use.", default: true, mod: {} },
      { id: "slab", label: "Pay only for units above the limit", desc: "Everyone gets the free block.", mod: { cost: 4, groups: { middle: 2 } } },
      { id: "no_ac", label: "Excludes homes with air conditioners", desc: "Self-declaration with audits.", mod: { cost: -1, controversy: 3, groups: { middle: -1 } } }
    ]},
    { id: "arrears", name: "Old arrears", options: [
      { id: "none", label: "No arrear waiver", desc: "Only future bills affected.", default: true, mod: {} },
      { id: "waiver", label: "Waive domestic arrears & late fees", desc: "One-time clean slate.", mod: { oneTime: 8, controversy: 5, groups: { labour: 2, middle: 1 } } },
      { id: "ots", label: "One-time settlement: 50% surcharge waiver", desc: "Partial relief.", mod: { oneTime: 2, groups: { labour: 1 } } }
    ]},
    { id: "rollout", name: "Rollout", options: [
      { id: "uniform", label: "Statewide at once", desc: "Same day for all consumers.", default: true, mod: {} },
      { id: "rural_first", label: "Rural feeders first, cities in year two", desc: "Phased by area.", mod: { cost: -3, regions: { west: 1, purva: 1 }, groups: { farmers: 1, middle: -1 } } }
    ]}
  ]
},
{
  id: "pension_doubling_act",
  name: "Uttar Pradesh Samajik Suraksha Pension (Old Age, Widow and Divyang) Enhancement Bill, 2027",
  short: "Double Pensions",
  cat: "welfare", icon: "👵",
  controversy: 30, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 7, oneTime: 0,
  summary: "Doubles the monthly old-age, destitute-women and divyang pensions from ₹1,000 to ₹2,000 and indexes them to inflation every two years. Moves all beneficiaries to Aadhaar-linked direct benefit transfer with automatic enrolment from the Parivar Pehchan Patra database.",
  real: "Enhances UP's Vridhavastha, Niradhrit Mahila and Divyang pension schemes (currently ₹1,000 a month)",
  axes: { welfare: 0.8 },
  jati: { jatav: 1, pasi: 1, other_sc: 1, yadav: 1, pasmanda: 1, nishad: 1 },
  groups: { labour: 2, homemakers: 2, farmers: 1 },
  regions: { bund: 1, purva: 1 },
  planks: ["old_age_pension"],
  champions: ["SP", "BSP", "INC"],
  opponents: [],
  tags: ["populist", "fiscal"],
  clauses: [
    { id: "amount", name: "Monthly pension", options: [
      { id: "r2000", label: "₹2,000 per month", desc: "Doubles the current amount.", default: true, mod: {} },
      { id: "r1500", label: "₹1,500 per month", desc: "Smaller increase.", mod: { cost: -3.5, groups: { labour: -1 } } },
      { id: "r3000", label: "₹3,000 per month", desc: "Among the highest in India.", mod: { cost: 7, controversy: 6, groups: { labour: 1, homemakers: 1 }, axes: { welfare: 0.2 } } }
    ]},
    { id: "eligibility", name: "Eligibility", options: [
      { id: "income_test", label: "Means-tested, as at present", desc: "Income limit retained.", default: true, mod: {} },
      { id: "universal60", label: "Universal for everyone aged 60+", desc: "No income test.", mod: { cost: 6, controversy: 4, groups: { middle: 1 }, axes: { welfare: 0.2 } } },
      { id: "saturation_sc_widow", label: "Saturation drive for SC/ST & widows first", desc: "Enrol every eligible Dalit household and widow.", mod: { cost: 0.8, jati: { jatav: 1, pasi: 1, other_sc: 1 }, axes: { socialJustice: 0.3 } } }
    ]},
    { id: "indexation", name: "Inflation indexation", options: [
      { id: "biennial", label: "Indexed to CPI every two years", desc: "Moderate protection.", default: true, mod: {} },
      { id: "none", label: "No indexation", desc: "Fixed amount.", mod: { cost: -1, groups: { labour: -1 } } },
      { id: "annual", label: "Annual CPI indexation", desc: "Full protection.", mod: { cost: 0.8, groups: { labour: 1 } } }
    ]}
  ]
},
{
  id: "free_ration_plus_act",
  name: "Uttar Pradesh Annapurna Food Security Plus (Free Ration, Oil and Dal) Bill, 2027",
  short: "Free Ration Plus",
  cat: "welfare", icon: "🍚",
  controversy: 38, money: false, courtRisk: 5, presidentRisk: 15,
  cost: 10, oneTime: 0,
  summary: "Adds a monthly state kit of edible oil, pulses and salt to the free foodgrain given under the National Food Security Act for Antyodaya and priority households. Distributes it through ePoS machines at about 80,000 fair-price shops, with portability for migrant families.",
  real: "Builds on UP's 2021-22 free ration kits (oil, chana, salt) given alongside PMGKAY/NFSA grain",
  axes: { welfare: 0.9, federal: 0.1 },
  jati: { jatav: 2, pasmanda: 2, other_sc: 1, nishad: 1, pasi: 1, valmiki: 1, rajbhar: 1, chauhan: 1 },
  groups: { labour: 3, homemakers: 2, traders: -1, middle: -1 },
  regions: { purva: 1, bund: 1 },
  planks: ["free_ration"],
  champions: ["BJP", "SP", "BSP"],
  opponents: [],
  tags: ["populist", "fiscal", "rural"],
  clauses: [
    { id: "kit", name: "Kit contents", options: [
      { id: "oil_dal_salt", label: "1 litre oil, 1 kg dal, 1 kg salt", desc: "The 2021-22 kit.", default: true, mod: {} },
      { id: "oil_salt", label: "Oil and salt only", desc: "Cheaper kit.", mod: { cost: -3.5, groups: { labour: -1, homemakers: -1 } } },
      { id: "millet_milk", label: "Add millets & milk powder for children", desc: "Nutrition-focused.", mod: { cost: 3, groups: { homemakers: 1 }, axes: { welfare: 0.1 } } }
    ]},
    { id: "coverage", name: "Coverage", options: [
      { id: "nfsa_only", label: "NFSA households only", desc: "About 15 crore people.", default: true, mod: {} },
      { id: "expand", label: "Add 50 lakh non-NFSA poor families", desc: "State-funded expansion.", mod: { cost: 3, controversy: 3, groups: { labour: 1 }, jati: { other_obc: 1 } } },
      { id: "antyodaya_only", label: "Antyodaya families only", desc: "Poorest of the poor.", mod: { cost: -5, controversy: -6, groups: { labour: -2 }, axes: { welfare: -0.3 } } }
    ]},
    { id: "delivery", name: "Delivery", options: [
      { id: "epos", label: "ePoS & Aadhaar authentication", desc: "Current system.", default: true, mod: {} },
      { id: "dbt_cash", label: "Cash transfer instead of a kit", desc: "Families buy from the market.", mod: { cost: -1, controversy: 8, groups: { traders: 1, labour: -1, homemakers: -1 }, axes: { market: 0.3 } } },
      { id: "home_delivery", label: "Doorstep delivery for elderly & divyang", desc: "Better access.", mod: { cost: 0.5, groups: { labour: 1 } } }
    ]},
    { id: "dealers", name: "Fair-price shop dealers", options: [
      { id: "commission_same", label: "Dealer commission unchanged", desc: "No change.", default: true, mod: {} },
      { id: "raise_commission", label: "Raise dealer commission", desc: "Reduces leakages, say dealers.", mod: { cost: 0.4, groups: { traders: 1 } } }
    ]}
  ]
},
{
  id: "housing_for_all_act",
  name: "Uttar Pradesh Mukhyamantri Awas (Pucca House for All) Guarantee Bill, 2027",
  short: "Housing for All",
  cat: "welfare", icon: "🏘️",
  controversy: 35, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 9, oneTime: 0,
  summary: "Guarantees a pucca house with toilet, electricity and LPG to every houseless or kutcha-house family by 2032, topping up PM Awas Yojana with state funds. Converts abadi land into legal ownership through gharauni title cards.",
  real: "Builds on PM Awas Yojana, the Mukhyamantri Awas Yojana-Gramin and SVAMITVA gharauni cards in UP",
  axes: { welfare: 0.7, socialJustice: 0.3 },
  jati: { jatav: 2, pasi: 1, valmiki: 1, other_sc: 2, nishad: 1, rajbhar: 1, chauhan: 1, pasmanda: 1 },
  groups: { labour: 3, homemakers: 1 },
  regions: { purva: 1, bund: 1 },
  planks: ["housing_for_all"],
  champions: ["BJP", "BSP", "SP"],
  opponents: [],
  tags: ["populist", "rural"],
  clauses: [
    { id: "unit_cost", name: "Assistance per house", options: [
      { id: "r1_2lakh", label: "₹1.2 lakh per house", desc: "PMAY-G plains rate.", default: true, mod: {} },
      { id: "r2lakh", label: "₹2 lakh per house", desc: "Bigger, sturdier houses.", mod: { cost: 5, controversy: 2, groups: { labour: 1 } } },
      { id: "plus_land", label: "₹1.2 lakh + free plot for the landless", desc: "Allots gram sabha land.", mod: { cost: 2, jati: { other_sc: 1, jatav: 1 }, axes: { socialJustice: 0.2 } } }
    ]},
    { id: "selection", name: "Beneficiary selection", options: [
      { id: "secc_ppp", label: "SECC / Parivar Pehchan Patra list", desc: "Data-driven selection.", default: true, mod: {} },
      { id: "gram_sabha", label: "Gram sabha selects beneficiaries", desc: "Local discretion.", mod: { controversy: 5, jati: { yadav: 1, thakur: 1, jatav: -1 }, axes: { federal: 0.2 } } },
      { id: "sc_st_60", label: "60% of houses reserved for SC/ST", desc: "Mirrors PMAY-G targets.", mod: { controversy: 6, jati: { jatav: 2, pasi: 1, other_sc: 1, valmiki: 1, yadav: -1, pasmanda: -1 }, axes: { socialJustice: 0.4 } } }
    ]},
    { id: "title", name: "Whose name on the title", options: [
      { id: "joint", label: "Joint title to husband and wife", desc: "Shared ownership.", default: true, mod: {} },
      { id: "woman_only", label: "Title in the woman's name only", desc: "Strengthens women's assets.", mod: { controversy: 3, groups: { homemakers: 2 }, axes: { socialJustice: 0.1 } } },
      { id: "head", label: "Title to head of household", desc: "Traditional practice.", mod: { controversy: -2, groups: { homemakers: -1 } } }
    ]},
    { id: "urban", name: "Urban coverage", options: [
      { id: "rural_only", label: "Rural areas only", desc: "Village focus.", default: true, mod: {} },
      { id: "add_urban", label: "Include urban poor in 17 corporations", desc: "Adds city slums and EWS.", mod: { cost: 3, groups: { labour: 1 }, regions: { awadh: 1 } } }
    ]}
  ]
},

/* ============================== EDUCATION ============================== */
{
  id: "private_school_fee_regulation_act",
  name: "Uttar Pradesh Self-Financed Independent Schools (Fee Regulation) Amendment Bill, 2027",
  short: "School Fee Regulation",
  cat: "education", icon: "🏫",
  controversy: 52, money: false, courtRisk: 30, presidentRisk: 5,
  cost: 0.1, oneTime: 0,
  summary: "Caps annual fee increases in private CBSE, ICSE and UP Board schools, bans compulsory purchase of books and uniforms from designated vendors and requires fee structures to be published on a public portal. District fee regulatory committees chaired by the DM hear parent complaints and can order refunds.",
  real: "Amends the UP Self-Financed Independent Schools (Fee Regulation) Act, 2018",
  axes: { market: -0.5, welfare: 0.2 },
  jati: {},
  groups: { middle: 3, homemakers: 1, traders: -2 },
  regions: { awadh: 1, west: 1 },
  planks: [],
  champions: ["INC", "SP"],
  opponents: [],
  tags: ["urban", "reform"],
  clauses: [
    { id: "cap", name: "Fee increase cap", options: [
      { id: "cpi_plus5", label: "CPI + 5% per year", desc: "Formula in the 2018 Act.", default: true, mod: {} },
      { id: "cpi_only", label: "Capped at CPI inflation", desc: "Tighter cap.", mod: { controversy: 6, courtRisk: 10, groups: { middle: 1, traders: -1 } } },
      { id: "freeze2", label: "Two-year fee freeze", desc: "Maximum relief to parents.", mod: { controversy: 12, courtRisk: 20, groups: { middle: 2, traders: -2 }, axes: { market: -0.3 } } }
    ]},
    { id: "coverage", name: "Schools covered", options: [
      { id: "above_20k", label: "Schools charging above ₹20,000 a year", desc: "Spares budget schools.", default: true, mod: {} },
      { id: "all_schools", label: "All private schools incl. budget schools", desc: "Universal regulation.", mod: { controversy: 6, groups: { traders: -1, middle: 1, labour: 1 } } },
      { id: "minority_exempt", label: "Exempt minority-run institutions", desc: "Respects Article 30 autonomy.", mod: { controversy: 4, courtRisk: -10, jati: { ashraf: 1, others: 1, brahmin: -1 }, axes: { hindutva: -0.2 } } }
    ]},
    { id: "penalty", name: "Penalty", options: [
      { id: "fine_refund", label: "Fines + refund of excess fee", desc: "Graded penalties.", default: true, mod: {} },
      { id: "derecognition", label: "Derecognition after repeat violations", desc: "Strong deterrent.", mod: { controversy: 5, courtRisk: 5, groups: { traders: -1, middle: 1 } } },
      { id: "advisory", label: "Advisory notices only", desc: "Light touch.", mod: { controversy: -8, groups: { middle: -2, traders: 1 } } }
    ]},
    { id: "rte", name: "RTE 25% seats", options: [
      { id: "no_change", label: "No change", desc: "Existing RTE process.", default: true, mod: {} },
      { id: "rte_audit", label: "Audit RTE seats + timely reimbursement", desc: "Enforces poor-child admissions.", mod: { cost: 0.6, groups: { labour: 1, traders: -1 }, jati: { jatav: 1, pasmanda: 1 }, axes: { socialJustice: 0.2 } } }
    ]}
  ]
},
{
  id: "school_pairing_merger_act",
  name: "Uttar Pradesh Basic Education (Pairing and Consolidation of Low-Enrolment Schools) Bill, 2027",
  short: "School Pairing/Merger",
  cat: "education", icon: "🎒",
  controversy: 72, money: false, courtRisk: 35, presidentRisk: 10,
  cost: -0.8, oneTime: 1.5,
  summary: "Merges council primary schools with fewer than 50 students into nearby composite schools and converts vacated buildings into pre-primary bal vatikas. Children are offered a transport allowance where the new school is farther away, and surplus teachers are redeployed.",
  real: "Based on the UP Basic Shiksha Parishad's 2025 school pairing order, which the Allahabad High Court upheld amid protests",
  axes: { market: 0.3, welfare: -0.3, socialJustice: -0.2 },
  jati: { jatav: -2, other_sc: -2, pasi: -1, pasmanda: -2, nishad: -1, rajbhar: -1 },
  groups: { homemakers: -2, labour: -2, govtemp: -2, middle: 1 },
  regions: { bund: -1, purva: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "BSP", "ASP"],
  tags: ["controversial", "reform", "rural"],
  clauses: [
    { id: "threshold", name: "Enrolment threshold", options: [
      { id: "under50", label: "Schools with under 50 students", desc: "Mirrors the 2025 order.", default: true, mod: {} },
      { id: "under20", label: "Only schools under 20 students", desc: "Far fewer closures.", mod: { cost: 0.4, controversy: -15, groups: { homemakers: 1, labour: 1 } } },
      { id: "under100", label: "Schools under 100 students", desc: "Large-scale consolidation.", mod: { cost: -0.6, oneTime: 1, controversy: 10, groups: { govtemp: -1, homemakers: -1 } } }
    ]},
    { id: "distance", name: "Distance limit", options: [
      { id: "km1", label: "Merger only within 1 km", desc: "RTE neighbourhood norm.", default: true, mod: {} },
      { id: "km3", label: "Within 3 km", desc: "More mergers, longer walks.", mod: { cost: -0.3, controversy: 8, groups: { homemakers: -1 } } },
      { id: "km1_hamlet", label: "1 km, and SC/ST hamlets exempt", desc: "Protects remote Dalit and tribal tolas.", mod: { cost: 0.3, controversy: -8, jati: { jatav: 1, other_sc: 2, pasi: 1 }, axes: { socialJustice: 0.2 } } }
    ]},
    { id: "transport", name: "Transport support", options: [
      { id: "allowance", label: "₹6,000 a year transport allowance", desc: "Paid by DBT.", default: true, mod: {} },
      { id: "free_bus", label: "Free school vans for merged villages", desc: "State-run transport.", mod: { cost: 0.8, oneTime: 1, controversy: -5, groups: { homemakers: 1 } } },
      { id: "none", label: "No transport support", desc: "Cheapest option.", mod: { cost: -0.4, controversy: 6, groups: { labour: -1, homemakers: -1 } } }
    ]},
    { id: "buildings", name: "Vacated buildings", options: [
      { id: "bal_vatika", label: "Converted into bal vatikas", desc: "Pre-primary education.", default: true, mod: {} },
      { id: "anganwadi_library", label: "Handed to anganwadis & libraries", desc: "Community use.", mod: { cost: 0.1, groups: { homemakers: 1 } } },
      { id: "lease", label: "Leased to private or NGO operators", desc: "Generates rent.", mod: { cost: -0.2, controversy: 4, groups: { govtemp: -1 }, axes: { market: 0.3 } } }
    ]}
  ]
},
{
  id: "private_university_regulation_act",
  name: "Uttar Pradesh Private Universities (Regulation and Accountability) Amendment Bill, 2027",
  short: "Private Univ. Regulation",
  cat: "education", icon: "🎓",
  controversy: 58, money: false, courtRisk: 40, presidentRisk: 20,
  cost: 0.05, oneTime: 0,
  summary: "Requires private universities to cap fees on a share of seats, accept a state nominee on their governing bodies and give an undertaking not to permit activities deemed anti-national on campus. A state regulatory commission can inspect, fine or withdraw recognition from universities that violate the Act.",
  real: "Amends the UP Private Universities Act, 2019, including its undertaking on 'anti-national activities'",
  axes: { lawOrder: 0.3, market: -0.3, hindutva: 0.2 },
  jati: { ashraf: -1 },
  groups: { youth: 1, middle: 1, traders: -2 },
  regions: { rohil: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "AIMIM"],
  tags: ["youth", "reform"],
  clauses: [
    { id: "fee_cap", name: "Fee cap", options: [
      { id: "seats25", label: "Fee cap on 25% of seats", desc: "Partial affordability.", default: true, mod: {} },
      { id: "seats50", label: "Fee cap on 50% of seats", desc: "Similar to NMC rules for medical colleges.", mod: { controversy: 6, courtRisk: 10, groups: { youth: 2, traders: -2 } } },
      { id: "disclosure", label: "No cap; fee disclosure only", desc: "Market-friendly.", mod: { controversy: -6, groups: { youth: -1, traders: 1 } } }
    ]},
    { id: "speech", name: "Campus activities clause", options: [
      { id: "undertaking", label: "Undertaking against anti-national activities", desc: "As in the 2019 Act.", default: true, mod: {} },
      { id: "drop_clause", label: "Drop the undertaking clause", desc: "Academic freedom argument.", mod: { controversy: -12, courtRisk: -15, jati: { ashraf: 1 }, groups: { youth: 1 }, axes: { lawOrder: -0.3, hindutva: -0.2 } } },
      { id: "strict", label: "Recognition withdrawn on FIR against management", desc: "Toughest version.", mod: { controversy: 12, courtRisk: 15, jati: { ashraf: -1, pasmanda: -1 }, axes: { lawOrder: 0.3 } } }
    ]},
    { id: "quota", name: "Admission reservation", options: [
      { id: "none", label: "No reservation mandate", desc: "Institutions decide.", default: true, mod: {} },
      { id: "sc_obc", label: "SC/ST/OBC reservation in admissions", desc: "State quota rules apply.", mod: { controversy: 8, courtRisk: 15, jati: { jatav: 2, yadav: 1, other_obc: 1, brahmin: -1, thakur: -1 }, groups: { traders: -1 }, axes: { socialJustice: 0.5 } } },
      { id: "domicile", label: "50% seats for UP domicile", desc: "Local students first.", mod: { controversy: 3, courtRisk: 15, groups: { youth: 1 } } }
    ]},
    { id: "regulator", name: "Regulator", options: [
      { id: "commission", label: "State regulatory commission", desc: "Independent body.", default: true, mod: {} },
      { id: "governor_visitor", label: "Governor as Visitor with veto", desc: "Raj Bhavan oversight.", mod: { controversy: 4, axes: { federal: -0.2 } } },
      { id: "self_reg", label: "Self-regulation with NAAC grading", desc: "Light-touch.", mod: { controversy: -4, courtRisk: -5, groups: { traders: 1 }, axes: { market: 0.3 } } }
    ]}
  ]
},
{
  id: "free_laptop_tablet_act",
  name: "Uttar Pradesh Swami Vivekananda Yuva Sashaktikaran (Free Laptop and Tablet) Bill, 2027",
  short: "Free Laptops & Tablets",
  cat: "education", icon: "💻",
  controversy: 30, money: false, courtRisk: 5, presidentRisk: 0,
  cost: 3, oneTime: 0,
  summary: "Gives a free tablet or laptop to every student passing Class 12 from a UP Board school and to final-year college, ITI and polytechnic students. Devices come preloaded with DigiShakti learning content and are procured through GeM with a preference for local assembly.",
  real: "Builds on the 2012 Samajwadi free laptop scheme and the 2021 Swami Vivekananda Yuva Sashaktikaran Yojana (DigiShakti)",
  axes: { welfare: 0.6 },
  jati: {},
  groups: { youth: 3, homemakers: 1, middle: 1 },
  regions: {},
  planks: ["free_laptops"],
  champions: ["SP", "BJP"],
  opponents: [],
  tags: ["populist", "youth"],
  clauses: [
    { id: "device", name: "Device", options: [
      { id: "tablet", label: "Tablet or smartphone", desc: "Cheaper devices.", default: true, mod: {} },
      { id: "laptop", label: "Full laptop for every eligible student", desc: "The 2012 approach.", mod: { cost: 2.5, controversy: 3, groups: { youth: 1 } } },
      { id: "merit_laptop", label: "Laptops only to the top 20% by marks", desc: "Merit-based.", mod: { cost: -1.5, groups: { youth: -1, middle: 1 }, axes: { socialJustice: -0.2 } } }
    ]},
    { id: "eligibility", name: "Priority", options: [
      { id: "all_eligible", label: "All Class 12 passouts + final-year students", desc: "Universal.", default: true, mod: {} },
      { id: "girls_first_gen", label: "Girls & first-generation learners first", desc: "Equity-focused rollout.", mod: { jati: { jatav: 1, other_sc: 1, pasmanda: 1 }, groups: { homemakers: 1 }, axes: { socialJustice: 0.2 } } },
      { id: "income_cap", label: "Family income under ₹2.5 lakh", desc: "Means-tested.", mod: { cost: -1, groups: { middle: -1 }, axes: { socialJustice: 0.1 } } }
    ]},
    { id: "procurement", name: "Procurement", options: [
      { id: "gem", label: "GeM tender, local assembly preference", desc: "Standard procurement.", default: true, mod: {} },
      { id: "make_in_up", label: "Only devices assembled in UP units", desc: "Boosts Noida electronics cluster.", mod: { cost: 0.4, courtRisk: 10, groups: { traders: 1 }, regions: { west: 1 } } },
      { id: "voucher", label: "₹15,000 voucher to buy any device", desc: "Student choice.", mod: { controversy: 3, groups: { traders: 1, youth: 1 } } }
    ]},
    { id: "branding", name: "Branding", options: [
      { id: "neutral", label: "No political branding on devices", desc: "Neutral design.", default: true, mod: {} },
      { id: "cm_photo", label: "CM photo and scheme logo on devices", desc: "Common practice; criticised by opposition.", mod: { controversy: 6 } }
    ]}
  ]
},
{
  id: "coaching_centre_regulation_act",
  name: "Uttar Pradesh Coaching Centres (Registration and Regulation) Bill, 2027",
  short: "Coaching Regulation",
  cat: "education", icon: "📖",
  controversy: 44, money: false, courtRisk: 25, presidentRisk: 5,
  cost: 0.05, oneTime: 0,
  summary: "Requires coaching institutes in hubs such as Prayagraj, Lucknow's Kapoorthala and Kanpur's Kakadeo to register, publish fees, refund unused fees and meet fire and space norms. Bars misleading advertising of ranks and sets a minimum age for enrolment.",
  real: "Modelled on the Centre's Guidelines for Regulation of Coaching Centres, 2024 and Rajasthan's Coaching Centres (Control and Regulation) Bill, 2025",
  axes: { market: -0.4, welfare: 0.1 },
  jati: {},
  groups: { youth: 2, middle: 1, traders: -2 },
  regions: { awadh: 1 },
  planks: [],
  champions: ["INC", "SP"],
  opponents: [],
  tags: ["youth", "urban", "reform"],
  clauses: [
    { id: "age", name: "Minimum age", options: [
      { id: "age16", label: "Minimum age 16 for enrolment", desc: "As in central guidelines.", default: true, mod: {} },
      { id: "class10", label: "After Class 10, no age bar", desc: "Industry-friendly compromise.", mod: { controversy: -4, groups: { traders: 1 } } },
      { id: "no_bar", label: "No age restriction", desc: "Leaves it to parents.", mod: { controversy: -6, groups: { traders: 2, youth: -1 } } }
    ]},
    { id: "fees", name: "Fees", options: [
      { id: "refund", label: "Pro-rata refund within 10 days", desc: "Protects students who leave.", default: true, mod: {} },
      { id: "fee_cap", label: "State fee cap by course", desc: "Price control.", mod: { controversy: 10, courtRisk: 15, groups: { youth: 2, traders: -3 }, axes: { market: -0.3 } } },
      { id: "disclosure", label: "Disclosure only", desc: "Minimal regulation.", mod: { controversy: -5, groups: { youth: -1, traders: 1 } } }
    ]},
    { id: "welfare", name: "Student welfare", options: [
      { id: "counsellor", label: "Counsellor per 500 students", desc: "Mental-health support.", default: true, mod: {} },
      { id: "helpline", label: "State helpline + mental-health audits", desc: "Stronger oversight.", mod: { cost: 0.05, groups: { youth: 1, middle: 1 } } },
      { id: "none", label: "No welfare mandate", desc: "Lower compliance burden.", mod: { controversy: -3, groups: { youth: -1 } } }
    ]},
    { id: "free_coaching", name: "Free coaching", options: [
      { id: "none", label: "No change to free coaching", desc: "Regulation only.", default: true, mod: {} },
      { id: "abhyudaya", label: "Expand free Abhyudaya coaching to all tehsils", desc: "Free coaching for UPSC/UPPSC/NEET.", mod: { cost: 0.5, groups: { youth: 2 }, jati: { jatav: 1, other_obc: 1 }, axes: { welfare: 0.2 } } }
    ]}
  ]
},

/* ============================== HEALTH ============================== */
{
  id: "rural_service_doctors_act",
  name: "Uttar Pradesh Medical Graduates (Compulsory Rural Service) Bill, 2027",
  short: "Rural Service for Doctors",
  cat: "health", icon: "🩺",
  controversy: 65, money: false, courtRisk: 35, presidentRisk: 20,
  cost: 0.6, oneTime: 0,
  summary: "Requires MBBS and postgraduate doctors trained in UP government medical colleges to serve in rural community and primary health centres for a fixed period, backed by a bond payable on default. Doctors posted to Bundelkhand, Sonbhadra and the Terai districts receive a hardship allowance.",
  real: "Builds on UP's 2020 order requiring PG doctors to serve 10 years in government service or pay ₹1 crore",
  axes: { welfare: 0.4, lawOrder: 0.2, market: -0.3 },
  jati: {},
  groups: { farmers: 2, labour: 1, homemakers: 1, middle: -2, youth: -1 },
  regions: { bund: 2, purva: 1 },
  planks: [],
  champions: ["BJP", "SP"],
  opponents: [],
  tags: ["controversial", "rural", "reform"],
  clauses: [
    { id: "duration", name: "Service period", options: [
      { id: "y2", label: "2 years for MBBS, 3 for PG", desc: "Moderate obligation.", default: true, mod: {} },
      { id: "y1", label: "1 year for all", desc: "Light obligation.", mod: { controversy: -12, groups: { middle: 1, youth: 1, farmers: -1 } } },
      { id: "y10_pg", label: "10 years for PG or ₹1 crore bond", desc: "The 2020 order's terms.", mod: { controversy: 15, courtRisk: 15, groups: { middle: -1, youth: -1, farmers: 1 } } }
    ]},
    { id: "bond", name: "Bond amount", options: [
      { id: "r40lakh", label: "₹40 lakh bond", desc: "Mid-range penalty.", default: true, mod: {} },
      { id: "r1crore", label: "₹1 crore bond", desc: "Strong deterrent.", mod: { controversy: 8, courtRisk: 10, groups: { middle: -1 } } },
      { id: "withhold_degree", label: "No bond; registration withheld instead", desc: "Legally contentious.", mod: { controversy: 6, courtRisk: 20 } }
    ]},
    { id: "incentive", name: "Incentives", options: [
      { id: "hardship", label: "₹50,000 a month hardship allowance", desc: "Cash incentive.", default: true, mod: {} },
      { id: "pg_quota", label: "30% PG seats for rural-service doctors", desc: "Career incentive.", mod: { cost: 0.1, controversy: -6, courtRisk: 5, groups: { youth: 1 } } },
      { id: "housing_safety", label: "Housing + security at every CHC", desc: "Addresses doctor safety.", mod: { cost: 0.4, oneTime: 1, controversy: -4 } }
    ]},
    { id: "private_grads", name: "Private college graduates", options: [
      { id: "govt_only", label: "Government college graduates only", desc: "Subsidised seats carry the duty.", default: true, mod: {} },
      { id: "private_too", label: "Also private college graduates", desc: "Universal obligation.", mod: { controversy: 12, courtRisk: 15, groups: { traders: -1, middle: -1, farmers: 1 } } }
    ]}
  ]
},
{
  id: "universal_health_cover_act",
  name: "Uttar Pradesh Universal Health Cover (₹10 Lakh) Bill, 2027",
  short: "₹10 Lakh Health Cover",
  cat: "health", icon: "🏥",
  controversy: 30, money: false, courtRisk: 5, presidentRisk: 5,
  cost: 12, oneTime: 0,
  summary: "Extends cashless hospital cover of up to ₹10 lakh per family per year to every resident family, topping up Ayushman Bharat and the Mukhyamantri Jan Arogya Abhiyan. Empanelled private hospitals are paid at fixed package rates audited by the State Agency for Comprehensive Health and Integrated Services.",
  real: "Expands Ayushman Bharat PM-JAY and UP's Mukhyamantri Jan Arogya Abhiyan",
  axes: { welfare: 0.8, market: 0.1 },
  jati: {},
  groups: { labour: 2, homemakers: 2, farmers: 1, middle: 1, traders: 1 },
  regions: {},
  planks: ["health_for_all"],
  champions: ["INC", "SP", "BJP"],
  opponents: [],
  tags: ["populist", "fiscal", "flagship"],
  clauses: [
    { id: "cover", name: "Cover amount", options: [
      { id: "r10lakh", label: "₹10 lakh per family", desc: "Double the PM-JAY limit.", default: true, mod: {} },
      { id: "r5lakh", label: "₹5 lakh per family", desc: "Matches PM-JAY.", mod: { cost: -4, groups: { labour: -1, homemakers: -1 } } },
      { id: "r25lakh", label: "₹25 lakh per family", desc: "Rajasthan Chiranjeevi-style cover.", mod: { cost: 6, controversy: 5 } }
    ]},
    { id: "coverage", name: "Who is covered", options: [
      { id: "universal", label: "Every resident family", desc: "Universal cover.", default: true, mod: {} },
      { id: "poor_farmers_workers", label: "Poor, farmers & workers only", desc: "Targeted cover.", mod: { cost: -4, groups: { middle: -1, traders: -1 }, axes: { welfare: -0.2 } } },
      { id: "plus_govtemp", label: "Universal + cashless for govt employees", desc: "Adds state staff and pensioners.", mod: { cost: 1, groups: { govtemp: 2 } } }
    ]},
    { id: "provider", name: "Hospitals", options: [
      { id: "mixed", label: "Government + empanelled private hospitals", desc: "Current model.", default: true, mod: {} },
      { id: "public_only", label: "Government hospitals only", desc: "Strengthens public sector.", mod: { cost: -3, controversy: 5, groups: { traders: -1, middle: -1 }, axes: { market: -0.4 } } },
      { id: "insurer", label: "Through private insurance companies", desc: "Insurance mode.", mod: { cost: 1, controversy: 4, axes: { market: 0.4 } } }
    ]}
  ]
},
{
  id: "medical_college_every_district_act",
  name: "Uttar Pradesh One District One Medical College Bill, 2027",
  short: "Medical College/District",
  cat: "health", icon: "⚕️",
  controversy: 38, money: false, courtRisk: 10, presidentRisk: 5,
  cost: 5, oneTime: 10,
  summary: "Mandates a functional medical college in each of UP's 75 districts by 2030, upgrading district hospitals in places such as Shravasti, Balrampur and Lalitpur that still lack one. Allows public-private partnership where the state cannot fund construction itself.",
  real: "Builds on UP's 'One District, One Medical College' mission",
  axes: { welfare: 0.4, market: 0.1 },
  jati: {},
  groups: { youth: 2, middle: 1, labour: 1, homemakers: 1 },
  regions: { bund: 1, purva: 1 },
  planks: ["medical_colleges"],
  champions: ["BJP", "SP"],
  opponents: [],
  tags: ["flagship", "youth"],
  clauses: [
    { id: "model", name: "Ownership model", options: [
      { id: "govt", label: "Fully government colleges", desc: "Low fees, high cost to state.", default: true, mod: {} },
      { id: "ppp", label: "PPP with private partners", desc: "Private partner runs college in district hospital.", mod: { cost: -2, oneTime: -5, controversy: 10, groups: { traders: 1, middle: -1 }, axes: { market: 0.5 } } },
      { id: "viability_gap", label: "Viability-gap funded trust colleges", desc: "State funds part of capital cost.", mod: { cost: -1, oneTime: -3, controversy: 4, axes: { market: 0.3 } } }
    ]},
    { id: "seats", name: "Seat policy", options: [
      { id: "state_quota", label: "Standard 85% state quota", desc: "Existing rules.", default: true, mod: {} },
      { id: "local_district", label: "Plus 5% for students from the district", desc: "Local preference within reservation roster.", mod: { courtRisk: 10, groups: { youth: 1 }, regions: { bund: 1, purva: 1 } } },
      { id: "nri_quota", label: "15% NRI/management quota", desc: "Raises fee income.", mod: { cost: -0.5, controversy: 8, groups: { middle: -1, traders: 1 }, axes: { market: 0.3 } } }
    ]},
    { id: "timeline", name: "Deadline", options: [
      { id: "y2030", label: "All districts by 2030", desc: "Five-year plan.", default: true, mod: {} },
      { id: "y2028", label: "All districts by 2028", desc: "Accelerated.", mod: { cost: 1, oneTime: 4, controversy: 3 } },
      { id: "y2032", label: "All districts by 2032", desc: "Slower and cheaper per year.", mod: { oneTime: -3, groups: { youth: -1 } } }
    ]},
    { id: "faculty", name: "Faculty", options: [
      { id: "regular", label: "Regular faculty recruitment", desc: "Permanent posts.", default: true, mod: {} },
      { id: "contract", label: "Contract faculty incl. retired doctors", desc: "Faster staffing.", mod: { cost: -1, controversy: 5, groups: { govtemp: -1 } } }
    ]}
  ]
},
{
  id: "right_to_health_act",
  name: "Uttar Pradesh Right to Health and Emergency Care Bill, 2027",
  short: "Right to Health",
  cat: "health", icon: "🚑",
  controversy: 66, money: false, courtRisk: 30, presidentRisk: 15,
  cost: 2.5, oneTime: 0,
  summary: "Creates a legally enforceable right to free OPD consultation, diagnostics and emergency care in public facilities, and requires private hospitals to stabilise emergency patients without upfront payment. A state health authority reimburses private hospitals and hears patient grievances.",
  real: "Modelled on the Rajasthan Right to Health Act, 2023, which led to strikes by private doctors",
  axes: { welfare: 0.7, market: -0.4 },
  jati: {},
  groups: { labour: 2, homemakers: 2, farmers: 1, middle: 1, traders: -2 },
  regions: {},
  planks: ["health_for_all"],
  champions: ["INC", "SP"],
  opponents: ["BJP"],
  tags: ["controversial", "reform"],
  clauses: [
    { id: "private_scope", name: "Duty of private hospitals", options: [
      { id: "emergency_only", label: "Emergency stabilisation only", desc: "Limited private obligation.", default: true, mod: {} },
      { id: "subsidised_land", label: "Free OPD in hospitals given state land", desc: "Extends duty to subsidised hospitals.", mod: { controversy: 12, courtRisk: 15, groups: { traders: -1, labour: 1 } } },
      { id: "exempt_small", label: "Exempt hospitals under 50 beds", desc: "Spares nursing homes.", mod: { controversy: -10, groups: { traders: 1 } } }
    ]},
    { id: "reimbursement", name: "Reimbursement", options: [
      { id: "package_rates", label: "At PM-JAY package rates", desc: "Standard rates.", default: true, mod: {} },
      { id: "fixed_fund", label: "From a fixed ₹1,000 crore fund", desc: "Caps state liability.", mod: { cost: -1, controversy: 6, groups: { traders: -1 } } },
      { id: "cghs_rates", label: "At CGHS rates", desc: "Higher rates win over doctors.", mod: { cost: 1, controversy: -6, groups: { traders: 1 } } }
    ]},
    { id: "grievance", name: "Grievance redress", options: [
      { id: "authority", label: "District health authority", desc: "Administrative forum.", default: true, mod: {} },
      { id: "courts", label: "Right enforceable in civil courts", desc: "Patients may sue.", mod: { controversy: 8, courtRisk: 5, groups: { middle: 1 } } },
      { id: "ombudsman", label: "Health ombudsman, no court route", desc: "Single-window redress.", mod: { controversy: -3, courtRisk: 5 } }
    ]},
    { id: "penalty", name: "Penalty for refusal", options: [
      { id: "fine", label: "Fines up to ₹25,000", desc: "Moderate penalty.", default: true, mod: {} },
      { id: "licence", label: "Licence suspension for refusal", desc: "Severe penalty.", mod: { controversy: 8, courtRisk: 10, groups: { traders: -1 } } },
      { id: "advisory", label: "Advisory only", desc: "No penalties.", mod: { controversy: -10, groups: { labour: -1 } } }
    ]}
  ]
},
{
  id: "generic_medicine_act",
  name: "Uttar Pradesh Generic Medicines and Fair Drug Pricing Bill, 2027",
  short: "Generic Medicines",
  cat: "health", icon: "💊",
  controversy: 42, money: false, courtRisk: 25, presidentRisk: 25,
  cost: 0.8, oneTime: 0,
  summary: "Requires doctors in government and private facilities to prescribe drugs by generic name and opens a Jan Aushadhi store in every community health centre. Caps trade margins on essential medicines sold by chemists across the state.",
  real: "Builds on National Medical Commission prescribing guidelines and Pradhan Mantri Bhartiya Janaushadhi Pariyojana stores",
  axes: { welfare: 0.4, market: -0.4 },
  jati: {},
  groups: { labour: 1, homemakers: 1, middle: 1, traders: -2 },
  regions: {},
  planks: [],
  champions: ["INC", "SP", "BSP"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "prescription", name: "Prescription rule", options: [
      { id: "generic_mandatory", label: "Generic-name prescriptions mandatory", desc: "All facilities.", default: true, mod: {} },
      { id: "govt_only", label: "Mandatory only in government facilities", desc: "Private doctors exempt.", mod: { controversy: -8, presidentRisk: -10, groups: { traders: 1 } } },
      { id: "generic_plus_brand", label: "Generic name plus optional brand", desc: "Soft version.", mod: { controversy: -5 } }
    ]},
    { id: "margins", name: "Trade margins", options: [
      { id: "cap30", label: "Trade margin cap of 30%", desc: "Moderate cap.", default: true, mod: {} },
      { id: "cap15", label: "Trade margin cap of 15%", desc: "Chemists protest.", mod: { controversy: 10, courtRisk: 15, groups: { traders: -2, middle: 1 } } },
      { id: "no_cap", label: "No margin cap", desc: "Leaves pricing to NPPA.", mod: { controversy: -6, groups: { traders: 1, middle: -1 } } }
    ]},
    { id: "stores", name: "Jan Aushadhi stores", options: [
      { id: "block", label: "Store in every CHC", desc: "Block-level access.", default: true, mod: {} },
      { id: "reserved_licences", label: "Store licences reserved for SC/OBC youth", desc: "Entrepreneurship quota.", mod: { cost: 0.1, jati: { jatav: 1, pasi: 1, other_obc: 1, brahmin: -1 }, groups: { youth: 1 }, axes: { socialJustice: 0.3 } } },
      { id: "mobile_vans", label: "Mobile medicine vans for villages", desc: "Doorstep supply.", mod: { cost: 0.4, groups: { farmers: 1, labour: 1 } } }
    ]}
  ]
},

/* ============================== LABOUR ============================== */
{
  id: "old_pension_restoration_act",
  name: "Uttar Pradesh Government Servants (Restoration of Old Pension Scheme) Bill, 2027",
  short: "Old Pension Scheme",
  cat: "labour", icon: "🏛️",
  controversy: 74, money: false, courtRisk: 15, presidentRisk: 20,
  cost: 22, oneTime: 0,
  summary: "Restores the defined-benefit Old Pension Scheme for state employees and teachers who joined after 1 April 2005, replacing the contributory National Pension System. Seeks the return of the accumulated NPS corpus from PFRDA to a state pension fund.",
  real: "Mirrors OPS restoration in Rajasthan, Chhattisgarh, Punjab and Himachal Pradesh (2022-23); a long-standing demand of UP employee unions",
  axes: { welfare: 0.8, market: -0.5 },
  jati: {},
  groups: { govtemp: 5, middle: 1, youth: 1, traders: -1, farmers: -1 },
  regions: {},
  planks: ["old_pension"],
  champions: ["SP", "INC"],
  opponents: ["BJP"],
  tags: ["controversial", "flagship", "fiscal", "labour"],
  clauses: [
    { id: "coverage", name: "Who gets OPS", options: [
      { id: "all_post2005", label: "All employees joining after 2005", desc: "Full restoration.", default: true, mod: {} },
      { id: "teachers_police_first", label: "Teachers & police first, rest in phases", desc: "Phased restoration.", mod: { cost: -8, controversy: -4, groups: { govtemp: -1 } } },
      { id: "aided_too", label: "Also aided school & college staff", desc: "Wider coverage.", mod: { cost: 4, groups: { govtemp: 1 } } }
    ]},
    { id: "model", name: "Pension design", options: [
      { id: "full_ops", label: "Full OPS: 50% of last pay, no contribution", desc: "The 2004 design.", default: true, mod: {} },
      { id: "guaranteed_contrib", label: "Guaranteed pension with employee contribution", desc: "Similar to the central Unified Pension Scheme.", mod: { cost: -10, controversy: -10, groups: { govtemp: -2 }, axes: { market: 0.3 } } },
      { id: "choice", label: "Employees choose between OPS and NPS", desc: "Opt-in model.", mod: { cost: -6, controversy: -5, groups: { govtemp: -1 } } }
    ]},
    { id: "corpus", name: "NPS corpus", options: [
      { id: "seek_return", label: "Request NPS corpus back from PFRDA", desc: "Formal request to Centre.", default: true, mod: {} },
      { id: "leave_corpus", label: "Leave corpus with PFRDA", desc: "Avoids a central standoff.", mod: { cost: 1, presidentRisk: -15, axes: { federal: -0.2 } } },
      { id: "legal_fight", label: "Sue the Centre for corpus return", desc: "Confrontational route.", mod: { controversy: 6, courtRisk: 10, presidentRisk: 15, axes: { federal: 0.5 } } }
    ]},
    { id: "funding", name: "Funding", options: [
      { id: "pension_fund", label: "Pension fund from the budget", desc: "General revenue.", default: true, mod: {} },
      { id: "da_freeze", label: "Freeze DA hikes for two years", desc: "Employees share the cost.", mod: { cost: -4, controversy: 5, groups: { govtemp: -2 } } },
      { id: "professional_tax", label: "Professional tax on high earners", desc: "New levy on salaried and professionals.", mod: { cost: -2, controversy: 6, groups: { middle: -2, traders: -1 } } }
    ]}
  ]
},
{
  id: "labour_law_flexibility_act",
  name: "Uttar Pradesh Industrial Relations and Factories (Flexibility) Amendment Bill, 2027",
  short: "Labour Law Flexibility",
  cat: "labour", icon: "⚙️",
  controversy: 80, money: false, courtRisk: 40, presidentRisk: 50,
  cost: 0, oneTime: 0,
  summary: "Allows factories to run 12-hour shifts with overtime pay and raises the threshold for prior government permission for layoffs and closure from 100 to 300 workers. Industry bodies link it to investment along the expressway corridors, while trade unions oppose it as a hire-and-fire law.",
  real: "Recalls the UP Temporary Exemption from Certain Labour Laws Ordinance, 2020 and the 12-hour shift notification of May 2020, withdrawn after a High Court challenge",
  axes: { market: 1, welfare: -0.4 },
  jati: { vaishya: 1, jatav: -1, other_sc: -1, pasmanda: -1 },
  groups: { labour: -4, traders: 3, middle: 1, youth: -1 },
  regions: { west: 1 },
  planks: ["ease_business"],
  champions: ["BJP"],
  opponents: ["SP", "INC", "BSP", "ASP", "AIMIM"],
  tags: ["controversial", "labour", "reform"],
  clauses: [
    { id: "hours", name: "Working hours", options: [
      { id: "h12_overtime", label: "12-hour shifts with overtime pay", desc: "Overtime beyond 9 hours.", default: true, mod: {} },
      { id: "h12_weekly", label: "12-hour shifts; overtime only above 72 hrs/week", desc: "Closest to the 2020 notification.", mod: { controversy: 8, courtRisk: 15, groups: { labour: -2, traders: 1 } } },
      { id: "h9", label: "Keep 9-hour shifts", desc: "No change to hours.", mod: { controversy: -15, presidentRisk: -10, groups: { labour: 2, traders: -1 } } }
    ]},
    { id: "layoff", name: "Layoff & closure permission", options: [
      { id: "t300", label: "Permission needed only above 300 workers", desc: "Matches the Industrial Relations Code.", default: true, mod: {} },
      { id: "t100", label: "Keep the 100-worker threshold", desc: "Status quo.", mod: { controversy: -12, presidentRisk: -15, groups: { labour: 2, traders: -2 }, axes: { market: -0.3 } } },
      { id: "fixed_term", label: "Fixed-term hiring, no layoff permission", desc: "Maximum flexibility.", mod: { controversy: 8, courtRisk: 15, groups: { labour: -2, traders: 2 } } }
    ]},
    { id: "duration", name: "Duration", options: [
      { id: "sunset3", label: "Sunset after 3 years", desc: "Temporary, as in 2020.", default: true, mod: {} },
      { id: "permanent", label: "Permanent", desc: "No sunset.", mod: { controversy: 4, groups: { labour: -1, traders: 1 } } },
      { id: "new_units_only", label: "Only for new units in notified corridors", desc: "Existing factories unaffected.", mod: { controversy: -10, groups: { labour: 1, traders: -1 }, regions: { bund: 1, purva: 1 } } }
    ]},
    { id: "safeguards", name: "Worker safeguards", options: [
      { id: "none", label: "No new safeguards", desc: "Existing benefits only.", default: true, mod: {} },
      { id: "severance", label: "Severance of 45 days' wages per year", desc: "Higher retrenchment pay.", mod: { controversy: -8, groups: { labour: 2, traders: -1 } } },
      { id: "women_night", label: "Women allowed night shifts with safety rules", desc: "Transport and security mandatory.", mod: { groups: { traders: 1, homemakers: -1 } } }
    ]}
  ]
},
{
  id: "gig_worker_welfare_act",
  name: "Uttar Pradesh Platform-Based Gig Workers (Registration and Welfare) Bill, 2027",
  short: "Gig Workers Welfare",
  cat: "labour", icon: "🛵",
  controversy: 55, money: false, courtRisk: 20, presidentRisk: 20,
  cost: 0.4, oneTime: 0,
  summary: "Registers delivery, ride-hailing and home-service workers in Noida, Lucknow, Kanpur and other cities on a state portal and creates a welfare board funded by a small cess on each platform transaction. Gives workers accident insurance, a grievance mechanism and a right to be told why their accounts are deactivated.",
  real: "Modelled on the Rajasthan Platform Based Gig Workers (Registration and Welfare) Act, 2023 and Karnataka's 2025 gig workers law",
  axes: { market: -0.5, welfare: 0.5 },
  jati: {},
  groups: { youth: 3, labour: 2, traders: -1, middle: -1 },
  regions: { west: 1, awadh: 1 },
  planks: ["labour_rights"],
  champions: ["INC", "SP", "ASP"],
  opponents: [],
  tags: ["labour", "urban", "youth"],
  clauses: [
    { id: "cess", name: "Welfare cess", options: [
      { id: "c1", label: "1% cess on each transaction", desc: "Rajasthan model.", default: true, mod: {} },
      { id: "c2", label: "2% cess", desc: "Bigger fund; platforms may pass it on.", mod: { cost: -0.2, controversy: 6, groups: { traders: -1, middle: -1 } } },
      { id: "budget", label: "No cess; state budget funds the board", desc: "No cost to platforms.", mod: { cost: 0.6, controversy: -6, groups: { traders: 1 } } }
    ]},
    { id: "benefits", name: "Benefits", options: [
      { id: "insurance", label: "Accident & health insurance", desc: "Basic cover.", default: true, mod: {} },
      { id: "pension", label: "Insurance + contributory pension", desc: "Long-term security.", mod: { cost: 0.3, groups: { youth: 1, labour: 1 } } },
      { id: "min_earnings", label: "Guaranteed minimum hourly earnings", desc: "Platforms must top up low earnings.", mod: { controversy: 12, courtRisk: 15, groups: { youth: 2, traders: -2 }, axes: { market: -0.3 } } }
    ]},
    { id: "algorithm", name: "Deactivation rules", options: [
      { id: "notice", label: "Reasons & 7-day notice before deactivation", desc: "Basic due process.", default: true, mod: {} },
      { id: "human_review", label: "Human review of every deactivation", desc: "Stronger protection.", mod: { controversy: 4, groups: { youth: 1, traders: -1 } } },
      { id: "none", label: "No algorithm rules", desc: "Platforms decide.", mod: { controversy: -6, groups: { youth: -2 } } }
    ]},
    { id: "penalty", name: "Penalty on platforms", options: [
      { id: "fine", label: "Fines on non-compliant platforms", desc: "Graded fines.", default: true, mod: {} },
      { id: "suspend", label: "Suspend platform licence in UP", desc: "Strongest sanction.", mod: { controversy: 8, courtRisk: 15, presidentRisk: 10, groups: { middle: -1 } } }
    ]}
  ]
},
{
  id: "minimum_wage_500_act",
  name: "Uttar Pradesh Minimum Wages (₹500 Daily Floor) Bill, 2027",
  short: "₹500 Minimum Wage",
  cat: "labour", icon: "🧰",
  controversy: 60, money: false, courtRisk: 20, presidentRisk: 25,
  cost: 3, oneTime: 0,
  summary: "Sets a statewide floor wage of ₹500 a day for unskilled workers in all scheduled employments, including brick kilns, carpet units and agricultural labour, with dearness revision every six months. Contract and outsourced workers in government departments are covered at the same rate.",
  real: "Fictional proposal; UP's notified unskilled minimum wage is roughly ₹400-450 a day",
  axes: { market: -0.9, welfare: 0.5 },
  jati: { jatav: 2, other_sc: 2, pasi: 1, valmiki: 1, pasmanda: 2, nishad: 1, rajbhar: 1, chauhan: 1, vaishya: -1 },
  groups: { labour: 4, traders: -3, farmers: -2, middle: -1 },
  regions: { purva: 1 },
  planks: ["labour_rights"],
  champions: ["SP", "BSP", "INC", "ASP"],
  opponents: ["BJP"],
  tags: ["controversial", "labour", "populist"],
  clauses: [
    { id: "amount", name: "Daily floor", options: [
      { id: "r500", label: "₹500 per day", desc: "The headline promise.", default: true, mod: {} },
      { id: "r450", label: "₹450 per day", desc: "Modest increase.", mod: { cost: -1, controversy: -10, groups: { labour: -1, traders: 1 } } },
      { id: "r600", label: "₹600 per day", desc: "Highest in North India.", mod: { cost: 1.5, controversy: 10, groups: { labour: 1, traders: -1, farmers: -1 } } }
    ]},
    { id: "farm_labour", name: "Agricultural labour", options: [
      { id: "included", label: "Farm labour included", desc: "Same floor for field workers.", default: true, mod: {} },
      { id: "excluded", label: "Exclude farm labour", desc: "Spares farmers' costs.", mod: { controversy: -8, groups: { farmers: 2, labour: -2 }, jati: { jatav: -1, other_sc: -1 } } },
      { id: "state_topup", label: "Included; state pays ₹50/day top-up", desc: "Shares the cost with farmers.", mod: { cost: 4, controversy: -5, groups: { farmers: 2 } } }
    ]},
    { id: "msme", name: "Small units", options: [
      { id: "all_units", label: "All units at once", desc: "No exceptions.", default: true, mod: {} },
      { id: "msme_phase", label: "Two-year phase-in for micro units", desc: "Gives small units time.", mod: { controversy: -6, groups: { traders: 2, labour: -1 } } },
      { id: "msme_subsidy", label: "Wage subsidy to micro units", desc: "State pays part of the increase.", mod: { cost: 1.5, groups: { traders: 1 } } }
    ]},
    { id: "enforcement", name: "Enforcement", options: [
      { id: "inspector", label: "Labour inspectors & complaint portal", desc: "Standard enforcement.", default: true, mod: {} },
      { id: "union_audit", label: "Union-led social audits", desc: "Workers monitor compliance.", mod: { controversy: 5, groups: { labour: 1, traders: -1 }, axes: { market: -0.1 } } },
      { id: "self_cert", label: "Employer self-certification", desc: "Light-touch compliance.", mod: { controversy: -3, groups: { labour: -1, traders: 1 } } }
    ]}
  ]
},
{
  id: "contract_staff_regularisation_act",
  name: "Uttar Pradesh Samvida Karmi, Shiksha Mitra and Anudeshak Regularisation Bill, 2027",
  short: "Regularise Contract Staff",
  cat: "labour", icon: "📋",
  controversy: 56, money: false, courtRisk: 45, presidentRisk: 5,
  cost: 9, oneTime: 0,
  summary: "Regularises shiksha mitras, anudeshaks, contract health workers and outsourced staff with at least five years of continuous service, giving them weightage in recruitment. Also reforms how future contract staff are hired, replacing or regulating private outsourcing agencies.",
  real: "Revisits the 2014 absorption of about 1.37 lakh shiksha mitras as assistant teachers, quashed by the Allahabad High Court (2015) and the Supreme Court (2017)",
  axes: { welfare: 0.6, market: -0.4 },
  jati: { yadav: 1, jatav: 1, kurmi: 1, other_obc: 1 },
  groups: { govtemp: 3, youth: -1, middle: -1 },
  regions: {},
  planks: ["contract_regularise"],
  champions: ["SP", "INC", "BSP"],
  opponents: [],
  tags: ["labour", "fiscal", "populist"],
  clauses: [
    { id: "eligibility", name: "Service requirement", options: [
      { id: "y5", label: "5+ years of continuous service", desc: "Middle path.", default: true, mod: {} },
      { id: "y10", label: "10+ years of continuous service", desc: "Only long-serving staff.", mod: { cost: -4, controversy: -5, groups: { govtemp: -1 } } },
      { id: "all", label: "All current contract staff", desc: "Blanket regularisation.", mod: { cost: 5, controversy: 10, courtRisk: 15, groups: { govtemp: 2, youth: -2 } } }
    ]},
    { id: "route", name: "Regularisation route", options: [
      { id: "weightage", label: "Exam with service weightage", desc: "Competitive route with bonus marks.", default: true, mod: {} },
      { id: "direct", label: "Direct absorption, no exam", desc: "The 2014 approach.", mod: { controversy: 12, courtRisk: 25, groups: { govtemp: 2, youth: -2 } } },
      { id: "tet_required", label: "Absorption only after passing TET", desc: "Meets the Supreme Court's concerns.", mod: { controversy: -8, courtRisk: -20, groups: { govtemp: -2, youth: 1 } } }
    ]},
    { id: "future_hiring", name: "Future contract hiring", options: [
      { id: "agencies", label: "Private outsourcing agencies continue", desc: "Status quo.", default: true, mod: {} },
      { id: "state_corp", label: "State outsourcing corporation with SC/ST/OBC quota", desc: "Ends middlemen, applies reservation.", mod: { cost: 0.2, controversy: 3, jati: { jatav: 1, pasi: 1, other_obc: 1 }, axes: { socialJustice: 0.3 } } },
      { id: "ban", label: "Ban new contract hiring", desc: "Only regular posts in future.", mod: { cost: 1, controversy: 6, groups: { youth: 1 }, axes: { market: -0.3 } } }
    ]},
    { id: "honorarium", name: "Interim honorarium", options: [
      { id: "same", label: "No interim change", desc: "Until regularisation.", default: true, mod: {} },
      { id: "raise", label: "Raise shiksha mitra honorarium to ₹20,000", desc: "Immediate relief.", mod: { cost: 1.5, groups: { govtemp: 2 } } }
    ]}
  ]
},
{
  id: "migrant_worker_commission_act",
  name: "Uttar Pradesh Shramik (Sevayojan Evam Rozgar) Kalyan Aayog Bill, 2027",
  short: "Migrant Worker Commission",
  cat: "labour", icon: "🧳",
  controversy: 25, money: false, courtRisk: 10, presidentRisk: 15,
  cost: 0.3, oneTime: 0,
  summary: "Gives statutory status to the migration commission set up after the 2020 lockdown, maintaining a skill-mapped register of UP workers employed in other states and abroad. Requires employers hiring UP workers in bulk to register with the commission and contribute to a welfare fund.",
  real: "Based on UP's Shramik (Sevayojan Evam Rozgar) Kalyan Aayog, set up in 2020 for returning migrant workers",
  axes: { welfare: 0.4, federal: 0.3 },
  jati: { rajbhar: 1, nishad: 1, chauhan: 1, pasmanda: 1, jatav: 1, yadav: 1 },
  groups: { labour: 3 },
  regions: { purva: 2, bund: 1 },
  planks: [],
  champions: ["BJP", "SP", "SBSP"],
  opponents: [],
  tags: ["labour", "centre-state"],
  clauses: [
    { id: "permission", name: "Hiring rule", options: [
      { id: "register", label: "Employers must register bulk hiring", desc: "Tracking without restriction.", default: true, mod: {} },
      { id: "prior_consent", label: "Other states need UP's prior consent", desc: "Proposed in 2020; legally contentious.", mod: { controversy: 15, courtRisk: 25, presidentRisk: 20, groups: { labour: -1 }, axes: { federal: 0.4 } } },
      { id: "voluntary", label: "Voluntary registration only", desc: "No obligation.", mod: { controversy: -5 } }
    ]},
    { id: "benefits", name: "Benefits", options: [
      { id: "insurance", label: "₹2 lakh accident cover & travel help", desc: "Basic safety net.", default: true, mod: {} },
      { id: "return_jobs", label: "Guaranteed MGNREGA-plus work on return", desc: "100 extra days of state-funded work.", mod: { cost: 1.5, groups: { labour: 2 } } },
      { id: "gulf_cell", label: "Overseas workers cell for Gulf migrants", desc: "Helps Purvanchal workers abroad.", mod: { cost: 0.1, jati: { pasmanda: 1, ashraf: 1 }, regions: { purva: 1 }, groups: { labour: 1 } } }
    ]},
    { id: "data", name: "Worker data", options: [
      { id: "ppp_link", label: "Linked to Parivar Pehchan Patra", desc: "Integrated database.", default: true, mod: {} },
      { id: "opt_in", label: "Opt-in data with privacy safeguards", desc: "Consent-based.", mod: { controversy: -3, courtRisk: -5 } },
      { id: "police_verify", label: "Police verification for registration", desc: "Security vetting.", mod: { controversy: 6, jati: { pasmanda: -1 }, axes: { lawOrder: 0.3 } } }
    ]}
  ]
}

];
