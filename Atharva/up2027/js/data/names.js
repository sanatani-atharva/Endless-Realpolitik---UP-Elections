/* ============================================================================
   NAMES — infer a real candidate's community from the name on the ballot,
   and generate new aspirants. Inference is a best guess (surnames are
   ambiguous in UP); reserved seats always get an SC candidate.
   ============================================================================ */
const SURNAME_JATI = {
  /* upper castes */
  sharma: "brahmin", shukla: "brahmin", mishra: "brahmin", misra: "brahmin", tripathi: "brahmin", pandey: "brahmin", pande: "brahmin", dubey: "brahmin", dwivedi: "brahmin",
  chaturvedi: "brahmin", upadhyay: "brahmin", upadhyaya: "brahmin", awasthi: "brahmin", tiwari: "brahmin", tewari: "brahmin", bajpai: "brahmin", vajpayee: "brahmin", pathak: "brahmin",
  shastri: "brahmin", joshi: "brahmin", trivedi: "brahmin", dixit: "brahmin", ojha: "brahmin", bhardwaj: "brahmin", agnihotri: "brahmin", tyagi: "brahmin", vashisth: "brahmin",
  gautam: "brahmin", chaubey: "brahmin", chaube: "brahmin", pathak_: "brahmin", mishr: "brahmin", katiyar_: "brahmin", dutt: "brahmin", pant: "brahmin", bhatt: "brahmin", goswami: "brahmin",
  thakur: "thakur", rana: "thakur", rathore: "thakur", bhadauria: "thakur", sengar: "thakur", tomar: "thakur", chandel: "thakur", parmar: "thakur", solanki: "thakur",
  raghuvanshi: "thakur", rajawat: "thakur", gaur: "thakur", bais: "thakur", bisen: "thakur", kushwah_: "thakur", sisodia: "thakur", rajput: "thakur", raja: "thakur", bhaiya: "thakur",
  agarwal: "vaishya", aggarwal: "vaishya", agrawal: "vaishya", gupta: "vaishya", jain: "vaishya", garg: "vaishya", mittal: "vaishya", bansal: "vaishya", goyal: "vaishya", goel: "vaishya",
  rastogi: "vaishya", seth: "vaishya", gumber: "vaishya", saxena: "vaishya", srivastava: "vaishya", mathur: "vaishya", nigam: "vaishya", sinha: "vaishya", bhatnagar: "vaishya",
  khare: "vaishya", asthana: "vaishya", rai: "vaishya", agrahari: "vaishya", kesarwani: "vaishya", varshney: "vaishya", mahana: "vaishya", khanna: "vaishya", kapoor: "others", arora: "others",
  /* OBC */
  yadav: "yadav", ahir: "yadav",
  patel: "kurmi", katiyar: "kurmi", sachan: "kurmi", gangwar: "kurmi", kurmi: "kurmi", niranjan: "kurmi", uttam: "kurmi", chaudhary_: "kurmi",
  maurya: "maurya", kushwaha: "maurya", shakya: "maurya", saini: "maurya", koeri: "maurya", mahto: "maurya", kushwah: "maurya",
  lodhi: "lodh", lodh: "lodh", rajput_lodhi: "lodh", kirar: "lodh", verma_: "lodh",
  baliyan: "jat", malik_: "jat", dhankar: "jat", nirwal: "jat", ahlawat: "jat", panwar: "jat", tikait: "jat", sangwan: "jat", rathi: "jat", dhaka: "jat", choudhary_jat: "jat", tewatia: "jat", balyan: "jat", chahal: "jat",
  gurjar: "gujjar", gujjar: "gujjar", bhati: "gujjar", nagar: "gujjar", kasana: "gujjar", tanwar: "gujjar", chaprana: "gujjar", bainsla: "gujjar", awana: "gujjar",
  nishad: "nishad", bind: "nishad", kashyap: "nishad", mallah: "nishad", sahani: "nishad", kewat: "nishad", kevat: "nishad", manjhi: "nishad", majhi: "nishad", turaiha: "nishad", dhuriya: "nishad", kahar: "nishad",
  rajbhar: "rajbhar", bhar: "rajbhar",
  pal: "pal", baghel: "pal", gadariya: "pal", dhangar: "pal",
  prajapati: "prajapati", vishwakarma: "prajapati", kumhar: "prajapati", lohar: "prajapati", sharma_vishwakarma: "prajapati",
  chauhan: "chauhan", nonia: "chauhan",
  jaiswal: "other_obc", sahu: "other_obc", chaurasia: "other_obc", teli: "other_obc", kalwar: "other_obc", rauniyar: "other_obc", barai: "other_obc", modanwal: "other_obc", soni: "other_obc", sonar: "other_obc", nai: "other_obc", savita: "other_obc", thakur_nai: "other_obc", kannaujia: "other_obc",
  /* SC */
  jatav: "jatav", ahirwar: "jatav", azad: "jatav", suman: "jatav", bauddh: "jatav", baudh: "jatav", arya: "jatav", kardam: "jatav", bharti: "jatav", diwakar: "jatav", nirmal: "jatav", chamar: "jatav", ambedkar: "jatav", kanaujiya: "jatav", jatava: "jatav",
  pasi: "pasi", rawat: "pasi", saroj: "pasi", baiswar: "pasi", prabhakar: "pasi", kori: "other_sc", dohre: "other_sc", dhobi: "other_sc", khatik: "other_sc", sonkar: "other_sc", kol: "other_sc", gond: "other_sc", kharwar: "other_sc", musahar: "other_sc", dhanuk: "other_sc", balmiki: "valmiki", valmiki: "valmiki", paswan: "other_sc", kanojia: "other_sc", dhusia: "other_sc", gour: "other_sc", gaur_st: "other_sc", ram: "jatav", raj: "jatav",
  /* Muslim */
  ansari: "pasmanda", qureshi: "pasmanda", saifi: "pasmanda", salmani: "pasmanda", idrisi: "pasmanda", mansoori: "pasmanda", rayeen: "pasmanda", raeen: "pasmanda", alvi: "pasmanda", abbasi: "pasmanda", malik: "pasmanda", sabri: "pasmanda", shah: "pasmanda", faqir: "pasmanda",
  khan: "ashraf", siddiqui: "ashraf", rizvi: "ashraf", naqvi: "ashraf", zaidi: "ashraf", sheikh: "ashraf", shaikh: "ashraf", mirza: "ashraf", hasan: "ashraf", hassan: "ashraf", hussain: "ashraf", husain: "ashraf", azmi: "ashraf", farooqui: "ashraf", usmani: "ashraf", ahmad: "ashraf", ahmed: "ashraf", ali: "ashraf", rahman: "ashraf", raza: "ashraf", akhtar: "ashraf", beg: "ashraf", warsi: "ashraf", chishti: "ashraf", jafri: "ashraf", haider: "ashraf", abbas: "ashraf", iqbal: "ashraf", masood: "ashraf", kazmi: "ashraf", nomani: "ashraf",
  /* others */
  sidhu: "others", gill: "others", sandhu: "others", virk: "others", bajwa: "others", masih: "others", sikh: "others"
};
const MUSLIM_FIRST = new Set(["mohammad", "mohammed", "mohd", "md", "mo", "imran", "shahid", "nahid", "iqbal", "asif", "rizwan", "irfan", "javed", "nadeem", "salim", "saleem", "anwar", "mukhtar", "shahnawaz", "sajid", "zubair", "abdullah", "sohail", "aftab", "parvez", "naseem", "rashid", "zafar", "arshad", "kamal", "masood", "yusuf", "wasim", "danish", "ashraf", "umar", "rafiq", "shoaib", "atif", "mehboob", "nasir", "akhlaq", "shakeel", "haji", "abdul", "abbas", "azam", "ateeq", "taslim", "tasleem", "nawab", "ziaur", "zia", "ataur", "amir", "aamir", "faheem", "fahim", "mehtab", "maulana", "kamaal", "nafees", "naseer", "shafiq", "shafique", "afzal", "inayat", "ismail", "jameel", "jamil", "khalid", "mansoor", "mehmood", "mahmood", "moin", "mujeeb", "mustafa", "nazir", "rais", "sharafat", "talib", "yasar", "yaseen", "zameer", "zahid", "shamim", "shabana", "nasreen", "rukhsana", "farah", "ayesha", "zeenat", "saira", "noor", "rubina", "asma", "sayeda", "sayyed", "syed", "ghulam", "intezar", "kaif", "aslam", "akbar", "hafiz", "hamid", "harun", "haroon", "hasin", "idris", "ilyas", "imtiaz", "jalees", "liyaqat", "maqsood", "mirajuddin", "nawazish", "qamar", "rafat", "riyaz", "sahab", "shahzil", "shariq", "sultan", "tariq", "uzma", "waseem", "wazir"]);
const FEMALE_FIRST = new Set(["sunita", "anita", "savitri", "meera", "rekha", "sarita", "poonam", "neelam", "usha", "kamla", "shakuntala", "kiran", "nirmala", "archana", "ranjana", "vandana", "pratibha", "sadhana", "jyoti", "rajkumari", "premwati", "sushma", "manju", "mamta", "seema", "geeta", "asha", "urmila", "vimla", "shashi", "pushpa", "sangeeta", "babita", "aarti", "shivani", "richa", "anju", "snehlata", "ragini", "vidya", "saroj", "munni", "ramrati", "aditi", "alka", "amita", "anjali", "anupama", "baby", "bimla", "chandrakanta", "dimple", "gulab", "indu", "kavita", "ketki", "krishna_f", "lakshmi", "lalita", "madhu", "mala", "mithlesh", "mona", "neeraj_f", "nisha", "pallavi", "pooja", "priyanka", "rachna", "rani", "reena", "renu", "rita", "ritu", "ruby", "sarojini", "shalini", "shweta", "sonam", "sudha", "suman_f", "swati", "tanuja", "uma", "upasana", "vijaylaxmi", "vineeta", "mayawati", "anupriya", "aradhana", "sarvesh_f", "shabana", "nasreen", "rukhsana", "farah", "ayesha", "zeenat", "saira", "noor", "rubina", "asma", "uzma", "sayeda", "manisha", "meenakshi", "nandita", "neha", "radha", "rajni", "shobha", "sudesh", "suneeta", "sunaina", "sweta", "vinita"]);
const NAME_FILLER = new Set(["dr", "dr.", "th", "th.", "pt", "pt.", "ch", "ch.", "er", "er.", "smt", "smt.", "shri", "haji", "kunwar", "babu", "km", "km.", "kumari", "singh", "kumar", "prasad", "lal", "devi", "chand", "chandra", "nath", "ram", "bahadur", "pratap", "narayan", "dev", "das", "mohan", "urf", "alias", "mohd", "md", "mohammad", "a", "s", "k", "r", "b", "d", "p", "m", "v", "j", "n"]);

