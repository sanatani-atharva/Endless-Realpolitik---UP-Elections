/* ============================================================================
   BILLS — part 3: law, religion, reservation, minority
   Pure data. Each clause has exactly one default option; option `mod`s are
   additive on top of the bill's baseline numbers when that option is chosen.
   cost / oneTime are in ₹ thousand crore (1 = ₹1,000 crore).
   ============================================================================ */
BILLS.push(

/* ------------------------------- LAW & ORDER ------------------------------- */

{
  id: "gangsters_demolition_amdt",
  name: "Uttar Pradesh Gangsters and Anti-Social Activities (Prevention) (Amendment) Bill, 2027",
  short: "Gangsters & Demolition Act",
  cat: "law",
  icon: "🚜",
  controversy: 82,
  money: false,
  courtRisk: 55,
  presidentRisk: 15,
  cost: 0.1,
  oneTime: 0,
  summary: "Widens property attachment under Section 14 of the 1986 Gangsters Act and creates a statutory procedure for demolishing illegally built structures linked to notified gangs. Supporters call it a deterrent to organised crime; critics fear punishment of whole families and selective targeting.",
  real: "Amends the UP Gangsters and Anti-Social Activities (Prevention) Act, 1986; must reconcile with the Supreme Court's November 2024 demolition guidelines",
  axes: { lawOrder: 0.9, hindutva: 0.4 },
  jati: { brahmin: 3, thakur: 3, vaishya: 3, yadav: -2, jatav: -1, pasmanda: -4, ashraf: -3, others: -1 },
  groups: { traders: 3, middle: 2, labour: -1 },
  regions: {},
  planks: ["bulldozer"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "ASP", "BSP"],
  tags: ["controversial", "flagship", "civil-liberty"],
  clauses: [
    { id: "procedure", name: "Demolition procedure", options: [
      { id: "summary", label: "Summary demolition on the DM's order", desc: "Fastest action; directly conflicts with the 2024 Supreme Court guidelines.", mod: { controversy: 12, courtRisk: 30, axes: { lawOrder: 0.1 }, jati: { thakur: 1, pasmanda: -1, ashraf: -1 } } },
      { id: "notice15", label: "15-day notice, hearing and videography", desc: "Tracks the Supreme Court's 2024 guidelines; slower but defensible.", default: true, mod: {} },
      { id: "decree", label: "Only after a civil court decree", desc: "Strongest safeguard; hardliners say gangs will litigate for years.", mod: { controversy: -15, courtRisk: -25, axes: { lawOrder: -0.3 }, jati: { pasmanda: 1, ashraf: 1, brahmin: -1, thakur: -1 }, groups: { traders: -1 } } } ] },
    { id: "scope", name: "Whose property", options: [
      { id: "accused", label: "Property of the accused gang member only", desc: "Narrow and defensible; benami holdings may escape.", default: true, mod: {} },
      { id: "family", label: "Benami and family-held property too", desc: "Reaches proceeds parked with relatives; critics call it collective punishment.", mod: { controversy: 8, courtRisk: 12, jati: { yadav: -1, pasmanda: -1 } } },
      { id: "proceeds", label: "Only assets proven to be proceeds of crime", desc: "Evidence-led and court-proof, but attachment slows down.", mod: { controversy: -8, courtRisk: -10, axes: { lawOrder: -0.2 } } } ] },
    { id: "oversight", name: "Oversight", options: [
      { id: "dm", label: "District Magistrate's discretion", desc: "No second look; maximum speed.", mod: { controversy: 5, courtRisk: 8 } },
      { id: "board", label: "Divisional review board within 30 days", desc: "A Commissioner-level check before action.", default: true, mod: {} },
      { id: "compensation", label: "Review board plus compensation for wrongful action", desc: "Answers the 'innocent tenant' critique; costs money.", mod: { controversy: -8, courtRisk: -10, cost: 0.1, jati: { pasmanda: 1, ashraf: 1 } } } ] }
  ]
},

{
  id: "recovery_damages_amdt",
  name: "Uttar Pradesh Recovery of Damages to Public and Private Property (Amendment) Bill, 2027",
  short: "Protest Damage Recovery",
  cat: "law",
  icon: "🧾",
  controversy: 74,
  money: false,
  courtRisk: 45,
  presidentRisk: 15,
  cost: 0.05,
  oneTime: 0.05,
  summary: "Strengthens the claims tribunals created by the 2020 Act to recover the cost of damage during hartals, protests and riots from those held responsible, including organisers. Supporters cite losses to public property; critics recall the 2019–20 recovery notices the Supreme Court asked the state to withdraw.",
  real: "Amends the UP Recovery of Damages to Public and Private Property Act, 2020",
  axes: { lawOrder: 0.8, hindutva: 0.3 },
  jati: { brahmin: 2, thakur: 2, vaishya: 3, yadav: -1, jatav: -1, pasmanda: -3, ashraf: -3 },
  groups: { traders: 3, middle: 2, youth: -2, labour: -1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "AIMIM", "ASP"],
  tags: ["controversial", "civil-liberty"],
  clauses: [
    { id: "liability", name: "Who is liable", options: [
      { id: "perpetrators", label: "Persons proven to have caused damage", desc: "Individual liability on evidence.", default: true, mod: {} },
      { id: "organisers", label: "Organisers and office-bearers jointly", desc: "Deters calls for bandhs; critics see a chill on protest.", mod: { controversy: 12, courtRisk: 15, axes: { lawOrder: 0.1 }, groups: { youth: -1 } } },
      { id: "parties", label: "Political parties calling a bandh too", desc: "Applies to every party, including the ruling one.", mod: { controversy: 6, courtRisk: 10, presidentRisk: 5 } } ] },
    { id: "publicity", name: "Naming the accused", options: [
      { id: "hoardings", label: "Public hoardings with names and photos", desc: "Revives the 2020 Lucknow hoardings the High Court ordered removed.", mod: { controversy: 14, courtRisk: 20, jati: { pasmanda: -1, ashraf: -1 } } },
      { id: "gazette", label: "Notice in the official gazette only", desc: "Formal notice without public display.", default: true, mod: {} },
      { id: "none", label: "No publicity until the final order", desc: "Respects presumption of innocence.", mod: { controversy: -6, courtRisk: -8 } } ] },
    { id: "tribunal", name: "Adjudication", options: [
      { id: "adm", label: "Additional District Magistrate as claims officer", desc: "Quick, but the executive judges its own case.", mod: { controversy: 6, courtRisk: 12 } },
      { id: "dj", label: "Tribunal headed by a retired District Judge", desc: "As in the 2020 Act.", default: true, mod: {} },
      { id: "hcj", label: "Retired High Court judge, appeal to the HC", desc: "Most credible forum; slower and costlier.", mod: { controversy: -8, courtRisk: -12, cost: 0.02 } } ] }
  ]
},

{
  id: "upssf_amdt",
  name: "Uttar Pradesh Special Security Force (Amendment) Bill, 2027",
  short: "UPSSF Expansion",
  cat: "law",
  icon: "🛡️",
  controversy: 64,
  money: false,
  courtRisk: 35,
  presidentRisk: 10,
  cost: 0.6,
  oneTime: 1.2,
  summary: "Raises additional battalions of the UP Special Security Force, created in 2020 to guard courts, metros, airports, shrines and industrial units, and revisits its power to search and arrest without a warrant. Private establishments could hire the force on payment.",
  real: "Amends the UP Special Security Force Act, 2020",
  axes: { lawOrder: 0.8, market: 0.3 },
  jati: { brahmin: 1, thakur: 2, vaishya: 2, pasmanda: -1, ashraf: -1 },
  groups: { traders: 2, middle: 2, youth: 1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "ASP"],
  tags: ["controversial", "urban", "civil-liberty"],
  clauses: [
    { id: "powers", name: "Search and arrest powers", options: [
      { id: "magistrate", label: "Warrant needed except when caught in the act", desc: "Ends the most criticised power of the 2020 Act.", mod: { controversy: -14, courtRisk: -15, axes: { lawOrder: -0.3 } } },
      { id: "warrantless", label: "Search and arrest without warrant (2020 Act)", desc: "Retains the existing powers.", default: true, mod: {} },
      { id: "immunity", label: "Warrantless powers plus prosecution sanction", desc: "Personnel cannot be prosecuted without state approval.", mod: { controversy: 12, courtRisk: 15, axes: { lawOrder: 0.1 } } } ] },
    { id: "size", name: "New battalions", options: [
      { id: "four", label: "4 more battalions", desc: "Cheaper; fewer recruitment openings.", mod: { cost: -0.3, oneTime: -0.6, groups: { youth: -1 } } },
      { id: "eight", label: "8 more battalions", desc: "Covers all district courts and metro systems.", default: true, mod: {} },
      { id: "fifteen", label: "15 battalions, 25,000 recruits", desc: "Big hiring drive; big wage bill.", mod: { cost: 0.6, oneTime: 1, groups: { youth: 2 } } } ] },
    { id: "deploy", name: "Deployment", options: [
      { id: "paid", label: "Private industry can hire on payment", desc: "Recovers cost; critics ask whose security comes first.", default: true, mod: {} },
      { id: "public", label: "Public installations only", desc: "No private hire; the state bears the cost.", mod: { controversy: -4, cost: 0.1, groups: { traders: -1 } } },
      { id: "shrines", label: "Mandatory cover for major shrines and courts", desc: "Prioritises Ayodhya, Kashi, Mathura and high courts.", mod: { cost: 0.15, axes: { hindutva: 0.2 }, jati: { brahmin: 1 } } } ] }
  ]
},

{
  id: "police_commissionerate_ext",
  name: "Uttar Pradesh Police Commissionerate System (Extension) Bill, 2027",
  short: "Police Commissionerates",
  cat: "law",
  icon: "🚓",
  controversy: 42,
  money: false,
  courtRisk: 15,
  presidentRisk: 5,
  cost: 0.3,
  oneTime: 0.4,
  summary: "Gives statutory backing to the commissionerate system introduced in Lucknow and Gautam Buddh Nagar in 2020 and later in five more cities, and extends it to other municipal corporations. Police commissioners would hold executive magistrate powers now exercised by the district administration.",
  real: "Codifies and extends the 2020–22 commissionerate notifications covering seven UP cities",
  axes: { lawOrder: 0.6 },
  jati: { brahmin: 1, vaishya: 1 },
  groups: { middle: 2, traders: 2, govtemp: -1 },
  regions: { west: 1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "ASP"],
  tags: ["reform", "urban"],
  clauses: [
    { id: "coverage", name: "Coverage", options: [
      { id: "million", label: "Cities above 10 lakh population only", desc: "Adds a few large cities; cheaper.", mod: { controversy: -5, cost: -0.15, oneTime: -0.2 } },
      { id: "all17", label: "All 17 municipal corporations", desc: "Every big city gets a Police Commissioner.", default: true, mod: {} },
      { id: "divhq", label: "All 17 plus divisional headquarters towns", desc: "Most ambitious; stretches IPS cadre.", mod: { controversy: 5, cost: 0.2, oneTime: 0.3 } } ] },
    { id: "magistracy", name: "Magisterial powers", options: [
      { id: "shared", label: "Shared with the DM on land and arms licences", desc: "Keeps the IAS-IPS balance; fewer turf fights.", mod: { controversy: -6, courtRisk: -5, axes: { lawOrder: -0.2 }, groups: { govtemp: 1 } } },
      { id: "full", label: "All executive magistrate powers", desc: "As in the existing commissionerates.", default: true, mod: {} },
      { id: "plus", label: "Plus powers under Goonda and Gangsters Acts", desc: "Strongest policing tool; civil-liberty groups object.", mod: { controversy: 10, courtRisk: 8, axes: { lawOrder: 0.2 } } } ] },
    { id: "accountability", name: "Accountability", options: [
      { id: "internal", label: "Internal review only", desc: "Status quo.", default: true, mod: {} },
      { id: "report", label: "Annual report tabled in the Vidhan Sabha", desc: "Light-touch legislative oversight.", mod: { controversy: -2 } },
      { id: "authority", label: "City police complaints authority", desc: "Independent check; adds cost.", mod: { controversy: -5, cost: 0.03, axes: { lawOrder: -0.1 }, groups: { middle: 1 } } } ] }
  ]
},

{
  id: "anti_mob_lynching",
  name: "Uttar Pradesh Prevention of Mob Lynching Bill, 2027",
  short: "Anti-Mob Lynching",
  cat: "law",
  icon: "🚨",
  controversy: 62,
  money: false,
  courtRisk: 15,
  presidentRisk: 20,
  cost: 0.08,
  oneTime: 0,
  summary: "Creates specific offences for violence by a mob, nodal officers in every district, liability for negligent police and compensation for victims, as the UP State Law Commission recommended in 2019. Supporters say existing law is not enough; critics call it redundant after Section 103(2) of the Bharatiya Nyaya Sanhita.",
  real: "Based on the UP State Law Commission's 2019 draft and the Supreme Court's Tehseen Poonawalla (2018) guidelines",
  axes: { lawOrder: -0.1, hindutva: -0.4, socialJustice: 0.3 },
  jati: { brahmin: -1, thakur: -1, jatav: 2, valmiki: 1, other_sc: 2, pasmanda: 4, ashraf: 3 },
  groups: { labour: 1 },
  regions: {},
  planks: [],
  champions: ["SP", "INC", "AIMIM", "BSP", "ASP"],
  opponents: ["BJP", "JDL"],
  tags: ["controversial", "civil-liberty", "communal"],
  clauses: [
    { id: "punishment", name: "Punishment", options: [
      { id: "bns", label: "Rely on BNS 103(2) with fast-track courts", desc: "Minimal new law; supporters say it adds little.", mod: { controversy: -12, courtRisk: -5, jati: { pasmanda: -2, ashraf: -1 } } },
      { id: "life", label: "Up to 7 years for injury, life if victim dies", desc: "As in the Law Commission draft.", default: true, mod: {} },
      { id: "death", label: "Death penalty option where the victim dies", desc: "Maximum deterrence; abolitionists object.", mod: { controversy: 4, courtRisk: 6, axes: { lawOrder: 0.2 } } } ] },
    { id: "police", name: "Police negligence", options: [
      { id: "departmental", label: "Departmental action only", desc: "Police associations prefer this.", mod: { controversy: -6, groups: { govtemp: 1 } } },
      { id: "offence", label: "Negligent officers face up to 3 years", desc: "As recommended in 2019.", default: true, mod: {} },
      { id: "dm", label: "Negligent officers plus DM accountability", desc: "Widest liability; bureaucracy resists.", mod: { controversy: 6, groups: { govtemp: -1 } } } ] },
    { id: "relief", name: "Victim relief", options: [
      { id: "existing", label: "Compensation under existing schemes", desc: "No new money.", mod: { cost: -0.05, jati: { pasmanda: -1 } } },
      { id: "five", label: "₹5 lakh within 30 days", desc: "Interim relief from a state fund.", default: true, mod: {} },
      { id: "ten", label: "₹10 lakh plus rehabilitation and witness protection", desc: "Most generous; adds cost.", mod: { cost: 0.04, jati: { pasmanda: 1, jatav: 1 } } } ] },
    { id: "incitement", name: "Incitement", options: [
      { id: "physical", label: "Physical participation only", desc: "Narrow and easier to prove.", default: true, mod: {} },
      { id: "online", label: "Also online incitement and sharing of videos", desc: "Targets viral mobilisation; free-speech worries.", mod: { controversy: 6, courtRisk: 8, groups: { youth: -1 } } } ] }
  ]
},

{
  id: "police_accountability_commission",
  name: "Uttar Pradesh Police Accountability Commission Bill, 2027",
  short: "Police Accountability",
  cat: "law",
  icon: "👮",
  controversy: 50,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.06,
  oneTime: 0,
  summary: "Sets up state and district Police Complaints Authorities, as directed by the Supreme Court in Prakash Singh (2006), to probe custodial deaths, disputed encounters and serious misconduct. Also gives the DGP a fixed tenure and creates a State Security Commission.",
  real: "Implements the Supreme Court's directions in Prakash Singh v. Union of India (2006)",
  axes: { lawOrder: -0.7, socialJustice: 0.2 },
  jati: { thakur: -1, yadav: 2, jatav: 2, valmiki: 1, other_sc: 1, pasmanda: 3, ashraf: 2 },
  groups: { middle: 1, youth: 1, govtemp: -1 },
  regions: {},
  planks: ["police_reform"],
  champions: ["SP", "INC", "ASP", "BSP"],
  opponents: ["BJP", "JDL"],
  tags: ["reform", "civil-liberty"],
  clauses: [
    { id: "composition", name: "Who sits on it", options: [
      { id: "ips", label: "Retired senior IPS officers", desc: "Police will judge police, say critics.", mod: { controversy: -6, axes: { lawOrder: 0.3 }, jati: { pasmanda: -1 } } },
      { id: "judge", label: "Retired HC judge with civil-society members", desc: "As the Supreme Court envisaged.", default: true, mod: {} },
      { id: "diverse", label: "Retired judge plus Dalit, minority and women members", desc: "Representative; police unions object.", mod: { controversy: 4, jati: { jatav: 1, pasmanda: 1 } } } ] },
    { id: "powers", name: "Powers", options: [
      { id: "advisory", label: "Advisory recommendations only", desc: "Easy to pass; easy to ignore.", mod: { controversy: -10, courtRisk: -3, jati: { pasmanda: -1, jatav: -1 } } },
      { id: "binding", label: "Binding on disciplinary matters", desc: "Real teeth on misconduct.", default: true, mod: {} },
      { id: "fir", label: "Can order an FIR and prosecution", desc: "Strongest powers; morale concerns in the force.", mod: { controversy: 8, axes: { lawOrder: -0.1 }, groups: { govtemp: -1 } } } ] },
    { id: "encounters", name: "Encounter deaths", options: [
      { id: "nhrc", label: "Follow NHRC guidelines only", desc: "Status quo procedure.", mod: { controversy: -6 } },
      { id: "magisterial", label: "Mandatory magisterial inquiry in each case", desc: "Uniform first-level check.", default: true, mod: {} },
      { id: "independent", label: "Independent inquiry with a public report", desc: "Maximum transparency; hardliners say it ties police hands.", mod: { controversy: 8, jati: { thakur: -1, pasmanda: 1 } } } ] }
  ]
},

{
  id: "public_order_protests",
  name: "Uttar Pradesh Maintenance of Public Order (Protests and Demonstrations) Bill, 2027",
  short: "Protest Permission Law",
  cat: "law",
  icon: "✊",
  controversy: 72,
  money: false,
  courtRisk: 50,
  presidentRisk: 15,
  cost: 0.02,
  oneTime: 0,
  summary: "Requires prior permission for protests, dharnas and road blockades, designates a protest site in each district and lets the administration take security deposits from organisers. Supporters cite highway blockades and disruption; critics say it chills the right to assemble under Article 19.",
  real: "Fictional proposal; would operate alongside Section 163 BNSS (formerly Section 144 CrPC)",
  axes: { lawOrder: 0.8, market: 0.2 },
  jati: { brahmin: 1, thakur: 1, vaishya: 2, yadav: -2, jat: -2, jatav: -1, pasmanda: -2 },
  groups: { traders: 3, middle: 1, farmers: -3, youth: -3, labour: -2, govtemp: -2 },
  regions: { west: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "RLD", "ASP", "BSP", "AIMIM"],
  tags: ["controversial", "civil-liberty"],
  clauses: [
    { id: "permission", name: "Permission regime", options: [
      { id: "intimation", label: "Simple intimation, deemed approval in 24 hours", desc: "Closest to constitutional norms.", mod: { controversy: -15, courtRisk: -20, axes: { lawOrder: -0.3 }, groups: { youth: 1, farmers: 1 } } },
      { id: "72h", label: "Permission 72 hours ahead for groups over 50", desc: "Balanced default.", default: true, mod: {} },
      { id: "7day", label: "Permission 7 days ahead; DM may refuse", desc: "Tight control; likely challenged.", mod: { controversy: 10, courtRisk: 15 } } ] },
    { id: "venues", name: "Venues", options: [
      { id: "anywhere", label: "Any public place except highways and hospitals", desc: "Protest stays visible.", mod: { controversy: -6, groups: { farmers: 1 } } },
      { id: "dharna", label: "Designated dharna sthal in every district", desc: "Like Lucknow's Eco Garden.", default: true, mod: {} },
      { id: "strict", label: "Designated sites only; highway blockades banned", desc: "Traders relieved; farmer unions angry.", mod: { controversy: 6, groups: { traders: 1, farmers: -1 } } } ] },
    { id: "penalties", name: "Penalties", options: [
      { id: "civil", label: "Civil fines only, no arrest", desc: "Lowest court risk.", mod: { controversy: -8, courtRisk: -8 } },
      { id: "deposit", label: "Fines and forfeiture of security deposit", desc: "Money-based deterrent.", default: true, mod: {} },
      { id: "jail", label: "Up to 2 years for unauthorised blockade", desc: "Criminalises protest logistics.", mod: { controversy: 8, courtRisk: 8, groups: { farmers: -1, youth: -1 } } } ] },
    { id: "exempt", name: "Exemptions", options: [
      { id: "cultural", label: "Religious, cultural and wedding processions exempt", desc: "Avoids festival friction; critics see double standards.", default: true, mod: {} },
      { id: "none", label: "No exemptions; all assemblies treated alike", desc: "Equal treatment; festival organisers unhappy.", mod: { controversy: 5, axes: { hindutva: -0.1 }, jati: { brahmin: -1 } } },
      { id: "unions", label: "Registered unions and farmer bodies exempt", desc: "Placates kisan and labour groups.", mod: { controversy: -4, groups: { labour: 1, farmers: 1 } } } ] }
  ]
},

{
  id: "upcoca",
  name: "Uttar Pradesh Control of Organised Crime Bill, 2027",
  short: "UPCOCA",
  cat: "law",
  icon: "🕵️",
  controversy: 70,
  money: false,
  courtRisk: 45,
  presidentRisk: 45,
  cost: 0.08,
  oneTime: 0.05,
  summary: "Revives a MCOCA-style law against organised crime with special courts, admissibility of confessions before senior police officers and stringent bail conditions. Supporters cite land, mining and liquor syndicates; critics warn of misuse against political opponents and the poor.",
  real: "Revives the UP Control of Organised Crime Bill, 2017, passed by the Assembly in 2017–18; modelled on Maharashtra's MCOCA, 1999",
  axes: { lawOrder: 0.9 },
  jati: { brahmin: 2, thakur: 1, vaishya: 2, yadav: -2, jatav: -1, pasmanda: -2, ashraf: -1 },
  groups: { traders: 3, middle: 2 },
  regions: {},
  planks: ["bulldozer"],
  champions: ["BJP"],
  opponents: ["SP", "INC", "BSP", "AIMIM", "ASP"],
  tags: ["controversial", "civil-liberty"],
  clauses: [
    { id: "confessions", name: "Confessions", options: [
      { id: "magistrate", label: "Only confessions before a magistrate", desc: "Removes the most contested clause.", mod: { controversy: -12, courtRisk: -15, presidentRisk: -10 } },
      { id: "sp", label: "Confession to SP-rank officer admissible", desc: "As in MCOCA.", default: true, mod: {} },
      { id: "custody", label: "SP-rank confession plus 180 days before chargesheet", desc: "Maximum investigative latitude.", mod: { controversy: 10, courtRisk: 12 } } ] },
    { id: "bail", name: "Bail", options: [
      { id: "normal", label: "Normal bail under special-court supervision", desc: "Liberty first; police say gangs walk free.", mod: { controversy: -10, courtRisk: -10, axes: { lawOrder: -0.3 } } },
      { id: "twin", label: "Twin-test bail conditions", desc: "Court must believe the accused is not guilty.", default: true, mod: {} } ] },
    { id: "scope", name: "Covers", options: [
      { id: "core", label: "Land, mining, liquor and extortion syndicates", desc: "Classic organised crime.", default: true, mod: {} },
      { id: "cyber", label: "Also cyber-fraud and exam paper-leak gangs", desc: "Popular with job aspirants.", mod: { controversy: 2, groups: { youth: 2 } } },
      { id: "whitecollar", label: "Also contractor and political syndicates", desc: "Widest net; every party fears it.", mod: { controversy: 6, presidentRisk: 5, groups: { middle: 1 } } } ] },
    { id: "sunset", name: "Review", options: [
      { id: "sunset", label: "State review committee and 5-year sunset", desc: "Answers misuse fears.", mod: { controversy: -8, courtRisk: -8 } },
      { id: "report", label: "Annual report to the Vidhan Sabha", desc: "Light oversight.", default: true, mod: {} },
      { id: "none", label: "Permanent law, no review", desc: "Hardliners' preference.", mod: { controversy: 4 } } ] }
  ]
},

{
  id: "witness_protection",
  name: "Uttar Pradesh Witness and Victim Protection Bill, 2027",
  short: "Witness Protection",
  cat: "law",
  icon: "👁️",
  controversy: 18,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.12,
  oneTime: 0,
  summary: "Puts the Witness Protection Scheme, 2018 on a statutory footing with a state fund, identity protection, relocation and testimony by video link in heinous and organised-crime cases. Aims to cut the number of witnesses who turn hostile in UP trials.",
  real: "Gives statutory form to the Witness Protection Scheme, 2018 approved in Mahender Chawla v. Union of India",
  axes: { lawOrder: 0.3 },
  jati: { jatav: 1, other_sc: 1, pasmanda: 1 },
  groups: { homemakers: 2, middle: 1 },
  regions: {},
  planks: ["women_safety"],
  champions: ["BJP", "INC", "SP"],
  opponents: [],
  tags: ["reform", "gender"],
  clauses: [
    { id: "fund", name: "Protection fund", options: [
      { id: "fines", label: "Funded from fines imposed on convicts", desc: "Cheap but unpredictable.", mod: { cost: -0.08 } },
      { id: "200", label: "₹200 crore state fund", desc: "Steady funding.", default: true, mod: {} },
      { id: "500", label: "₹500 crore fund with district cells", desc: "Wider coverage.", mod: { cost: 0.08, groups: { homemakers: 1 } } } ] },
    { id: "priority", name: "Priority cases", options: [
      { id: "heinous", label: "Heinous crimes, rape and POCSO cases", desc: "Focused on the gravest cases.", default: true, mod: {} },
      { id: "atrocity", label: "Plus SC/ST atrocity and organised crime", desc: "Dalit groups welcome it.", mod: { controversy: 3, cost: 0.02, jati: { jatav: 1, other_sc: 1 } } },
      { id: "any", label: "Any case on court direction", desc: "Flexible; costs more.", mod: { cost: 0.05 } } ] },
    { id: "testimony", name: "Testimony", options: [
      { id: "physical", label: "Physical testimony only", desc: "Defence lawyers' preference.", mod: { groups: { homemakers: -1 } } },
      { id: "video", label: "Video-conference testimony allowed", desc: "Practical and cheap.", default: true, mod: {} },
      { id: "masked", label: "In-camera testimony with identity masking", desc: "Best for vulnerable witnesses.", mod: { courtRisk: 3, groups: { homemakers: 1 } } } ] }
  ]
},

/* ---------------------------- RELIGION & SOCIETY ---------------------------- */

{
  id: "anti_conversion_amendment",
  name: "Uttar Pradesh Prohibition of Unlawful Conversion of Religion (Amendment) Bill, 2027",
  short: "Anti-Conversion (Amdt.)",
  cat: "religion",
  icon: "📿",
  controversy: 86,
  money: false,
  courtRisk: 55,
  presidentRisk: 20,
  cost: 0.02,
  oneTime: 0,
  summary: "Consolidates and tightens the 2021 Act, which requires 60 days' notice to the District Magistrate before conversion and treats conversion by force, fraud, allurement or for marriage as an offence. The draft settles penalties, who may complain and how declarations are handled.",
  real: "Amends the UP Prohibition of Unlawful Conversion of Religion Act, 2021 (amended 2024)",
  axes: { hindutva: 1, lawOrder: 0.6 },
  jati: { brahmin: 2, thakur: 2, vaishya: 2, jatav: -1, pasmanda: -4, ashraf: -4, others: -3 },
  groups: { youth: -1 },
  regions: {},
  planks: ["anti_conversion"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "BSP", "ASP"],
  tags: ["controversial", "communal", "flagship", "civil-liberty"],
  clauses: [
    { id: "penalty", name: "Penalty", options: [
      { id: "2021", label: "Revert to 2021 levels: up to 10 years", desc: "Lower court risk; hardliners call it a retreat.", mod: { controversy: -12, courtRisk: -12, jati: { pasmanda: 1, ashraf: 1, others: 1, brahmin: -1 } } },
      { id: "2024", label: "Keep 2024 levels: up to life if aggravated", desc: "Retains the 2024 amendment.", default: true, mod: {} },
      { id: "attach", label: "Add attachment of property of funding bodies", desc: "Targets organised conversion networks; invites challenge.", mod: { controversy: 8, courtRisk: 10, axes: { lawOrder: 0.2 }, jati: { others: -1 } } } ] },
    { id: "complaint", name: "Who can complain", options: [
      { id: "victim", label: "Only the person or close relatives", desc: "The 2021 position; narrower and safer in court.", mod: { controversy: -10, courtRisk: -12, jati: { pasmanda: 1, ashraf: 1, others: 1 } } },
      { id: "any", label: "Any person (2024 position)", desc: "Wider reach; critics fear third-party harassment.", default: true, mod: {} },
      { id: "suomotu", label: "Any person plus police suo motu", desc: "Maximum enforcement.", mod: { controversy: 8, courtRisk: 10, axes: { lawOrder: 0.2 } } } ] },
    { id: "notice", name: "Prior declaration", options: [
      { id: "private", label: "Notice to the DM, no public display", desc: "Addresses privacy concerns raised in court.", mod: { controversy: -8, courtRisk: -10, groups: { youth: 1 } } },
      { id: "60day", label: "60-day notice to the DM, publicly displayed", desc: "As in the 2021 Act.", default: true, mod: {} },
      { id: "90day", label: "90-day notice with police verification", desc: "Slower and stricter; likely challenged.", mod: { controversy: 8, courtRisk: 12 } } ] },
    { id: "safeguards", name: "Safeguards", options: [
      { id: "none", label: "No additional safeguards", desc: "Status quo.", default: true, mod: {} },
      { id: "magistrate", label: "Judicial magistrate approves each arrest", desc: "Checks misuse; slows police action.", mod: { controversy: -8, courtRisk: -12 } },
      { id: "review", label: "Five-year review clause", desc: "A modest concession to critics.", mod: { controversy: -4, courtRisk: -4 } } ] }
  ]
},

{
  id: "ucc_up",
  name: "Uniform Civil Code, Uttar Pradesh Bill, 2027",
  short: "Uniform Civil Code",
  cat: "religion",
  icon: "⚖️",
  controversy: 92,
  money: false,
  courtRisk: 45,
  presidentRisk: 45,
  cost: 0.05,
  oneTime: 0.1,
  summary: "Replaces religion-based personal laws on marriage, divorce, succession and adoption with a single civil code for all residents of UP, on the lines of Uttarakhand's 2024 law. Supporters cite gender equality and Article 44; critics cite religious freedom under Articles 25–26 and privacy concerns over compulsory registration.",
  real: "Fictional for UP; modelled on the Uniform Civil Code, Uttarakhand Act, 2024",
  axes: { hindutva: 1, lawOrder: 0.3, federal: -0.2 },
  jati: { brahmin: 3, thakur: 3, vaishya: 3, jatav: -1, pasmanda: -4, ashraf: -5, others: -3 },
  groups: { homemakers: 1, middle: 1 },
  regions: {},
  planks: ["ucc"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "BSP", "ASP", "ADK"],
  tags: ["controversial", "communal", "flagship", "gender"],
  clauses: [
    { id: "livein", name: "Live-in relationships", options: [
      { id: "voluntary", label: "Voluntary registration only", desc: "Respects privacy; conservatives object.", mod: { controversy: -8, courtRisk: -10, groups: { youth: 2, middle: 1 } } },
      { id: "mandatory", label: "Mandatory registration (Uttarakhand model)", desc: "As in Uttarakhand.", default: true, mod: {} },
      { id: "parents", label: "Mandatory registration plus parental intimation", desc: "Strictest; privacy challenge likely.", mod: { controversy: 8, courtRisk: 12, groups: { youth: -2 } } } ] },
    { id: "exemptions", name: "Exemptions", options: [
      { id: "st", label: "Scheduled Tribes exempt", desc: "As in Uttarakhand.", default: true, mod: {} },
      { id: "none", label: "No exemptions at all", desc: "Truly uniform; tribal groups protest.", mod: { controversy: 6, courtRisk: 5, jati: { other_sc: -2 } } },
      { id: "optout", label: "ST exemption plus opt-outs for customary rites", desc: "Softer; hardliners call it a code in name only.", mod: { controversy: -8, jati: { ashraf: 1, pasmanda: 1, brahmin: -1, thakur: -1 } } } ] },
    { id: "succession", name: "Succession", options: [
      { id: "equal", label: "Equal inheritance for daughters in all faiths", desc: "Core gender-equality plank.", default: true, mod: {} },
      { id: "huf", label: "Equal inheritance plus end of HUF tax status", desc: "Touches Hindu business families too.", mod: { controversy: 6, cost: -0.1, jati: { vaishya: -2 }, groups: { traders: -2 } } },
      { id: "phased", label: "Phase in over 3 years after consultation", desc: "Slower; lowers temperature.", mod: { controversy: -6, courtRisk: -5 } } ] },
    { id: "marriage", name: "Marriage rules", options: [
      { id: "standard", label: "Ban polygamy; ages 21 for men, 18 for women", desc: "As in Uttarakhand.", default: true, mod: {} },
      { id: "21", label: "Uniform minimum marriage age of 21", desc: "Women's groups split; rural families uneasy.", mod: { controversy: 4, groups: { youth: -1, homemakers: 1 } } } ] }
  ]
},

{
  id: "cow_slaughter_amdt",
  name: "Uttar Pradesh Prevention of Cow Slaughter (Amendment) Bill, 2027",
  short: "Cow Slaughter (Amdt.)",
  cat: "religion",
  icon: "🐄",
  controversy: 72,
  money: false,
  courtRisk: 30,
  presidentRisk: 10,
  cost: 0.3,
  oneTime: 0,
  summary: "Builds on the 2020 amendment, which raised punishment to up to 10 years and allowed public display of photographs of accused persons, with new rules on cattle transport, seized animals and shelters. Supporters cite cow protection; critics cite misuse against cattle traders and the stray-cattle burden on farmers.",
  real: "Amends the UP Prevention of Cow Slaughter Act, 1955 (amended 2020)",
  axes: { hindutva: 0.9, lawOrder: 0.5, farmer: -0.2 },
  jati: { brahmin: 3, thakur: 2, vaishya: 2, jatav: -1, pasmanda: -4, ashraf: -3, others: -1 },
  groups: { farmers: -1, traders: -1 },
  regions: {},
  planks: ["cow_protection"],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "AIMIM", "INC", "ASP"],
  tags: ["controversial", "communal", "rural"],
  clauses: [
    { id: "transport", name: "Cattle transport", options: [
      { id: "receipt", label: "Free movement within UP with a sale receipt", desc: "Eases farmers' trade.", mod: { controversy: -6, groups: { farmers: 2, traders: 1 }, jati: { pasmanda: 1 } } },
      { id: "permit", label: "SDM permit for inter-district transport", desc: "Paper trail for every movement.", default: true, mod: {} },
      { id: "confiscate", label: "Vehicle confiscation and transporter liability", desc: "Harsh; transporters and drivers protest.", mod: { controversy: 8, courtRisk: 6, groups: { traders: -1 }, jati: { pasmanda: -1 } } } ] },
    { id: "photos", name: "Photos of accused", options: [
      { id: "display", label: "Public display of photos (2020 rule)", desc: "Retains the 2020 provision.", default: true, mod: {} },
      { id: "after", label: "No public display before conviction", desc: "Presumption of innocence.", mod: { controversy: -8, courtRisk: -10, jati: { pasmanda: 1, ashraf: 1 } } } ] },
    { id: "shelters", name: "Stray cattle", options: [
      { id: "none", label: "No new shelter funding", desc: "Saves money; crop damage continues.", mod: { cost: -0.25, groups: { farmers: -2 }, regions: { bund: -1 } } },
      { id: "50", label: "₹50 per cow per day for gaushalas", desc: "Expands existing support.", default: true, mod: {} },
      { id: "foster", label: "₹50/day plus ₹1,500/month foster incentive", desc: "Farmers adopt cattle; expensive.", mod: { cost: 0.4, axes: { farmer: 0.2 }, groups: { farmers: 2 } } } ] },
    { id: "vigilance", name: "Private vigilance", options: [
      { id: "silent", label: "No specific provision", desc: "Status quo.", default: true, mod: {} },
      { id: "penalise", label: "Police-only enforcement; penalise vigilantes", desc: "Curbs self-appointed enforcement.", mod: { controversy: -6, courtRisk: -4, axes: { lawOrder: 0.1 }, jati: { pasmanda: 1, ashraf: 1 } } },
      { id: "volunteers", label: "Recognise registered gau-raksha volunteers", desc: "Hardliner demand; critics fear clashes.", mod: { controversy: 10, courtRisk: 10, jati: { brahmin: 1, pasmanda: -1 } } } ] }
  ]
},

