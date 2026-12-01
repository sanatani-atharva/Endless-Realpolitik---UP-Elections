/* ============================================================================
   DEMOGRAPHY — who lives where, what they do, and how they voted in 2022.
   Used by engine/electorate.js to build every constituency's voter cells.
   All numbers are game-calibrated approximations of public estimates
   (Census 2011, CSDS-Lokniti 2022 post-poll), not official figures.
   ============================================================================ */

/* District tilts: multiply a jati's regional density in that district.
   Only well-known pockets are listed; everything else stays at the regional average. */
const DISTRICT_TILT = {
  /* ---- Paschim ---- */
  "Saharanpur":        { pasmanda: 1.5, ashraf: 1.5, gujjar: 2.0, jatav: 1.2, jat: .5, yadav: .3 },
  "Shamli":            { pasmanda: 1.55, ashraf: 1.5, jat: 2.2, gujjar: 1.5, yadav: .3 },
  "Muzaffarnagar":     { pasmanda: 1.5, ashraf: 1.5, jat: 2.0, gujjar: 1.0, yadav: .3 },
  "Meerut":            { pasmanda: 1.25, ashraf: 1.25, jat: 1.4, gujjar: 1.3, valmiki: 1.2, vaishya: 1.4, yadav: .3 },
  "Baghpat":           { jat: 3.0, gujjar: .8, pasmanda: 1.0, yadav: .3 },
  "Ghaziabad":         { pasmanda: .9, ashraf: .9, vaishya: 2.0, others: 1.8, gujjar: 1.0, jat: .8, valmiki: 1.2, yadav: .4 },
  "Hapur":             { pasmanda: 1.2, ashraf: 1.2, jat: 1.2, yadav: .3 },
  "Gautam Buddha Nagar": { pasmanda: .5, ashraf: .5, gujjar: 2.5, vaishya: 2.0, others: 1.5, jat: .7, yadav: .5 },
  "Bulandshahr":       { pasmanda: .85, ashraf: .85, lodh: 1.6, jat: .9, gujjar: 1.0, yadav: .4 },
  "Aligarh":           { pasmanda: .75, ashraf: .9, lodh: 1.6, jat: 1.3, jatav: 1.2, vaishya: 1.2, yadav: .8 },
  "Hathras":           { pasmanda: .25, ashraf: .25, lodh: 1.4, jat: 1.0, jatav: 1.2, brahmin: 1.2, yadav: .6 },
  "Mathura":           { pasmanda: .3, ashraf: .3, jat: 2.0, brahmin: 1.3, vaishya: 1.4, thakur: 1.2, yadav: .6 },
  "Agra":              { pasmanda: .35, ashraf: .35, jatav: 1.5, vaishya: 1.5, thakur: 1.1, jat: .8, yadav: .8 },
  "Firozabad":         { pasmanda: .45, ashraf: .45, yadav: 2.6, jat: .2, lodh: 1.1 },
  "Etah":              { pasmanda: .4, ashraf: .4, yadav: 2.2, lodh: 2.0, maurya: 1.2, jat: .1 },
  "Kasganj":           { pasmanda: .5, ashraf: .5, yadav: 1.5, lodh: 2.2, jat: .1 },
  /* ---- Rohilkhand ---- */
  "Rampur":            { pasmanda: 1.55, ashraf: 1.55, others: 2.0, jat: .2, kurmi: .9 },
  "Moradabad":         { pasmanda: 1.45, ashraf: 1.45, jat: 1.0, maurya: 1.1 },
  "Bijnor":            { pasmanda: 1.3, ashraf: 1.3, jat: 4.0, jatav: 1.3, yadav: .5 },
  "Amroha":            { pasmanda: 1.2, ashraf: 1.2, jat: 2.0, gujjar: 1.2, yadav: .6 },
  "Sambhal":           { pasmanda: 1.05, ashraf: 1.05, yadav: 1.6, maurya: 1.2 },
  "Bareilly":          { pasmanda: 1.05, ashraf: 1.05, kurmi: 1.4, maurya: 1.1, vaishya: 1.4, jat: .2 },
  "Budaun":            { pasmanda: .65, ashraf: .65, yadav: 2.0, maurya: 1.5, jat: .1 },
  "Pilibhit":          { pasmanda: .7, ashraf: .7, others: 3.5, kurmi: 1.6, lodh: 1.3, jat: .1 },
  "Shahjahanpur":      { pasmanda: .55, ashraf: .55, others: 1.5, kurmi: 1.2, thakur: 1.2, jat: .1 },
  /* ---- Awadh & Central ---- */
  "Lucknow":           { pasmanda: 1.2, ashraf: 1.35, vaishya: 2.0, brahmin: 1.1, pasi: 1.1, yadav: .6, others: 1.4 },
  "Kanpur Nagar":      { pasmanda: .95, ashraf: 1.0, vaishya: 2.0, brahmin: 1.3, yadav: .8, others: 1.3 },
  "Kanpur Dehat":      { pasmanda: .4, ashraf: .4, kurmi: 1.3, lodh: 1.2, yadav: 1.0 },
  "Etawah":            { yadav: 2.6, pasmanda: .45, ashraf: .45, maurya: 1.3 },
  "Mainpuri":          { yadav: 2.7, pasmanda: .25, ashraf: .25, maurya: 1.5, thakur: 1.1 },
  "Kannauj":           { yadav: 2.0, pasmanda: .9, ashraf: .9, maurya: 1.4 },
  "Auraiya":           { yadav: 1.8, pasmanda: .4, ashraf: .4, maurya: 1.3 },
  "Farrukhabad":       { yadav: 1.3, lodh: 1.5, maurya: 1.4, pasmanda: .85, ashraf: .85 },
  "Unnao":             { pasi: 1.4, lodh: 1.3, brahmin: 1.15, pasmanda: .6, ashraf: .6, kurmi: 1.0 },
  "Raebareli":         { pasi: 1.5, thakur: 1.15, pasmanda: .6, ashraf: .6, brahmin: 1.1 },
  "Amethi":            { thakur: 1.3, brahmin: 1.2, pasi: 1.3, pasmanda: .9, ashraf: .9 },
  "Sultanpur":         { brahmin: 1.2, thakur: 1.2, pasi: 1.2, kurmi: 1.2, pasmanda: .9, ashraf: .9 },
  "Ayodhya":           { brahmin: 1.2, thakur: 1.15, kurmi: 1.1, pasmanda: .8, ashraf: .8, nishad: 1.2 },
  "Ambedkar Nagar":    { kurmi: 1.5, jatav: 1.3, pasmanda: .9, ashraf: .9 },
  "Barabanki":         { kurmi: 1.5, pasi: 1.4, pasmanda: 1.25, ashraf: 1.25, yadav: 1.1 },
  "Sitapur":           { kurmi: 1.4, pasi: 1.4, pasmanda: 1.0, ashraf: 1.0 },
  "Hardoi":            { pasi: 1.5, kurmi: 1.1, lodh: 1.2, maurya: 1.1, pasmanda: .7, ashraf: .7 },
  "Lakhimpur Kheri":   { kurmi: 1.6, others: 3.0, pasi: 1.1, pasmanda: 1.05, ashraf: 1.05 },
  "Bahraich":          { pasmanda: 1.6, ashraf: 1.6, kurmi: 1.3 },
  "Shrawasti":         { pasmanda: 1.6, ashraf: 1.6, kurmi: 1.4 },
  "Balrampur":         { pasmanda: 1.8, ashraf: 1.8, kurmi: 1.2 },
  "Gonda":             { brahmin: 1.2, thakur: 1.25, kurmi: 1.3, pasmanda: 1.05, ashraf: 1.05 },
  "Fatehpur":          { kurmi: 1.6, lodh: 1.3, nishad: 1.2, pasmanda: .75, ashraf: .75 },
  /* ---- Bundelkhand ---- */
  "Jhansi":            { jatav: 1.2, yadav: 1.2, pasmanda: 1.3, ashraf: 1.3, lodh: 1.0, vaishya: 1.2 },
  "Lalitpur":          { lodh: 1.3, jatav: 1.2, other_sc: 1.3, thakur: 1.2 },
  "Jalaun":            { yadav: 1.4, thakur: 1.1, pasmanda: 1.1, ashraf: 1.1 },
  "Hamirpur":          { lodh: 1.2, nishad: 1.4, kurmi: 1.2, yadav: 1.1 },
  "Mahoba":            { lodh: 1.3, kurmi: 1.1 },
  "Banda":             { kurmi: 1.3, brahmin: 1.15, nishad: 1.2, other_sc: 1.3, pasmanda: 1.1 },
  "Chitrakoot":        { kurmi: 1.3, brahmin: 1.2, other_sc: 1.5 },
  /* ---- Purvanchal ---- */
  "Prayagraj":         { kurmi: 1.3, maurya: 1.3, nishad: 1.4, pasi: 1.3, vaishya: 1.4, brahmin: 1.15, rajbhar: .6, pasmanda: 1.0, ashraf: 1.0 },
  "Kaushambi":         { pasi: 1.6, maurya: 1.4, kurmi: 1.3, nishad: 1.2, rajbhar: .4, pasmanda: 1.1, ashraf: 1.1, yadav: .8 },
  "Pratapgarh":        { kurmi: 1.6, thakur: 1.4, pasi: 1.5, maurya: 1.2, rajbhar: .6, pasmanda: 1.15, ashraf: 1.15, yadav: .9 },
  "Varanasi":          { kurmi: 1.2, vaishya: 1.5, brahmin: 1.2, nishad: 1.2, rajbhar: 1.3, yadav: 1.1, pasmanda: .9, ashraf: .9 },
  "Chandauli":         { yadav: 1.2, rajbhar: 1.2, kurmi: 1.2, other_sc: 1.4, nishad: 1.1, pasmanda: .8, ashraf: .8 },
  "Ghazipur":          { yadav: 1.6, rajbhar: 1.5, chauhan: 1.4, vaishya: 1.6, thakur: 1.1, maurya: 1.2, pasmanda: .85, ashraf: .85, jatav: 1.1 },
  "Ballia":            { yadav: 1.4, rajbhar: 1.6, chauhan: 1.3, thakur: 1.3, vaishya: 1.4, brahmin: 1.1, maurya: 1.2, other_sc: 1.2, pasmanda: .55, ashraf: .55 },
  "Mau":               { rajbhar: 1.6, chauhan: 1.6, yadav: 1.2, vaishya: 1.3, pasmanda: 1.6, ashraf: 1.5, jatav: 1.1 },
  "Azamgarh":          { yadav: 2.0, rajbhar: 1.4, chauhan: 1.2, jatav: 1.2, pasmanda: 1.2, ashraf: 1.2 },
  "Jaunpur":           { yadav: 1.5, thakur: 1.3, brahmin: 1.1, rajbhar: 1.1, jatav: 1.1, pasmanda: .85, ashraf: .85 },
  "Bhadohi":           { nishad: 1.3, kurmi: 1.1, rajbhar: 1.0, pasmanda: 1.0, ashraf: 1.0 },
  "Mirzapur":          { kurmi: 1.6, other_sc: 1.6, maurya: 1.1, nishad: 1.2, rajbhar: .9, pasmanda: .6, ashraf: .6 },
  "Sonbhadra":         { other_sc: 3.0, kurmi: 1.2, rajbhar: .9, pasmanda: .4, ashraf: .4 },
  "Gorakhpur":         { nishad: 1.6, brahmin: 1.3, thakur: 1.1, vaishya: 1.3, kurmi: 1.1, rajbhar: .7, pasmanda: .75, ashraf: .75 },
  "Deoria":            { brahmin: 1.4, maurya: 1.4, nishad: 1.2, chauhan: 1.1, vaishya: 1.2, other_sc: 1.2, pasmanda: .9, ashraf: .9 },
  "Kushinagar":        { maurya: 1.5, nishad: 1.2, kurmi: 1.3, other_sc: 1.3, rajbhar: .8, pasmanda: 1.3, ashraf: 1.3 },
  "Maharajganj":       { kurmi: 1.4, nishad: 1.3, rajbhar: .6, pasmanda: 1.3, ashraf: 1.3 },
  "Basti":             { brahmin: 1.3, kurmi: 1.3, nishad: 1.1, rajbhar: .6, pasmanda: 1.15, ashraf: 1.15 },
  "Sant Kabir Nagar":  { nishad: 1.5, kurmi: 1.4, brahmin: 1.2, rajbhar: .6, pasmanda: 1.8, ashraf: 1.8, yadav: 1.1 },
  "Siddharthnagar":    { kurmi: 1.3, brahmin: 1.1, rajbhar: .4, pasmanda: 2.1, ashraf: 2.0 }
};