/* Generators for new aspirants */
const GEN_SURNAMES = {
  brahmin: ["Sharma", "Shukla", "Mishra", "Tripathi", "Pandey", "Dubey", "Dwivedi", "Upadhyay", "Awasthi", "Tiwari", "Bajpai", "Pathak", "Dixit", "Ojha", "Chaubey"],
  thakur: ["Singh", "Rana", "Rathore", "Bhadauria", "Sengar", "Tomar", "Chandel", "Parmar", "Bisen", "Raghuvanshi"],
  vaishya: ["Agarwal", "Gupta", "Jain", "Garg", "Mittal", "Bansal", "Goyal", "Srivastava", "Saxena", "Rastogi", "Rai", "Varshney"],
  yadav: ["Yadav", "Yadav", "Yadav", "Singh Yadav"],
  kurmi: ["Patel", "Verma", "Katiyar", "Sachan", "Gangwar", "Niranjan", "Singh Patel"],
  maurya: ["Maurya", "Kushwaha", "Shakya", "Saini"],
  lodh: ["Lodhi", "Rajput", "Verma", "Kirar"],
  jat: ["Baliyan", "Malik", "Chaudhary", "Tomar", "Nirwal", "Ahlawat", "Rathi"],
  gujjar: ["Gurjar", "Bhati", "Nagar", "Kasana", "Tanwar", "Awana"],
  nishad: ["Nishad", "Bind", "Kashyap", "Sahani", "Kewat", "Manjhi"],
  rajbhar: ["Rajbhar"],
  pal: ["Pal", "Baghel", "Dhangar"],
  prajapati: ["Prajapati", "Vishwakarma"],
  chauhan: ["Chauhan"],
  other_obc: ["Jaiswal", "Sahu", "Chaurasia", "Kannaujia", "Soni", "Savita", "Modanwal"],
  jatav: ["Jatav", "Gautam", "Bharti", "Kardam", "Azad", "Suman", "Diwakar", "Ram", "Bauddh"],
  pasi: ["Pasi", "Rawat", "Saroj", "Baiswar"],
  valmiki: ["Valmiki", "Balmiki"],
  other_sc: ["Sonkar", "Kori", "Dhobi", "Khatik", "Gond", "Kharwar", "Dohre"],
  pasmanda: ["Ansari", "Qureshi", "Saifi", "Salmani", "Idrisi", "Mansoori", "Alvi", "Malik"],
  ashraf: ["Khan", "Siddiqui", "Rizvi", "Naqvi", "Zaidi", "Sheikh", "Hasan", "Azmi", "Farooqui", "Ahmad"],
  others: ["Singh Sidhu", "Gill", "Sandhu", "Arora", "Kapoor", "Masih"]
};
const GEN_FIRST_M = ["Ram", "Shyam", "Mohan", "Suresh", "Ramesh", "Rajesh", "Dinesh", "Mahesh", "Umesh", "Naresh", "Yogesh", "Brijesh", "Rakesh", "Mukesh", "Alok", "Anil", "Sunil", "Vinod", "Pramod", "Ashok", "Arun", "Vijay", "Ajay", "Sanjay", "Vikram", "Satish", "Shailendra", "Devendra", "Jitendra", "Ravindra", "Surendra", "Virendra", "Upendra", "Mahendra", "Rajendra", "Manoj", "Pankaj", "Neeraj", "Dharmendra", "Anand", "Ashish", "Abhishek", "Amit", "Rohit", "Nitin", "Prem", "Hari", "Shiv", "Krishna", "Gopal", "Raghvendra", "Harish", "Pawan", "Deepak", "Sandeep", "Kuldeep", "Kamlesh", "Durgesh", "Nagendra", "Sarvesh", "Awadhesh", "Dharmpal", "Phool", "Indrajeet", "Ankit", "Saurabh", "Gaurav", "Vivek", "Rahul", "Ravi"];
const GEN_FIRST_F = ["Sunita", "Anita", "Savitri", "Meera", "Rekha", "Sarita", "Poonam", "Neelam", "Usha", "Kiran", "Nirmala", "Archana", "Ranjana", "Vandana", "Pratibha", "Jyoti", "Sushma", "Manju", "Mamta", "Seema", "Geeta", "Asha", "Urmila", "Pushpa", "Sangeeta", "Babita", "Aarti", "Richa", "Ragini", "Pallavi", "Neha", "Priyanka", "Shalini"];
const GEN_FIRST_MUS_M = ["Mohammad", "Imran", "Shahid", "Iqbal", "Asif", "Rizwan", "Irfan", "Javed", "Nadeem", "Salim", "Anwar", "Sajid", "Zubair", "Aftab", "Parvez", "Rashid", "Zafar", "Arshad", "Kamal", "Yusuf", "Wasim", "Danish", "Umar", "Shoaib", "Nasir", "Shakeel", "Tariq", "Aslam"];
const GEN_FIRST_MUS_F = ["Shabana", "Nasreen", "Rukhsana", "Farah", "Ayesha", "Zeenat", "Saira", "Rubina", "Asma", "Uzma"];
const GEN_FIRST_SIKH = ["Gurpreet", "Harjeet", "Manjeet", "Sukhwinder", "Baljeet", "Paramjeet", "Jaspal"];