{
  id: "loudspeaker_regulation",
  name: "Uttar Pradesh Regulation of Sound Amplifiers at Religious and Public Places Bill, 2027",
  short: "Loudspeaker Regulation",
  cat: "religion",
  icon: "🔊",
  controversy: 62,
  money: false,
  courtRisk: 20,
  presidentRisk: 5,
  cost: 0.01,
  oneTime: 0,
  summary: "Gives statutory form to the 2022 drive that removed or lowered loudspeakers at temples, mosques and gurdwaras, confining sound to the premises and requiring permits. Supporters cite noise rules and equal treatment; critics fear selective enforcement.",
  real: "Based on the April 2022 statewide drive and the Noise Pollution (Regulation and Control) Rules, 2000",
  axes: { lawOrder: 0.5, hindutva: 0.3 },
  jati: { brahmin: 1, vaishya: 2, pasmanda: -2, ashraf: -2 },
  groups: { middle: 2 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["AIMIM", "SP"],
  tags: ["controversial", "communal", "urban"],
  clauses: [
    { id: "limit", name: "Volume rule", options: [
      { id: "decibel", label: "Decibel limits only, no permits", desc: "Light-touch; hard to enforce.", mod: { controversy: -10, jati: { pasmanda: 1, ashraf: 1 } } },
      { id: "premises", label: "Sound within premises; ban from 10 pm to 6 am", desc: "Codifies the 2022 drive.", default: true, mod: {} },
      { id: "ban", label: "No loudspeakers at any place of worship", desc: "Affects temples and mosques alike; strong pushback.", mod: { controversy: 14, courtRisk: 15, jati: { brahmin: -1, pasmanda: -1, ashraf: -1 } } } ] },
    { id: "enforcement", name: "Enforcement", options: [
      { id: "discretion", label: "Police discretion", desc: "Flexible; invites bias claims.", default: true, mod: {} },
      { id: "published", label: "District-wise compliance report for all faiths", desc: "Answers selective-enforcement fears.", mod: { controversy: -6, courtRisk: -4 } },
      { id: "seize", label: "Fines plus seizure of equipment", desc: "Tougher; more confrontations.", mod: { controversy: 5 } } ] },
    { id: "festivals", name: "Festival exemptions", options: [
      { id: "15days", label: "15 notified festival days for all faiths", desc: "Predictable and even-handed.", default: true, mod: {} },
      { id: "none", label: "No exemptions", desc: "Strict uniformity; festival committees protest.", mod: { controversy: 4, jati: { brahmin: -1, thakur: -1 } } },
      { id: "dm", label: "Exemptions decided by the DM", desc: "Local flexibility; risk of uneven treatment.", mod: { controversy: 6, courtRisk: 4 } } ] }
  ]
},

{
  id: "halal_certification_ban",
  name: "Uttar Pradesh Food Products (Regulation of Religious Certification) Bill, 2027",
  short: "Halal Certification Ban",
  cat: "religion",
  icon: "🏷️",
  controversy: 70,
  money: false,
  courtRisk: 50,
  presidentRisk: 20,
  cost: 0,
  oneTime: 0,
  summary: "Gives legislative backing to the November 2023 order banning the manufacture, storage and sale of halal-certified products in UP except for export, on the ground that only FSSAI may certify food. Supporters cite a single regulator; certifying bodies and critics call it a targeted restriction on trade and consumer choice.",
  real: "Based on the UP Food Safety and Drug Administration order of November 2023",
  axes: { hindutva: 0.8, market: -0.3 },
  jati: { brahmin: 1, thakur: 1, vaishya: 1, pasmanda: -3, ashraf: -3 },
  groups: { traders: -1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["AIMIM", "SP", "INC"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "scope", name: "Products covered", options: [
      { id: "food", label: "Food products only", desc: "Narrower ban.", mod: { controversy: -6, courtRisk: -6, groups: { traders: 1 } } },
      { id: "fcm", label: "Food, cosmetics and medicines; exports exempt", desc: "As in the 2023 order.", default: true, mod: {} },
      { id: "all", label: "All products, exports included", desc: "Hits meat exporters in the West.", mod: { controversy: 8, courtRisk: 10, groups: { traders: -2 }, regions: { west: -1, rohil: -1 } } } ] },
    { id: "labels", name: "Private certification", options: [
      { id: "ban", label: "Ban all private religious food labels", desc: "Applies to every faith-based label.", default: true, mod: {} },
      { id: "accredit", label: "Allow labels from FSSAI-accredited bodies", desc: "Turns a ban into regulation; hardliners object.", mod: { controversy: -14, courtRisk: -20, axes: { hindutva: -0.3 }, jati: { pasmanda: 1, ashraf: 2 }, groups: { traders: 1 } } } ] },
    { id: "penalty", name: "Penalty", options: [
      { id: "fine", label: "Fines and seizure of stock", desc: "Regulatory penalty.", default: true, mod: {} },
      { id: "jail", label: "Licence cancellation and up to 3 years' jail", desc: "Criminalises the trade.", mod: { controversy: 8, courtRisk: 6 } } ] }
  ]
},

{
  id: "eatery_owner_display",
  name: "Uttar Pradesh Food Vendors (Display of Licence and Owner Identity) Bill, 2027",
  short: "Eatery Name Display",
  cat: "religion",
  icon: "🍛",
  controversy: 80,
  money: false,
  courtRisk: 60,
  presidentRisk: 15,
  cost: 0.01,
  oneTime: 0,
  summary: "Requires dhabas, eateries and fruit vendors to display the names of owners and staff, building on the July 2024 directive for the Kanwar Yatra route that the Supreme Court stayed. Supporters cite pilgrims' dietary choices and FSSAI display rules; critics say it enables economic boycotts along religious lines.",
  real: "Based on the July 2024 Kanwar route directive, stayed by the Supreme Court in July 2024",
  axes: { hindutva: 0.9, lawOrder: 0.3 },
  jati: { brahmin: 2, thakur: 2, vaishya: 1, jatav: -1, valmiki: -1, pasmanda: -4, ashraf: -3 },
  groups: { traders: -2, labour: -1 },
  regions: { west: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "INC", "AIMIM", "RLD", "ASP", "BSP"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "scope", name: "Where it applies", options: [
      { id: "season", label: "Yatra routes, only during yatra periods", desc: "Time-bound and narrower.", mod: { controversy: -6, courtRisk: -5 } },
      { id: "routes", label: "Kanwar and notified yatra routes", desc: "As in the 2024 directive.", default: true, mod: {} },
      { id: "statewide", label: "All food outlets statewide", desc: "Universal rule; traders' bodies protest.", mod: { controversy: 10, courtRisk: 12, groups: { traders: -2 } } } ] },
    { id: "details", name: "What must be displayed", options: [
      { id: "licence", label: "FSSAI licence number and QR code only", desc: "Meets the food-safety aim without names; hardliners say it dilutes intent.", mod: { controversy: -20, courtRisk: -30, axes: { hindutva: -0.4 }, jati: { pasmanda: 2, ashraf: 2, brahmin: -1, thakur: -1 } } },
      { id: "names", label: "Owner and staff names", desc: "As in the 2024 directive.", default: true, mod: {} },
      { id: "menu", label: "Names plus veg/non-veg and ingredient details", desc: "Adds consumer information.", mod: { controversy: 4 } } ] },
    { id: "penalty", name: "Penalty", options: [
      { id: "warning", label: "Warning, then fine", desc: "Graduated.", default: true, mod: {} },
      { id: "closure", label: "Immediate closure for non-compliance", desc: "Harsh on small vendors.", mod: { controversy: 8, courtRisk: 6, groups: { traders: -1 } } } ] }
  ]
},