/* Districts with big cities: raises urbanisation of every seat inside */
const METRO_DISTRICTS = { "Lucknow": .45, "Kanpur Nagar": .45, "Ghaziabad": .5, "Gautam Buddha Nagar": .55, "Agra": .3, "Varanasi": .3, "Prayagraj": .25, "Meerut": .3, "Bareilly": .2, "Moradabad": .2, "Aligarh": .2, "Gorakhpur": .2, "Jhansi": .2, "Mathura": .15, "Saharanpur": .15 };
const URBAN_NAME = /(Nagar|Cantt|Cantonment|City|Shahar|North|South|East|West|Central|Sahibabad|Noida|Dadri|Loni|Muradnagar|Modinagar)\b/;

/* Group composition: P(group | jati) multipliers on GROUPS[].share. Urbanisation tilts further. */
const JATI_GROUP_MULT = {
  brahmin:   { farmers: .8, labour: .3, homemakers: 1, youth: 1.1, middle: 1.8, traders: 1.0, govtemp: 2.2 },
  thakur:    { farmers: 1.4, labour: .4, homemakers: 1, youth: 1.1, middle: 1.2, traders: .8, govtemp: 1.4 },
  vaishya:   { farmers: .3, labour: .3, homemakers: 1, youth: 1, middle: 1.6, traders: 3.5, govtemp: 1.2 },
  yadav:     { farmers: 1.5, labour: .9, homemakers: 1, youth: 1, middle: .8, traders: .5, govtemp: 1.0 },
  kurmi:     { farmers: 1.7, labour: .7, homemakers: 1, youth: 1, middle: .8, traders: .5, govtemp: .9 },
  maurya:    { farmers: 1.5, labour: .9, homemakers: 1, youth: 1, middle: .7, traders: .6, govtemp: .8 },
  lodh:      { farmers: 1.5, labour: 1.0, homemakers: 1, youth: 1, middle: .6, traders: .4, govtemp: .6 },
  jat:       { farmers: 2.4, labour: .3, homemakers: 1, youth: 1, middle: .8, traders: .4, govtemp: 1.0 },
  gujjar:    { farmers: 2.0, labour: .6, homemakers: 1, youth: 1, middle: .8, traders: .5, govtemp: .8 },
  nishad:    { farmers: .7, labour: 1.8, homemakers: 1, youth: .9, middle: .4, traders: .6, govtemp: .4 },
  rajbhar:   { farmers: .8, labour: 1.7, homemakers: 1, youth: .9, middle: .4, traders: .4, govtemp: .4 },
  pal:       { farmers: 1.0, labour: 1.4, homemakers: 1, youth: 1, middle: .5, traders: .6, govtemp: .5 },
  prajapati: { farmers: .6, labour: 1.4, homemakers: 1, youth: 1, middle: .6, traders: 1.4, govtemp: .5 },
  chauhan:   { farmers: .6, labour: 1.8, homemakers: 1, youth: .9, middle: .4, traders: .4, govtemp: .4 },
  other_obc: { farmers: .7, labour: 1.1, homemakers: 1, youth: 1, middle: .8, traders: 2.0, govtemp: .7 },
  jatav:     { farmers: .5, labour: 1.9, homemakers: 1, youth: 1.1, middle: .7, traders: .4, govtemp: 1.0 },
  pasi:      { farmers: .6, labour: 1.9, homemakers: 1, youth: 1, middle: .5, traders: .3, govtemp: .7 },
  valmiki:   { farmers: .1, labour: 2.4, homemakers: 1, youth: 1, middle: .4, traders: .2, govtemp: 1.2 },
  other_sc:  { farmers: .5, labour: 2.1, homemakers: 1, youth: 1, middle: .4, traders: .4, govtemp: .6 },
  pasmanda:  { farmers: .5, labour: 1.6, homemakers: 1, youth: 1.1, middle: .6, traders: 1.6, govtemp: .3 },
  ashraf:    { farmers: .7, labour: .6, homemakers: 1, youth: 1, middle: 1.5, traders: 1.6, govtemp: .7 },
  others:    { farmers: 1.5, labour: .4, homemakers: 1, youth: 1, middle: 1.6, traders: 1.8, govtemp: .8 }
};

