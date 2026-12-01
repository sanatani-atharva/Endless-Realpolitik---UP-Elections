/* ============================================================================
   EVENTS, NEWS & LINES — pure game content.
   EVENTS: dilemma cards drawn each turn (campaign weeks / governance months).
   NEWS:   ticker headline templates keyed by event type.
   LINES:  first-person chat lines party leaders say to the player.
   Ids used in effects come ONLY from vocab.js (JATI_IDS, GROUP_IDS, REGION_IDS, PARTIES).
   Placeholders: {party} {rival} {cm} {leader} {district} (events),
                 see NEWS / LINES headers for theirs.
   Effect scale: jati/groups/regions/all/rivals = sentiment points (-6..+6, +1 ≈ +0.4pp);
                 approval/stability/unrest/lawOrder/economy/centre/momentum = -10..+10.
   ============================================================================ */

const EVENTS = [

  /* ======================= CAMPAIGN PHASE ======================= */

  { id: "rebel_candidate", title: "Rebel Threatens Independent Run", icon: "🗡️", phase: "campaign", who: "any", weight: 5, severity: "major",
    text: "A two-time former MLA in {district} was denied the {party} ticket and has called a mahapanchayat of his supporters. He says he will file as an independent unless the decision is reversed within 48 hours.",
    choices: [
      { label: "Give him the ticket back", desc: "Keeps his personal vote, but the nominee's camp feels betrayed.", cost: { capital: 6 },
        effects: { all: 1, momentum: -1 },
        risk: { chance: 0.3, text: "The dropped nominee sulks and his caste brethren stay home on polling day.", effects: { momentum: -2, all: -1 } } },
      { label: "Promise an MLC seat", desc: "A future promise costs nothing now, but it will be remembered.", cost: { capital: 10 },
        effects: { momentum: 1 },
        risk: { chance: 0.35, text: "He accepts the promise but quietly sabotages the campaign from inside.", effects: { momentum: -2, all: -1 } } },
      { label: "Settle his 'expenses'", desc: "Money buys silence until somebody films the handover.", cost: { fund: 8 },
        effects: { momentum: 1 },
        risk: { chance: 0.25, text: "A sting video of the settlement goes viral.", effects: { all: -2, groups: { middle: -2 } } } },
      { label: "Call his bluff", desc: "Shows discipline, but a rebel can split the vote in a close seat.", cost: {},
        effects: { momentum: 2 },
        risk: { chance: 0.5, text: "He files as an independent and eats into your core vote.", effects: { all: -2, momentum: -2 } } }
    ] },

  { id: "bhojpuri_star_ticket", title: "Bhojpuri Star Wants a Ticket", icon: "🎤", phase: "campaign", who: "any", region: "purva", weight: 3, severity: "minor",
    text: "A Bhojpuri film and music star with crores of online followers wants to join {party} — and wants the {district} ticket that a loyal worker has nursed for ten years.",
    choices: [
      { label: "Induct him and give ticket", desc: "Crowds and cameras guaranteed; the loyal worker's camp is livid.", cost: { fund: 2 },
        effects: { groups: { youth: 3 }, regions: { purva: 1 }, momentum: 3 },
        risk: { chance: 0.3, text: "Old song lyrics resurface and women's groups protest outside his rallies.", effects: { groups: { homemakers: -3 }, momentum: -2 } } },
      { label: "Star campaigner, no ticket", desc: "Uses his pull without hurting the cadre, if he agrees.", cost: { capital: 4 },
        effects: { groups: { youth: 2 }, momentum: 1 },
        risk: { chance: 0.25, text: "Stung by the refusal, the star walks over to {rival}.", effects: { momentum: -2, groups: { youth: -1 } } } },
      { label: "Politely decline", desc: "The cadre cheers your loyalty; the youth buzz goes elsewhere.", cost: {},
        effects: { regions: { purva: 1 }, groups: { youth: -1 }, momentum: -1 } }
    ] },

  { id: "booth_capture_video", title: "Booth Capturing Alleged", icon: "📹", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "A video from a polling station in {district} appears to show men in {party} scarves crowding voters near the EVM. {rival} demands a repoll and the clip is trending nationally.",
    choices: [
      { label: "Demand a repoll yourself", desc: "Looks clean, but you may lose a booth you were winning.", cost: {},
        effects: { groups: { middle: 2 }, all: 1, momentum: -1 } },
      { label: "Call the video doctored", desc: "Keeps workers fired up — unless forensics disagree.", cost: { fund: 2 },
        effects: { momentum: 1 },
        risk: { chance: 0.4, text: "A forensic lab confirms the video is genuine.", effects: { all: -3, groups: { middle: -2 }, momentum: -3 } } },
      { label: "Suspend local workers", desc: "Signals accountability but demoralises the booth army.", cost: { capital: 5 },
        effects: { groups: { middle: 1 }, all: 1, momentum: -1 },
        risk: { chance: 0.2, text: "The suspended workers' families campaign against your candidate.", effects: { momentum: -1 } } }
    ] },

  { id: "evm_strongroom_row", title: "Strongroom CCTV Goes Dark", icon: "🗳️", phase: "campaign", who: "any", weight: 2, severity: "major",
    text: "A {party} counting agent claims the CCTV feed outside an EVM strongroom in {district} went dark for two hours. Workers want a dharna at the counting centre; the Election Commission calls the claim baseless.",
    choices: [
      { label: "Night vigil at strongroom", desc: "Energises workers; a scuffle with police is possible.", cost: { fund: 1 },
        effects: { momentum: 1, groups: { youth: 1 } },
        risk: { chance: 0.2, text: "A scuffle with the police leads to FIRs against your district president.", effects: { groups: { middle: -1 }, momentum: -1 } } },
      { label: "File a formal EC complaint", desc: "Responsible and boring; nobody will remember it.", cost: { capital: 3 },
        effects: { groups: { middle: 1 } } },
      { label: "Make it a statewide issue", desc: "Rallies the base; neutral voters may see a sore loser.", cost: { capital: 6 },
        effects: { momentum: 2, groups: { middle: -2 } },
        risk: { chance: 0.3, text: "The High Court dismisses your petition with sharp remarks.", effects: { all: -2 } } },
      { label: "Drop it quietly", desc: "Avoids embarrassment; workers feel unprotected.", cost: {},
        effects: { groups: { middle: 1 }, momentum: -2 } }
    ] },

  { id: "tickets_for_sale_sting", title: "Sting: 'Tickets for Sale'", icon: "🕵️", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "A news channel airs hidden-camera footage of a {party} office-bearer in {district} discussing 'donations' in exchange for an assembly ticket. {rival} spokespersons are on every panel.",
    choices: [
      { label: "Expel him on camera", desc: "Decisive, but a cornered man may talk.", cost: { capital: 5 },
        effects: { groups: { middle: 2 }, momentum: 1 },
        risk: { chance: 0.3, text: "The expelled leader names two senior leaders in revenge.", effects: { all: -2, momentum: -2 } } },
      { label: "Call it a conspiracy", desc: "Costs nothing upfront; credibility takes the hit.", cost: {},
        effects: { momentum: -1, groups: { middle: -2, youth: -1 } } },
      { label: "Quiet internal inquiry", desc: "Buys time — if the channel has nothing more.", cost: { capital: 2 },
        effects: { momentum: -1 },
        risk: { chance: 0.25, text: "The channel airs 'Part Two' with a bigger name.", effects: { all: -2, groups: { middle: -1 } } } }
    ] },

  { id: "ec_notice_speech", title: "EC Notice Over Fiery Speech", icon: "📢", phase: "campaign", who: "any", weight: 3, severity: "minor",
    text: "{leader}'s speech in {district} has drawn an Election Commission notice for appealing to caste sentiment. A 72-hour campaign ban is on the table.",
    choices: [
      { label: "Apologise to the EC", desc: "Ends the story; the base thinks you blinked.", cost: {},
        effects: { groups: { middle: 1 }, momentum: -1 } },
      { label: "Defend every word", desc: "The base loves it; the EC may not.", cost: {},
        effects: { momentum: 2, groups: { middle: -2 } },
        risk: { chance: 0.4, text: "The EC bars {leader} from campaigning for three days in a crucial phase.", effects: { momentum: -3 } } },
      { label: "Bench him for this phase", desc: "Avoids a ban but bruises a big ego.", cost: { capital: 4 },
        effects: { groups: { middle: 1 }, stability: -1 } }
    ] },

  { id: "cash_seized_vehicle", title: "Cash Seized From Party SUV", icon: "💰", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "A flying squad in {district} stops an SUV with {party} stickers and finds ₹1.8 crore in cash. The driver says it is a trader's money; {rival} says it was meant for buying votes.",
    choices: [
      { label: "Produce the trader's papers", desc: "Might work — if the papers hold up.", cost: { fund: 1 },
        effects: { momentum: -1 },
        risk: { chance: 0.35, text: "The papers don't match and an FIR names your district treasurer.", effects: { all: -2, momentum: -2 } } },
      { label: "Disown the vehicle", desc: "The cash is gone for good and the local unit is angry.", cost: { fund: 2 },
        effects: { groups: { middle: 1 }, momentum: -1 } },
      { label: "Say police planted it", desc: "Fires up workers; looks shifty to everyone else.", cost: {},
        effects: { momentum: 1, groups: { middle: -2, traders: -1 } } }
    ] },

  { id: "manifesto_draft_leak", title: "Manifesto Draft Leaked", icon: "📜", phase: "campaign", who: "any", weight: 2, severity: "minor",
    text: "An early draft of the {party} manifesto, promising ₹3,000 a month to every unemployed youth, has leaked. Economists call it unaffordable; job-seekers love it.",
    choices: [
      { label: "Own it, keep the promise", desc: "A youth wave — and a fiscal credibility problem.", cost: {},
        effects: { groups: { youth: 3, middle: -2 }, momentum: 2 } },
      { label: "Disown the draft", desc: "Fiscal hawks relax; the youth feel teased.", cost: {},
        effects: { groups: { youth: -2, middle: 1 }, momentum: -1 } },
      { label: "Swap it for a jobs mission", desc: "Credible but less catchy; takes leadership effort.", cost: { capital: 4 },
        effects: { groups: { youth: 1, middle: 1 } } }
    ] },

  { id: "veteran_son_ticket", title: "Veteran Wants Ticket for Son", icon: "👨‍👦", phase: "campaign", who: "any", weight: 3, severity: "minor",
    text: "A founding member of {party} in {district} wants his son to inherit his seat. The son is untested; a popular backward-caste worker is the cadre's choice.",
    choices: [
      { label: "Ticket to the son", desc: "Keeps the old network; reinforces the 'dynasty' tag.", cost: {},
        effects: { groups: { youth: -2 }, momentum: 1 },
        risk: { chance: 0.3, text: "The passed-over worker contests as a rebel.", effects: { momentum: -2, jati: { other_obc: -1 } } } },
      { label: "Back the grassroots worker", desc: "A social-justice signal; the veteran may sulk.", cost: { capital: 6 },
        effects: { jati: { other_obc: 2, prajapati: 1 }, groups: { youth: 1 } },
        risk: { chance: 0.3, text: "The veteran's network sits out the campaign.", effects: { momentum: -2 } } },
      { label: "Son gets a nearby seat", desc: "Everyone gets something; the nearby seat's cadre gets nothing.", cost: { capital: 10 },
        effects: { momentum: 1 },
        risk: { chance: 0.25, text: "Workers in the neighbouring seat revolt against the outsider.", effects: { momentum: -2 } } }
    ] },

  { id: "kisan_mahapanchayat_invite", title: "Invite to Kisan Mahapanchayat", icon: "🌾", phase: "campaign", who: "any", region: "west", weight: 3, severity: "major",
    text: "A khap-backed kisan mahapanchayat in Muzaffarnagar wants every party to sign a charter on cane prices, pending dues and free tubewell power. Sharing the stage means owning the whole list.",
    choices: [
      { label: "Attend and sign the charter", desc: "A big Jat-kisan signal; costly promises on record.", cost: { capital: 4 },
        effects: { jati: { jat: 4, gujjar: 1 }, groups: { farmers: 2, middle: -1 } } },
      { label: "Send a junior leader", desc: "Present but noncommittal — a half-hearted look.", cost: {},
        effects: { jati: { jat: 1 }, momentum: -1 } },
      { label: "Hold your own kisan sabha", desc: "Your stage, your terms — if the crowd turns up.", cost: { fund: 4 },
        effects: { groups: { farmers: 2 }, jati: { jat: -1 } },
        risk: { chance: 0.3, text: "A thin crowd; khap leaders call it a snub.", effects: { jati: { jat: -3 }, momentum: -1 } } }
    ] },

  { id: "aspirants_heckle_rally", title: "Job Aspirants Heckle Rally", icon: "🎓", phase: "campaign", who: "any", weight: 4, severity: "minor",
    text: "At a {party} rally in {district}, police-exam and TET aspirants hold up placards about leaked papers and pending results. Every camera swings towards them.",
    choices: [
      { label: "Invite them on stage", desc: "A viral moment of listening — or of losing control.", cost: {},
        effects: { groups: { youth: 3 }, momentum: 1 },
        risk: { chance: 0.3, text: "One aspirant delivers a scathing speech, live on TV.", effects: { momentum: -2, groups: { youth: -1 } } } },
      { label: "Let police remove them", desc: "The rally runs smoothly; the footage does not.", cost: {},
        effects: { groups: { youth: -3, middle: -1 }, momentum: 1 } },
      { label: "Pledge an exam calendar law", desc: "Answers them with policy; adds to your promise ledger.", cost: { capital: 5 },
        effects: { groups: { youth: 2, middle: 1 } } }
    ] },

  { id: "rohilkhand_ticket_balance", title: "Ticket Balance in Rohilkhand", icon: "⚖️", phase: "campaign", who: "any", region: "rohil", weight: 3, severity: "major",
    text: "Local units in Rohilkhand want more Muslim candidates in seats where the community is a large share of voters. Strategists warn of counter-consolidation; community leaders warn of being taken for granted.",
    choices: [
      { label: "Field more Muslim candidates", desc: "Earns minority trust; may consolidate votes against you.", cost: {},
        effects: { jati: { pasmanda: 3, ashraf: 3, brahmin: -1, thakur: -1, vaishya: -1 } } },
      { label: "Prioritise OBC candidates", desc: "Builds a wider Hindu OBC coalition; minority voters feel sidelined.", cost: {},
        effects: { jati: { maurya: 2, kurmi: 1, lodh: 1, pasmanda: -2, ashraf: -2 } } },
      { label: "A Pasmanda-first slate", desc: "A social-justice frame within the community; Ashraf elders bristle.", cost: { capital: 5 },
        effects: { jati: { pasmanda: 3, ashraf: -1 } },
        risk: { chance: 0.25, text: "Senior Ashraf leaders call it divide-and-rule and campaign against you.", effects: { jati: { ashraf: -2 } } } }
    ] },

  { id: "deepfake_video", title: "Deepfake of Your Leader", icon: "🤖", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "A doctored video showing {leader} insulting a caste community is racing across WhatsApp groups in {district}. It is fake, but it is spreading faster than the denial.",
    choices: [
      { label: "FIR and fact-check drive", desc: "The honest route, and the slowest one.", cost: { fund: 2 },
        effects: { groups: { middle: 1 }, momentum: -1 } },
      { label: "Counter-blitz on social media", desc: "Fights fire with volume; your IT cell has a reputation.", cost: { fund: 6 },
        effects: { momentum: 1, groups: { youth: 1 } },
        risk: { chance: 0.25, text: "Your IT cell is caught pushing a fake of its own.", effects: { momentum: -3, groups: { middle: -2 } } } },
      { label: "Leader meets community elders", desc: "Personal and persuasive, but it eats campaign days.", cost: { capital: 5 },
        effects: { all: 1, momentum: -1 } }
    ] },

  { id: "ally_seat_squeeze", title: "Ally Demands More Seats", icon: "🤝", phase: "campaign", who: "any", weight: 4, severity: "major",
    text: "Your smaller ally says its workers will not campaign unless it gets four more seats — including two where your own candidates in {district} have already started door-to-door.",
    choices: [
      { label: "Concede the four seats", desc: "Alliance stays warm; your own aspirants feel sacrificed.", cost: { capital: 4 },
        effects: { stability: 3, all: -1 } },
      { label: "One seat plus an MLC berth", desc: "A compromise that depends on keeping a future promise.", cost: { capital: 8 },
        effects: { stability: 1 } },
      { label: "Refuse firmly", desc: "Your cadre is happy; the ally may walk.", cost: {},
        effects: { stability: -4, momentum: 1 },
        risk: { chance: 0.3, text: "The ally walks out and fields candidates against you.", effects: { stability: -4, all: -2 } } }
    ] },

  { id: "math_blessing", title: "A Math Offers Its Blessing", icon: "🙏", phase: "campaign", who: "any", weight: 2, severity: "minor",
    text: "The mahant of an influential math in {district}, revered by devotees across castes, offers to bless {party} publicly — if his chosen disciple gets a ticket.",
    choices: [
      { label: "Ticket for the disciple", desc: "Devotees rally to you; a rookie with baggage enters the fray.", cost: { capital: 4 },
        effects: { jati: { brahmin: 1, thakur: 1, other_obc: 1 }, momentum: 2, groups: { youth: -1 } },
        risk: { chance: 0.25, text: "The disciple turns out to have pending criminal cases.", effects: { all: -2 } } },
      { label: "Seek blessing, no ticket", desc: "A donation and a visit, but the mahant may feel slighted.", cost: { fund: 3 },
        effects: { momentum: 1 },
        risk: { chance: 0.4, text: "The mahant is offended and blesses {rival} instead.", effects: { momentum: -2, jati: { brahmin: -1 } } } },
      { label: "Keep religion out of tickets", desc: "A principled stand; the math's followers notice.", cost: {},
        effects: { groups: { middle: 1 }, jati: { pasmanda: 1 }, momentum: -1 } }
    ] },

  { id: "heatwave_polling_day", title: "Heatwave on Polling Day", icon: "🌡️", phase: "campaign", who: "any", region: "bund", weight: 2, severity: "minor",
    text: "The IMD forecasts 46°C for the next polling phase across Bundelkhand and parts of Purvanchal. Turnout among your elderly and rural voters could collapse by afternoon.",
    choices: [
      { label: "Water and shade camps", desc: "Helps turnout; the EC may call it an inducement.", cost: { fund: 6 },
        effects: { groups: { labour: 1, farmers: 1 }, momentum: 1 },
        risk: { chance: 0.2, text: "The EC flags your camps as inducements and orders them shut.", effects: { momentum: -2 } } },
      { label: "Dawn voting drive", desc: "Booth workers knock doors at 6 am — exhausting but effective.", cost: { capital: 4 },
        effects: { momentum: 1, groups: { homemakers: 1 } } },
      { label: "Focus on urban booths", desc: "Cheap and efficient; rural voters notice the absence.", cost: {},
        effects: { groups: { middle: 1, farmers: -1 } } }
    ] },

  { id: "youtuber_interview", title: "Viral YouTuber Wants Interview", icon: "📱", phase: "campaign", who: "any", weight: 3, severity: "minor",
    text: "A hugely popular political YouTuber, known for tough questions and savage edits, offers {leader} an unscripted 90-minute sit-down. First-time voters watch him more than TV news.",
    choices: [
      { label: "Do it, unscripted", desc: "Authenticity gold — or a meme factory.", cost: {},
        effects: { groups: { youth: 2 }, momentum: 2 },
        risk: { chance: 0.35, text: "A fumbled answer on jobs becomes the meme of the week.", effects: { groups: { youth: -3 }, momentum: -2 } } },
      { label: "Send a polished spokesperson", desc: "Safe and forgettable.", cost: {},
        effects: { groups: { middle: 1, youth: -1 } } },
      { label: "Stick to friendly channels", desc: "Controlled message; young voters tune out.", cost: { fund: 3 },
        effects: { groups: { homemakers: 1, youth: -2 } } }
    ] },

  { id: "freebie_bidding_war", title: "Rival Ups the Freebie Bid", icon: "🛍️", phase: "campaign", who: "any", weight: 4, severity: "major",
    text: "{rival} has promised ₹2,500 a month to every woman. Your manifesto offers ₹1,000. Your candidates are asking whether to match the bid before the next phase.",
    choices: [
      { label: "Match it — ₹2,500", desc: "Neutralises their hook; your fiscal credibility takes a hit.", cost: {},
        effects: { groups: { homemakers: 3, middle: -2 }, momentum: 2 },
        risk: { chance: 0.3, text: "Economists' op-eds call your numbers fiction.", effects: { groups: { middle: -2, traders: -1 } } } },
      { label: "Attack it as a jumla", desc: "Plays to the prudent; women voters may not hear it that way.", cost: {},
        effects: { groups: { middle: 2, homemakers: -2 } } },
      { label: "Counter with targeted schemes", desc: "Gas cylinders, scooties and pensions — credible, less shiny.", cost: { capital: 4 },
        effects: { groups: { homemakers: 1, labour: 1 } } }
    ] },

  { id: "strongman_ticket", title: "Strongman Wants a Ticket", icon: "💪", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "A local strongman with pending criminal cases but a firm grip on panchayat networks in {district} offers to join {party} with all his pradhans — if he gets the ticket.",
    choices: [
      { label: "Give him the ticket", desc: "Almost certainly wins the seat; the 'mafia' tag follows you.", cost: {},
        effects: { momentum: 2, groups: { middle: -3, traders: -1 } },
        risk: { chance: 0.35, text: "His men clash with a rival camp and your party is blamed.", effects: { all: -2, momentum: -2 } } },
      { label: "His support, not a ticket", desc: "Borrow the network without the face — if he agrees.", cost: { capital: 5 },
        effects: { momentum: 1 },
        risk: { chance: 0.3, text: "Insulted, he swings his network behind {rival}.", effects: { momentum: -2 } } },
      { label: "Refuse him publicly", desc: "Clean image; one seat gets harder.", cost: {},
        effects: { groups: { middle: 2 }, momentum: -1 } }
    ] },

  { id: "mla_defects_before_filing", title: "MLA Defects Before Filing", icon: "🏃", phase: "campaign", who: "any", weight: 4, severity: "major",
    text: "A sitting {party} MLA from {district} has crossed over to {rival} three days before nominations close, taking his local network with him. You have no candidate ready.",
    choices: [
      { label: "Parachute a heavyweight", desc: "Name recognition — and an 'outsider' tag.", cost: { capital: 8 },
        effects: { momentum: 1 },
        risk: { chance: 0.3, text: "Locals reject the outsider; posters say 'go back'.", effects: { momentum: -2 } } },
      { label: "Field a young local worker", desc: "A fresh face with no money and no machine.", cost: {},
        effects: { groups: { youth: 2 }, momentum: -1 } },
      { label: "Poach a rival rebel", desc: "Tit for tat, with his baggage included.", cost: { fund: 6 },
        effects: { momentum: 2 },
        risk: { chance: 0.3, text: "The rebel's old controversies resurface within a day.", effects: { all: -1, groups: { middle: -1 } } } }
    ] },

  { id: "two_sammelans", title: "Two Sammelans, One Sunday", icon: "🎪", phase: "campaign", who: "any", region: "purva", weight: 3, severity: "minor",
    text: "A Brahmin sammelan in Prayagraj and a Nishad-Kashyap mahasammelan in Gorakhpur fall on the same Sunday. Both want {leader} as chief guest, and both will notice who he picks.",
    choices: [
      { label: "Go to the Brahmin sammelan", desc: "Woos an influential bloc; riverine communities feel snubbed.", cost: {},
        effects: { jati: { brahmin: 3, nishad: -2 } } },
      { label: "Go to the Nishad mahasammelan", desc: "A strong OBC signal; Brahmin elders take offence.", cost: {},
        effects: { jati: { nishad: 3, brahmin: -2 } } },
      { label: "Helicopter to both", desc: "Fifteen minutes each — nobody is fully pleased.", cost: { fund: 2, capital: 3 },
        effects: { jati: { brahmin: 1, nishad: 1 }, momentum: -1 } }
    ] },

  { id: "poll_shows_slump", title: "Survey Shows a Slump", icon: "📉", phase: "campaign", who: "any", weight: 4, severity: "major",
    text: "A widely watched pre-poll survey shows {party} slipping in Awadh and Purvanchal. Candidates are panicking and want the leadership to change tack.",
    choices: [
      { label: "Pour money into the last phase", desc: "Brute force — helicopters, buses, ads.", cost: { fund: 10 },
        effects: { momentum: 3 } },
      { label: "Pivot to local issues", desc: "Roads, power, ration — less glamour, more traction.", cost: { capital: 5 },
        effects: { groups: { farmers: 1, labour: 1 }, momentum: 1 } },
      { label: "Dismiss the survey", desc: "Saves face and money, if the survey is wrong.", cost: {},
        effects: { momentum: -1 },
        risk: { chance: 0.5, text: "A second survey confirms the slide; donors hesitate.", effects: { momentum: -2 } } }
    ] },

  { id: "bhaichara_committees", title: "Bhaichara Committee Plan", icon: "🫱", phase: "campaign", who: "any", weight: 2, severity: "minor",
    text: "Strategists propose 'bhaichara committees' pairing Dalit and Brahmin local leaders in every assembly seat — a formula that once swept UP. It needs money and may confuse your core voters.",
    choices: [
      { label: "Launch it statewide", desc: "Big social-engineering bet; core voters may feel diluted.", cost: { fund: 8 },
        effects: { jati: { brahmin: 2, jatav: 1, yadav: -1 }, momentum: 1 } },
      { label: "Pilot in 40 seats", desc: "Cheaper and testable; a modest signal.", cost: { fund: 3 },
        effects: { jati: { brahmin: 1 } } },
      { label: "Stick to your core voters", desc: "Keeps the base happy; no new friends.", cost: {},
        effects: { jati: { jatav: 1, yadav: 1, brahmin: -1 } } }
    ] },

  { id: "voter_list_deletions", title: "Names Missing From Rolls", icon: "📋", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "Booth agents report thousands of names missing from the electoral rolls in {district}, many from neighbourhoods that usually back {party}. The deadline for corrections is ten days away.",
    choices: [
      { label: "Mass re-registration drive", desc: "Booth workers fill Form 6 door-to-door; slow and expensive.", cost: { fund: 4 },
        effects: { momentum: 1, groups: { labour: 1 } } },
      { label: "Move the High Court", desc: "A legal record; courts may not move in ten days.", cost: { fund: 2, capital: 4 },
        effects: { groups: { middle: 1 } },
        risk: { chance: 0.4, text: "The court declines an urgent hearing.", effects: { momentum: -1 } } },
      { label: "Make it a rally issue", desc: "'Vote chori' energises the base; the EC bristles.", cost: {},
        effects: { momentum: 2, groups: { middle: -1 } } }
    ] },

  { id: "helicopter_denied", title: "Helicopter Landing Denied", icon: "🚁", phase: "campaign", who: "any", weight: 2, severity: "minor",
    text: "The district administration in {district} has denied landing permission to {leader}'s helicopter two hours before a big rally, citing security. Fifty thousand people are waiting in the sun.",
    choices: [
      { label: "Drive there by road", desc: "Arrive late but defiant — if the crowd waits.", cost: { capital: 2 },
        effects: { momentum: 1 },
        risk: { chance: 0.3, text: "The crowd has thinned by the time the convoy arrives.", effects: { momentum: -2 } } },
      { label: "Speak by phone, cry foul", desc: "A martyr moment; neutral voters roll their eyes.", cost: {},
        effects: { momentum: 1, groups: { middle: -1 } } },
      { label: "Cancel and complain to EC", desc: "Proper procedure; a wasted rally.", cost: { fund: 1 },
        effects: { momentum: -1, groups: { middle: 1 } } }
    ] },

  { id: "roadshows_collide", title: "Rival Roadshows Collide", icon: "🚩", phase: "campaign", who: "any", weight: 3, severity: "major",
    text: "{party} and {rival} roadshows have been given overlapping routes in {district}. Workers are already trading slogans near the main chowk.",
    choices: [
      { label: "Reroute your roadshow", desc: "Avoids trouble; your workers call it a retreat.", cost: {},
        effects: { groups: { middle: 1 }, momentum: -1 } },
      { label: "Hold your ground", desc: "A show of strength that could turn ugly.", cost: {},
        effects: { momentum: 2 },
        risk: { chance: 0.35, text: "Stones fly; FIRs name your workers.", effects: { momentum: -3, groups: { middle: -2 } } } },
      { label: "Ask police to stagger timings", desc: "Sensible, and it costs you the evening slot.", cost: { capital: 3 },
        effects: { groups: { middle: 1 }, momentum: -1 } }
    ] },

  { id: "campaign_song_row", title: "Campaign Song Backlash", icon: "🎶", phase: "campaign", who: "any", weight: 2, severity: "minor",
    text: "A new {party} campaign song is a hit at rallies in {district}, but one verse mocks a rival leader's community. Complaints are pouring in to the Election Commission.",
    choices: [
      { label: "Pull the song", desc: "The right call; the youth wing loved that track.", cost: {},
        effects: { groups: { youth: -1, middle: 1 }, all: 1 } },
      { label: "Re-record the verse", desc: "Saves the tune; looks like a grudging fix.", cost: { fund: 1 },
        effects: { momentum: -1 } },
      { label: "Keep playing it", desc: "The crowds sing along; so does the controversy.", cost: {},
        effects: { momentum: 2, all: -2 } }
    ] },

  { id: "incumbent_last_sops", title: "Last Sops Before the Code", icon: "🎁", phase: "campaign", who: "ruling", weight: 3, severity: "major",
    text: "The model code of conduct kicks in within days. The finance department says the treasury can carry one big announcement before the deadline.",
    choices: [
      { label: "DA hike for employees", desc: "Govt staff and pensioners cheer; others see a sop.", cost: { exchequer: 2 },
        effects: { groups: { govtemp: 3, middle: 1 }, economy: -1 } },
      { label: "Cane price hike", desc: "Western farmers smile; the mills grumble.", cost: { exchequer: 1.5 },
        effects: { groups: { farmers: 2 }, jati: { jat: 2, gujjar: 1 }, economy: -1 } },
      { label: "Pension hike for elderly", desc: "Broad, humane, and expensive every year.", cost: { exchequer: 2.5 },
        effects: { groups: { labour: 2, homemakers: 1 }, economy: -2 } },
      { label: "No sops — fiscal discipline", desc: "Credibility with markets; no last-minute bump.", cost: {},
        effects: { economy: 2, groups: { middle: 1, govtemp: -1 }, momentum: -1 } }
    ] },

  { id: "parivartan_yatra", title: "A Parivartan Yatra?", icon: "🚌", phase: "campaign", who: "opposition", weight: 3, severity: "minor",
    text: "{leader} proposes a 'Parivartan Yatra' through all 75 districts on a decorated rath to channel anti-incumbency against the {cm} government. It will drain the war chest.",
    choices: [
      { label: "Full 75-district yatra", desc: "Maximum visibility; maximum cost and fatigue.", cost: { fund: 12, capital: 4 },
        effects: { momentum: 3, all: 1 },
        risk: { chance: 0.25, text: "Crowds thin in the West and the media calls it a flop show.", effects: { momentum: -2 } } },
      { label: "Regional yatras", desc: "Targeted and affordable; less of a wave.", cost: { fund: 5 },
        effects: { momentum: 1, regions: { awadh: 1, purva: 1 } } },
      { label: "Door-to-door instead", desc: "Quiet booth work; no headlines.", cost: { capital: 3 },
        effects: { all: 1, momentum: -1 } }
    ] },

  /* ======================= GOVERNANCE PHASE — RULING ======================= */

  { id: "teachers_69000_protest", title: "69,000 Teacher Recruitment Row", icon: "🧑‍🏫", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Candidates of the 69,000 assistant teacher recruitment allege reserved-category seats were wrongly filled. They have camped outside the Basic Education Minister's house in Lucknow for a month, and the High Court wants an answer.",
    choices: [
      { label: "Revise the merit list", desc: "Justice for reserved candidates; selected teachers may lose jobs.", cost: { capital: 6 },
        effects: { jati: { other_obc: 2, yadav: 1, kurmi: 1, maurya: 1, jatav: 2, brahmin: -2, thakur: -1 }, groups: { youth: 1, govtemp: -1 } },
        risk: { chance: 0.3, text: "Displaced teachers move court and schools face a staff crunch.", effects: { approval: -2 } } },
      { label: "Create supernumerary posts", desc: "Nobody loses a job; the treasury pays for everyone.", cost: { exchequer: 0.6 },
        effects: { jati: { other_obc: 2, jatav: 1 }, groups: { youth: 2 }, economy: -1 } },
      { label: "Wait for the Supreme Court", desc: "Legally safe; protesters feel abandoned.", cost: {},
        effects: { jati: { other_obc: -2, jatav: -1, yadav: -1 }, groups: { youth: -1 }, approval: -1 } }
    ] },

  { id: "shiksha_mitra_siege", title: "Shiksha Mitras Lay Siege", icon: "📚", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Over a lakh shiksha mitras and part-time instructors have marched on Lucknow demanding regularisation and ₹25,000 a month. The finance department says it would cost ₹3,500 crore a year.",
    choices: [
      { label: "Regularise them", desc: "A grateful lakh-strong cadre; a permanent hole in the budget.", cost: { exchequer: 3.5 },
        effects: { groups: { govtemp: 4, homemakers: 1 }, approval: 2, economy: -2 } },
      { label: "Raise honorarium only", desc: "Partial relief; the agitation simmers on.", cost: { exchequer: 1 },
        effects: { groups: { govtemp: 1 }, approval: 1 } },
      { label: "Committee, report in 6 months", desc: "Buys time; they have heard this before.", cost: { capital: 3 },
        effects: { groups: { govtemp: -2 } } },
      { label: "Ban the protest", desc: "Clears the roads; fills the TV screens.", cost: {},
        effects: { lawOrder: 1, groups: { govtemp: -4, youth: -1 }, approval: -2 } }
    ] },

  { id: "terai_floods", title: "Floods Swamp the Terai", icon: "🌊", phase: "govern", who: "ruling", region: "purva", weight: 4, severity: "crisis",
    text: "The Ghaghra and Rapti have breached embankments; 900 villages in {district} and neighbouring districts are under water. NDRF teams are stretched and relief camps are short of food and fodder.",
    choices: [
      { label: "Full relief package", desc: "Generous and visible; the bill is large.", cost: { exchequer: 2 },
        effects: { regions: { purva: 3 }, groups: { farmers: 2, labour: 1 }, approval: 3, economy: -1 } },
      { label: "Seek central disaster funds", desc: "Saves state money — if Delhi moves fast.", cost: { capital: 4 },
        effects: { centre: 1, regions: { purva: 1 } },
        risk: { chance: 0.4, text: "The central team takes weeks; relief arrives late.", effects: { regions: { purva: -3 }, approval: -2 } } },
      { label: "CM camps in the flood zone", desc: "Leadership on the ground; the machinery strains to keep up.", cost: { capital: 6, exchequer: 0.8 },
        effects: { regions: { purva: 3 }, approval: 2 },
        risk: { chance: 0.2, text: "A boat carrying officials capsizes; planning is questioned.", effects: { approval: -2 } } },
      { label: "Standard relief norms", desc: "Cheap and by the book; anger builds in the camps.", cost: { exchequer: 0.4 },
        effects: { regions: { purva: -2 }, approval: -2 } }
    ] },

  { id: "cold_wave", title: "Cold Wave Grips the State", icon: "🥶", phase: "govern", who: "ruling", weight: 3, severity: "minor",
    text: "Night temperatures have fallen to 2°C. Deaths among homeless people and daily-wage labourers in {district} are on the front pages, and night shelters are full.",
    choices: [
      { label: "Bonfires, blankets, shelters", desc: "Saves lives at a modest cost.", cost: { exchequer: 0.3 },
        effects: { groups: { labour: 2 }, approval: 1 } },
      { label: "Close schools for two weeks", desc: "Parents relieved; board-exam students lose time.", cost: {},
        effects: { groups: { homemakers: 1, youth: -1 } } },
      { label: "Leave it to the districts", desc: "No new spending; a callous look.", cost: {},
        effects: { groups: { labour: -2 }, approval: -1 } }
    ] },

  { id: "sugarcane_dues", title: "Sugarcane Dues Pile Up", icon: "🎋", phase: "govern", who: "ruling", region: "west", weight: 4, severity: "major",
    text: "Sugar mills owe cane farmers ₹6,000 crore, some of it over a year old. Farmer unions in {district} have given a 15-day ultimatum before they block the mills.",
    choices: [
      { label: "Soft loans to the mills", desc: "Farmers get paid; taxpayers carry the mills.", cost: { exchequer: 2 },
        effects: { groups: { farmers: 3 }, jati: { jat: 3, gujjar: 1 }, economy: -1 } },
      { label: "Force recovery from mill owners", desc: "Popular with farmers; mill owners may shut shop.", cost: { capital: 6 },
        effects: { groups: { farmers: 2, traders: -2 }, jati: { jat: 2 } },
        risk: { chance: 0.3, text: "Two private mills shut, citing losses.", effects: { regions: { west: -2 }, economy: -2 } } },
      { label: "Raise the cane price instead", desc: "A headline gain; the old dues remain unpaid.", cost: { exchequer: 1 },
        effects: { groups: { farmers: 1 }, jati: { jat: 1 } },
        risk: { chance: 0.3, text: "Unions call the hike a distraction and block highways anyway.", effects: { unrest: 2 } } },
      { label: "Ask the unions for time", desc: "No cost today; a lot of anger tomorrow.", cost: {},
        effects: { groups: { farmers: -3 }, jati: { jat: -3 } } }
    ] },

  { id: "kanwar_yatra", title: "Kanwar Yatra Arrangements", icon: "🔱", phase: "govern", who: "ruling", region: "west", weight: 3, severity: "major",
    text: "Over three crore kanwariyas are expected on the Haridwar–Meerut–Ghaziabad routes. Police want highways closed for two weeks; traders and commuters are unhappy.",
    choices: [
      { label: "Full honours, flower showers", desc: "Devotees feel welcomed; traffic and trade suffer.", cost: { exchequer: 0.3 },
        effects: { jati: { brahmin: 1, thakur: 1, other_obc: 1, jat: 1 }, groups: { traders: -1 }, economy: -1 } },
      { label: "Tight policing, normal traffic", desc: "Business as usual — with a risk of road-rage flashpoints.", cost: { capital: 3 },
        effects: { lawOrder: 2, groups: { middle: 1 } },
        risk: { chance: 0.25, text: "A road-rage clash involving yatris goes viral.", effects: { lawOrder: -2, approval: -1 } } },
      { label: "Close highways, divert traffic", desc: "Safest for the yatra; costliest for everyone else.", cost: {},
        effects: { lawOrder: 1, groups: { traders: -2, middle: -1 }, economy: -1 } }
    ] },

  { id: "magh_mela_planning", title: "Magh Mela Crowd Planning", icon: "🛕", phase: "govern", who: "ruling", region: "purva", weight: 3, severity: "major",
    text: "Crores of pilgrims are expected at the Sangam in Prayagraj on the main snan days. The mela administration wants ₹2,000 crore more for pontoon bridges, crowd sensors and sanitation.",
    choices: [
      { label: "Sanction everything", desc: "A showcase mela; a big bill.", cost: { exchequer: 2 },
        effects: { jati: { brahmin: 1, vaishya: 1 }, groups: { traders: 2 }, approval: 1, economy: 1 } },
      { label: "Cut VIP protocol, safety first", desc: "Fewer VIP ghats, more crowd control — VIPs sulk.", cost: { exchequer: 1, capital: 4 },
        effects: { lawOrder: 2, approval: 1 } },
      { label: "Half the budget", desc: "Saves money — and gambles on crowd control.", cost: { exchequer: 1 },
        effects: { groups: { traders: 1 } },
        risk: { chance: 0.3, text: "A crush at a ghat injures dozens; planning is blamed.", effects: { approval: -4, lawOrder: -3 } } }
    ] },

  { id: "infant_deaths_hospital", title: "Infant Deaths at Medical College", icon: "🏥", phase: "govern", who: "ruling", region: "purva", weight: 2, severity: "crisis",
    text: "Dozens of infants have died over five days at a medical college hospital in Gorakhpur. Families allege oxygen supply was disrupted over unpaid vendor bills; the hospital blames encephalitis.",
    choices: [
      { label: "Sack principal, judicial probe", desc: "Accountability now — the probe may climb higher.", cost: { capital: 5 },
        effects: { approval: 1, groups: { homemakers: 1 } },
        risk: { chance: 0.35, text: "The probe finds vendor dues were flagged to Lucknow months ago.", effects: { approval: -4 } } },
      { label: "Emergency hospital upgrade", desc: "New PICU beds, oxygen plant, paid vendors — expensive and real.", cost: { exchequer: 1.2 },
        effects: { regions: { purva: 2 }, approval: 2, groups: { homemakers: 2 } } },
      { label: "Defend doctors, blame disease", desc: "Doctors' bodies back you; grieving families do not.", cost: {},
        effects: { approval: -4, groups: { homemakers: -2, middle: -1, govtemp: 1 } } }
    ] },

  { id: "dengue_outbreak", title: "Dengue Outbreak in Cities", icon: "🦟", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Dengue cases have crossed 20,000, with Lucknow, Kanpur and Prayagraj worst hit. Platelet shortages and overcharging by private hospitals are making headlines.",
    choices: [
      { label: "Cap private hospital rates", desc: "Relief for patients; hospitals push back.", cost: { capital: 5 },
        effects: { groups: { middle: 2, labour: 1, traders: -1 }, approval: 1 },
        risk: { chance: 0.25, text: "Private hospitals quietly turn away dengue patients.", effects: { approval: -2 } } },
      { label: "Mass fogging and free tests", desc: "Visible action at a moderate cost.", cost: { exchequer: 0.4 },
        effects: { approval: 1, groups: { labour: 1 } } },
      { label: "Blame the civic bodies", desc: "Saves money; nobody believes it.", cost: {},
        effects: { approval: -2, groups: { middle: -1 } } }
    ] },

  { id: "investor_summit", title: "Global Investor Summit", icon: "🏭", phase: "govern", who: "ruling", region: "awadh", weight: 3, severity: "minor",
    text: "Officials want a three-day investor summit in Lucknow promising ₹10 lakh crore in MoUs. Critics point out that most past MoUs never turned into factories.",
    choices: [
      { label: "Go big — ₹500 crore event", desc: "Headlines and handshakes; the follow-through is the hard part.", cost: { exchequer: 0.5 },
        effects: { economy: 2, groups: { traders: 2, middle: 1 } },
        risk: { chance: 0.35, text: "An audit shows 70% of past MoUs stalled; the summit is mocked.", effects: { approval: -2, economy: -1 } } },
      { label: "Focus on MSME clusters", desc: "Smaller numbers, real units in small towns.", cost: { exchequer: 0.2, capital: 3 },
        effects: { economy: 1, groups: { traders: 2, labour: 1 } } },
      { label: "Skip it, fix land banks", desc: "Unglamorous groundwork; no photo-ops.", cost: { capital: 4 },
        effects: { economy: 1, approval: -1 } }
    ] },

  { id: "expressway_cave_in", title: "Expressway Caves In", icon: "🛣️", phase: "govern", who: "ruling", region: "bund", weight: 3, severity: "major",
    text: "A stretch of the new Bundelkhand expressway caved in after the first rains, days before its grand inauguration. Engineers want two months for repairs; your team wants the ribbon cut this month.",
    choices: [
      { label: "Inaugurate on schedule", desc: "Keeps the narrative — until it rains again.", cost: {},
        effects: { regions: { bund: 2 }, approval: 1 },
        risk: { chance: 0.4, text: "Another stretch caves in on camera.", effects: { approval: -4, regions: { bund: -2 } } } },
      { label: "Fix first, inaugurate later", desc: "Responsible, and the opposition calls it a delay.", cost: { capital: 2 },
        effects: { approval: -1, regions: { bund: 1 }, economy: 1 } },
      { label: "Blacklist contractor, probe", desc: "Strong signal on quality — the contractor has friends.", cost: { capital: 5 },
        effects: { groups: { middle: 2 }, economy: -1 },
        risk: { chance: 0.3, text: "The contractor turns out to be a generous party donor.", effects: { groups: { middle: -2 }, stability: -1 } } }
    ] },

  { id: "site_survey_order", title: "Court Orders Religious Site Survey", icon: "⚖️", phase: "govern", who: "ruling", weight: 2, severity: "crisis",
    text: "A district court in {district} has ordered a survey of a centuries-old place of worship on a petition claiming an older structure beneath it. Tension is rising, and both communities are watching how the administration handles it.",
    choices: [
      { label: "Survey under heavy security", desc: "Follows the order to the letter; one spark could ignite trouble.", cost: { capital: 4 },
        effects: { lawOrder: 1, jati: { brahmin: 1, thakur: 1, pasmanda: -2, ashraf: -2 } },
        risk: { chance: 0.3, text: "Clashes break out near the site; curfew is imposed.", effects: { lawOrder: -4, unrest: 4, approval: -2 } } },
      { label: "Seek a stay from High Court", desc: "Cools tempers; petitioners accuse you of obstruction.", cost: { capital: 6 },
        effects: { jati: { pasmanda: 2, ashraf: 2, brahmin: -2, thakur: -1 }, unrest: -1 } },
      { label: "Peace committee first", desc: "Elders of both communities meet the DM before any survey.", cost: { capital: 3 },
        effects: { unrest: -2, lawOrder: 1 },
        risk: { chance: 0.25, text: "Talks break down and both sides accuse the government of bias.", effects: { unrest: 2, approval: -1 } } },
      { label: "Internet shutdown, Section 163", desc: "Stops rumours; shuts down business and studies.", cost: {},
        effects: { unrest: -2, groups: { traders: -2, youth: -2 }, economy: -1 } }
    ] },

  { id: "procession_route_dispute", title: "Procession Route Dispute", icon: "🚩", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Organisers of a festival procession in {district} insist on a new route through a narrow lane of the crowded old city. Police fear trouble, and community leaders on both sides have called the DM.",
    choices: [
      { label: "Allow new route with force", desc: "Organisers are pleased; the lane is a tinderbox.", cost: { capital: 3 },
        effects: { jati: { brahmin: 1, thakur: 1, pasmanda: -1 }, lawOrder: -1 },
        risk: { chance: 0.35, text: "Stone-pelting erupts and dozens are injured.", effects: { unrest: 5, lawOrder: -3, approval: -2 } } },
      { label: "Stick to the traditional route", desc: "Precedent keeps the peace; organisers call it appeasement.", cost: {},
        effects: { lawOrder: 1, unrest: -1, jati: { brahmin: -1, thakur: -1 } },
        risk: { chance: 0.2, text: "Organisers stage a sit-in and the row goes national.", effects: { unrest: 2 } } },
      { label: "Peace committee, joint welcome", desc: "Both communities welcome the procession together — if it works.", cost: { capital: 5 },
        effects: { unrest: -2, lawOrder: 1, all: 1 } }
    ] },

  { id: "encounter_questioned", title: "Encounter Under Question", icon: "🔫", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Police say a wanted criminal was killed in an exchange of fire in {district}. His family and two eyewitnesses say he had already surrendered. Human rights groups demand a probe.",
    choices: [
      { label: "Praise the police team", desc: "A tough-on-crime message; the facts may not cooperate.", cost: {},
        effects: { lawOrder: 2, groups: { traders: 1, middle: 1, youth: -1 } },
        risk: { chance: 0.3, text: "An NHRC notice and a CCTV clip contradict the police story.", effects: { approval: -3, lawOrder: -1 } } },
      { label: "Independent magisterial probe", desc: "Credible process; the police feel second-guessed.", cost: { capital: 4 },
        effects: { approval: 1, lawOrder: -1 } },
      { label: "Say nothing", desc: "Let it blow over — or let others define it.", cost: {},
        effects: { approval: -1 } }
    ] },

  { id: "highway_blockade_farmers", title: "Farmers Block the Expressway", icon: "🚜", phase: "govern", who: "ruling", region: "west", weight: 3, severity: "major",
    text: "Farmer unions have blocked the Delhi–Meerut expressway over power tariffs and MSP. Tailbacks stretch 20 km and industry bodies in Ghaziabad are fuming.",
    choices: [
      { label: "Talks and a tariff freeze", desc: "Ends the blockade; costs the discoms.", cost: { exchequer: 0.8 },
        effects: { groups: { farmers: 3 }, jati: { jat: 2 }, economy: -1 } },
      { label: "Clear the road by force", desc: "Industry relieved; farmers enraged.", cost: { capital: 4 },
        effects: { groups: { farmers: -4, traders: 2 }, jati: { jat: -3 }, lawOrder: 1 },
        risk: { chance: 0.3, text: "Videos of police action spark protests in five districts.", effects: { unrest: 4, groups: { farmers: -2 } } } },
      { label: "Wait them out", desc: "No confrontation; no traffic either.", cost: {},
        effects: { economy: -2, groups: { traders: -2, middle: -1 } } }
    ] },

  { id: "governor_bills_pending", title: "Governor Sits on Your Bills", icon: "🏛️", phase: "govern", who: "ruling", weight: 2, severity: "major",
    text: "The Governor has kept three passed bills pending for four months and publicly questioned the state's finances. Your ministers want to move the Supreme Court.",
    choices: [
      { label: "Move the Supreme Court", desc: "Constitutional high ground; a cold war with Raj Bhavan.", cost: { capital: 6 },
        effects: { centre: -3, approval: 1 },
        risk: { chance: 0.3, text: "The court sets a long hearing date; bills stay stuck.", effects: { approval: -1 } } },
      { label: "Quiet talks at Raj Bhavan", desc: "Discreet diplomacy, possible amendments.", cost: { capital: 3 },
        effects: { centre: 1 } },
      { label: "Public campaign against him", desc: "Rouses supporters; burns bridges with Delhi.", cost: {},
        effects: { approval: 1, centre: -4, groups: { middle: -1 } } }
    ] },

  { id: "central_funds_held", title: "Central Funds Held Up", icon: "🏦", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "₹9,000 crore of central scheme funds for rural housing and jobs is stuck over utilisation certificates. Districts say work has stopped and labourers are unpaid.",
    choices: [
      { label: "Bridge with state funds", desc: "Work restarts; the state budget bleeds.", cost: { exchequer: 3 },
        effects: { groups: { labour: 2 }, approval: 1, economy: -1 } },
      { label: "Lobby Delhi quietly", desc: "Better relations, slower money.", cost: { capital: 6 },
        effects: { centre: 2 },
        risk: { chance: 0.3, text: "Delhi releases only a third of the money.", effects: { approval: -1, groups: { labour: -1 } } } },
      { label: "Go public: 'Centre is choking UP'", desc: "A rallying cry that ends goodwill in Delhi.", cost: {},
        effects: { centre: -4, approval: 1, groups: { labour: 1 } } }
    ] },

  { id: "discom_crisis", title: "Power Discoms Near Collapse", icon: "⚡", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "The state power corporation's accumulated losses have crossed ₹1 lakh crore. The regulator wants a 15% tariff hike; a central reform scheme wants two discoms privatised.",
    choices: [
      { label: "Hike tariffs by 15%", desc: "Fixes the books; every bill payer feels it.", cost: {},
        effects: { economy: 3, groups: { middle: -2, farmers: -2, labour: -1 }, approval: -2 } },
      { label: "Privatise two discoms", desc: "Delhi approves; power engineers do not.", cost: { capital: 8 },
        effects: { economy: 2, centre: 2, groups: { govtemp: -3, middle: 1 } },
        risk: { chance: 0.4, text: "Power engineers strike; blackouts hit Lucknow.", effects: { approval: -3, unrest: 2 } } },
      { label: "Bail out from the budget", desc: "Consumers spared; the hole just moves.", cost: { exchequer: 4 },
        effects: { groups: { farmers: 1, middle: 1 }, economy: -2 } }
    ] },

  { id: "revenue_shortfall", title: "Revenue Shortfall Warning", icon: "📊", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "The finance secretary warns that GST and stamp-duty collections are ₹12,000 crore below target. Salaries are safe, but flagship schemes may stall by the last quarter.",
    choices: [
      { label: "Cut scheme budgets", desc: "Balances the books; beneficiaries feel the pinch.", cost: {},
        effects: { economy: 2, groups: { labour: -2, homemakers: -1 }, approval: -1 } },
      { label: "Raise VAT on petrol and diesel", desc: "Quick money, broad irritation.", cost: {},
        effects: { economy: 2, groups: { middle: -2, traders: -2, farmers: -1 } } },
      { label: "Borrow more", desc: "Painless now; the ratings agencies are watching.", cost: { capital: 3 },
        effects: { economy: -2, approval: 1 },
        risk: { chance: 0.3, text: "A rating agency flags UP's debt and the Centre caps borrowing.", effects: { centre: -2, economy: -2 } } },
      { label: "Crack down on tax evasion", desc: "Fair and slow; traders complain of 'raid raj'.", cost: { capital: 5 },
        effects: { economy: 1, groups: { traders: -2 } } }
    ] },

  { id: "excise_policy", title: "New Excise Policy", icon: "🍾", phase: "govern", who: "ruling", weight: 2, severity: "minor",
    text: "The excise department proposes e-auctions of liquor shops and beer sales in malls, projecting ₹8,000 crore of extra revenue. Women's groups and some of your own MLAs are opposed.",
    choices: [
      { label: "Approve the policy", desc: "A revenue windfall; homemakers are unhappy.", cost: {},
        effects: { economy: 3, groups: { homemakers: -3, traders: 1 } } },
      { label: "Approve, ban near schools", desc: "Half the money, half the anger.", cost: { capital: 3 },
        effects: { economy: 1, groups: { homemakers: -1 } } },
      { label: "Reject it", desc: "A moral stand that leaves a revenue gap.", cost: {},
        effects: { groups: { homemakers: 2 }, economy: -2 } }
    ] },

  { id: "sand_mining_bund", title: "Illegal Sand Mining Exposed", icon: "⛏️", phase: "govern", who: "ruling", region: "bund", weight: 3, severity: "major",
    text: "Video shows overloaded trucks of illegally mined sand from the Ken and Betwa riverbeds rolling past police checkposts in {district}. The local journalist who filmed it says he has been threatened.",
    choices: [
      { label: "Raids and truck seizures", desc: "Strong action — it may hit people close to you.", cost: { capital: 5 },
        effects: { lawOrder: 2, groups: { middle: 1, labour: -1 } },
        risk: { chance: 0.35, text: "The raids expose a contractor close to a ruling MLA.", effects: { stability: -3 } } },
      { label: "Transparent mining auctions", desc: "Legal revenue and jobs, if the cartel doesn't win.", cost: { capital: 3 },
        effects: { economy: 2, groups: { labour: 1 } },
        risk: { chance: 0.25, text: "The same cartel wins the auctions through proxies.", effects: { approval: -1 } } },
      { label: "Protect the journalist only", desc: "Saves the immediate embarrassment; mining continues.", cost: {},
        effects: { groups: { middle: 1 }, lawOrder: -1, regions: { bund: -1 } } }
    ] },

  { id: "jewar_land_protest", title: "Airport Land Acquisition Protest", icon: "✈️", phase: "govern", who: "ruling", region: "west", weight: 3, severity: "major",
    text: "Farmers of 14 villages near the Noida International Airport at Jewar want four times the circle rate for the next phase of land acquisition. They have chased away survey teams.",
    choices: [
      { label: "Pay 4x the circle rate", desc: "Peaceful and expensive — and a precedent for every project.", cost: { exchequer: 2.5 },
        effects: { groups: { farmers: 3 }, regions: { west: 1 }, economy: -1 } },
      { label: "Invoke acquisition law", desc: "Project stays on time; villages turn hostile.", cost: { capital: 5 },
        effects: { economy: 2, groups: { farmers: -4 }, jati: { gujjar: -2, jat: -1 } },
        risk: { chance: 0.3, text: "Clashes with villagers make national news.", effects: { unrest: 3, approval: -2 } } },
      { label: "Land pooling plus jobs", desc: "A creative middle path that takes time and trust.", cost: { capital: 4, exchequer: 1 },
        effects: { groups: { farmers: 1, youth: 1 }, economy: 1 } }
    ] },

  { id: "honour_killing", title: "Honour Killing Shocks State", icon: "💔", phase: "govern", who: "ruling", weight: 2, severity: "major",
    text: "A young inter-caste couple who had married in court has been found dead in {district}; police suspect the woman's relatives. Activists are demanding a special law against honour crimes.",
    choices: [
      { label: "Special honour-crimes law", desc: "A landmark law; caste panchayats will resist it.", cost: { capital: 6 },
        effects: { groups: { youth: 2, middle: 2 }, approval: 1 },
        risk: { chance: 0.3, text: "Caste panchayats call the law an attack on tradition.", effects: { groups: { farmers: -2 } } } },
      { label: "Fast-track trial", desc: "Justice in this case; no wider change.", cost: { capital: 2 },
        effects: { lawOrder: 1, groups: { middle: 1 } } },
      { label: "Safe houses for couples", desc: "Practical protection; a modest budget line.", cost: { exchequer: 0.1 },
        effects: { groups: { youth: 2 }, approval: 1 } }
    ] },

  { id: "migrant_workers_return", title: "Migrant Workers Come Home", icon: "🧳", phase: "govern", who: "ruling", region: "purva", weight: 2, severity: "major",
    text: "A slowdown in the textile hubs of Gujarat and Maharashtra has sent over three lakh workers back to Purvanchal villages. MGNREGA work is running out in {district}.",
    choices: [
      { label: "State job guarantee top-up", desc: "Immediate work and wages; a big budget line.", cost: { exchequer: 1.5 },
        effects: { groups: { labour: 3 }, regions: { purva: 2 }, economy: -1 } },
      { label: "Skills plus loans scheme", desc: "Builds for the future; slow relief.", cost: { exchequer: 0.5, capital: 2 },
        effects: { groups: { labour: 1, youth: 1 }, economy: 1 } },
      { label: "Press the Centre for funds", desc: "No state money; strained ties with Delhi.", cost: { capital: 4 },
        effects: { centre: -1, groups: { labour: 1 } } }
    ] },

  { id: "nepal_border_smuggling", title: "Smuggling on the Nepal Border", icon: "🛂", phase: "govern", who: "ruling", region: "purva", weight: 2, severity: "minor",
    text: "Smuggling of subsidised fertiliser and counterfeit goods across the open Nepal border at Maharajganj has spiked. Tighter checks would slow the daily movement of locals with family on both sides.",
    choices: [
      { label: "Tighten checkposts", desc: "Security agencies happy; border towns are not.", cost: { capital: 3 },
        effects: { lawOrder: 2, centre: 1, groups: { traders: -2 }, regions: { purva: -1 } } },
      { label: "Joint patrols with Nepal", desc: "Smart cooperation; slow to show results.", cost: { capital: 5 },
        effects: { lawOrder: 1, centre: 1 } },
      { label: "Boost fertiliser supply", desc: "Kills the price gap; does nothing for policing.", cost: { exchequer: 0.4 },
        effects: { groups: { farmers: 2 }, lawOrder: -1 } }
    ] },

  { id: "ganga_tannery_waste", title: "Tannery Waste in the Ganga", icon: "🏞️", phase: "govern", who: "ruling", region: "awadh", weight: 2, severity: "major",
    text: "Tests show untreated tannery effluent pouring into the Ganga at Kanpur ahead of a court hearing. Shutting the tanneries would put 50,000 jobs at risk.",
    choices: [
      { label: "Shut tanneries till compliant", desc: "The river wins; workers and exporters lose.", cost: { capital: 4 },
        effects: { groups: { middle: 2, labour: -3, traders: -2 }, jati: { pasmanda: -1, jatav: -1 }, economy: -1 } },
      { label: "Fund a common effluent plant", desc: "Fixes the root cause at public cost.", cost: { exchequer: 1 },
        effects: { groups: { middle: 1, labour: 1 }, economy: -1 } },
      { label: "Seek time from the court", desc: "Jobs safe for now; the judges are not amused.", cost: {},
        effects: { groups: { middle: -2 }, approval: -1 },
        risk: { chance: 0.4, text: "The court issues a contempt notice to the chief secretary.", effects: { approval: -2 } } }
    ] },

  { id: "ncr_smog", title: "Toxic Smog Over Noida", icon: "😷", phase: "govern", who: "ruling", region: "west", weight: 2, severity: "minor",
    text: "AQI in Noida and Ghaziabad has crossed 450. The Supreme Court wants stubble burning, construction dust and diesel trucks curbed immediately.",
    choices: [
      { label: "Construction ban, stubble fines", desc: "Cleaner air; farmers and labourers pay the price.", cost: {},
        effects: { groups: { middle: 2, farmers: -2, labour: -2 }, economy: -1 } },
      { label: "Free bio-decomposer, no fines", desc: "Farmer-friendly and slow-acting.", cost: { exchequer: 0.3 },
        effects: { groups: { farmers: 1, middle: -1 } } },
      { label: "Blame Delhi and Punjab", desc: "Free and unconvincing.", cost: {},
        effects: { approval: -1, groups: { farmers: 1, middle: -1 } } }
    ] },

  { id: "cricket_stadium_plan", title: "International Cricket Stadium", icon: "🏏", phase: "govern", who: "ruling", region: "purva", weight: 2, severity: "minor",
    text: "A cricket board wants the state to fund an international stadium in Varanasi. Locals are thrilled; the finance department calls it a vanity project.",
    choices: [
      { label: "Fund it fully", desc: "A proud landmark; a costly one.", cost: { exchequer: 0.4 },
        effects: { groups: { youth: 2, traders: 1 }, regions: { purva: 1 }, economy: -1 } },
      { label: "Public-private partnership", desc: "Cheaper for the state, if the partner stays.", cost: { capital: 3 },
        effects: { groups: { youth: 1 }, economy: 1 },
        risk: { chance: 0.3, text: "The private partner exits and the project stalls.", effects: { approval: -1 } } },
      { label: "District sports hostels instead", desc: "Spreads the money around; no marquee.", cost: { exchequer: 0.2 },
        effects: { groups: { youth: 1 }, regions: { purva: -1 } } }
    ] },

  { id: "film_shoot_subsidy", title: "Film Shoot Subsidy Demand", icon: "🎬", phase: "govern", who: "ruling", weight: 2, severity: "minor",
    text: "A big production house will shoot three films in UP if the state raises its subsidy to ₹5 crore per film. One script is reportedly a glowing political biopic.",
    choices: [
      { label: "Approve the subsidy", desc: "Jobs and glamour — and possible propaganda charges.", cost: { exchequer: 0.1 },
        effects: { groups: { youth: 1, traders: 1 }, economy: 1 },
        risk: { chance: 0.35, text: "The biopic is panned as propaganda paid by taxpayers.", effects: { groups: { middle: -2 } } } },
      { label: "Approve, no political films", desc: "Clean, but the producer may balk.", cost: { capital: 2 },
        effects: { groups: { youth: 1 } } },
      { label: "Reject it", desc: "Prudent; the industry goes to another state.", cost: {},
        effects: { economy: -1, groups: { middle: 1 } } }
    ] },

  { id: "minister_viral_video", title: "Minister's Viral Video", icon: "📹", phase: "govern", who: "ruling", weight: 4, severity: "major",
    text: "A video shows one of your ministers threatening a district officer in {district} over a transfer. The opposition calls it 'goonda raj' and the IAS association is upset.",
    choices: [
      { label: "Drop him from the cabinet", desc: "Bureaucrats and voters approve; his faction does not.", cost: { capital: 6 },
        effects: { groups: { govtemp: 2, middle: 2 }, approval: 1, stability: -2 } },
      { label: "Public reprimand", desc: "A slap on the wrist that satisfies nobody fully.", cost: { capital: 2 },
        effects: { groups: { govtemp: 1 } } },
      { label: "Defend the minister", desc: "Keeps the faction loyal; the clip keeps playing.", cost: {},
        effects: { stability: 1, groups: { govtemp: -2, middle: -2 }, approval: -2 } }
    ] },

  { id: "bulldozer_demolition", title: "Bulldozer on Accused's House", icon: "🚜", phase: "govern", who: "ruling", weight: 3, severity: "major",
    text: "Officials want to demolish the allegedly illegal house of a man accused in a violent case in {district}. Courts have recently questioned demolitions done without due process.",
    choices: [
      { label: "Demolish it", desc: "A strong-state message — and a legal risk.", cost: {},
        effects: { lawOrder: 2, groups: { middle: 1, traders: 1, labour: -1 } },
        risk: { chance: 0.4, text: "The High Court censures the government and orders compensation.", effects: { approval: -3, lawOrder: -1 } } },
      { label: "Follow full due process", desc: "Legally clean; looks soft to hardliners.", cost: {},
        effects: { lawOrder: -1, groups: { middle: 1 } } },
      { label: "Seal it pending court", desc: "A middle path that takes some capital to sell.", cost: { capital: 2 },
        effects: { lawOrder: 1 } }
    ] },

  { id: "wolf_attacks_bahraich", title: "Wolf Attacks in Bahraich", icon: "🐺", phase: "govern", who: "ruling", region: "awadh", weight: 1, severity: "major",
    text: "A pack of wolves has attacked children in villages of Bahraich over two months. Villagers keep night vigils with lathis and the forest department has caught only some of the animals.",
    choices: [
      { label: "Massive forest operation", desc: "Drones, traps and shooters — visible and costly.", cost: { exchequer: 0.1, capital: 3 },
        effects: { regions: { awadh: 2 }, approval: 1 } },
      { label: "Doors, lights, compensation", desc: "Protects homes and families; slower to stop attacks.", cost: { exchequer: 0.2 },
        effects: { groups: { labour: 1, homemakers: 1 } } },
      { label: "Leave it to the forest dept", desc: "No fuss — and a sense of neglect.", cost: {},
        effects: { regions: { awadh: -2 }, approval: -1 } }
    ] },

  { id: "mass_wedding_fraud", title: "Mass Wedding Scheme Fraud", icon: "💍", phase: "govern", who: "ruling", weight: 2, severity: "minor",
    text: "An audit finds fake couples at a government mass-wedding event in {district}; some 'brides' were paid to sit in. The scheme is a flagship welfare programme.",
    choices: [
      { label: "FIRs and recovery", desc: "Shows you mean business; exposes your own officials.", cost: { capital: 3 },
        effects: { groups: { middle: 1 }, lawOrder: 1 } },
      { label: "Pause the scheme statewide", desc: "Stops the leak; genuine couples lose out.", cost: {},
        effects: { groups: { homemakers: -2, labour: -1 }, economy: 1 } },
      { label: "Quietly fix the process", desc: "No headlines — unless someone digs.", cost: { capital: 1 },
        effects: { groups: { homemakers: 1 } },
        risk: { chance: 0.35, text: "A channel's follow-up finds the same fraud in three more districts.", effects: { approval: -2 } } }
    ] },

  { id: "factory_strike_noida", title: "Factory Workers' Strike", icon: "🏭", phase: "govern", who: "ruling", region: "west", weight: 2, severity: "minor",
    text: "Workers at a big electronics plant in Gautam Buddha Nagar are on strike over 12-hour shifts. The company hints it may move its next unit to another state.",
    choices: [
      { label: "Enforce labour law", desc: "Workers win; investors grow wary.", cost: { capital: 3 },
        effects: { groups: { labour: 3, traders: -1 }, economy: -1 } },
      { label: "Back the company", desc: "Investors reassured; workers bitter.", cost: {},
        effects: { groups: { labour: -3, traders: 1 }, economy: 2 } },
      { label: "Mediate a settlement", desc: "Takes a minister's time and some capital.", cost: { capital: 5 },
        effects: { groups: { labour: 1 }, economy: 1 } }
    ] },

  { id: "ls2029_national_push", title: "Lok Sabha 2029 Looms", icon: "🇮🇳", phase: "govern", who: "any", weight: 2, severity: "major",
    text: "With the 2029 general election a year away, your front's national leadership wants UP parties to subordinate local fights to one national campaign — and to share Lok Sabha seats generously.",
    choices: [
      { label: "Go all-in nationally", desc: "Front unity; local issues get drowned out.", cost: {},
        effects: { stability: 2, groups: { middle: 1, farmers: -1 } } },
      { label: "Keep the focus on UP", desc: "Your own agenda; national partners feel slighted.", cost: {},
        effects: { groups: { farmers: 1, labour: 1 }, stability: -2 } },
      { label: "Bargain hard for LS seats", desc: "More seats for your people — and friction at the table.", cost: { capital: 6 },
        effects: { stability: -1, all: 1 } }
    ] },

  /* ======================= GOVERNANCE PHASE — OPPOSITION ======================= */

  { id: "opp_walkout_choice", title: "Walk Out or Fight in the House?", icon: "🚪", phase: "govern", who: "opposition", weight: 4, severity: "minor",
    text: "The {cm} government is pushing a bill your MLAs oppose. Walking out makes headlines; staying to debate puts your amendments on record.",
    choices: [
      { label: "Walk out in protest", desc: "Good television; nothing on the record.", cost: {},
        effects: { all: 1, groups: { middle: -1 } } },
      { label: "Debate and move amendments", desc: "Serious and substantive; few will watch.", cost: { capital: 3 },
        effects: { groups: { middle: 2 } } },
      { label: "Night sit-in in the well", desc: "A dramatic stand — if the marshals don't ruin it.", cost: { capital: 5 },
        effects: { all: 2 },
        risk: { chance: 0.35, text: "Marshals carry your MLAs out and the footage looks chaotic, not heroic.", effects: { groups: { middle: -2 }, all: -1 } } }
    ] },

  { id: "opp_mla_arrested", title: "Your MLA Arrested", icon: "🚔", phase: "govern", who: "opposition", weight: 3, severity: "major",
    text: "Police have arrested a senior {party} MLA from {district} in a 12-year-old land case. Workers call it vendetta; the government says the law is taking its course.",
    choices: [
      { label: "Statewide jail bharo", desc: "Cadre fired up; things could turn violent.", cost: { fund: 4, capital: 4 },
        effects: { all: 2 },
        risk: { chance: 0.3, text: "Protests turn violent in two towns and you are blamed.", effects: { all: -2, groups: { middle: -2 } } } },
      { label: "Legal fight only", desc: "Dignified; the base wanted a fight.", cost: { fund: 2 },
        effects: { groups: { middle: 1 }, all: -1 } },
      { label: "Distance the party", desc: "Clean optics; his supporters feel abandoned.", cost: {},
        effects: { groups: { middle: 2 }, all: -1, stability: -1 } }
    ] },

  { id: "opp_dharna_denied", title: "Dharna Permission Denied", icon: "✋", phase: "govern", who: "opposition", weight: 3, severity: "minor",
    text: "The administration in Lucknow has denied {party} permission for a dharna at Eco Garden on unemployment and paper leaks, citing law and order.",
    choices: [
      { label: "Defy the ban", desc: "Youth energy and police lathis — a gamble.", cost: { capital: 3 },
        effects: { groups: { youth: 2 }, all: 1 },
        risk: { chance: 0.4, text: "A lathicharge injures workers; cases are filed against your leaders.", effects: { groups: { middle: -1 }, all: 1, stability: -1 } } },
      { label: "Move court for permission", desc: "Proper, slow, and forgettable.", cost: { fund: 1 },
        effects: { groups: { middle: 1 } } },
      { label: "Shift to an online campaign", desc: "Reaches phones, not streets.", cost: { fund: 2 },
        effects: { groups: { youth: 1 }, all: -1 } }
    ] },

  { id: "opp_mlas_courted", title: "Your MLAs Being Courted", icon: "🧲", phase: "govern", who: "opposition", weight: 3, severity: "major",
    text: "Three {party} MLAs from {district} have been spotted at the ruling party's office. Rumour says they may cross over before the Rajya Sabha vote.",
    choices: [
      { label: "Give them party posts", desc: "Keeps them home; others will ask too.", cost: { capital: 8 },
        effects: { stability: 2 } },
      { label: "Expel them pre-emptively", desc: "Shows spine; your strength in the House shrinks.", cost: {},
        effects: { stability: -2, groups: { middle: 1 }, all: 1 } },
      { label: "Resort politics", desc: "Fly all MLAs to a resort until the vote.", cost: { fund: 5 },
        effects: { stability: 2, groups: { middle: -1 } } }
    ] },

  { id: "opp_worker_shop_demolished", title: "Worker's Shop Bulldozed", icon: "🏚️", phase: "govern", who: "opposition", weight: 3, severity: "minor",
    text: "Authorities in {district} have demolished the shop of a {party} block president, calling it an encroachment. Your workers say it was punishment for organising protests.",
    choices: [
      { label: "Lead a march to the site", desc: "Shows you stand by workers — check the papers first.", cost: { capital: 3 },
        effects: { all: 1, groups: { traders: 1 } },
        risk: { chance: 0.3, text: "Records show the shop really was on public land.", effects: { groups: { middle: -2 } } } },
      { label: "Fund rebuilding legally", desc: "Quiet loyalty; no headlines.", cost: { fund: 2 },
        effects: { groups: { traders: 1 }, stability: 1 } },
      { label: "Stay out of it", desc: "Avoids a fight; workers notice.", cost: {},
        effects: { all: -1, stability: -1 } }
    ] },

  { id: "opp_inauguration_invite", title: "Invite to Govt Inauguration", icon: "🎀", phase: "govern", who: "opposition", region: "awadh", weight: 2, severity: "minor",
    text: "The government has invited your MLA to inaugurate a hospital in {district} that was sanctioned when your party was in power. Going looks gracious; staying away looks petty.",
    choices: [
      { label: "Attend and claim credit", desc: "Gracious and pointed; ruling MLAs may heckle.", cost: {},
        effects: { groups: { middle: 1 }, regions: { awadh: 1 } },
        risk: { chance: 0.3, text: "Ruling MLAs heckle your MLA on stage.", effects: { groups: { middle: -1 } } } },
      { label: "Boycott, hold parallel event", desc: "Energises workers; voters see a squabble.", cost: { fund: 1 },
        effects: { all: 1, groups: { middle: -1 } } },
      { label: "Attend quietly", desc: "Civil, but the government gets all the credit.", cost: {},
        effects: { groups: { middle: 1 }, all: -1 } }
    ] },

  { id: "opp_shadow_budget", title: "Release a Shadow Budget?", icon: "📒", phase: "govern", who: "opposition", weight: 2, severity: "minor",
    text: "Policy advisers want {party} to publish a costed shadow budget to show it is ready to govern. It invites line-by-line scrutiny of every promise.",
    choices: [
      { label: "Full costed shadow budget", desc: "Credibility with the middle class; welfare groups see cuts.", cost: { capital: 4, fund: 1 },
        effects: { groups: { middle: 3, traders: 1, labour: -1 } } },
      { label: "A people's charter instead", desc: "Big promises, no arithmetic.", cost: { fund: 1 },
        effects: { groups: { labour: 1, farmers: 1, middle: -1 } } },
      { label: "Skip it", desc: "No scrutiny, no credit.", cost: {},
        effects: { groups: { middle: -1 } } }
    ] },

  { id: "opp_ls_seat_sharing", title: "Seat Sharing for 2029", icon: "🧮", phase: "govern", who: "opposition", weight: 2, severity: "major",
    text: "National allies want 20 of UP's 80 Lok Sabha seats for 2029, in exchange for backing {party} as the state's face against the {cm} government.",
    choices: [
      { label: "Concede 20 seats", desc: "A united front; your aspirants grumble.", cost: {},
        effects: { stability: 3, all: -1 } },
      { label: "Offer 12 seats", desc: "Hard bargaining that may sour talks.", cost: { capital: 5 },
        effects: { stability: -1, all: 1 } },
      { label: "Go solo in 2029", desc: "Full control; the vote may split.", cost: {},
        effects: { stability: -5, all: 1 },
        risk: { chance: 0.4, text: "Analysts predict a split vote handing seats to the ruling front.", effects: { all: -2 } } }
    ] },

  { id: "opp_padyatra", title: "A 1,500-km Padyatra?", icon: "🚶", phase: "govern", who: "opposition", weight: 2, severity: "minor",
    text: "{leader} proposes a 1,500-km padyatra from Ballia to Saharanpur over three months to rebuild the organisation from the booth up.",
    choices: [
      { label: "Full padyatra", desc: "Rebuilds the cadre; exhausting and expensive.", cost: { fund: 12, capital: 6 },
        effects: { all: 2, groups: { youth: 1, farmers: 1 } },
        risk: { chance: 0.25, text: "Crowds thin out in the West and the media calls it a flop.", effects: { all: -1 } } },
      { label: "Regional yatras", desc: "Cheaper, focused, less iconic.", cost: { fund: 5 },
        effects: { all: 1 } },
      { label: "Social media campaign", desc: "Cheap reach; no ground connection.", cost: { fund: 3 },
        effects: { groups: { youth: 1, farmers: -1 } } }
    ] },

  /* ======================= ANY PHASE — GOVERNMENT IN THE DOCK ======================= */

  { id: "paper_leak_police_exam", title: "Police Recruitment Paper Leaked", icon: "📝", phase: "any", who: "ruling", weight: 3, severity: "crisis",
    text: "Question papers of the police constable recruitment exam, taken by 48 lakh candidates, were circulating on Telegram the night before. Aspirants are on the streets of Prayagraj and Lucknow.",
    choices: [
      { label: "Cancel exam, SIT probe", desc: "Restores some faith; the SIT may find uncomfortable names.", cost: { capital: 6, exchequer: 0.3 },
        effects: { groups: { youth: 2 }, approval: 1, lawOrder: 1 },
        risk: { chance: 0.25, text: "The SIT trail leads to a minister's aide.", effects: { approval: -3, all: -1 } } },
      { label: "Re-exam in 6 months, free travel", desc: "Generous to aspirants; costly and logistically heavy.", cost: { exchequer: 0.8, capital: 3 },
        effects: { groups: { youth: 3 }, approval: 2, economy: -1 } },
      { label: "Life-term anti-leak law", desc: "A tough new law; the current exam still looks tainted.", cost: { capital: 8 },
        effects: { groups: { youth: 2, middle: 1 }, lawOrder: 1 } },
      { label: "Deny the leak", desc: "Saves the exam calendar — if the leak is not proven.", cost: {},
        effects: { groups: { youth: -4 }, approval: -2 },
        risk: { chance: 0.5, text: "The leaked paper matches; the High Court cancels the exam itself.", effects: { approval: -4, groups: { youth: -3 } } } }
    ] },

  { id: "hooch_tragedy", title: "Hooch Tragedy Kills Dozens", icon: "☠️", phase: "any", who: "ruling", weight: 2, severity: "crisis",
    text: "Spurious liquor has killed 31 people in villages of {district}. Survivors say it was sold openly from a shop with an excise licence.",
    choices: [
      { label: "Suspend officials, compensate", desc: "Swift accountability at modest cost.", cost: { exchequer: 0.1, capital: 3 },
        effects: { groups: { labour: 2 }, approval: 1, lawOrder: 1 } },
      { label: "Statewide crackdown", desc: "Hits the trade hard; revenue and supply chains wobble.", cost: { capital: 6 },
        effects: { lawOrder: 3, approval: 1, economy: -1 },
        risk: { chance: 0.3, text: "The illicit trade simply shifts to the border districts.", effects: { lawOrder: -2 } } },
      { label: "Announce prohibition", desc: "Women cheer; the treasury and traders wince.", cost: { capital: 8 },
        effects: { groups: { homemakers: 4, traders: -2 }, economy: -4 } },
      { label: "Blame the local panchayat", desc: "Free, and transparently evasive.", cost: {},
        effects: { approval: -3, groups: { labour: -2 } } }
    ] },

  { id: "custodial_death", title: "Death in Police Custody", icon: "🚨", phase: "any", who: "ruling", weight: 3, severity: "major",
    text: "A young man picked up for questioning in a theft case has died at a police station in {district}. His family says he was beaten; police say he fell ill. A crowd has gathered outside the thana.",
    choices: [
      { label: "Suspend SHO, murder FIR", desc: "Justice signal; police morale dips.", cost: { capital: 4 },
        effects: { groups: { youth: 2 }, approval: 1, lawOrder: -1 } },
      { label: "Magisterial inquiry", desc: "Due process, but the crowd wants action now.", cost: { capital: 2 },
        effects: { groups: { middle: 1 }, unrest: 1 } },
      { label: "₹25 lakh and a govt job", desc: "Calms the family; critics call it hush money.", cost: { exchequer: 0.05 },
        effects: { approval: 1, unrest: -1, groups: { middle: -1 } } },
      { label: "Back the police version", desc: "Police are grateful — until the post-mortem.", cost: {},
        effects: { lawOrder: 1, approval: -3, groups: { youth: -2 } },
        risk: { chance: 0.4, text: "The post-mortem shows injuries; outrage spreads.", effects: { approval: -4, unrest: 3 } } }
    ] },

  { id: "dalit_groom_stopped", title: "Dalit Groom's Baraat Stopped", icon: "🐎", phase: "any", who: "ruling", weight: 3, severity: "major",
    text: "A Dalit groom's baraat on horseback was stopped and attacked by a group of villagers in {district}. The video is viral and Dalit organisations have called a statewide protest.",
    choices: [
      { label: "Arrests under SC/ST Act", desc: "Firm and fair; some local leaders call it one-sided.", cost: { capital: 3 },
        effects: { jati: { jatav: 3, pasi: 1, valmiki: 1, other_sc: 2 }, lawOrder: 1 },
        risk: { chance: 0.25, text: "A village panchayat protests the arrests; tension lingers.", effects: { unrest: 2 } } },
      { label: "Police escort, re-do the baraat", desc: "A powerful image of protection; arrests may lag.", cost: { capital: 2 },
        effects: { jati: { jatav: 2, other_sc: 1 }, lawOrder: 1, unrest: -1 } },
      { label: "Downplay as a local dispute", desc: "Avoids friction in the village; Dalit voters notice.", cost: {},
        effects: { jati: { jatav: -4, pasi: -2, valmiki: -2, other_sc: -2 }, approval: -2 } }
    ] },

  { id: "women_safety_outrage", title: "Assault Case Sparks Outrage", icon: "🕯️", phase: "any", who: "ruling", weight: 3, severity: "crisis",
    text: "The assault and death of a young woman in {district}, and a three-day delay in registering the FIR, has triggered candle marches in Lucknow and fury online.",
    choices: [
      { label: "Suspend police, fast-track court", desc: "Accountability and speed; the force feels targeted.", cost: { capital: 4 },
        effects: { groups: { homemakers: 2, youth: 1 }, approval: 1, lawOrder: -1 } },
      { label: "Anti-harassment squads", desc: "Visible patrolling; risk of moral policing.", cost: { capital: 3 },
        effects: { lawOrder: 2, groups: { homemakers: 1, youth: -2 } },
        risk: { chance: 0.3, text: "Squads are filmed harassing couples in parks.", effects: { groups: { youth: -2, middle: -1 } } } },
      { label: "Pink booths and CCTV", desc: "Long-term infrastructure; slow to show results.", cost: { exchequer: 0.5 },
        effects: { groups: { homemakers: 2, middle: 1 } } },
      { label: "Call it an isolated case", desc: "Protects the government's record; enrages the protesters.", cost: {},
        effects: { groups: { homemakers: -4, youth: -2 }, approval: -3 } }
    ] },

  { id: "satsang_stampede", title: "Stampede at a Satsang", icon: "⚠️", phase: "any", who: "ruling", weight: 1, severity: "crisis",
    text: "A stampede at a self-styled godman's satsang in {district} has killed over a hundred people, mostly women. Organisers had permission for 80,000; nearly 2.5 lakh came.",
    choices: [
      { label: "Arrest organisers, judicial probe", desc: "Justice for victims; his huge following may turn on you.", cost: { capital: 6 },
        effects: { lawOrder: 2, approval: 1 },
        risk: { chance: 0.3, text: "The godman's followers stage protests and boycott your leaders.", effects: { groups: { labour: -2, homemakers: -2 } } } },
      { label: "Compensation, spare the godman", desc: "Avoids a fight with his devotees; looks like protection.", cost: { exchequer: 0.2 },
        effects: { groups: { homemakers: 1 }, approval: -2, lawOrder: -1 } },
      { label: "Suspend district officials", desc: "Blame the permission process; officers resent it.", cost: { capital: 2 },
        effects: { approval: -1, groups: { govtemp: -2 } } },
      { label: "New mass-gathering law", desc: "Real reform; religious bodies say it restricts faith.", cost: { capital: 4 },
        effects: { lawOrder: 2, groups: { middle: 1 }, jati: { brahmin: -1 } } }
    ] },

  { id: "child_lifting_rumours", title: "Child-Lifting Rumours Spread", icon: "📲", phase: "any", who: "ruling", weight: 2, severity: "major",
    text: "WhatsApp rumours of child-lifting gangs are spreading in {district}. Two strangers have been beaten by crowds and police fear more mob violence.",
    choices: [
      { label: "Village meetings with police", desc: "Slow, personal and effective.", cost: { capital: 3 },
        effects: { lawOrder: 2, unrest: -1 } },
      { label: "Suspend mobile internet", desc: "Stops the rumours; stops everything else.", cost: {},
        effects: { unrest: -2, groups: { youth: -2, traders: -2 }, economy: -1 } },
      { label: "Arrest rumour-mongers", desc: "A deterrent — critics fear misuse against critics.", cost: { capital: 2 },
        effects: { lawOrder: 1, groups: { youth: -1 } },
        risk: { chance: 0.25, text: "A journalist is arrested for sharing a police alert.", effects: { groups: { middle: -2 } } } }
    ] },

  { id: "heatwave_power_cuts", title: "Heatwave and Power Cuts", icon: "🔥", phase: "any", who: "ruling", weight: 3, severity: "major",
    text: "Power demand has hit a record 30,000 MW in a 47°C heatwave. Rural feeders get 10 hours of supply instead of 18, and transformers are burning out in {district}.",
    choices: [
      { label: "Buy costly power on exchange", desc: "Lights on everywhere, at a premium.", cost: { exchequer: 1.5 },
        effects: { groups: { farmers: 2, labour: 1, middle: 1 }, approval: 2, economy: -1 } },
      { label: "Prioritise the cities", desc: "Industry and offices hum; villages sweat.", cost: {},
        effects: { groups: { middle: 2, traders: 1, farmers: -3 } } },
      { label: "Prioritise the villages", desc: "Tubewells run; city offices go dark at noon.", cost: {},
        effects: { groups: { farmers: 2, middle: -2, traders: -1 } } },
      { label: "Blame central coal supply", desc: "Deflects anger; annoys Delhi.", cost: { capital: 3 },
        effects: { centre: -2, approval: 1 } }
    ] },

  { id: "stray_cattle_crops", title: "Stray Cattle Ravage Crops", icon: "🐄", phase: "any", who: "ruling", weight: 4, severity: "major",
    text: "Farmers in {district} have locked hundreds of stray cattle inside a primary school to protest crop losses. Gaushalas are overflowing and their funds have run dry.",
    choices: [
      { label: "Fund more gaushalas", desc: "Popular and expensive; the problem persists.", cost: { exchequer: 0.6 },
        effects: { groups: { farmers: 2 }, approval: 1, economy: -1 } },
      { label: "₹1,500/month to adopt cattle", desc: "Spreads the burden; invites fake claims.", cost: { exchequer: 1 },
        effects: { groups: { farmers: 2, labour: 1 } },
        risk: { chance: 0.3, text: "An audit finds lakhs of fake beneficiaries.", effects: { approval: -2 } } },
      { label: "Ease cattle-trade rules", desc: "Real relief for farmers; a sensitive move for many devout voters.", cost: { capital: 8 },
        effects: { groups: { farmers: 3 }, jati: { brahmin: -2, thakur: -1 } } },
      { label: "Fencing subsidy only", desc: "Cheap and partial.", cost: { exchequer: 0.2 },
        effects: { groups: { farmers: 1 }, approval: -1 } }
    ] },

  /* ======================= ANY PHASE — PARTY LIFE ======================= */

  { id: "ed_raid_treasurer", title: "ED Raids Your Treasurer", icon: "🧾", phase: "any", who: "any", weight: 3, severity: "major",
    text: "The Enforcement Directorate has raided the homes of {party}'s state treasurer and two donors in a money-laundering case. {rival} leaders are gleefully tweeting photos.",
    choices: [
      { label: "Cry vendetta, hit the streets", desc: "Rallies the cadre — unless the ED has receipts.", cost: { fund: 3 },
        effects: { all: 1, groups: { middle: -2 } },
        risk: { chance: 0.3, text: "The ED leaks photos of seized cash stacks.", effects: { all: -3, groups: { middle: -2 } } } },
      { label: "Suspend him, cooperate", desc: "Clean optics; your money network panics.", cost: { capital: 5, fund: 4 },
        effects: { groups: { middle: 2 }, stability: -1 } },
      { label: "Lawyers up, stay quiet", desc: "Expensive silence while the story runs.", cost: { fund: 4 },
        effects: { groups: { middle: 1 }, all: -1 } }
    ] },

  { id: "cricketer_joins", title: "Former Cricketer Wants In", icon: "🏏", phase: "any", who: "any", weight: 2, severity: "minor",
    text: "A retired India cricketer from {district} wants to join {party}. He has no political experience but huge recognition among young voters.",
    choices: [
      { label: "Induct with fanfare", desc: "Instant buzz; old social media posts may resurface.", cost: { fund: 1 },
        effects: { groups: { youth: 2, middle: 1 } },
        risk: { chance: 0.3, text: "His old tweets on reservation resurface.", effects: { groups: { middle: -1 }, jati: { jatav: -1, yadav: -1 } } } },
      { label: "Make him youth wing chief", desc: "A big role for a newcomer; veterans fume.", cost: { capital: 4 },
        effects: { groups: { youth: 3 }, stability: -1 } },
      { label: "Decline politely", desc: "No risk, no buzz.", cost: {},
        effects: { groups: { youth: -1 } } }
    ] },

  { id: "leader_crude_remark", title: "Leader's Crude Remark Viral", icon: "🙊", phase: "any", who: "any", weight: 3, severity: "major",
    text: "A clip of {leader} making a crude joke about women at a private dinner has gone viral. Women's groups and {rival} are demanding action.",
    choices: [
      { label: "Make him apologise", desc: "Quick damage control; critics want more.", cost: { capital: 2 },
        effects: { groups: { homemakers: 1 } } },
      { label: "Suspend him for six months", desc: "Strong message; his faction is furious.", cost: { capital: 5 },
        effects: { groups: { homemakers: 3, middle: 1 }, stability: -2 } },
      { label: "Call the clip doctored", desc: "Protects him — if the clip really is doctored.", cost: {},
        effects: { groups: { homemakers: -3 } },
        risk: { chance: 0.4, text: "The full uncut video surfaces.", effects: { groups: { homemakers: -3, middle: -2 } } } }
    ] },

  { id: "faction_brawl", title: "Factions Brawl at Party Office", icon: "🥊", phase: "any", who: "any", weight: 4, severity: "minor",
    text: "Supporters of two {party} leaders in {district} came to blows at the party office over the district president post. The footage is on every channel.",
    choices: [
      { label: "Sack both, appoint a neutral", desc: "Discipline restored; both camps sulk.", cost: { capital: 5 },
        effects: { groups: { middle: 1 }, stability: -1 },
        risk: { chance: 0.3, text: "Both factions boycott the new president and the unit goes dormant.", effects: { all: -1 } } },
      { label: "Back the stronger faction", desc: "Quick resolution; the losers look for exits.", cost: {},
        effects: { stability: 1, groups: { middle: -1 } },
        risk: { chance: 0.3, text: "The losing faction leader joins {rival}.", effects: { stability: -2, all: -1 } } },
      { label: "Samjhauta meeting in Lucknow", desc: "Takes time and leadership attention.", cost: { capital: 3 },
        effects: { stability: 1 } }
    ] },

  { id: "it_cell_exposed", title: "IT Cell's Fake Posts Exposed", icon: "💻", phase: "any", who: "any", weight: 2, severity: "minor",
    text: "A fact-checking site has traced a wave of fake posts against {rival} to accounts run from {party}'s social media office.",
    choices: [
      { label: "Disband the unit", desc: "Credibility restored; your online firepower drops.", cost: { capital: 3 },
        effects: { groups: { middle: 2, youth: 1 }, momentum: -2 } },
      { label: "Deny and move on", desc: "Costs nothing upfront; the story lingers.", cost: {},
        effects: { groups: { middle: -2 } } },
      { label: "Expose rival's fakes too", desc: "Muddy the waters; nobody comes out clean.", cost: { fund: 2 },
        effects: { momentum: 1, groups: { middle: -1 } } }
    ] },

  { id: "caste_census_agitation", title: "Caste Census Agitation", icon: "📊", phase: "any", who: "any", weight: 3, severity: "major",
    text: "OBC organisations have announced a statewide agitation for a caste census and quotas in proportion to population. Upper-caste groups warn it will divide society.",
    choices: [
      { label: "Back the demand fully", desc: "A strong OBC signal; upper-caste voters recoil.", cost: {},
        effects: { jati: { yadav: 2, kurmi: 2, maurya: 2, other_obc: 2, nishad: 1, pal: 1, brahmin: -2, thakur: -2, vaishya: -1 } } },
      { label: "Back a socio-economic survey", desc: "A softer middle path; nobody fully satisfied.", cost: { capital: 4 },
        effects: { jati: { other_obc: 1, maurya: 1, brahmin: -1 } } },
      { label: "Oppose it", desc: "Reassures upper castes; OBC groups mobilise against you.", cost: {},
        effects: { jati: { brahmin: 2, thakur: 2, vaishya: 1, yadav: -2, kurmi: -2, maurya: -2, other_obc: -2 } } }
    ] },

  { id: "worker_offensive_post", title: "Worker's Offensive Post", icon: "⚡", phase: "any", who: "any", weight: 3, severity: "major",
    text: "A {party} district secretary in {district} has posted a remark insulting another community's revered figure. Police have registered an FIR and tension is simmering.",
    choices: [
      { label: "Expel him immediately", desc: "Defuses tension; a section of workers grumbles.", cost: { capital: 2 },
        effects: { groups: { middle: 1 }, unrest: -1, momentum: -1 } },
      { label: "Suspend pending inquiry", desc: "Measured — critics call it soft.", cost: { capital: 1 },
        effects: { groups: { middle: -1 } } },
      { label: "Defend his free speech", desc: "Hardliners cheer; the town gets tense.", cost: {},
        effects: { unrest: 2, groups: { middle: -2 }, all: -1 },
        risk: { chance: 0.3, text: "Protests spread to neighbouring districts.", effects: { unrest: 3, all: -1 } } }
    ] },

  { id: "campus_clash", title: "Campus Clash at University", icon: "🏫", phase: "any", who: "any", region: "purva", weight: 2, severity: "minor",
    text: "Student wings of {party} and {rival} clashed at a university in Prayagraj over union elections. A student is critically injured and the campus is shut.",
    choices: [
      { label: "Expel your students involved", desc: "Clean hands; your student wing feels betrayed.", cost: { capital: 3 },
        effects: { groups: { middle: 2, youth: -1 } } },
      { label: "Defend them, blame the rival", desc: "Loyal to your boys — if the video agrees.", cost: {},
        effects: { groups: { youth: 1, middle: -2 } },
        risk: { chance: 0.35, text: "CCTV shows your activists starting the fight.", effects: { groups: { middle: -2, youth: -1 } } } },
      { label: "Visit hospital, call for peace", desc: "Statesmanlike; costs leadership time.", cost: { capital: 2 },
        effects: { groups: { youth: 1, middle: 1 }, momentum: -1 } }
    ] },

  { id: "journalist_vs_mla", title: "Journalist Exposes Your MLA", icon: "📰", phase: "any", who: "any", weight: 3, severity: "minor",
    text: "A local journalist's report alleges a {party} MLA in {district} grabbed village pond land. The MLA's supporters have filed a police complaint against the journalist.",
    choices: [
      { label: "Withdraw complaint, probe MLA", desc: "Principled; the MLA and his faction bristle.", cost: { capital: 4 },
        effects: { groups: { middle: 2 }, stability: -1 } },
      { label: "Back the MLA", desc: "Loyalty to your own; press freedom groups protest.", cost: {},
        effects: { stability: 1, groups: { middle: -2, youth: -1 } },
        risk: { chance: 0.3, text: "Journalist bodies march and the story goes national.", effects: { groups: { middle: -2 }, all: -1 } } },
      { label: "Stay neutral", desc: "Nobody is happy.", cost: {},
        effects: { groups: { middle: -1 } } }
    ] },

  { id: "bund_farmer_distress", title: "Farm Distress in Bundelkhand", icon: "🌧️", phase: "any", who: "any", region: "bund", weight: 3, severity: "major",
    text: "Unseasonal hailstorms have destroyed the rabi crop across {district}. Several indebted farmers have died by suicide and families say crop insurance claims were rejected.",
    choices: [
      { label: "Party relief for families", desc: "Direct help; modest reach.", cost: { fund: 3 },
        effects: { regions: { bund: 2 }, groups: { farmers: 1 } } },
      { label: "March on insurance offices", desc: "Takes up the systemic issue; insurers and officials push back.", cost: { capital: 4 },
        effects: { groups: { farmers: 3 }, regions: { bund: 1 } } },
      { label: "Demand a farm loan waiver", desc: "Big promise, big cheers — and a fiscal question mark.", cost: {},
        effects: { groups: { farmers: 2, middle: -2 } } }
    ] },

  { id: "bypoll_called", title: "A By-election Is Called", icon: "🗳️", phase: "any", who: "any", weight: 3, severity: "minor",
    text: "The death of a sitting MLA in {district} has triggered a by-election. It is a small seat, but the result will be read as a referendum on {party}.",
    choices: [
      { label: "Go all-out", desc: "Ministers and stars campaign — a loss would echo loudly.", cost: { fund: 8, capital: 4 },
        effects: { momentum: 2, all: 1 },
        risk: { chance: 0.4, text: "You lose anyway, and the defeat is magnified.", effects: { all: -2, momentum: -2 } } },
      { label: "Field a sympathy candidate", desc: "A family member of a local stalwart — emotional and effective.", cost: { capital: 3 },
        effects: { all: 1, groups: { youth: -1 } } },
      { label: "Treat it as routine", desc: "Low stakes, low spend.", cost: { fund: 2 },
        effects: { momentum: -1 } }
    ] },

  { id: "ally_goes_silent", title: "Ally Leader Goes Silent", icon: "🤐", phase: "any", who: "any", weight: 3, severity: "major",
    text: "The chief of an allied party has skipped two joint meetings and praised {rival} in a TV interview. His aides hint he wants a bigger role.",
    choices: [
      { label: "Offer him a bigger role", desc: "Keeps the alliance; others will learn sulking pays.", cost: { capital: 8 },
        effects: { stability: 3 } },
      { label: "Public warning", desc: "Shows who is boss; he may walk.", cost: {},
        effects: { stability: -3, momentum: 1 },
        risk: { chance: 0.3, text: "He announces talks with {rival}.", effects: { stability: -3 } } },
      { label: "Court his deputy quietly", desc: "A backup plan that could blow up.", cost: { fund: 4 },
        effects: { stability: -1 },
        risk: { chance: 0.35, text: "He finds out and goes public with the 'conspiracy'.", effects: { stability: -4 } } }
    ] },

  { id: "rival_mla_switch", title: "Rival MLA Wants to Switch", icon: "🔄", phase: "any", who: "any", weight: 3, severity: "minor",
    text: "A {rival} MLA with a strong base in {district} quietly asks whether {party} would welcome him. He wants a ticket for himself and a post for his son.",
    choices: [
      { label: "Welcome him on his terms", desc: "A big catch; your local workers feel overlooked.", cost: { capital: 6 },
        effects: { all: 1, stability: -1 } },
      { label: "Welcome, no promises", desc: "Cheap — he may not bite.", cost: { capital: 2 },
        effects: { all: 1 },
        risk: { chance: 0.5, text: "He goes back to {rival} and leaks the talks.", effects: { all: -1 } } },
      { label: "No turncoats", desc: "Principled; a strong seat stays out of reach.", cost: {},
        effects: { groups: { middle: 1 }, momentum: -1 } }
    ] },

  { id: "donor_pond_favour", title: "Big Donor Wants a Favour", icon: "🏗️", phase: "any", who: "any", weight: 3, severity: "minor",
    text: "A real-estate group that funds {party} generously wants help to get a land-use change cleared in {district}. Villagers say the plot is a community pond.",
    choices: [
      { label: "Help the donor", desc: "Keeps the money flowing; villagers are angry.", cost: { capital: 4 },
        effects: { groups: { farmers: -2, traders: 1 } },
        risk: { chance: 0.35, text: "A headline screams 'Party sold a village pond'.", effects: { all: -2, groups: { middle: -2 } } } },
      { label: "Refuse the donor", desc: "Clean hands; the donations dry up.", cost: { fund: 6 },
        effects: { groups: { middle: 1, farmers: 1 } } },
      { label: "Insist on a public hearing", desc: "Fair process; both sides suspect you.", cost: { capital: 2, fund: 2 },
        effects: { groups: { middle: 1 } } }
    ] },

  { id: "coop_bank_scam", title: "Cooperative Bank Scam", icon: "🏦", phase: "any", who: "any", weight: 2, severity: "major",
    text: "Depositors of a district cooperative bank in {district} cannot withdraw money after a ₹300 crore fraud. The bank's chairman is a {party} leader.",
    choices: [
      { label: "Expel chairman, help depositors", desc: "Right thing; his network turns hostile.", cost: { capital: 5 },
        effects: { groups: { farmers: 2, middle: 1 }, stability: -1 } },
      { label: "Defend him until a probe", desc: "Loyalty over optics.", cost: {},
        effects: { groups: { farmers: -2, middle: -2 }, stability: 1 } },
      { label: "Legal aid for depositors", desc: "A helping hand without taking sides.", cost: { fund: 3 },
        effects: { groups: { farmers: 1 } } }
    ] },

  { id: "women_ticket_quota", title: "Demand: A Third of Tickets", icon: "👩", phase: "any", who: "any", weight: 2, severity: "minor",
    text: "Women leaders in {party} demand a third of all tickets for women. District units warn that winnability will suffer and male aspirants are restless.",
    choices: [
      { label: "33% tickets for women", desc: "A landmark; male aspirants may rebel.", cost: { capital: 8 },
        effects: { groups: { homemakers: 4, youth: 1 }, stability: -1 },
        risk: { chance: 0.3, text: "Male aspirants rebel in a dozen seats.", effects: { momentum: -2, all: -1 } } },
      { label: "20% tickets for women", desc: "A meaningful step with less churn.", cost: { capital: 4 },
        effects: { groups: { homemakers: 2 } } },
      { label: "Winnability first", desc: "No disruption; women voters notice.", cost: {},
        effects: { groups: { homemakers: -2 }, momentum: 1 } }
    ] },

  { id: "pasmanda_outreach_debate", title: "Pasmanda Outreach Debate", icon: "🧵", phase: "any", who: "any", weight: 2, severity: "minor",
    text: "A section of {party} wants dedicated outreach to Pasmanda Muslims — weavers, artisans and backward Muslim castes. Others fear alienating established community leaders.",
    choices: [
      { label: "Launch Pasmanda outreach", desc: "A social-justice frame; Ashraf leaders bristle.", cost: { capital: 4 },
        effects: { jati: { pasmanda: 3, ashraf: -2 } } },
      { label: "Broad minority outreach", desc: "Wins community leaders; some Hindu voters grumble.", cost: {},
        effects: { jati: { pasmanda: 1, ashraf: 2, brahmin: -1, thakur: -1 } } },
      { label: "Focus on OBC Hindus instead", desc: "Broadens the OBC base; minority voters feel ignored.", cost: {},
        effects: { jati: { maurya: 1, other_obc: 1, pasmanda: -2, ashraf: -1 } } }
    ] },

  { id: "ambedkar_statue_vandalised", title: "Ambedkar Statue Vandalised", icon: "🗿", phase: "any", who: "any", weight: 2, severity: "major",
    text: "A statue of Dr B.R. Ambedkar in {district} was found vandalised overnight by unknown miscreants. Dalit groups have blocked the highway demanding arrests.",
    choices: [
      { label: "Rush leaders, fund new statue", desc: "Respectful and visible.", cost: { fund: 1, capital: 2 },
        effects: { jati: { jatav: 2, pasi: 1, other_sc: 1 } } },
      { label: "Join the highway blockade", desc: "Solidarity on the street; commuters and traders fume.", cost: {},
        effects: { jati: { jatav: 3, valmiki: 1 }, groups: { traders: -2, middle: -1 } },
        risk: { chance: 0.3, text: "The blockade turns tense and cases are filed against your workers.", effects: { unrest: 2, groups: { middle: -1 } } } },
      { label: "Appeal for calm", desc: "Responsible; looks distant to angry protesters.", cost: {},
        effects: { jati: { jatav: -1 }, unrest: -1, groups: { middle: 1 } } }
    ] },

  { id: "founder_day_rally", title: "Mega Rally on Founder's Day", icon: "🎉", phase: "any", who: "any", region: "awadh", weight: 2, severity: "minor",
    text: "{party} plans a mega rally in Lucknow on its founder's anniversary. Organisers want ₹15 crore for buses, stage and screens across the city.",
    choices: [
      { label: "Go massive", desc: "A show of strength — drones will count the crowd.", cost: { fund: 15 },
        effects: { all: 2, momentum: 2 },
        risk: { chance: 0.25, text: "Drone shots show half-empty grounds.", effects: { momentum: -3, all: -1 } } },
      { label: "A modest rally", desc: "Respectable and affordable.", cost: { fund: 5 },
        effects: { all: 1 } },
      { label: "District-level events", desc: "Spreads energy thin but wide.", cost: { fund: 3, capital: 2 },
        effects: { all: 1, momentum: -1 } }
    ] },

  { id: "defamation_notice", title: "₹100 Crore Defamation Notice", icon: "⚖️", phase: "any", who: "any", weight: 2, severity: "minor",
    text: "{rival} has served {party} a ₹100 crore defamation notice over a spokesperson's corruption allegation on live TV.",
    choices: [
      { label: "Apologise and retract", desc: "Ends it; workers think you blinked.", cost: {},
        effects: { groups: { middle: 1 }, momentum: -2 } },
      { label: "Fight it in court", desc: "Years of hearings and legal fees.", cost: { fund: 3 },
        effects: { momentum: 1 } },
      { label: "Double down with evidence", desc: "A press conference with files — if they hold up.", cost: { capital: 4 },
        effects: { momentum: 2, groups: { middle: 1 } },
        risk: { chance: 0.4, text: "Your 'evidence' falls apart under scrutiny.", effects: { momentum: -3, groups: { middle: -3 } } } }
    ] },

  { id: "opp_whistleblower", title: "Whistleblower Brings Documents", icon: "📂", phase: "any", who: "opposition", weight: 2, severity: "major",
    text: "A mid-level officer offers {party} documents allegedly showing kickbacks in a state road contract under the {cm} government. They could be genuine — or a trap.",
    choices: [
      { label: "Release at a press conference", desc: "A bombshell — unless the papers are forged.", cost: {},
        effects: { all: 2, groups: { middle: 2 } },
        risk: { chance: 0.4, text: "The documents turn out to be forged; a defamation suit follows.", effects: { all: -3, groups: { middle: -3 } } } },
      { label: "Verify first, slow-burn", desc: "Safer, slower, costlier.", cost: { fund: 2, capital: 3 },
        effects: { groups: { middle: 1 }, all: 1 } },
      { label: "Leak via a journalist", desc: "Keeps your fingerprints off it — mostly.", cost: { fund: 1 },
        effects: { groups: { middle: 1 } },
        risk: { chance: 0.3, text: "The journalist reveals you as the source.", effects: { groups: { middle: -2 } } } }
    ] }

];