{
  id: "interfaith_marriage_notice",
  name: "Uttar Pradesh Inter-Faith Marriage (Notice and Registration) Bill, 2027",
  short: "Inter-Faith Marriage Rules",
  cat: "religion",
  icon: "💍",
  controversy: 72,
  money: false,
  courtRisk: 55,
  presidentRisk: 35,
  cost: 0.01,
  oneTime: 0,
  summary: "Sets the state procedure for registering inter-faith marriages, including the 30-day public notice under the Special Marriage Act that the Allahabad High Court made optional in 2021. Supporters cite verification against fraud; critics cite privacy, personal liberty and the risk of harassment of couples.",
  real: "Responds to Safiya Sultana v. State of UP (Allahabad HC, 2021) on the Special Marriage Act, 1954",
  axes: { hindutva: 0.7, lawOrder: 0.4 },
  jati: { brahmin: 1, thakur: 2, vaishya: 1, pasmanda: -3, ashraf: -3, others: -2 },
  groups: { youth: -3, middle: -1 },
  regions: {},
  planks: [],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "INC", "AIMIM", "ASP"],
  tags: ["controversial", "communal", "civil-liberty", "gender"],
  clauses: [
    { id: "notice", name: "Public notice", options: [
      { id: "optional", label: "Notice optional at the couple's request", desc: "Follows the 2021 High Court ruling.", mod: { controversy: -18, courtRisk: -30, presidentRisk: -15, axes: { hindutva: -0.4 }, groups: { youth: 3, middle: 1 } } },
      { id: "30day", label: "Mandatory 30-day public notice", desc: "Restores the original Special Marriage Act practice.", default: true, mod: {} },
      { id: "60day", label: "60-day notice and parents informed", desc: "Strictest; adults' autonomy questioned.", mod: { controversy: 12, courtRisk: 20, groups: { youth: -2 } } } ] },
    { id: "verification", name: "Verification", options: [
      { id: "registrar", label: "Registrar checks documents only", desc: "Administrative, not police.", mod: { controversy: -8, courtRisk: -8, groups: { youth: 1 } } },
      { id: "police", label: "Police verification of documents", desc: "Supporters cite fraud; critics cite intimidation.", default: true, mod: {} } ] },
    { id: "protection", name: "Protection for couples", options: [
      { id: "none", label: "No special provision", desc: "Status quo.", default: true, mod: {} },
      { id: "safehomes", label: "Safe homes and police protection on request", desc: "Follows Supreme Court guidance on honour crimes.", mod: { controversy: -6, cost: 0.02, groups: { youth: 1, homemakers: 1 } } } ] }
  ]
},