/* How the 2022 election actually split, community by community (vote %).
   The electorate model is calibrated so that the 2022 contest reproduces these
   numbers AND every seat's real 2022 winner/runner-up share. */
const VOTE_2022_BY_JATI = {
  brahmin:   { BJP: 82, SP: 7,  BSP: 4,  INC: 3, RLD: .5, SBSP: .5, NISHAD: .3, ADS: .7, ADK: .1, JDL: .4, AIMIM: 0,   ASP: .05, IND: 1.45 },
  thakur:    { BJP: 80, SP: 8,  BSP: 3,  INC: 2.5, RLD: .5, SBSP: .4, NISHAD: .3, ADS: .5, ADK: .1, JDL: .6, AIMIM: 0, ASP: .05, IND: 4.05 },
  vaishya:   { BJP: 80, SP: 10, BSP: 3,  INC: 3, RLD: .5, SBSP: .3, NISHAD: .2, ADS: .7, ADK: .1, JDL: .2, AIMIM: 0,   ASP: .05, IND: 1.95 },
  yadav:     { BJP: 12, SP: 81, BSP: 3,  INC: 1, RLD: .5, SBSP: .3, NISHAD: .2, ADS: .3, ADK: .2, JDL: .1, AIMIM: .1,  ASP: .1, IND: 1.2 },
  kurmi:     { BJP: 50, SP: 25, BSP: 6,  INC: 2, RLD: .5, SBSP: .3, NISHAD: .2, ADS: 12, ADK: 2.5, JDL: .1, AIMIM: 0,  ASP: .1, IND: 1.3 },
  maurya:    { BJP: 56, SP: 26, BSP: 8,  INC: 2, RLD: .5, SBSP: 1,  NISHAD: .5, ADS: 3, ADK: .5, JDL: .1, AIMIM: 0,   ASP: .2, IND: 2.2 },
  lodh:      { BJP: 68, SP: 18, BSP: 7,  INC: 2, RLD: 1,  SBSP: .2, NISHAD: .2, ADS: 1, ADK: .2, JDL: .1, AIMIM: 0,   ASP: .1, IND: 2.2 },
  jat:       { BJP: 52, SP: 8,  BSP: 4,  INC: 2, RLD: 31, SBSP: 0,  NISHAD: 0,  ADS: .2, ADK: 0, JDL: 0, AIMIM: 0,    ASP: .2, IND: 2.6 },
  gujjar:    { BJP: 58, SP: 20, BSP: 8,  INC: 3, RLD: 7,  SBSP: 0,  NISHAD: 0,  ADS: .2, ADK: 0, JDL: 0, AIMIM: 0,    ASP: .2, IND: 3.6 },
  nishad:    { BJP: 45, SP: 22, BSP: 7,  INC: 2, RLD: .2, SBSP: 1.5, NISHAD: 18, ADS: 1, ADK: .3, JDL: .1, AIMIM: 0,  ASP: .2, IND: 2.7 },
  rajbhar:   { BJP: 30, SP: 22, BSP: 6,  INC: 1, RLD: 0,  SBSP: 38, NISHAD: .5, ADS: .5, ADK: .1, JDL: .1, AIMIM: 0,  ASP: .1, IND: 1.7 },
  pal:       { BJP: 55, SP: 25, BSP: 10, INC: 2, RLD: .5, SBSP: 1.5, NISHAD: .5, ADS: 2, ADK: .5, JDL: .2, AIMIM: 0, ASP: .3, IND: 2.5 },
  prajapati: { BJP: 58, SP: 22, BSP: 10, INC: 3, RLD: .5, SBSP: 1,  NISHAD: .5, ADS: 1.5, ADK: .2, JDL: .1, AIMIM: 0, ASP: .2, IND: 3 },
  chauhan:   { BJP: 48, SP: 30, BSP: 10, INC: 2, RLD: 0,  SBSP: 5,  NISHAD: .5, ADS: .5, ADK: .1, JDL: .1, AIMIM: 0,  ASP: .1, IND: 3.7 },
  other_obc: { BJP: 60, SP: 23, BSP: 8,  INC: 3, RLD: .5, SBSP: 1,  NISHAD: .7, ADS: 1.3, ADK: .2, JDL: .2, AIMIM: 0, ASP: .2, IND: 1.9 },
  jatav:     { BJP: 20, SP: 9,  BSP: 65, INC: 2, RLD: .3, SBSP: .2, NISHAD: .2, ADS: .3, ADK: .1, JDL: .1, AIMIM: .1, ASP: 1.0, IND: 1.7 },
  pasi:      { BJP: 43, SP: 25, BSP: 23, INC: 3, RLD: .2, SBSP: .4, NISHAD: .4, ADS: .8, ADK: .2, JDL: .5, AIMIM: 0,  ASP: .5, IND: 3 },
  valmiki:   { BJP: 50, SP: 15, BSP: 25, INC: 4, RLD: .5, SBSP: .2, NISHAD: .2, ADS: .3, ADK: .1, JDL: .1, AIMIM: 0,  ASP: 1.5, IND: 3.1 },
  other_sc:  { BJP: 41, SP: 23, BSP: 27, INC: 3, RLD: .4, SBSP: .8, NISHAD: .8, ADS: .6, ADK: .2, JDL: .2, AIMIM: 0,  ASP: .6, IND: 2.4 },
  pasmanda:  { BJP: 9,  SP: 74, BSP: 7,  INC: 3.5, RLD: 1, SBSP: .3, NISHAD: 0, ADS: .1, ADK: .2, JDL: 0, AIMIM: 3,    ASP: .5, IND: 1.4 },
  ashraf:    { BJP: 6,  SP: 77, BSP: 5,  INC: 5, RLD: .8, SBSP: .1, NISHAD: 0,  ADS: .1, ADK: .2, JDL: 0, AIMIM: 3.5,  ASP: .3, IND: 2 },
  others:    { BJP: 55, SP: 22, BSP: 5,  INC: 10, RLD: 3, SBSP: 0,  NISHAD: 0,  ADS: .2, ADK: 0, JDL: 0, AIMIM: 0,    ASP: .3, IND: 4.5 }
};