function inferJatiFromName(fullName, ac) {
  const raw = fullName.toLowerCase().replace(/[^a-z\s.]/g, " ").split(/\s+/).filter(Boolean);
  const toks = raw.map(t => t.replace(/\.$/, ""));
  const first = toks.find(t => !NAME_FILLER.has(t)) || toks[0] || "";
  const female = FEMALE_FIRST.has(first) || /\b(devi|kumari|begum|bano|khatoon)\b/.test(fullName.toLowerCase());
  const muslim = toks.some(t => MUSLIM_FIRST.has(t)) || /\b(begum|bano|khatoon|uddin|ullah|ur rahman)\b/i.test(fullName);
  let jati = null;
  for (let k = toks.length - 1; k >= 0 && !jati; k--) {
    let t = toks[k];
    if (SURNAME_JATI[t]) jati = SURNAME_JATI[t];
  }
  if (muslim) { if (!jati || (jati !== "pasmanda" && jati !== "ashraf")) jati = jati === "pasmanda" ? "pasmanda" : (hash01(fullName) < .55 ? "pasmanda" : "ashraf"); }
  else if (jati === "pasmanda" || jati === "ashraf") { jati = jati === "pasmanda" && toks.includes("malik") ? "jat" : null; }
  /* regional disambiguation */
  if (jati === "chauhan" && ac && ac.region !== "purva") jati = "thakur";
  if (jati === "jat" && ac && ac.region !== "west" && ac.region !== "rohil") jati = "kurmi";
  if (!jati && toks.includes("chaudhary") || !jati && toks.includes("choudhary")) jati = ac && (ac.region === "west") ? "jat" : "kurmi";
  if (!jati && toks.includes("verma")) jati = ac && ac.region === "bund" ? "lodh" : "kurmi";
  if (!jati && toks.includes("singh")) jati = "thakur";
  /* fall back on the constituency's own make-up */
  if (!jati && ac) {
    const r = hash01("j" + fullName);
    let acc = 0;
    for (let k = 0; k < JATI_IDS.length; k++) { acc += ac.comp[k]; if (r <= acc) { jati = JATI_IDS[k]; break; } }
  }
  jati = jati || "other_obc";
  /* reserved seats can only elect SC/ST members */
  if (ac && ac.res !== "GEN" && JATIS.find(x => x.id === jati).bloc !== "sc") {
    jati = ac.res === "ST" ? "other_sc" : (hash01("sc" + fullName) < .55 ? "jatav" : hash01("sc2" + fullName) < .5 ? "pasi" : "other_sc");
  }
  return { jati, female, muslim };
}