{
  id: "temple_management",
  name: "Uttar Pradesh Hindu Temples and Religious Endowments (Management) Bill, 2027",
  short: "Temple Management Bill",
  cat: "religion",
  icon: "🔔",
  controversy: 58,
  money: false,
  courtRisk: 30,
  presidentRisk: 10,
  cost: 0.05,
  oneTime: 0,
  summary: "Decides whether major temples remain under government-appointed boards, as with the Kashi Vishwanath Temple Act of 1983 and the 2025 Banke Bihari temple trust ordinance, or pass to community-run trusts. Covers temple funds, appointment of priests and audit.",
  real: "Revisits the Shri Kashi Vishwanath Temple Act, 1983 and the 2025 Shri Banke Bihari temple trust ordinance",
  axes: { hindutva: 0.5 },
  jati: { brahmin: 2, thakur: 1, vaishya: 1 },
  groups: { traders: 1 },
  regions: { awadh: 1, purva: 1, west: 1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP"],
  tags: ["reform"],
  clauses: [
    { id: "model", name: "Management model", options: [
      { id: "board", label: "Government board with devotee members", desc: "Continues the Kashi model.", default: true, mod: {} },
      { id: "free", label: "Hand temples to community-run trusts", desc: "A long-standing sant demand; critics fear opacity.", mod: { controversy: 6, axes: { hindutva: 0.3, market: 0.3 }, jati: { brahmin: 2 }, groups: { govtemp: -1 } } },
      { id: "takeover", label: "Government takeover of the top 50 temples", desc: "Funds corridors; sevayat families resist.", mod: { controversy: 14, courtRisk: 15, jati: { brahmin: -3 } } } ] },
    { id: "priests", name: "Appointment of priests", options: [
      { id: "hereditary", label: "Hereditary sevayats retained", desc: "Tradition intact.", default: true, mod: {} },
      { id: "lineage", label: "Traditional lineages plus mandatory training", desc: "Modest professionalisation.", mod: { controversy: -2 } },
      { id: "allcaste", label: "Trained priests of any caste through exam", desc: "Like Tamil Nadu; a social-justice landmark.", mod: { controversy: 10, axes: { socialJustice: 0.5 }, jati: { brahmin: -3, jatav: 2, pasi: 1, other_obc: 1 } } } ] },
    { id: "funds", name: "Use of temple funds", options: [
      { id: "temple", label: "Only for temple and pilgrim facilities", desc: "Devotees' money stays with the deity.", default: true, mod: {} },
      { id: "sanskrit", label: "Surplus to Sanskrit schools and gaushalas", desc: "Faith-linked welfare.", mod: { axes: { hindutva: 0.2 }, jati: { brahmin: 1 } } },
      { id: "state", label: "Surplus to the state welfare fund", desc: "Secular use of surplus; devotees object.", mod: { controversy: 12, cost: -0.05, jati: { brahmin: -2, thakur: -1 } } } ] }
  ]
},

{
  id: "procession_regulation",
  name: "Uttar Pradesh Religious Processions and Public Festivals (Regulation) Bill, 2027",
  short: "Procession Regulation",
  cat: "religion",
  icon: "🚩",
  controversy: 66,
  money: false,
  courtRisk: 25,
  presidentRisk: 5,
  cost: 0.05,
  oneTime: 0,
  summary: "Creates a statutory permit system for processions such as the Kanwar Yatra, Ram Navami shobha yatras, Muharram and Barawafat, fixing routes, timings, DJ volume and display of weapons, and makes organisers liable for violence. Aims to reduce clashes on contested routes.",
  real: "Fictional proposal; follows procession clashes such as Bahraich (October 2024)",
  axes: { lawOrder: 0.6 },
  jati: { vaishya: 1 },
  groups: { traders: 2, middle: 1 },
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "AIMIM"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "routes", name: "Routes", options: [
      { id: "traditional", label: "Traditional routes only; no new routes", desc: "Status-quo principle used by district police.", default: true, mod: {} },
      { id: "open", label: "Any route on permit; police ensure passage", desc: "Right-of-passage demand; flashpoints multiply.", mod: { controversy: 10, axes: { hindutva: 0.4 }, jati: { brahmin: 1, thakur: 1, pasmanda: -2, ashraf: -2 } } },
      { id: "committee", label: "Route peace committees of both communities", desc: "Negotiated routes; slower permits.", mod: { controversy: -6, cost: 0.01, jati: { pasmanda: 1, ashraf: 1 } } } ] },
    { id: "dj", name: "DJ and weapons", options: [
      { id: "cap", label: "DJ volume cap; no display of weapons", desc: "Balanced.", default: true, mod: {} },
      { id: "free", label: "No curbs on DJs or traditional weapons", desc: "Festival committees happy; police wary.", mod: { controversy: 8, jati: { thakur: 1, pasmanda: -1 } } },
      { id: "ban", label: "Total DJ ban during processions", desc: "Quiet streets; young participants unhappy.", mod: { controversy: 4, groups: { youth: -2, middle: 1 } } } ] },
    { id: "liability", name: "Liability for violence", options: [
      { id: "individual", label: "Individual criminal liability only", desc: "Standard law.", mod: { controversy: -4 } },
      { id: "deposit", label: "Organisers forfeit security deposit", desc: "Makes organisers responsible.", default: true, mod: {} },
      { id: "collective", label: "Collective fines on localities", desc: "Deterrent; critics call it collective punishment.", mod: { controversy: 12, courtRisk: 15, jati: { pasmanda: -2 } } } ] }
  ]
},