/* ============================================================================
   NEWS — ticker headline templates. Pick one at random per type.
   Placeholders per type are listed in the comments.
   ============================================================================ */
const NEWS = {
  /* {bill} */
  bill_introduced: [
    "{bill} tabled in Vidhan Sabha; Opposition cries foul",
    "Sadan mein naya bill: {bill} introduced amid desk-thumping",
    "Government moves {bill}; debate scheduled for next week",
    "{bill} introduced — Treasury benches confident, Opposition sharpening knives",
    "First reading of {bill} sparks heated exchanges in the House",
    "Cabinet clears {bill}, tabled within hours in Lucknow"
  ],
  bill_passed: [
    "{bill} passed by voice vote; Treasury benches celebrate",
    "Vidhan Sabha clears {bill} after marathon debate",
    "{bill} sails through the House — 'historic day', says government",
    "Bill paas! {bill} gets the Assembly's nod",
    "{bill} passed despite Opposition protests in the well",
    "Late-night sitting sees {bill} cleared by comfortable margin"
  ],
  bill_defeated: [
    "Setback for government: {bill} defeated on the floor",
    "Sadan mein jhatka! {bill} falls short of numbers",
    "{bill} voted down as allies abstain",
    "Cross-voting sinks {bill}; floor managers in damage control",
    "Opposition celebrates as {bill} is rejected",
    "{bill} defeated — questions over the government's majority"
  ],
  bill_walkout: [
    "Opposition stages walkout over {bill}",
    "Sadan mein hungama: walkout as {bill} is taken up",
    "{bill}: Opposition MLAs boycott debate, raise slogans outside",
    "Walkout drama in Vidhan Sabha as {bill} comes up for vote",
    "'Black bill!' — Opposition storms out over {bill}",
    "Empty Opposition benches as {bill} is debated"
  ],
  bill_select_committee: [
    "{bill} sent to select committee after uproar",
    "Government blinks: {bill} referred to select committee",
    "{bill} parked with select committee; report due next session",
    "Speaker refers {bill} to select committee amid protests",
    "Cooling-off period: {bill} goes to House panel",
    "Select committee to examine {bill} clause by clause"
  ],
  bill_struck_down: [
    "High Court strikes down {bill} as unconstitutional",
    "Adalat ka faisla: {bill} quashed by Allahabad High Court",
    "Legal setback — court sets aside {bill}",
    "{bill} fails judicial test; state mulls Supreme Court appeal",
    "Judges question drafting as {bill} is struck down",
    "Court verdict on {bill} hands Opposition a big talking point"
  ],
  bill_governor_returned: [
    "Raj Bhavan returns {bill} for reconsideration",
    "Governor sends back {bill} with 'serious concerns'",
    "Lucknow vs Raj Bhavan: {bill} returned unsigned",
    "{bill} returned by Governor; government says it will re-pass",
    "Governor seeks clarifications on {bill}, returns it to House",
    "Tussle deepens as Raj Bhavan sits on, then returns, {bill}"
  ],
  /* {leader} {from} {to} */
  defection: [
    "Dal-badal! {leader} quits {from}, joins {to}",
    "{leader} switches from {from} to {to} in big pre-poll jolt",
    "Setback for {from} as {leader} walks over to {to}",
    "{to} welcomes {leader} with garlands; {from} calls it betrayal",
    "Ghar wapsi or opportunism? {leader} leaves {from} for {to}",
    "{leader} joins {to}, says '{from} no longer listens to workers'",
    "Big catch for {to}: {leader} dumps {from}"
  ],
  poach_failed: [
    "{to}'s bid to woo {leader} away from {from} falls flat",
    "'I am with {from} till my last breath' — {leader} rebuffs {to}",
    "{leader} stays put; {to}'s poaching attempt backfires",
    "No dal-badal: {leader} turns down {to}'s offer",
    "{from} relieved as {leader} rejects overtures from {to}",
    "Talks collapse — {leader} snubs {to}"
  ],
  /* {a} {b} */
  alliance_formed: [
    "It's official: {a} and {b} announce alliance",
    "Gathbandhan! {a}, {b} join hands for UP",
    "{a}–{b} pact sealed at joint press conference in Lucknow",
    "New front in UP politics: {a} ties up with {b}",
    "Hand in hand: {a} and {b} share stage, promise 'badlav'",
    "{a} and {b} bury the hatchet, form alliance"
  ],
  alliance_broken: [
    "Gathbandhan toota: {a} and {b} part ways",
    "{a} snaps ties with {b} amid bitter seat row",
    "Alliance over — {a} accuses {b} of betrayal",
    "{b} walks out of alliance with {a}",
    "Rishta khatam: {a}–{b} pact collapses",
    "Split confirmed: {a} and {b} to go separate ways"
  ],
  /* {a} {b} {n} */
  seat_deal: [
    "Seat deal done: {a} gives {b} {n} seats",
    "{a}–{b} seat-sharing finalised; {b} to contest {n}",
    "After weeks of haggling, {b} settles for {n} seats from {a}",
    "{n} seats for {b} as {a} seals the deal",
    "Seat arithmetic: {a} cedes {n} constituencies to {b}",
    "Formula fixed — {b} gets {n}, {a} keeps the rest"
  ],
  /* {party} {leader} {district} */
  rally: [
    "Massive crowd at {party} rally in {district}; {leader} roars",
    "{leader} addresses packed rally in {district}",
    "Jan sailaab in {district} as {leader} hits the stage for {party}",
    "{party} shows strength in {district}; {leader} targets rivals",
    "{leader}'s {district} rally: big promises, bigger crowd",
    "Helicopter, horns and slogans — {party} rally lights up {district}",
    "{leader} in {district}: 'Hawa badal rahi hai'"
  ],
  /* {party} {n} */
  poll: [
    "Survey: {party} at {n}% vote share",
    "Opinion poll gives {party} {n}% — race tightening",
    "Latest tracker: {party} touches {n}%",
    "Poll of polls puts {party} at {n}% statewide",
    "Survey shock: {party} at {n}%, analysts revise forecasts",
    "{party} at {n}% in new survey; leaders react"
  ],
  /* {district} {party} */
  by_election: [
    "{party} wins {district} bypoll",
    "Upchunav result: {party} bags {district}",
    "{district} by-election goes to {party}",
    "{party} sweeps {district} bypoll; workers celebrate",
    "Bypoll verdict in {district}: advantage {party}",
    "{party} retains momentum with {district} by-election win"
  ],
  /* {cm} {deficit} */
  budget_presented: [
    "{cm} government presents budget; fiscal deficit at {deficit}%",
    "UP Budget: big-ticket schemes, deficit pegged at {deficit}%",
    "Budget day in Lucknow — deficit {deficit}%, Opposition calls it 'jumla'",
    "{cm} unveils budget; economists flag {deficit}% deficit",
    "Welfare and infra push in UP Budget; deficit {deficit}%",
    "Budget tabled: {deficit}% deficit, sops for farmers and youth"
  ],
  /* {party} {leader} */
  scandal: [
    "Scandal hits {party}: {leader} in the dock",
    "{leader} of {party} faces corruption allegations",
    "Leaked tape puts {party}'s {leader} on the back foot",
    "{party} in damage control as {leader} scandal widens",
    "Opposition demands {leader}'s head; {party} cries conspiracy",
    "Ghotala? Documents against {leader} rock {party}"
  ],
  /* {group} {district} */
  protest: [
    "{group} block roads in {district}",
    "Andolan in {district}: {group} on dharna",
    "{group} march to collectorate in {district}",
    "Police lathicharge as {group} protest in {district}",
    "{district} tense as {group} launch indefinite strike",
    "{group} gherao officials in {district}, demand action"
  ],
  /* {party} */
  council_rift: [
    "Rift in {party} cabinet out in the open",
    "Mantri vs mantri: {party} ministers clash in council meeting",
    "{party} ministers skip cabinet meet amid infighting",
    "Cracks in {party} council as senior minister sulks",
    "All is not well in {party}: ministers air grievances publicly",
    "{party} leadership scrambles to contain cabinet feud"
  ],
  /* {party} */
  no_confidence: [
    "No-confidence motion moved against {party} government",
    "Avishwas prastav! Opposition targets {party} government",
    "Floor test looms as {party} faces no-confidence vote",
    "{party} government stares at no-trust motion",
    "Numbers game begins: no-confidence motion against {party}",
    "Speaker admits no-confidence motion against {party} government"
  ],
  /* {cm} {party} */
  govt_formed: [
    "{cm} sworn in as Chief Minister; {party} forms government",
    "Naya sarkar: {cm} takes oath at grand ceremony in Lucknow",
    "{party} government under {cm} takes charge",
    "Shapath grahan! {cm} becomes UP's new Chief Minister",
    "{cm}-led {party} government sworn in; cabinet to follow",
    "Lucknow gets a new CM — {cm} of {party}"
  ],
  hung_assembly: [
    "Hung assembly! No party crosses the magic figure of 202",
    "Trishanku Vidhan Sabha: kingmakers in demand",
    "Fractured verdict in UP; resort politics begins",
    "No clear winner — Raj Bhavan under the spotlight",
    "Hung House: small parties hold the key to Lucknow",
    "Jod-tod season: UP verdict leaves everyone short of majority"
  ],
  /* {party} {rival} */
  opposition_attack: [
    "{party} slams {rival}: 'Sirf jumle, kaam zero'",
    "{party} accuses {rival} of betraying farmers and youth",
    "War of words: {party} hits out at {rival}",
    "{party} releases 'chargesheet' against {rival}",
    "'{rival} has failed UP' — {party} goes on offensive",
    "{party} targets {rival} over jobs, prices and policing"
  ],
  /* {leader} */
  salary_row: [
    "{leader} unhappy over allowance cut, say aides",
    "Salary row: {leader} demands more party funds for constituency",
    "{leader} publicly complains about 'neglect' by party",
    "Paisa aur pad: {leader} sulks over money matters",
    "{leader}'s pay grievance becomes talk of the party office",
    "Money row erupts as {leader} accuses party of stinginess"
  ],
  /* {leader} {party} */
  ticket_denied: [
    "Ticket denied! {leader} fumes as {party} drops him",
    "{party} drops {leader}; supporters protest outside office",
    "{leader} left out of {party} list, hints at next move",
    "Tears and anger as {leader} misses {party} ticket",
    "No ticket for {leader} — {party} bets on new face",
    "{leader} snubbed by {party}; rivals circle"
  ],
  /* {leader} {district} */
  rebel_contest: [
    "Baagi ban gaye! {leader} files as independent in {district}",
    "{leader} to contest as rebel from {district}",
    "Rebel trouble in {district}: {leader} refuses to withdraw",
    "{leader} defies party, enters fray in {district}",
    "Triangular fight in {district} as {leader} goes rebel",
    "{leader}'s rebellion could split votes in {district}"
  ]
};