/* Occupation-group lean (utility units) on top of caste. Small on purpose. */
const GROUP_LEAN = {
  farmers:    { RLD: .30, SP: .05, BSP: -.05, INC: .05 },
  labour:     { BSP: .15, SP: .05, BJP: -.05, ASP: .10 },
  homemakers: { BJP: .10, SP: -.05 },
  youth:      { SP: .10, ASP: .15, BJP: -.05, INC: .05, AIMIM: .05 },
  middle:     { BJP: .20, INC: .05, SP: -.10, BSP: -.15 },
  traders:    { BJP: .30, SP: -.10, BSP: -.15 },
  govtemp:    { SP: .15, INC: .05, BJP: -.05 }
};

/* Regional reach of small parties (utility units). Big parties are everywhere. */
const REGION_LEAN = {
  RLD:    { west: .6, rohil: .1, awadh: -1.5, bund: -1.5, purva: -1.8 },
  SBSP:   { west: -1.6, rohil: -1.6, awadh: -.5, bund: -1.4, purva: .6 },
  NISHAD: { west: -.8, rohil: -.8, awadh: 0, bund: 0, purva: .5 },
  ADS:    { west: -1.2, rohil: -.6, awadh: .2, bund: .1, purva: .4 },
  ADK:    { west: -1.2, rohil: -.6, awadh: .1, bund: -.3, purva: .4 },
  JDL:    { west: -1.6, rohil: -1.6, awadh: -.6, bund: -1.2, purva: .5 },
  AIMIM:  { west: .3, rohil: .4, awadh: -.2, bund: -1, purva: 0 },
  ASP:    { west: .5, rohil: .2, awadh: -.4, bund: -.4, purva: -.4 }
};