/* --------------------------- RESERVATION & CASTE --------------------------- */

{
  id: "state_caste_survey",
  name: "Uttar Pradesh Caste-Based Socio-Economic Survey Bill, 2027",
  short: "State Caste Survey",
  cat: "reservation",
  icon: "📊",
  controversy: 70,
  money: false,
  courtRisk: 25,
  presidentRisk: 15,
  cost: 0.05,
  oneTime: 0.6,
  summary: "Mandates a survey of every household's caste, income, land, education and jobs on the lines of Bihar's 2022–23 caste survey, with caste-wise results published. Supporters say UP's quotas still rest on 1931 census data; critics fear it hardens caste identities, and the Centre has separately promised caste enumeration in the next census.",
  real: "Fictional for UP; modelled on Bihar's caste-based survey (results published October 2023)",
  axes: { socialJustice: 0.9, federal: 0.3 },
  jati: { brahmin: -2, thakur: -2, vaishya: -1, yadav: 3, kurmi: 2, maurya: 3, lodh: 2, nishad: 3, rajbhar: 3, pal: 2, prajapati: 2, chauhan: 2, other_obc: 2, jatav: 1, pasi: 1, other_sc: 1, pasmanda: 2 },
  groups: { youth: 1 },
  regions: {},
  planks: ["caste_census"],
  champions: ["SP", "INC", "SBSP", "ADK", "NISHAD", "ASP"],
  opponents: ["BJP", "JDL"],
  tags: ["controversial", "caste", "flagship"],
  clauses: [
    { id: "data", name: "Data collected", options: [
      { id: "headcount", label: "Caste headcount only", desc: "Cheaper and quicker; less useful for policy.", mod: { controversy: -8, oneTime: -0.3, jati: { yadav: -1, maurya: -1 } } },
      { id: "full", label: "Caste, income, land, education and jobs", desc: "Bihar-style socio-economic profile.", default: true, mod: {} },
      { id: "subcaste", label: "Plus sub-caste share of government jobs", desc: "Shows which groups gained most; dominant groups wary.", mod: { controversy: 8, oneTime: 0.1, jati: { nishad: 1, rajbhar: 1, yadav: -1, jatav: -1 } } } ] },
    { id: "muslim", name: "Castes among Muslims", options: [
      { id: "record", label: "Record castes among Muslims too", desc: "Gives Pasmanda groups data for their claims.", default: true, mod: {} },
      { id: "religion", label: "Record religion only for Muslims", desc: "Ashraf leaders prefer it; Pasmanda groups object.", mod: { controversy: -2, jati: { pasmanda: -2, ashraf: 1 } } } ] },
    { id: "publish", name: "Publication", options: [
      { id: "aggregate", label: "Publish only aggregate figures", desc: "Avoids a caste-by-caste scramble.", mod: { controversy: -10, jati: { yadav: -1, maurya: -1, rajbhar: -1, brahmin: 1 } } },
      { id: "full", label: "Publish the full caste-wise report", desc: "As Bihar did.", default: true, mod: {} },
      { id: "quota", label: "Publish and review quotas within a year", desc: "Links data to reservation; upper castes alarmed.", mod: { controversy: 10, axes: { socialJustice: 0.2 }, jati: { brahmin: -1, thakur: -1, rajbhar: 1, nishad: 1 } } } ] },
    { id: "agency", name: "Agency", options: [
      { id: "planning", label: "Planning Department with teachers as enumerators", desc: "Uses existing machinery.", default: true, mod: {} },
      { id: "commission", label: "Independent statutory commission", desc: "More credible in court.", mod: { courtRisk: -5, cost: 0.01, oneTime: 0.1 } },
      { id: "merge", label: "Wait and merge with the national census", desc: "Saves money; opposition calls it a dodge.", mod: { controversy: -15, oneTime: -0.5, axes: { federal: -0.3 }, jati: { yadav: -2, maurya: -1, nishad: -1 } } } ] }
  ]
},

{
  id: "obc_subcategorisation",
  name: "Uttar Pradesh Public Services (Reservation for Backward Classes) (Sub-Categorisation) Bill, 2027",
  short: "OBC Sub-Quota (27% Split)",
  cat: "reservation",
  icon: "🧩",
  controversy: 78,
  money: false,
  courtRisk: 40,
  presidentRisk: 15,
  cost: 0,
  oneTime: 0,
  summary: "Splits the 27% OBC quota in state jobs and admissions into three tiers — Backward, More Backward and Most Backward — as proposed by UP's 2018 Social Justice Committee, mirroring the Centre's Rohini Commission. Supporters say a few castes take most seats; dominant OBC groups call it an attempt to divide the backward classes.",
  real: "Based on the UP Samajik Nyay Samiti report (2018) and the Rohini Commission (2017–23)",
  axes: { socialJustice: 0.7 },
  jati: { yadav: -4, kurmi: -2, jat: -2, maurya: 1, lodh: 1, nishad: 3, rajbhar: 3, pal: 3, prajapati: 3, chauhan: 3, other_obc: 2 },
  groups: { youth: 1 },
  regions: {},
  planks: ["obc_subquota"],
  champions: ["SBSP", "NISHAD", "BJP"],
  opponents: ["SP", "ADK"],
  tags: ["controversial", "caste", "flagship"],
  clauses: [
    { id: "split", name: "How the 27% is split", options: [
      { id: "equal", label: "9% / 9% / 9% equal thirds", desc: "Simple; less gain for the Most Backward.", mod: { controversy: -4, jati: { yadav: 1, kurmi: 1, nishad: -1, rajbhar: -1 } } },
      { id: "committee", label: "7% / 11% / 9% (2018 committee formula)", desc: "Backward / More Backward / Most Backward.", default: true, mod: {} },
      { id: "tilted", label: "5% / 10% / 12%, tilted to Most Backward", desc: "Maximum gain for small castes; Yadav anger peaks.", mod: { controversy: 10, jati: { yadav: -2, kurmi: -1, jat: -1, nishad: 1, rajbhar: 1, chauhan: 1, prajapati: 1 } } } ] },
    { id: "placement", name: "Placement of Kurmi and Jat", options: [
      { id: "top", label: "Kurmi and Jat with Yadav in the top tier", desc: "Follows the 2018 report.", default: true, mod: {} },
      { id: "middle", label: "Kurmi and Jat moved to the middle tier", desc: "Pleases Apna Dal and RLD voters; Maurya and Nishad lose out.", mod: { jati: { kurmi: 3, jat: 2, maurya: -1, nishad: -1 } } },
      { id: "peasant", label: "Separate peasant sub-tier for Jat, Kurmi, Gujjar", desc: "Novel; legally untested.", mod: { controversy: 4, courtRisk: 8, jati: { kurmi: 1, jat: 2, gujjar: 2 }, regions: { west: 1 } } } ] },
    { id: "unfilled", name: "Unfilled seats", options: [
      { id: "revert", label: "Revert to the general OBC pool after one round", desc: "Larger groups pick up leftovers.", mod: { jati: { yadav: 1, nishad: -1, rajbhar: -1 } } },
      { id: "next", label: "Move to the next tier", desc: "Balanced.", default: true, mod: {} },
      { id: "carry", label: "Carry forward within the tier for 3 years", desc: "Protects small castes' share.", mod: { controversy: 4, jati: { yadav: -1, nishad: 1, rajbhar: 1 } } } ] },
    { id: "applies", name: "Applies to", options: [
      { id: "jobs", label: "Government jobs and admissions", desc: "Core scope.", default: true, mod: {} },
      { id: "local", label: "Also panchayat and municipal seats", desc: "Extends the split to local politics.", mod: { controversy: 8, courtRisk: 8, jati: { yadav: -1, rajbhar: 1, nishad: 1 } } } ] }
  ]
},

{
  id: "sc_st_promotion_quota",
  name: "Uttar Pradesh Public Services (Reservation in Promotion for Scheduled Castes and Scheduled Tribes) Bill, 2027",
  short: "SC/ST Promotion Quota",
  cat: "reservation",
  icon: "📈",
  controversy: 76,
  money: false,
  courtRisk: 50,
  presidentRisk: 20,
  cost: 0.05,
  oneTime: 0,
  summary: "Restores reservation and consequential seniority in promotions for SC/ST government employees, which UP introduced in 2007 and the courts struck down in 2011–12. The draft must rest on quantifiable data on representation and efficiency, as Jarnail Singh (2018) requires.",
  real: "Revisits Section 3(7) of the UP Public Services (Reservation) Act, 1994, struck down in UP Power Corporation v. Rajesh Kumar (2012)",
  axes: { socialJustice: 0.9 },
  jati: { brahmin: -3, thakur: -3, vaishya: -2, yadav: -1, kurmi: -1, jatav: 4, pasi: 3, valmiki: 3, other_sc: 3 },
  groups: { govtemp: -1 },
  regions: {},
  planks: ["sc_st_promotion"],
  champions: ["BSP", "ASP", "INC"],
  opponents: ["SP", "JDL"],
  tags: ["controversial", "caste"],
  clauses: [
    { id: "seniority", name: "Consequential seniority", options: [
      { id: "catchup", label: "Quota without consequential seniority", desc: "Catch-up rule softens general-category anger.", mod: { controversy: -12, courtRisk: -10, jati: { jatav: -1, brahmin: 1, thakur: 1 }, groups: { govtemp: 1 } } },
      { id: "full", label: "Quota with consequential seniority", desc: "As in the 2007 rule.", default: true, mod: {} },
      { id: "retro", label: "Retrospectively restore reverted officers", desc: "Undoes the 2015 reversions; litigation certain.", mod: { controversy: 12, courtRisk: 15, cost: 0.05, jati: { jatav: 2, pasi: 1, brahmin: -1, thakur: -1 } } } ] },
    { id: "data", name: "Evidence base", options: [
      { id: "records", label: "Existing service records only", desc: "Fast, but weak in court.", mod: { controversy: -2, courtRisk: 15 } },
      { id: "cadre", label: "Cadre-wise quantifiable data survey", desc: "Meets the Jarnail Singh test.", default: true, mod: {} },
      { id: "commission", label: "Independent commission and 2-year study", desc: "Most defensible; delays benefits.", mod: { controversy: -4, courtRisk: -12, oneTime: 0.02, jati: { jatav: -1 } } } ] },
    { id: "creamy", name: "Creamy layer", options: [
      { id: "none", label: "No creamy layer for SC/ST", desc: "Ambedkarite position.", default: true, mod: {} },
      { id: "classone", label: "Exclude children of Class-I officers", desc: "Echoes some judges' 2024 views; Ambedkarite groups object.", mod: { controversy: 4, courtRisk: -8, jati: { jatav: -2, valmiki: 1, other_sc: 1, brahmin: 1 } } } ] }
  ]
},