/* ============================================================================
   LINES — what a party leader says to the player in the chat window.
   Placeholders: {name} (player's title, e.g. "Adhyaksh ji"), {party}, {other},
                 {amount}, {post}, {seat}.
   ============================================================================ */
const LINES = {
  greet_happy: [
    "Namaste {name}! Bahut accha lag raha hai. Workers are charged up.",
    "{name}, pranam! Everything is going well in my area.",
    "Arre {name}, aapka phone aaya, din ban gaya! What can I do for you?",
    "Jai ho {name}! The mood for {party} is excellent on the ground.",
    "{name}, aapke netritva mein maza aa raha hai. Order kijiye.",
    "Good to hear from you, {name}. My people are solidly with {party}.",
    "Pranam {name}! Lucknow ki hawa apne favour mein hai."
  ],
  greet_neutral: [
    "Namaste {name}. Kahiye, kya kaam hai?",
    "Ji {name}, I am listening.",
    "{name}, pranam. Busy day in the constituency, but go ahead.",
    "Haan {name}, boliye. What's on your mind?",
    "Namaskar {name}. Things are okay-okay on my side.",
    "{name}, you called? I'm here."
  ],
  greet_upset: [
    "Oh, {name}. Yaad aa gayi meri? It's been a while.",
    "{name}, I'll be honest — I'm not happy with how I'm being treated.",
    "Ji {name}. Kya chahiye ab? You only call when you need something.",
    "Namaste {name}. My workers keep asking why {party} ignores us.",
    "{name}, bura mat maaniye, but my patience is running thin.",
    "Haan {name}. Boliye. Though I wonder if anyone in {party} listens to me."
  ],
  thanks_raise: [
    "Dhanyavaad {name}! {amount} will help my workers a lot.",
    "{name}, aapne dil jeet liya. I won't forget this.",
    "Bahut shukriya {name}. Ab kaam double speed mein hoga.",
    "Thank you {name}! My constituency team will be thrilled.",
    "{name}, this shows {party} values its people. Aabhaar.",
    "Shukriya {name}. Loyalty is a two-way road, and you just proved it."
  ],
  ask_raise: [
    "{name}, running the area costs money. I need {amount} more.",
    "Petrol, posters, chai-pani — {name}, {amount} se kam mein nahi chalega.",
    "{name}, {other} is offering its people much more. Think about {amount}.",
    "My workers haven't been paid in weeks, {name}. Bas {amount} chahiye.",
    "{name}, respectfully — I've delivered. A raise of {amount} is fair.",
    "{name}, mehangai dekhiye. My budget needs {amount} more."
  ],
  warn_unhappy: [
    "{name}, I'm saying this as a well-wisher: I'm feeling sidelined.",
    "Log baatein kar rahe hain, {name}. My supporters feel ignored by {party}.",
    "{name}, if things go on like this, I can't promise my workers will stay motivated.",
    "Dekhiye {name}, I've given {party} my best years. Some respect please.",
    "{name}, I don't want to complain in public. But don't push me there.",
    "My people are asking, '{party} ne humein kya diya?' I need an answer, {name}."
  ],
  threat_leave: [
    "{name}, {other} has been calling me daily. Main kab tak mana karoon?",
    "If {party} can't value me, {name}, someone else will.",
    "{name}, this is my last warning. Either fix it or I walk.",
    "Darwaze khule hain, {name}. {other} is offering me {post}.",
    "{name}, I'm thinking seriously about my future. It may not be in {party}.",
    "Mera dhairya toot raha hai, {name}. Don't make me take a step I'll regret."
  ],
  task_accept: [
    "Ho jayega, {name}. Consider it done.",
    "Ji {name}, I'll start today itself.",
    "Aap chinta mat kijiye, {name}. My team is on it.",
    "Haan {name}, zaroor. I'll report back soon.",
    "{name}, aapka hukum sar aankhon par.",
    "Done, {name}. I'll mobilise my people right away."
  ],
  task_decline: [
    "{name}, maaf kijiye, but this isn't possible right now.",
    "Abhi nahi ho payega, {name}. My area needs me.",
    "{name}, I'm not the right person for this. Try someone else.",
    "Sorry {name}, I can't risk my base on this one.",
    "{name}, with respect — yeh kaam mujhse nahi hoga.",
    "Not this time, {name}. Give me something I can deliver."
  ],
  praise_reply: [
    "Aapki tareef se hausla badh gaya, {name}!",
    "Thank you {name}. I'll keep working even harder for {party}.",
    "{name}, coming from you, this means a lot.",
    "Shukriya {name}. Credit to my workers, really.",
    "{name}, aap ki nazar mein hoon, yahi kaafi hai.",
    "Dhanyavaad {name}! Next time even better results."
  ],
  scold_reply: [
    "Ji {name}, galti ho gayi. It won't happen again.",
    "{name}, I accept the criticism — but the ground reality is tough.",
    "Theek hai {name}. I'll fix it.",
    "{name}, I didn't expect this from you. But fine.",
    "Samajh gaya, {name}. Next time you'll have no complaint.",
    "{name}, scolding is easy. Give me resources and see the results."
  ],
  campaign_report_good: [
    "{name}, {seat} is looking strong! Crowds are huge.",
    "Hawa apne paksh mein hai, {name}. {seat} is ours.",
    "{name}, door-to-door is going brilliantly. {party} is surging.",
    "Rally mein bheed dekhiye, {name}! Even {other} supporters are coming.",
    "Good news, {name}: the caste equation in {seat} is falling into place.",
    "{name}, booth committees are ready. Bas polling ka intezaar hai."
  ],
  campaign_report_bad: [
    "{name}, {seat} is slipping. {other} is spending heavily.",
    "Halaat theek nahi hain, {name}. Workers are demoralised.",
    "{name}, we need more money and a star campaigner in {seat}, fast.",
    "The rebel is eating our votes in {seat}, {name}.",
    "{name}, sach bataun? Turnout among our voters looks weak.",
    "{other} has captured the narrative here, {name}. We must do something."
  ],
  poach_open: [
    "{name}, I'm listening. {other} doesn't respect me any more.",
    "Baat karne mein kya burai hai, {name}? Tell me what {party} offers.",
    "{name}, my supporters are restless. Persuade me.",
    "Ji {name}, I've heard {party} values hard workers. Let's talk.",
    "{name}, I won't say no today. Make me an offer.",
    "Darwaza band nahi hai, {name}. But it has to be worth it."
  ],
  poach_hesitant: [
    "{name}, mujhe sochne ka time chahiye. Switching is a big step.",
    "My people have been with {other} for years, {name}. It's not easy.",
    "{name}, I'm tempted — but the timing feels wrong.",
    "Kuch guarantees chahiye, {name}. Words are cheap in politics.",
    "{name}, what if {party} drops me after using me?",
    "Let me consult my supporters first, {name}."
  ],
  poach_refuse_ideology: [
    "{name}, {party} aur meri soch mein zameen-aasmaan ka farak hai.",
    "Sorry {name}. My voters would never forgive me for joining {party}.",
    "{name}, I can't abandon my principles for a post.",
    "Vichardhara bhi koi cheez hoti hai, {name}. My answer is no.",
    "{name}, I've fought {party}'s politics all my life. Not now.",
    "Main aisa nahi kar sakta, {name}. Our ideologies don't match."
  ],
  poach_refuse_loyal: [
    "{name}, {other} made me who I am. Namak-haraami nahi karunga.",
    "Sorry {name}, my loyalty is not for sale.",
    "{name}, I've been with {other} through thick and thin. I stay.",
    "Aapka offer accha hai, {name}, but my place is with {other}.",
    "{name}, my leader trusts me. I won't betray that.",
    "No, {name}. Kuch rishte paise se nahi tootte."
  ],
  poach_demand: [
    "{name}, I'll need the {seat} ticket — confirmed, in writing.",
    "My terms, {name}: {post} and {amount} for my workers.",
    "{name}, my son needs a ticket too. Family first, samjhe?",
    "Guarantee {post} after victory, {name}, and I'm yours.",
    "{name}, {amount} for the campaign and a free hand in {seat}.",
    "Seedhi baat, {name}: ticket, {post}, and respect in the party."
  ],
  poach_counter: [
    "{name}, {amount} is too little. Thoda aur badhaiye.",
    "{other} offered me {post}. Can {party} match that?",
    "{name}, the ticket isn't enough. I need {post} too.",
    "Close, {name}, but not there yet. Sweeten the deal.",
    "{name}, make it {amount} and we have a deal.",
    "Mol-bhaav nahi kar raha, {name}, but my worth is more than this."
  ],
  poach_accept: [
    "Deal pakki, {name}! I'll announce my joining tomorrow.",
    "{name}, from today I'm with {party}. Jai ho!",
    "Theek hai {name}. My supporters and I are coming over.",
    "{name}, I'm in. Let's teach {other} a lesson.",
    "Haath milaiye, {name}. {party} has a new soldier.",
    "Done, {name}. Arrange the press conference."
  ],
  poach_reject_offer: [
    "{name}, this offer is an insult. Main itna sasta nahi hoon.",
    "Sorry {name}, it's not worth leaving {other} for this.",
    "{name}, come back with something serious.",
    "Nahi {name}. My people expect more for me.",
    "{name}, I'll stay where I am. Thank you for the chai.",
    "This doesn't work for me, {name}. Phir kabhi."
  ],
  joins_party: [
    "Aaj se main {party} ka sipahi hoon, {name}!",
    "{name}, I'm proud to join {party}. Ab asli kaam shuru.",
    "Thank you for welcoming me, {name}. My workers are with you.",
    "{name}, I won't let you down. {seat} will be ours.",
    "Naya ghar, naya josh! Jai {party}, {name}!",
    "{name}, {other} lost a fighter today. {party} gained one."
  ],
  aspirant_pitch: [
    "{name}, {other} denied me the ticket after 20 years. I can win {seat} for {party}.",
    "Mera vote bank mere saath hai, {name}. Give me {seat} and watch.",
    "{name}, {other} chose money over merit. I bring loyal workers.",
    "I have three lakh votes of goodwill in {seat}, {name}. Kya aap interested hain?",
    "{name}, with your ticket I'll defeat {other} in {seat}. Guarantee.",
    "Bas ek mauka dijiye, {name}. {seat} is my karmabhoomi."
  ],
  ally_demand_seats: [
    "{name}, our base demands at least {amount} seats. Ispe compromise nahi.",
    "Without {seat}, our workers won't campaign for {party}, {name}.",
    "{name}, we brought you votes last time. Now give us our share.",
    "Gathbandhan dharm nibhaiye, {name}. We want more seats.",
    "{name}, {other} is offering us a better deal. Match it.",
    "Our caste base expects {amount} seats, {name}. Anything less looks like defeat."
  ],
  ally_accept: [
    "Theek hai {name}, the deal works for us. Gathbandhan zindabad!",
    "{name}, we accept. Let's fight together.",
    "Done, {name}. Our workers will go all out for {party}.",
    "Samjhauta pakka, {name}. Joint rally next week?",
    "{name}, fair deal. Hum saath hain.",
    "Accepted, {name}. Ab {other} ko haraana hai."
  ],
  ally_reject: [
    "{name}, this is not acceptable. Hum akele ladenge.",
    "Sorry {name}, our self-respect is not negotiable.",
    "{name}, {party} is treating us like a junior servant. No deal.",
    "Rishta barabari ka hota hai, {name}. This isn't that.",
    "{name}, we'll explore other options, including {other}.",
    "No, {name}. Come back when you are serious."
  ],
  council_agree: [
    "Ji {name}, I fully support this decision.",
    "{name}, yeh sahi faisla hai. My department will implement it.",
    "Agreed, {name}. Let's move fast on this.",
    "{name}, I'm with you. Voters will appreciate it.",
    "Haan {name}, poora samarthan.",
    "Good call, {name}. My region will welcome this."
  ],
  council_object: [
    "{name}, I must object. My voters will be hurt by this.",
    "Yeh theek nahi hai, {name}. Please reconsider.",
    "{name}, with respect, this will backfire in my region.",
    "I can't support this, {name}. Record my dissent.",
    "{name}, if this goes through, mujhe apne logon ko jawab dena padega.",
    "Objection, {name}. Let's discuss before deciding."
  ],
  ai_offer_to_player: [
    "{name}, {other} wants to talk alliance. Interested?",
    "Ek proposal hai, {name}: we back you in {seat}, you back us elsewhere.",
    "{name}, together we can stop the big parties. Let's discuss seats.",
    "{other} is ready to offer {amount} seats, {name}. Soch lijiye.",
    "{name}, our leader sends greetings and an offer: {post} for your nominee.",
    "Dushman ka dushman dost, {name}. Shall we join hands?"
  ]
};