/* What changed between 2022 and the 2027 starting line (2024 Lok Sabha mood,
   five years of incumbency). Sentiment points, see engine/electorate.js. */
const START_DRIFT_2027 = {
  BJP: { all: -5, jati: { kurmi: -5, maurya: -5, pasi: -6, other_sc: -5, nishad: -3, jatav: 2 }, groups: { youth: -5, govtemp: -4, farmers: -2 } },
  SP:  { all: 3, jati: { kurmi: 6, maurya: 6, pasi: 7, other_sc: 6, jatav: 4, nishad: 4, pal: 3 }, groups: { youth: 4, govtemp: 3 } },
  BSP: { all: -3, jati: { jatav: -8, other_sc: -5, pasi: -5 } },
  INC: { all: 2, jati: { pasmanda: 6, ashraf: 6, jatav: 4, brahmin: 2 } },
  ASP: { jati: { jatav: 6, valmiki: 4 }, groups: { youth: 4 } },
  RLD: { jati: { jat: 2 } },
  SBSP: { jati: { rajbhar: -2 } }
};

/* The 2022 contest (who stood where) — used once to calibrate the model */
const FRONTS_2022 = { BJP: "NDA", ADS: "NDA", NISHAD: "NDA", SP: "SPA", RLD: "SPA", SBSP: "SPA", ADK: "SPA" };