{
  id: "nishad_sc_status",
  name: "Uttar Pradesh (Recommendation of Scheduled Caste Status for Seventeen Backward Castes) Bill, 2027",
  short: "SC Status for 17 Castes",
  cat: "reservation",
  icon: "🛶",
  controversy: 70,
  money: false,
  courtRisk: 55,
  presidentRisk: 40,
  cost: 0.2,
  oneTime: 0,
  summary: "Recommends that Parliament add 17 OBC castes — including Nishad, Mallah, Kewat, Bind, Kashyap, Kahar, Kumhar, Prajapati, Rajbhar and Manjhi — to the Scheduled Caste list, and offers interim state benefits. UP notifications to this effect in 2016 and 2019 were quashed by the Allahabad High Court in 2022, since only Parliament can amend the list under Article 341.",
  real: "Revives the 2016 and 2019 UP notifications quashed by the Allahabad High Court in August 2022",
  axes: { socialJustice: 0.7, federal: 0.2 },
  jati: { nishad: 5, rajbhar: 3, prajapati: 3, other_obc: 1, jatav: -3, pasi: -2, valmiki: -2, other_sc: -2 },
  groups: {},
  regions: { purva: 2 },
  planks: ["nishad_sc_status"],
  champions: ["NISHAD", "SBSP", "SP"],
  opponents: ["BSP", "ASP"],
  tags: ["controversial", "caste", "federal"],
  clauses: [
    { id: "quota", name: "Quota impact", options: [
      { id: "within", label: "Add to the SC list within the existing 21%", desc: "Existing Dalit groups fear dilution.", default: true, mod: {} },
      { id: "raise", label: "Seek a proportionate rise in the SC quota", desc: "Protects existing SCs; needs the Centre's nod.", mod: { controversy: -6, courtRisk: 15, presidentRisk: 10, jati: { jatav: 2, pasi: 1, other_sc: 1, brahmin: -1, thakur: -1 } } },
      { id: "mbc", label: "Most Backward quota within OBC instead", desc: "Legally safe; Nishad leaders call it a betrayal.", mod: { controversy: -10, courtRisk: -25, presidentRisk: -30, jati: { nishad: -3, rajbhar: -1, jatav: 3, pasi: 2, valmiki: 2, other_sc: 2, yadav: -2 } } } ] },
    { id: "interim", name: "Interim benefits", options: [
      { id: "none", label: "No benefits until Parliament acts", desc: "Legally clean; communities feel strung along.", mod: { cost: -0.2, courtRisk: -10, jati: { nishad: -2 } } },
      { id: "scholarship", label: "SC-level scholarships from state funds now", desc: "Tangible relief without changing caste status.", default: true, mod: {} },
      { id: "certificates", label: "Interim SC certificates issued by DMs", desc: "Repeats the step the court struck down in 2022.", mod: { controversy: 10, courtRisk: 30, jati: { nishad: 1, jatav: -1 } } } ] },
    { id: "castes", name: "Castes covered", options: [
      { id: "all17", label: "All 17 castes", desc: "As in the 2016 and 2019 notifications.", default: true, mod: {} },
      { id: "riverine", label: "Riverine castes only (Nishad, Mallah, Kewat, Bind…)", desc: "Narrower; Rajbhar and Prajapati leaders angry.", mod: { controversy: -4, jati: { rajbhar: -3, prajapati: -3 } } } ] }
  ]
},

{
  id: "private_sector_quota",
  name: "Uttar Pradesh Reservation in Private Sector Employment Bill, 2027",
  short: "Private Sector Quota",
  cat: "reservation",
  icon: "🏢",
  controversy: 70,
  money: false,
  courtRisk: 65,
  presidentRisk: 25,
  cost: 0.1,
  oneTime: 0,
  summary: "Requires private companies that receive state land, subsidies or incentives to reserve jobs for SC, ST and OBC candidates domiciled in UP. Supporters cite shrinking government jobs; industry warns of investment flight, and Haryana's 75% local-quota law was struck down in 2023.",
  real: "Fictional for UP; compare Haryana's State Employment of Local Candidates Act, 2020 (struck down by the Punjab & Haryana HC in 2023)",
  axes: { socialJustice: 0.9, market: -0.7 },
  jati: { brahmin: -2, thakur: -1, vaishya: -3, yadav: 2, maurya: 2, nishad: 2, rajbhar: 2, other_obc: 1, jatav: 3, pasi: 2, valmiki: 2, other_sc: 2, pasmanda: 1 },
  groups: { youth: 3, labour: 2, traders: -3, middle: -1 },
  regions: {},
  planks: ["private_quota"],
  champions: ["BSP", "SP", "ASP", "INC", "ADK"],
  opponents: ["BJP"],
  tags: ["controversial", "caste", "youth"],
  clauses: [
    { id: "coverage", name: "Which firms", options: [
      { id: "new", label: "Only new investments from 2028", desc: "Grandfathers existing industry.", mod: { controversy: -8, courtRisk: -10, groups: { traders: 1, youth: -1 } } },
      { id: "incentive", label: "Firms receiving state land or incentives", desc: "Quid pro quo for state support.", default: true, mod: {} },
      { id: "all50", label: "All firms with 50+ employees", desc: "Broadest; investors alarmed.", mod: { controversy: 12, courtRisk: 15, axes: { market: -0.2 }, groups: { traders: -2 } } } ] },
    { id: "design", name: "Quota design", options: [
      { id: "mirror", label: "SC/ST/OBC quota mirroring government (49.5%)", desc: "Social-justice model.", default: true, mod: {} },
      { id: "domicile", label: "50% domicile quota for UP residents", desc: "Caste-neutral localism; Ambedkarite groups cool.", mod: { controversy: -4, courtRisk: 10, axes: { socialJustice: -0.4 }, jati: { brahmin: 2, thakur: 1, vaishya: 1, jatav: -2, yadav: -1 } } },
      { id: "index", label: "Diversity index with incentives, no mandate", desc: "Legally safe; activists call it toothless.", mod: { controversy: -20, courtRisk: -40, axes: { market: 0.5 }, groups: { traders: 2, youth: -2 }, jati: { jatav: -2, yadav: -1 } } } ] },
    { id: "penalty", name: "Enforcement", options: [
      { id: "disclose", label: "Annual disclosure only", desc: "Name and shame.", mod: { controversy: -6, groups: { traders: 1 } } },
      { id: "fines", label: "Fines and withdrawal of incentives", desc: "Moderate teeth.", default: true, mod: {} },
      { id: "land", label: "Cancellation of land allotment", desc: "Severe; industry lobbies hard.", mod: { controversy: 6, groups: { traders: -2 } } } ] }
  ]
},

{
  id: "sc_subclassification",
  name: "Uttar Pradesh Scheduled Castes (Sub-Classification of Reservation) Bill, 2027",
  short: "SC Sub-Classification",
  cat: "reservation",
  icon: "🪜",
  controversy: 76,
  money: false,
  courtRisk: 35,
  presidentRisk: 10,
  cost: 0,
  oneTime: 0,
  summary: "Uses the Supreme Court's August 2024 ruling in State of Punjab v. Davinder Singh to divide UP's 21% SC quota into sub-groups, prioritising castes that have gained least, such as Valmiki, Dhobi, Kori, Khatik and Kol. Supporters cite uneven benefits; Jatav-led Ambedkarite groups see an attempt to split Dalit unity.",
  real: "Enabled by State of Punjab v. Davinder Singh (Supreme Court, 2024)",
  axes: { socialJustice: 0.5 },
  jati: { jatav: -5, pasi: 2, valmiki: 4, other_sc: 4 },
  groups: {},
  regions: {},
  planks: [],
  champions: ["BJP"],
  opponents: ["BSP", "ASP"],
  tags: ["controversial", "caste"],
  clauses: [
    { id: "split", name: "Split of the 21% SC quota", options: [
      { id: "two", label: "Two tiers: 10.5% Jatav/Chamar, 10.5% others", desc: "Simplest division.", default: true, mod: {} },
      { id: "three", label: "Three tiers: Jatav 9%, Pasi 4%, others 8%", desc: "Recognises Pasi as a distinct bloc.", mod: { controversy: 2, jati: { pasi: 2, jatav: -1, valmiki: -1, other_sc: -1 } } },
      { id: "priority", label: "Least-represented castes get first claim on half", desc: "Strongest uplift for the smallest groups.", mod: { controversy: 6, courtRisk: 8, jati: { jatav: -2, valmiki: 1, other_sc: 1 } } } ] },
    { id: "basis", name: "Timing and data", options: [
      { id: "services", label: "Use representation data from state services", desc: "Implement now.", default: true, mod: {} },
      { id: "wait", label: "Wait for a caste survey before implementing", desc: "Buys time; intended beneficiaries frustrated.", mod: { controversy: -12, jati: { jatav: 2, valmiki: -2, other_sc: -2 } } } ] },
    { id: "creamy", name: "Creamy layer", options: [
      { id: "none", label: "No creamy layer", desc: "Sub-quotas only.", default: true, mod: {} },
      { id: "second", label: "Exclude second-generation beneficiaries", desc: "Goes further than the 2024 ruling required.", mod: { controversy: 10, jati: { jatav: -2, valmiki: 1 } } } ] }
  ]
},

{
  id: "reservation_above_fifty",
  name: "Uttar Pradesh Reservation (Enhancement Beyond Fifty Per Cent) Bill, 2027",
  short: "Quota Above 50%",
  cat: "reservation",
  icon: "📐",
  controversy: 78,
  money: false,
  courtRisk: 80,
  presidentRisk: 50,
  cost: 0,
  oneTime: 0,
  summary: "Raises total reservation in state jobs and admissions beyond the 50% ceiling set in Indra Sawhney (1992), increasing OBC, SC and ST shares in line with population estimates, and asks the Centre to place the law in the Ninth Schedule. Bihar's similar 65% law was struck down by the Patna High Court in 2024.",
  real: "Modelled on Bihar's 2023 quota enhancement laws (struck down by the Patna HC, June 2024)",
  axes: { socialJustice: 1, federal: 0.4 },
  jati: { brahmin: -5, thakur: -5, vaishya: -4, yadav: 4, kurmi: 3, maurya: 3, lodh: 3, jat: 1, gujjar: 2, nishad: 3, rajbhar: 3, pal: 3, prajapati: 3, chauhan: 3, other_obc: 3, jatav: 3, pasi: 3, valmiki: 3, other_sc: 3, pasmanda: 1, ashraf: -1, others: -1 },
  groups: { middle: -2 },
  regions: {},
  planks: [],
  champions: ["SP", "INC", "ASP", "ADK", "BSP"],
  opponents: ["BJP", "JDL"],
  tags: ["controversial", "caste", "centre-state"],
  clauses: [
    { id: "total", name: "Total quota", options: [
      { id: "60", label: "60% plus 10% EWS", desc: "A smaller breach of the ceiling.", mod: { controversy: -8, courtRisk: -5, jati: { yadav: -1, brahmin: 1 } } },
      { id: "65", label: "65% plus 10% EWS (Bihar model)", desc: "As Bihar legislated.", default: true, mod: {} },
      { id: "proportional", label: "In proportion to caste survey numbers", desc: "'Jitni aabadi, utna haq'.", mod: { controversy: 8, courtRisk: 8, jati: { yadav: 1, brahmin: -1, thakur: -1 } } } ] },
    { id: "shield", name: "Legal shield", options: [
      { id: "none", label: "No special shield", desc: "Bare law; likely struck down.", mod: { courtRisk: 10 } },
      { id: "ninth", label: "Request Ninth Schedule inclusion", desc: "Needs Parliament.", default: true, mod: {} },
      { id: "data", label: "Await caste survey data first", desc: "Stronger in court; delays benefits.", mod: { controversy: -6, courtRisk: -15 } } ] },
    { id: "ews", name: "EWS quota", options: [
      { id: "keep", label: "Keep the 10% EWS quota untouched", desc: "Avoids a second front.", default: true, mod: {} },
      { id: "merge", label: "Merge EWS into the general merit pool", desc: "Upper castes furious.", mod: { controversy: 12, courtRisk: 10, jati: { brahmin: -2, thakur: -2, vaishya: -2, yadav: 1 } } } ] }
  ]
},