function nameKey(n) { /* for matching the same person across elections */
  return n.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter(t => t.length > 2 && !NAME_FILLER.has(t));
}
function sameName(a, b) {
  const A = nameKey(a), B = nameKey(b); if (!A.length || !B.length) return false;
  const last = A[A.length - 1] === B[B.length - 1];
  const shared = A.filter(t => B.includes(t)).length;
  return (shared >= 2) || (shared >= 1 && last && Math.min(A.length, B.length) <= 2);
}

function generateName(jati, female, rng) {
  const R = rng || RNG;
  if (jati === "pasmanda" || jati === "ashraf") return R.pick(female ? GEN_FIRST_MUS_F : GEN_FIRST_MUS_M) + " " + R.pick(GEN_SURNAMES[jati]);
  if (jati === "others" && R.chance(.6)) return R.pick(GEN_FIRST_SIKH) + " Singh " + R.pick(["Sidhu", "Gill", "Sandhu", "Virk"]);
  const first = R.pick(female ? GEN_FIRST_F : GEN_FIRST_M);
  const mid = !female && R.chance(.3) ? " " + R.pick(["Kumar", "Prasad", "Pratap", "Narayan", "Chandra"]) : "";
  return first + mid + " " + R.pick(GEN_SURNAMES[jati] || ["Kumar"]);
}