{
  id: "teacher_recruitment_quota",
  name: "Uttar Pradesh Basic Education Teachers' Recruitment (Reservation Compliance) Bill, 2027",
  short: "69,000 Teachers Quota Fix",
  cat: "reservation",
  icon: "🧑‍🏫",
  controversy: 62,
  money: false,
  courtRisk: 45,
  presidentRisk: 5,
  cost: 0.15,
  oneTime: 0,
  summary: "Settles the 69,000 assistant teacher recruitment dispute, in which OBC and SC candidates alleged that reserved-category candidates who scored above the general cut-off were wrongly counted against the quota. The Allahabad High Court ordered a fresh merit list in 2024; the Supreme Court stayed that order pending hearing.",
  real: "Responds to the Allahabad HC (Lucknow bench) order of August 2024 on the 69,000 teacher recruitment",
  axes: { socialJustice: 0.6 },
  jati: { brahmin: -2, thakur: -2, vaishya: -1, yadav: 2, kurmi: 2, maurya: 2, other_obc: 2, jatav: 2, pasi: 1, other_sc: 1 },
  groups: { youth: 2, govtemp: -1 },
  regions: {},
  planks: [],
  champions: ["SP", "BSP", "ASP", "ADS"],
  opponents: [],
  tags: ["controversial", "caste", "youth"],
  clauses: [
    { id: "remedy", name: "Remedy", options: [
      { id: "newposts", label: "Only fill the backlog with new posts", desc: "No one loses a job; activists want a full redo.", mod: { controversy: -10, courtRisk: -10, cost: 0.05, jati: { yadav: -1, maurya: -1 } } },
      { id: "supernumerary", label: "Fresh merit list; serving teachers kept on extra posts", desc: "Corrects the list without sackings.", default: true, mod: {} },
      { id: "displace", label: "Fresh merit list; displaced teachers lose posts", desc: "Strict compliance; thousands of families hit.", mod: { controversy: 12, cost: -0.12, groups: { govtemp: -2 }, jati: { brahmin: -1, thakur: -1 } } } ] },
    { id: "migration", name: "Merit migration rule", options: [
      { id: "general", label: "High-scoring reserved candidates count as general", desc: "The rule the protesters demand.", default: true, mod: {} },
      { id: "old", label: "Retain the method used in 2019", desc: "Defends the original list.", mod: { controversy: -6, jati: { yadav: -2, jatav: -2, brahmin: 1 } } } ] },
    { id: "audit", name: "Future recruitment", options: [
      { id: "dept", label: "Departmental audit", desc: "Status quo.", default: true, mod: {} },
      { id: "independent", label: "Independent reservation audit of every recruitment", desc: "Restores trust among aspirants.", mod: { controversy: -2, cost: 0.01, groups: { youth: 1 } } } ] }
  ]
},

{
  id: "ews_relaxation",
  name: "Uttar Pradesh Economically Weaker Sections (Reservation) (Amendment) Bill, 2027",
  short: "EWS Criteria Relaxation",
  cat: "reservation",
  icon: "🎫",
  controversy: 45,
  money: false,
  courtRisk: 25,
  presidentRisk: 5,
  cost: 0.05,
  oneTime: 0,
  summary: "Revises eligibility for the 10% EWS quota for poor families outside other reservations, which UP adopted in 2019, by relaxing the land and house-size limits that exclude many rural families. Opponents argue it stretches a quota meant for the poor.",
  real: "Amends UP's 2019 EWS framework under the Constitution (103rd Amendment) Act, upheld in Janhit Abhiyan (2022)",
  axes: { socialJustice: -0.4 },
  jati: { brahmin: 3, thakur: 3, vaishya: 2, yadav: -1, jatav: -1, ashraf: 1, others: 1 },
  groups: { youth: 1 },
  regions: {},
  planks: [],
  champions: ["BJP", "JDL"],
  opponents: ["SP", "ASP"],
  tags: ["caste", "youth"],
  clauses: [
    { id: "income", name: "Eligibility", options: [
      { id: "keep", label: "₹8 lakh income limit with all asset limits", desc: "No real change.", mod: { controversy: -10, jati: { brahmin: -2, thakur: -2 } } },
      { id: "drop", label: "₹8 lakh limit; drop land and house limits", desc: "Brings in many rural families.", default: true, mod: {} },
      { id: "10l", label: "Raise to ₹10 lakh, drop asset limits", desc: "Widest coverage; critics say it is no longer for the poor.", mod: { controversy: 6, courtRisk: 5, jati: { brahmin: 1, thakur: 1, vaishya: 1 } } } ] },
    { id: "age", name: "Age relaxation", options: [
      { id: "none", label: "No age relaxation", desc: "As at present.", mod: { controversy: -3, jati: { brahmin: -1, thakur: -1 } } },
      { id: "3yr", label: "3-year age relaxation in state recruitment", desc: "A popular aspirant demand.", default: true, mod: {} },
      { id: "5yr", label: "5-year relaxation, on par with OBC", desc: "OBC groups object to parity.", mod: { controversy: 4, jati: { yadav: -1 } } } ] },
    { id: "fee", name: "Exam fees", options: [
      { id: "waiver", label: "Exam fee waiver for EWS candidates", desc: "Small cost, visible relief.", default: true, mod: {} },
      { id: "none", label: "No fee concession", desc: "Saves money.", mod: { cost: -0.03 } } ] }
  ]
},

/* ----------------------------- MINORITY AFFAIRS ---------------------------- */

{
  id: "madrasa_board_amdt",
  name: "Uttar Pradesh Board of Madarsa Education (Amendment) Bill, 2027",
  short: "Madrasa Board (Amdt.)",
  cat: "minority",
  icon: "🕌",
  controversy: 70,
  money: false,
  courtRisk: 40,
  presidentRisk: 10,
  cost: 0.2,
  oneTime: 0,
  summary: "Amends the 2004 Madarsa Act, which the Supreme Court upheld in November 2024 except for its Kamil and Fazil higher degrees, to set curriculum, teacher qualification and inspection rules for about 16,500 recognised madrasas. The draft decides how far NCERT subjects, state oversight and funding should go.",
  real: "Amends the UP Board of Madarsa Education Act, 2004 (Anjum Kadari v. Union of India, Supreme Court, 2024)",
  axes: { hindutva: 0.4 },
  jati: { brahmin: 1, thakur: 1, pasmanda: -2, ashraf: -2 },
  groups: {},
  regions: {},
  planks: ["madrasa_reform"],
  champions: ["BJP"],
  opponents: ["SP", "AIMIM", "INC"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "curriculum", name: "Curriculum", options: [
      { id: "board", label: "Board decides; state only advises", desc: "Autonomy for the madrasa board.", mod: { controversy: -12, axes: { hindutva: -0.3 }, jati: { pasmanda: 1, ashraf: 2 } } },
      { id: "ncert", label: "NCERT core subjects alongside theology", desc: "Modernisation with continuity.", default: true, mod: {} },
      { id: "optional", label: "NCERT core; theology optional after Class 8", desc: "Deep reform; clerics object.", mod: { controversy: 10, axes: { hindutva: 0.2 }, jati: { pasmanda: -1, ashraf: -2 } } } ] },
    { id: "degrees", name: "Kamil and Fazil degrees", options: [
      { id: "university", label: "Shift to state-university affiliation", desc: "Fixes the UGC conflict; students keep degrees.", default: true, mod: {} },
      { id: "kmc", label: "Route via Khwaja Moinuddin Chishti University", desc: "Uses an existing Lucknow university.", mod: { controversy: -4, cost: 0.02, jati: { ashraf: 1, pasmanda: 1 } } },
      { id: "end", label: "Discontinue the degrees", desc: "Ends the legal problem; students left stranded.", mod: { controversy: 8, jati: { pasmanda: -1, ashraf: -1 } } } ] },
    { id: "funding", name: "Funding", options: [
      { id: "freeze", label: "Freeze new aid; existing aid protected", desc: "Saves money.", mod: { controversy: 6, cost: -0.05, jati: { pasmanda: -1 } } },
      { id: "continue", label: "Continue aid to the 560 aided madrasas", desc: "Status quo.", default: true, mod: {} },
      { id: "grant", label: "₹500 crore modernisation grant", desc: "Labs, computers, teacher training.", mod: { controversy: -6, oneTime: 0.5, jati: { pasmanda: 2, ashraf: 1, brahmin: -1 } } } ] }
  ]
},

{
  id: "waqf_property_regulation",
  name: "Uttar Pradesh Waqf Properties (Survey, Registration and Regulation) Bill, 2027",
  short: "Waqf Property Survey",
  cat: "minority",
  icon: "📋",
  controversy: 80,
  money: false,
  courtRisk: 45,
  presidentRisk: 25,
  cost: 0.05,
  oneTime: 0.15,
  summary: "Sets state rules under the Waqf (Amendment) Act, 2025 for a time-bound survey of waqf properties, uploading records to the central portal and resolving disputes over land recorded as government property. Supporters cite encroachment and mismanagement; community bodies fear losing mosques, graveyards and madrasas held without documents.",
  real: "Implements the Waqf (Amendment) Act, 2025 in UP; parts of the Act were stayed by the Supreme Court in 2025",
  axes: { hindutva: 0.6, federal: -0.3 },
  jati: { brahmin: 1, thakur: 1, vaishya: 1, pasmanda: -3, ashraf: -4 },
  groups: {},
  regions: { rohil: -1, west: -1 },
  planks: [],
  champions: ["BJP"],
  opponents: ["SP", "AIMIM", "INC", "BSP"],
  tags: ["controversial", "communal", "centre-state"],
  clauses: [
    { id: "disputes", name: "Who decides disputes", options: [
      { id: "tribunal", label: "Waqf Tribunal headed by a judge", desc: "Judicial forum; slower resolution.", mod: { controversy: -10, courtRisk: -15, jati: { ashraf: 2, pasmanda: 1 } } },
      { id: "collector", label: "District Collector, appeal to the tribunal", desc: "Administrative first decision.", default: true, mod: {} },
      { id: "final", label: "Collector's finding final for government land", desc: "Fast; mirrors provisions the court has questioned.", mod: { controversy: 10, courtRisk: 15, jati: { ashraf: -1, pasmanda: -1 } } } ] },
    { id: "user", name: "Waqf by user", options: [
      { id: "30yrs", label: "Protect all properties in use for 30+ years", desc: "Old mosques and graveyards safe.", mod: { controversy: -10, courtRisk: -6, jati: { pasmanda: 2, ashraf: 1 } } },
      { id: "registered", label: "Protect only registered waqf-by-user", desc: "Middle path.", default: true, mod: {} },
      { id: "deed", label: "No protection without a written deed", desc: "Many old sites lack deeds; strong protests.", mod: { controversy: 12, courtRisk: 10, jati: { pasmanda: -2, ashraf: -2 } } } ] },
    { id: "board", name: "Waqf Board composition", options: [
      { id: "act", label: "2 non-Muslim members, Pasmanda and women seats", desc: "As the 2025 Act provides.", default: true, mod: {} },
      { id: "community", label: "Muslim members only, with Pasmanda and women", desc: "Community control; Centre may object.", mod: { controversy: -6, presidentRisk: 10, jati: { ashraf: 1, pasmanda: 1 } } },
      { id: "pasmanda", label: "Pasmanda majority on the Board", desc: "Shifts power from Ashraf leadership.", mod: { controversy: 4, jati: { pasmanda: 2, ashraf: -3 } } } ] },
    { id: "income", name: "Use of waqf income", options: [
      { id: "audit", label: "Board retains income with CAG audit", desc: "Accountability without diversion.", default: true, mod: {} },
      { id: "welfare", label: "Fixed share for Muslim education and health", desc: "Visible welfare from waqf assets.", mod: { cost: -0.02, jati: { pasmanda: 2, ashraf: 1 } } } ] }
  ]
},

{
  id: "unrecognised_madrasa_registration",
  name: "Uttar Pradesh Unrecognised Madrasas (Registration and Minimum Standards) Bill, 2027",
  short: "Unrecognised Madrasa Rules",
  cat: "minority",
  icon: "🔎",
  controversy: 68,
  money: false,
  courtRisk: 50,
  presidentRisk: 10,
  cost: 0.1,
  oneTime: 0,
  summary: "Requires the roughly 8,500 madrasas found unrecognised in the 2022 survey to register, disclose funding and meet minimum schooling norms, or have their students moved to government schools. A June 2024 state order to move such students was stayed by the Supreme Court.",
  real: "Follows the 2022 survey of unrecognised madrasas and the 2024 order stayed by the Supreme Court in October 2024",
  axes: { hindutva: 0.5, lawOrder: 0.3 },
  jati: { brahmin: 1, thakur: 1, pasmanda: -3, ashraf: -2 },
  groups: {},
  regions: { rohil: -1 },
  planks: ["madrasa_reform"],
  champions: ["BJP"],
  opponents: ["SP", "AIMIM", "INC"],
  tags: ["controversial", "communal"],
  clauses: [
    { id: "deadline", name: "Registration deadline", options: [
      { id: "6m", label: "6 months, then closure", desc: "Fast; many small seminaries shut.", mod: { controversy: 12, courtRisk: 15, jati: { pasmanda: -2, ashraf: -1 } } },
      { id: "1y", label: "1 year with state help to register", desc: "Balanced.", default: true, mod: {} },
      { id: "2y", label: "2 years with grants to meet RTE norms", desc: "Supportive; costs more.", mod: { controversy: -8, courtRisk: -5, cost: 0.1, jati: { pasmanda: 2 } } } ] },
    { id: "funding", name: "Funding disclosure", options: [
      { id: "fcra", label: "Foreign contributions only", desc: "Tracks FCRA; less intrusive.", mod: { controversy: -6 } },
      { id: "all", label: "Disclose all foreign and domestic donations", desc: "Full transparency.", default: true, mod: {} },
      { id: "probe", label: "All donations plus ATS probe of red flags", desc: "Security framing; community alarm.", mod: { controversy: 10, courtRisk: 8, axes: { lawOrder: 0.2 }, jati: { pasmanda: -1, ashraf: -1 } } } ] },
    { id: "students", name: "Students", options: [
      { id: "bridge", label: "Bridge courses; parents choose the school", desc: "Least disruptive.", mod: { controversy: -6, cost: 0.03, jati: { pasmanda: 1 } } },
      { id: "stay", label: "Students may stay if the madrasa registers", desc: "Default path.", default: true, mod: {} },
      { id: "shift", label: "Shift all students of unregistered madrasas", desc: "Revives the stayed 2024 order.", mod: { controversy: 10, courtRisk: 15, jati: { pasmanda: -2 } } } ] }
  ]
},

{
  id: "minority_scholarship_plan",
  name: "Uttar Pradesh Minority Welfare and Scholarship (Sachar Implementation) Bill, 2027",
  short: "Minority Scholarships",
  cat: "minority",
  icon: "🎓",
  controversy: 48,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.8,
  oneTime: 0,
  summary: "Creates statutory pre-matric, post-matric and merit scholarships for minority students and earmarks a share of new schools and ITIs for minority-concentration blocks, as the Sachar Committee (2006) recommended. Supporters cite low Muslim enrolment in higher education; critics argue welfare should be based on caste or income, not religion.",
  real: "Draws on the Sachar Committee Report (2006) and the Prime Minister's New 15-Point Programme",
  axes: { hindutva: -0.6, welfare: 0.6 },
  jati: { brahmin: -1, thakur: -1, pasmanda: 4, ashraf: 3, others: 2 },
  groups: { youth: 2 },
  regions: {},
  planks: ["minority_welfare"],
  champions: ["SP", "INC", "AIMIM"],
  opponents: ["BJP"],
  tags: ["populist", "youth"],
  clauses: [
    { id: "target", name: "Who qualifies", options: [
      { id: "minorities", label: "All minorities with income below ₹2 lakh", desc: "Standard Sachar targeting.", default: true, mod: {} },
      { id: "pasmanda", label: "Priority to Pasmanda and artisan families", desc: "Cross-party appeal; Ashraf leaders object.", mod: { controversy: -4, jati: { pasmanda: 1, ashraf: -1 } } },
      { id: "universal", label: "Income-based for all faiths", desc: "Broad support; costs much more.", mod: { controversy: -15, cost: 0.4, axes: { hindutva: 0.3 }, jati: { brahmin: 2, thakur: 1, pasmanda: -1, ashraf: -1 } } } ] },
    { id: "amount", name: "Amount", options: [
      { id: "5k", label: "₹5,000 a year post-matric", desc: "Thin spread.", mod: { cost: -0.3, jati: { pasmanda: -1 } } },
      { id: "10k", label: "₹10,000 a year post-matric", desc: "Meaningful support.", default: true, mod: {} },
      { id: "20k", label: "₹20,000 a year plus hostel", desc: "Generous; costly.", mod: { cost: 0.4, jati: { pasmanda: 1 }, groups: { youth: 1 } } } ] },
    { id: "blocks", name: "Area earmarking", options: [
      { id: "none", label: "No area earmarking", desc: "Scholarships only.", mod: { controversy: -8, cost: -0.1, jati: { pasmanda: -1, ashraf: -1 } } },
      { id: "15", label: "15% of new schools and ITIs in minority blocks", desc: "As Sachar suggested.", default: true, mod: {} },
      { id: "25", label: "25% earmarking", desc: "Bolder; louder criticism.", mod: { controversy: 8, cost: 0.1, jati: { pasmanda: 1 } } } ] }
  ]
},

{
  id: "pasmanda_artisan_package",
  name: "Uttar Pradesh Pasmanda Artisans and Weavers (Livelihood Support) Bill, 2027",
  short: "Pasmanda Artisan Package",
  cat: "minority",
  icon: "🧵",
  controversy: 35,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.6,
  oneTime: 0,
  summary: "Provides cheap credit, power support and marketing for artisan and weaver communities such as Ansari, Qureshi, Mansoori and Salmani, tied to One District One Product clusters in Varanasi, Moradabad, Mau and Bhadohi. Its focus on Pasmanda Muslims has drawn support across parties and suspicion from others.",
  real: "Fictional proposal; builds on the One District One Product scheme (2018)",
  axes: { welfare: 0.5, socialJustice: 0.4 },
  jati: { prajapati: 1, other_obc: 1, pasmanda: 4, ashraf: -1 },
  groups: { labour: 2, traders: 1 },
  regions: { purva: 2, rohil: 1 },
  planks: ["pasmanda_outreach"],
  champions: ["BJP", "SP"],
  opponents: [],
  tags: ["populist"],
  clauses: [
    { id: "power", name: "Power support", options: [
      { id: "solar", label: "Solar looms instead of a subsidy", desc: "One-time cost, lower bills later.", mod: { cost: -0.2, oneTime: 0.3 } },
      { id: "flat", label: "Flat-rate power for powerlooms", desc: "Long-standing weaver demand.", default: true, mod: {} },
      { id: "free", label: "Free power up to 5 HP", desc: "Most generous.", mod: { cost: 0.3, jati: { pasmanda: 1 }, groups: { labour: 1 } } } ] },
    { id: "eligibility", name: "Eligibility", options: [
      { id: "allfaiths", label: "Pasmanda and Hindu artisan castes alike", desc: "Caste-occupation based, faith-neutral.", default: true, mod: {} },
      { id: "pasmanda", label: "Pasmanda Muslims only", desc: "Sharper targeting; legal and political risk.", mod: { controversy: 10, courtRisk: 15, jati: { pasmanda: 1, prajapati: -1, other_obc: -1 } } },
      { id: "weavers", label: "Weavers of the Varanasi–Mau belt only", desc: "Cheaper; Rohilkhand artisans left out.", mod: { cost: -0.3, regions: { purva: 1, rohil: -1 } } } ] },
    { id: "credit", name: "Credit", options: [
      { id: "market", label: "Market linkage only, no subsidy", desc: "Cheap; little immediate relief.", mod: { cost: -0.3, axes: { market: 0.3 }, jati: { pasmanda: -2 } } },
      { id: "4pc", label: "4% interest loans up to ₹5 lakh", desc: "Subvented credit.", default: true, mod: {} },
      { id: "zero", label: "Interest-free loans with state guarantee", desc: "Popular; default risk.", mod: { cost: 0.2, jati: { pasmanda: 1 } } } ] }
  ]
},

{
  id: "urdu_second_language",
  name: "Uttar Pradesh Official Language (Urdu Implementation) (Amendment) Bill, 2027",
  short: "Urdu Second Language",
  cat: "minority",
  icon: "✒️",
  controversy: 52,
  money: false,
  courtRisk: 10,
  presidentRisk: 5,
  cost: 0.15,
  oneTime: 0,
  summary: "Strengthens implementation of Urdu as UP's second official language under the 1989 amendment, upheld by the Supreme Court in 2014, through Urdu translators in district offices, Urdu teachers in schools and bilingual signboards. Supporters cite linguistic rights; critics see it as needless spending.",
  real: "Implements the UP Official Language (Amendment) Act, 1989 (upheld in UP Hindi Sahitya Sammelan v. State of UP, 2014)",
  axes: { hindutva: -0.5 },
  jati: { brahmin: -1, vaishya: -1, pasmanda: 2, ashraf: 4 },
  groups: { youth: 1 },
  regions: {},
  planks: [],
  champions: ["SP", "INC", "AIMIM"],
  opponents: ["BJP"],
  tags: ["youth"],
  clauses: [
    { id: "teachers", name: "Urdu teachers", options: [
      { id: "train", label: "Train existing teachers, no new posts", desc: "Cheap.", mod: { cost: -0.1, jati: { ashraf: -1, pasmanda: -1 } } },
      { id: "4000", label: "Recruit 4,000 Urdu teachers", desc: "Fills long-pending posts.", default: true, mod: {} },
      { id: "10000", label: "Recruit 10,000 Urdu teachers", desc: "Job-creating; costly.", mod: { controversy: 4, cost: 0.15, jati: { ashraf: 1, pasmanda: 1 }, groups: { youth: 1 } } } ] },
    { id: "signage", name: "Signboards", options: [
      { id: "none", label: "No change in signage", desc: "Avoids a symbolic fight.", mod: { controversy: -6, jati: { ashraf: -1 } } },
      { id: "districts", label: "Bilingual signs in Urdu-speaking districts", desc: "Targeted.", default: true, mod: {} },
      { id: "statewide", label: "Statewide bilingual signage", desc: "Visible and contested.", mod: { controversy: 8, jati: { ashraf: 1, brahmin: -1 } } } ] },
    { id: "scope", name: "Official use", options: [
      { id: "applications", label: "Urdu applications accepted at all offices", desc: "Core of the 1989 law.", default: true, mod: {} },
      { id: "exams", label: "Plus Urdu option in state recruitment exams", desc: "Aspirants gain; Hindi groups object.", mod: { controversy: 6, cost: 0.02, jati: { ashraf: 1 }, groups: { youth: 1 } } } ] }
  ]
},

{
  id: "minorities_commission_amdt",
  name: "Uttar Pradesh State Minorities Commission (Amendment) Bill, 2027",
  short: "Minorities Commission",
  cat: "minority",
  icon: "🤲",
  controversy: 28,
  money: false,
  courtRisk: 5,
  presidentRisk: 5,
  cost: 0.02,
  oneTime: 0,
  summary: "Gives the State Minorities Commission, created in 1994, civil-court powers to summon officials, a fixed budget and a duty to report annually to the Vidhan Sabha on complaints from Muslims, Sikhs, Christians, Buddhists, Jains and Parsis. Supporters say the body is now largely advisory; officials worry about parallel inquiries.",
  real: "Amends the UP State Minorities Commission Act, 1994",
  axes: { hindutva: -0.3, lawOrder: -0.2 },
  jati: { pasmanda: 2, ashraf: 2, others: 3 },
  groups: {},
  regions: {},
  planks: [],
  champions: ["SP", "INC"],
  opponents: [],
  tags: ["reform"],
  clauses: [
    { id: "powers", name: "Powers", options: [
      { id: "advisory", label: "Advisory only", desc: "No change in teeth.", mod: { controversy: -4, jati: { pasmanda: -1, others: -1 } } },
      { id: "summon", label: "Civil-court powers to summon", desc: "Officials must appear.", default: true, mod: {} },
      { id: "prosecute", label: "Can recommend prosecution of officials", desc: "Strongest; bureaucracy uneasy.", mod: { controversy: 6, jati: { pasmanda: 1 }, groups: { govtemp: -1 } } } ] },
    { id: "members", name: "Membership", options: [
      { id: "each", label: "Chair plus a member from each minority", desc: "Standard composition.", default: true, mod: {} },
      { id: "pasmanda", label: "Reserved seats for Pasmanda and women", desc: "Broadens representation.", mod: { jati: { pasmanda: 1, ashraf: -1 } } },
      { id: "judge", label: "Retired judge as chair", desc: "Adds credibility.", mod: { courtRisk: -2, cost: 0.005 } } ] },
    { id: "report", name: "Reporting", options: [
      { id: "govt", label: "Report to the government only", desc: "Quiet oversight.", mod: { controversy: -2 } },
      { id: "house", label: "Annual report tabled in the Vidhan Sabha", desc: "Public accountability.", default: true, mod: {} } ] }
  ]
}

);
