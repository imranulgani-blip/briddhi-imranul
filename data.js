/* =================================================================
   BRIDDHI FINANCIAL TECHNOLOGIES — Investor Analytics Platform
   Dataset: Customer Onboarding (MOS sheet) + Fund Master + Pipeline
   Snapshot date: 2026-05-23
   Currency: BDT (Bangladeshi Taka)
   ================================================================= */

/* ------- AMC BRAND REGISTRY ---------------------------------------- */
/* Each AMC has a monogram-style logo (color + 1-3 char mark). Drop a
   real SVG/PNG file into /assets/logos/<key>.svg to override the
   monogram at runtime. */
const AMCS = {
  "ekush": {
    short:   "Ekush",
    full:    "Ekush Wealth Management Ltd.",
    tagline: "Asset management",
    monogram:"21",
    primary: "#E83A00",
    accent:  "#FFB23F",
    text:    "#FFFFFF",
    logoMark: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ek-mk" x1="0%" y1="100%" x2="40%" y2="0%"><stop offset="0%" stop-color="#E83A00"/><stop offset="50%" stop-color="#FF6B1A"/><stop offset="100%" stop-color="#FFB23F"/></linearGradient></defs><rect width="48" height="48" rx="7" fill="#FFFFFF"/><g fill="url(#ek-mk)"><polygon points="6,41 42,41 38,35 10,35"/><polygon points="11,34 37,34 33,28 15,28"/><polygon points="16,27 32,27 28,21 20,21"/><polygon points="21,20 27,20 24,14"/></g></svg>`,
    logoWordmark: `<svg viewBox="0 0 260 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ek-wm" x1="0%" y1="100%" x2="40%" y2="0%"><stop offset="0%" stop-color="#E83A00"/><stop offset="50%" stop-color="#FF6B1A"/><stop offset="100%" stop-color="#FFB23F"/></linearGradient></defs><rect width="260" height="80" rx="8" fill="#FFFFFF"/><g transform="translate(10,10)" fill="url(#ek-wm)"><polygon points="0,60 60,60 54,52 6,52"/><polygon points="7,51 53,51 47,42 13,42"/><polygon points="14,41 46,41 40,32 20,32"/><polygon points="21,31 39,31 33,22 27,22"/><polygon points="28,21 32,21 30,15"/></g><text x="88" y="42" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="32" fill="#0B0F1F" letter-spacing="-0.5">EKUSH</text><text x="90" y="62" font-family="'Noto Sans Bengali','SolaimanLipi','Kalpurush',serif" font-size="13" fill="#E83A00" font-weight="500">বর্ণময় আগামী</text></svg>`
  },
  "investit": {
    short:   "Investit",
    full:    "Investit Asset Management Ltd.",
    tagline: "Capital market + fixed income",
    monogram:"iN",
    primary: "#1B8E3B",
    accent:  "#4ADE80",
    text:    "#FFFFFF",
    logoMark: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="7" fill="#FFFFFF"/><g stroke="#1B8E3B" stroke-width="5" stroke-linecap="square" fill="none"><line x1="7" y1="40" x2="33" y2="40"/><line x1="9" y1="33" x2="35" y2="17"/><line x1="13" y1="26" x2="38" y2="10"/></g><path d="M 30,7 L 41,7 L 41,18 Z" fill="#1B8E3B"/></svg>`,
    logoWordmark: `<svg viewBox="0 0 260 80" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="80" rx="8" fill="#FFFFFF"/><g transform="translate(10,10)" stroke="#1B8E3B" stroke-width="6" stroke-linecap="square" fill="none"><line x1="0" y1="56" x2="40" y2="56"/><line x1="3" y1="46" x2="48" y2="22"/><line x1="9" y1="34" x2="52" y2="10"/></g><path d="M 50,18 L 66,18 L 66,2 Z" fill="#1B8E3B"/><text x="92" y="42" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="28" fill="#1B8E3B" letter-spacing="-0.5">Investit</text><text x="92" y="60" font-family="Inter,sans-serif" font-weight="500" font-size="10" letter-spacing="2.5" fill="#0B0F1F">ASSET MANAGEMENT</text></svg>`
  },
  "edge": {
    short:   "EDGE",
    full:    "EDGE Asset Management Ltd.",
    tagline: "Diversified mutual + Shariah funds",
    monogram:"E",
    primary: "#1A3848",
    accent:  "#E96B47",
    text:    "#FFFFFF",
    logoMark: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="7" fill="#FFFFFF"/><rect x="6" y="6" width="13" height="13" fill="#E96B47"/><text x="24" y="36" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="22" fill="#1A3848" text-anchor="middle" letter-spacing="-1.5">E</text></svg>`,
    logoWordmark: `<svg viewBox="0 0 260 80" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="80" rx="8" fill="#FFFFFF"/><rect x="22" y="12" width="20" height="20" fill="#E96B47"/><text x="130" y="50" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="38" fill="#1A3848" text-anchor="middle" letter-spacing="-1.5">EDGE</text><text x="130" y="66" font-family="Inter,sans-serif" font-weight="500" font-size="10" letter-spacing="3.5" fill="#1A3848" text-anchor="middle">ASSET MANAGEMENT</text></svg>`
  },
  "midland": {
    short:   "Midland",
    full:    "Midland Asset Management Ltd.",
    tagline: "Bank-anchored mutual funds",
    monogram:"M",
    primary: "#1E40AF",
    accent:  "#93C5FD",
    text:    "#FFFFFF"
  },
  "vipb": {
    short:   "VIPB",
    full:    "VIPB Asset Management Ltd.",
    tagline: "Long-horizon private wealth",
    monogram:"V",
    primary: "#6D28D9",
    accent:  "#C4B5FD",
    text:    "#FFFFFF"
  }
};
function getAMC(key) { return AMCS[(key || '').toLowerCase()] || null; }

/* ------- FUND MASTER ----------------------------------------------- */
const FUNDS = [
  { name: "Investit Growth Fund",              risk: "HIGH",   amc: "investit", strategy: "70% Capital Market / 30% DPS-FDR-Treasury" },
  { name: "Ekush Growth Fund",                 risk: "HIGH",   amc: "ekush",    strategy: "Equity-heavy growth" },
  { name: "EDGE AMC Growth Fund",              risk: "HIGH",   amc: "edge",     strategy: "Diversified equity growth" },
  { name: "Midland Bank Growth Fund",          risk: "HIGH",   amc: "midland",  strategy: "Bank-anchored growth" },
  { name: "VIPB Growth Fund",                  risk: "HIGH",   amc: "vipb",     strategy: "Long-horizon equity" },
  { name: "EDGE Al-Amin Shariah Consumer Fund",risk: "HIGH",   amc: "edge",     strategy: "Shariah-compliant consumer sector" },
  { name: "Ekush First Unit Fund",             risk: "MEDIUM", amc: "ekush",    strategy: "50% Capital Market / 50% Fixed Income" },
  { name: "Midland Bank Balanced Fund",        risk: "MEDIUM", amc: "midland",  strategy: "Balanced allocation" },
  { name: "EDGE Bangladesh Mutual Fund",       risk: "MEDIUM", amc: "edge",     strategy: "Broad market mutual" },
  { name: "Ekush Stable Return Fund",          risk: "LOW",    amc: "ekush",    strategy: "10% Capital Market / 90% Fixed Income" },
  { name: "EDGE High Quality Income Fund",     risk: "LOW",    amc: "edge",     strategy: "High-grade fixed income" }
];

/* Normalize fund-name lookup (case insensitive, trim) */
const FUND_LOOKUP = {};
FUNDS.forEach(f => { FUND_LOOKUP[f.name.toLowerCase().trim()] = f; });
function getFund(name) {
  if (!name) return null;
  return FUND_LOOKUP[String(name).toLowerCase().trim()] || null;
}

/* ------- POSTAL CODE → REGION MAP (Bangladesh) --------------------- */
const POSTAL_REGIONS = {
  1100: { area: "Sutrapur", city: "Dhaka",      division: "Dhaka" },
  1205: { area: "Tejgaon",  city: "Dhaka",      division: "Dhaka" },
  4203: { area: "Hathazari",city: "Chattogram", division: "Chattogram" },
  8200: { area: "Kushtia",  city: "Kushtia",    division: "Khulna" }
};
function getRegion(code) {
  if (!code || code === 0) return { area: "Unknown", city: "Unknown", division: "Unknown" };
  return POSTAL_REGIONS[code] || { area: `PC ${code}`, city: "Other", division: "Other" };
}

/* ------- BANGLADESH ADMIN GEO (district -> division) --------------- */
const BD_DISTRICT_TO_DIVISION = {
  /* Dhaka */
  "Dhaka":"Dhaka", "Gazipur":"Dhaka", "Narayanganj":"Dhaka", "Tangail":"Dhaka",
  "Kishoreganj":"Dhaka", "Manikganj":"Dhaka", "Munshiganj":"Dhaka", "Narsingdi":"Dhaka",
  "Faridpur":"Dhaka", "Gopalganj":"Dhaka", "Madaripur":"Dhaka", "Rajbari":"Dhaka", "Shariatpur":"Dhaka",
  /* Chattogram */
  "Chattogram":"Chattogram", "Chittagong":"Chattogram", "Cox's Bazar":"Chattogram", "Comilla":"Chattogram",
  "Cumilla":"Chattogram", "Brahmanbaria":"Chattogram", "Chandpur":"Chattogram", "Lakshmipur":"Chattogram",
  "Noakhali":"Chattogram", "Feni":"Chattogram", "Khagrachhari":"Chattogram", "Rangamati":"Chattogram", "Bandarban":"Chattogram",
  /* Rajshahi */
  "Rajshahi":"Rajshahi", "Bogura":"Rajshahi", "Bogra":"Rajshahi", "Pabna":"Rajshahi",
  "Sirajganj":"Rajshahi", "Naogaon":"Rajshahi", "Natore":"Rajshahi", "Chapainawabganj":"Rajshahi", "Joypurhat":"Rajshahi",
  /* Khulna */
  "Khulna":"Khulna", "Kushtia":"Khulna", "Jashore":"Khulna", "Jessore":"Khulna",
  "Satkhira":"Khulna", "Bagerhat":"Khulna", "Magura":"Khulna", "Jhenaidah":"Khulna", "Narail":"Khulna", "Chuadanga":"Khulna", "Meherpur":"Khulna",
  /* Barishal */
  "Barishal":"Barishal", "Barisal":"Barishal", "Bhola":"Barishal",
  "Patuakhali":"Barishal", "Pirojpur":"Barishal", "Barguna":"Barishal", "Jhalokati":"Barishal",
  /* Sylhet */
  "Sylhet":"Sylhet", "Moulvibazar":"Sylhet", "Habiganj":"Sylhet", "Sunamganj":"Sylhet",
  /* Rangpur */
  "Rangpur":"Rangpur", "Dinajpur":"Rangpur", "Thakurgaon":"Rangpur", "Panchagarh":"Rangpur",
  "Nilphamari":"Rangpur", "Lalmonirhat":"Rangpur", "Kurigram":"Rangpur", "Gaibandha":"Rangpur",
  /* Mymensingh */
  "Mymensingh":"Mymensingh", "Jamalpur":"Mymensingh", "Netrokona":"Mymensingh", "Sherpur":"Mymensingh"
};
const BD_DISTRICTS_LIST = Object.keys(BD_DISTRICT_TO_DIVISION).sort();
const BD_DIVISIONS_LIST = ["Dhaka","Chattogram","Khulna","Rajshahi","Barishal","Sylhet","Rangpur","Mymensingh"];

function divisionForDistrict(district) {
  if (!district) return null;
  return BD_DISTRICT_TO_DIVISION[district] || null;
}

/* ------- INVESTOR PROFILE STORE (NID-derived data) ----------------- */
/* These fields aren't in the source Excel — they live in localStorage
   so you can fill them in at your own pace via the in-app editor.
   Hard-coded defaults can be added here as you finalise records.    */
const INVESTOR_PROFILE_DEFAULTS = {
  /* Pre-filled from postal codes in the source Excel */
  "BFT006": { district: "Dhaka",      division: "Dhaka" },
  "BFT007": { district: "Dhaka",      division: "Dhaka" },
  "BFT008": { district: "Chattogram", division: "Chattogram" },
  "BFT009": { district: "Dhaka",      division: "Dhaka" },
  "BFT014": { district: "Kushtia",    division: "Khulna" }
};

const PROFILE_STORE_KEY = 'briddhi-profiles';
function loadProfileOverrides() {
  try { return JSON.parse(localStorage.getItem(PROFILE_STORE_KEY) || '{}'); }
  catch { return {}; }
}
function saveProfileOverride(cid, profile) {
  const all = loadProfileOverrides();
  all[cid] = { ...all[cid], ...profile };
  localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(all));
  return all[cid];
}
function getInvestorProfile(cid) {
  const defaults  = INVESTOR_PROFILE_DEFAULTS[cid] || {};
  const overrides = (loadProfileOverrides()[cid]) || {};
  return { dob: null, permanentAddress: null, district: null, division: null, ...defaults, ...overrides };
}

const SNAPSHOT_DATE = new Date(2026, 4, 23); /* 2026-05-23 */
function ageFromDob(dob) {
  if (!dob) return null;
  const d = new Date(dob);
  if (isNaN(d)) return null;
  let age = SNAPSHOT_DATE.getFullYear() - d.getFullYear();
  const m = SNAPSHOT_DATE.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && SNAPSHOT_DATE.getDate() < d.getDate())) age--;
  return age;
}

/* ------- BANGLADESH MAP (simplified divisions) --------------------- */
/* Stylised polygons — recognisable shape, light weight, scales cleanly.
   IDs match POSTAL_REGIONS.division for direct join. */
const BD_DIVISIONS = [
  { id: "Rangpur",    label: "Rangpur",    capital: "Rangpur",    labelX: 130, labelY: 100, d:
    "M 30,40 L 80,32 L 150,38 L 220,52 L 218,160 L 130,170 L 80,168 L 32,145 Z" },
  { id: "Mymensingh", label: "Mymensingh", capital: "Mymensingh", labelX: 260, labelY: 130, d:
    "M 218,160 L 220,52 L 290,62 L 305,168 L 230,200 Z" },
  { id: "Sylhet",     label: "Sylhet",     capital: "Sylhet",     labelX: 390, labelY: 165, d:
    "M 290,62 L 380,80 L 450,110 L 470,200 L 320,232 L 305,168 Z" },
  { id: "Rajshahi",   label: "Rajshahi",   capital: "Rajshahi",   labelX: 130, labelY: 230, d:
    "M 32,145 L 80,168 L 130,170 L 218,160 L 235,260 L 145,290 L 60,260 L 30,210 Z" },
  { id: "Dhaka",      label: "Dhaka",      capital: "Dhaka",      labelX: 268, labelY: 240, d:
    "M 218,160 L 305,168 L 320,232 L 305,305 L 240,330 L 235,260 Z" },
  { id: "Sylhet2",    label: "",           capital: "",           labelX: 0,   labelY: 0,   d: "" },
  { id: "Khulna",     label: "Khulna",     capital: "Khulna",     labelX: 105, labelY: 380, d:
    "M 30,210 L 60,260 L 145,290 L 235,260 L 240,330 L 215,400 L 220,470 L 165,490 L 105,490 L 60,460 L 30,400 L 20,310 Z" },
  { id: "Barishal",   label: "Barishal",   capital: "Barishal",   labelX: 265, labelY: 400, d:
    "M 240,330 L 305,305 L 318,360 L 335,420 L 290,460 L 250,455 L 215,400 Z" },
  { id: "Chattogram", label: "Chattogram", capital: "Chattogram", labelX: 410, labelY: 360, d:
    "M 305,305 L 320,232 L 470,200 L 478,300 L 470,400 L 458,480 L 430,540 L 405,585 L 388,560 L 372,500 L 355,440 L 340,395 L 325,355 L 318,360 Z" }
].filter(d => d.d); /* drop the empty placeholder */

/* ------- TRANSACTIONS (running investments only: LUMPSUM / SIP) ---- */
/* Source: MOS sheet — Customers Onboarded with running investments    */
const TRANSACTIONS = [
  { sl:1,  date:45963, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:100000, fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:2,  date:45967, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:100000, fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:3,  date:45977, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:25000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:4,  date:45984, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:25000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:5,  date:46012, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:15000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Normal" },
  { sl:6,  date:46026, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Satisfy" },
  { sl:7,  date:46027, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:5380,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Very Satisfy" },
  { sl:8,  date:46050, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Bad" },
  { sl:9,  date:45967, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:75000,  fund:"Ekush First Unit Fund",             postalCode:0,    source:"Imranul Gani Fira",      feedback:"Very Bad" },
  { sl:10, date:45966, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:110000, fund:"Ekush Growth Fund",                 postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:11, date:45966, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:25000,  fund:"Ekush Stable Return Fund",          postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:12, date:46051, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"EDGE Al-Amin Shariah Consumer Fund",postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:13, date:46058, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:15000,  fund:"EDGE Al-Amin Shariah Consumer Fund",postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:14, date:45995, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"EDGE AMC Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:15, date:46022, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:100000, fund:"VIPB Growth Fund",                  postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:16, date:46106, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:17, date:46137, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"Ekush Growth Fund",                 postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:18, date:46137, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", amount:10000,  fund:"EDGE Bangladesh Mutual Fund",       postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:47, date:46175, customerId:"BFT001", name:"Imranul Gani Fira",         phone:"01977749380", age:28, gender:"MALE",   type:"LUMPSUM", subType:"NFO", amount:60000, fund:"Midland Bank Growth Fund",          postalCode:0,    source:"Imranul Gani Fira",      feedback:null, nav:10.000 },
  { sl:21, date:45984, customerId:"BFT002", name:"Omar Faruk Siddique",       phone:"01813211153", age:null,gender:"MALE",  type:"LUMPSUM", amount:10000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Normal" },
  { sl:22, date:46117, customerId:"BFT002", name:"Omar Faruk Siddique",       phone:"01813211153", age:null,gender:"MALE",  type:"SIP",     amount:10000,  fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Normal" },
  { sl:23, date:45981, customerId:"BFT003", name:"Adnan Al Nayeem",           phone:"01845776666", age:null,gender:"MALE",  type:"LUMPSUM", amount:7679,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Satisfy" },
  { sl:24, date:45981, customerId:"BFT003", name:"Adnan Al Nayeem",           phone:"01845776666", age:null,gender:"MALE",  type:"LUMPSUM", amount:15500,  fund:"Midland Bank Growth Fund",          postalCode:0,    source:"Imranul Gani Fira",      feedback:"Satisfy" },
  { sl:25, date:46012, customerId:"BFT004", name:"Md. Faiyaz Hasan",          phone:"01714041119", age:28, gender:"MALE",   type:"LUMPSUM", amount:5310,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:45, date:46175, customerId:"BFT004", name:"Md. Faiyaz Hasan",          phone:"01714041119", age:28, gender:"MALE",   type:"LUMPSUM", amount:125000, fund:"Ekush Stable Return Fund",          postalCode:0,    source:"Imranul Gani Fira",      feedback:null, nav:14.348 },
  { sl:46, date:46175, customerId:"BFT004", name:"Md. Faiyaz Hasan",          phone:"01714041119", age:28, gender:"MALE",   type:"LUMPSUM", amount:125000, fund:"EDGE High Quality Income Fund",     postalCode:0,    source:"Imranul Gani Fira",      feedback:null, nav:13.22  },
  { sl:26, date:46008, customerId:"BFT005", name:"S M Imam Hossain",          phone:"01835192353", age:29, gender:"MALE",   type:"LUMPSUM", amount:5000,   fund:"Ekush Growth Fund",                 postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:27, date:46116, customerId:"BFT005", name:"S M Imam Hossain",          phone:"01835192353", age:29, gender:"MALE",   type:"LUMPSUM", amount:6000,   fund:"Midland Bank Growth Fund",          postalCode:0,    source:"BRIDDHI.NET",            feedback:null },
  { sl:28, date:46032, customerId:"BFT006", name:"Al Farabi Akash",           phone:"01703212426", age:30, gender:"MALE",   type:"SIP",     amount:1000,   fund:"Ekush Growth Fund",                 postalCode:1100, source:"Md. Kamruzzaman Shovon", feedback:"Normal" },
  { sl:29, date:46032, customerId:"BFT007", name:"Sabikun Nahar Tanha",       phone:"01766592638", age:26, gender:"FEMALE", type:"SIP",     amount:1000,   fund:"Ekush Stable Return Fund",          postalCode:1100, source:"Md. Kamruzzaman Shovon", feedback:"Normal" },
  { sl:30, date:46068, customerId:"BFT008", name:"Albin Ahamed",              phone:"01834254700", age:28, gender:"MALE",   type:"SIP",     amount:1000,   fund:"Ekush Growth Fund",                 postalCode:4203, source:"Imranul Gani Fira",      feedback:null },
  { sl:31, date:46089, customerId:"BFT008", name:"Albin Ahamed",              phone:"01834254700", age:28, gender:"MALE",   type:"LUMPSUM", amount:20000,  fund:"Midland Bank Growth Fund",          postalCode:4203, source:"Imranul Gani Fira",      feedback:null },
  { sl:32, date:46037, customerId:"BFT008", name:"Albin Ahamed",              phone:"01834254700", age:28, gender:"MALE",   type:"SIP",     amount:1000,   fund:"Investit Growth Fund",              postalCode:4203, source:"Imranul Gani Fira",      feedback:null },
  { sl:33, date:46084, customerId:"BFT009", name:"Md. Emrul Hasan Prince",    phone:"01763952760", age:40, gender:"MALE",   type:"LUMPSUM", amount:100000, fund:"Investit Growth Fund",              postalCode:1205, source:"FAIYAZ HASAN",           feedback:null },
  { sl:34, date:46084, customerId:"BFT009", name:"Md. Emrul Hasan Prince",    phone:"01763952760", age:40, gender:"MALE",   type:"LUMPSUM", amount:100000, fund:"EDGE AMC Growth Fund",              postalCode:1205, source:"FAIYAZ HASAN",           feedback:null },
  { sl:35, date:45986, customerId:"BFT010", name:"Nobel Dev Nath",            phone:"01853587561", age:null,gender:"MALE",  type:"SIP",     amount:1000,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Satisfy" },
  { sl:36, date:45996, customerId:"BFT011", name:"Syed Tajwar Hossain Ali",   phone:"01977997707", age:null,gender:"MALE",  type:"SIP",     amount:3000,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:37, date:46006, customerId:"BFT012", name:"Arian Adib",                phone:"01732654698", age:null,gender:"MALE",  type:"SIP",     amount:2000,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:"Satisfy" },
  { sl:38, date:46006, customerId:"BFT013", name:"Md. Kamruzzaman Shovon",    phone:"01681681442", age:null,gender:"MALE",  type:"SIP",     amount:1000,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:39, date:46096, customerId:"BFT014", name:"Tariqul Islam Sufal",       phone:"01775199112", age:24, gender:"MALE",   type:"SIP",     amount:2000,   fund:"Investit Growth Fund",              postalCode:8200, source:"Albin Ahamed",           feedback:"Satisfy" },
  { sl:40, date:46108, customerId:"BFT015", name:"Nawreen Jahan Rahi",        phone:"01974331598", age:null,gender:"FEMALE",type:"LUMPSUM", amount:30000,  fund:"EDGE AMC Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:41, date:46108, customerId:"BFT016", name:"Dr. Rownak Jahan",              phone:"01711749380", age:null,gender:"FEMALE",type:"LUMPSUM", amount:100000, fund:"VIPB Growth Fund",                  postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:48, date:46175, customerId:"BFT016", name:"Dr. Rownak Jahan",              phone:"01711749380", age:null,gender:"FEMALE",type:"LUMPSUM", amount:100000, fund:"VIPB Growth Fund",                  postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:49, date:46175, customerId:"BFT019", name:"Osman Gani Mansur",            phone:null,          age:72,  gender:"MALE",  type:"LUMPSUM", amount:5505,   fund:"Investit Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:50, date:46175, customerId:"BFT016", name:"Dr. Rownak Jahan",              phone:"01711749380", age:null,gender:"FEMALE",type:"LUMPSUM", amount:5000,   fund:"EDGE AMC Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:51, date:46175, customerId:"BFT016", name:"Dr. Rownak Jahan",              phone:"01711749380", age:null,gender:"FEMALE",type:"LUMPSUM", amount:5000,   fund:"EDGE AMC Growth Fund",              postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:52, date:46175, customerId:"BFT016", name:"Dr. Rownak Jahan",              phone:"01711749380", age:null,gender:"FEMALE",type:"LUMPSUM", amount:5000,   fund:"Ekush Growth Fund",                 postalCode:0,    source:"Imranul Gani Fira",      feedback:null },
  { sl:42, date:46122, customerId:"BFT017", name:"Md. Sohel Gazi",            phone:"01909187248", age:null,gender:"MALE",  type:"SIP",     amount:1000,   fund:"EDGE AMC Growth Fund",              postalCode:0,    source:"BRIDDHI.NET",            feedback:"Normal" },
  { sl:43, date:46118, customerId:"BFT018", name:"Banani Chowdhury",          phone:"01819310415", age:null,gender:"FEMALE",type:"LUMPSUM", amount:6000,   fund:"EDGE High Quality Income Fund",     postalCode:0,    source:"Dr. Rownak Jahan",           feedback:null },
  { sl:44, date:46135, customerId:"BFT010", name:"Nobel Dev Nath",            phone:"01853587561", age:null,gender:"MALE",  type:"LUMPSUM", amount:10000,  fund:"Midland Bank Growth Fund",          postalCode:0,    source:"Imranul Gani Fira",      feedback:null }
];

/* ------- DATE HELPERS ---------------------------------------------- */
const EXCEL_EPOCH_MS = Date.UTC(1899, 11, 30);
function excelDate(serial) {
  if (serial == null || serial === "") return null;
  return new Date(EXCEL_EPOCH_MS + serial * 86400000);
}
function fmtDate(serial) {
  const d = excelDate(serial);
  if (!d) return "—";
  return d.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
}
function fmtMonth(serial) {
  const d = excelDate(serial);
  if (!d) return "—";
  return d.toLocaleDateString("en-GB", { month:"short", year:"numeric" });
}
function monthKey(serial) {
  const d = excelDate(serial);
  if (!d) return null;
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}`;
}

/* ------- NUMBER FORMATTERS ----------------------------------------- */
function fmtBDT(n, opts={}) {
  if (n == null || isNaN(n)) return "—";
  const abs = Math.abs(n);
  if (opts.compact) {
    if (abs >= 10000000) return "৳" + (n/10000000).toFixed(2) + " Cr";
    if (abs >= 100000)   return "৳" + (n/100000).toFixed(2) + " L";
    if (abs >= 1000)     return "৳" + (n/1000).toFixed(1) + "K";
  }
  return "৳" + n.toLocaleString("en-IN");
}
function fmtPct(n, digits=1) {
  if (n == null || isNaN(n)) return "—";
  return n.toFixed(digits) + "%";
}
function fmtInt(n) {
  if (n == null || isNaN(n)) return "—";
  return n.toLocaleString("en-IN");
}

/* ------- DERIVED INVESTOR ROLL-UP ---------------------------------- */
function buildInvestors() {
  const m = new Map();
  TRANSACTIONS.forEach(t => {
    if (!m.has(t.customerId)) {
      m.set(t.customerId, {
        customerId: t.customerId,
        name: t.name,
        phone: t.phone,
        age: t.age,
        gender: t.gender,
        postalCode: t.postalCode,
        region: getRegion(t.postalCode),
        source: t.source,
        transactions: [],
        totalInvested: 0,
        lumpsumAmt: 0,
        sipAmt: 0,
        lumpsumCount: 0,
        sipCount: 0,
        funds: new Set(),
        risks: new Set(),
        firstInvest: null,
        lastInvest: null,
        feedback: []
      });
    }
    const inv = m.get(t.customerId);
    inv.transactions.push(t);
    inv.totalInvested += t.amount;
    if (t.type === "LUMPSUM") { inv.lumpsumAmt += t.amount; inv.lumpsumCount += 1; }
    if (t.type === "SIP")     { inv.sipAmt     += t.amount; inv.sipCount     += 1; }
    inv.funds.add(t.fund);
    const f = getFund(t.fund);
    if (f) inv.risks.add(f.risk);
    if (inv.firstInvest === null || t.date < inv.firstInvest) inv.firstInvest = t.date;
    if (inv.lastInvest === null || t.date > inv.lastInvest)   inv.lastInvest  = t.date;
    if (t.feedback) inv.feedback.push(t.feedback);
    /* Promote richest data if duplicated investor row has it */
    if (inv.age == null && t.age != null) inv.age = t.age;
    if ((!inv.postalCode || inv.postalCode === 0) && t.postalCode) {
      inv.postalCode = t.postalCode;
      inv.region = getRegion(t.postalCode);
    }
  });
  /* finalize sets */
  const arr = [...m.values()].map(i => ({
    ...i,
    funds: [...i.funds],
    risks: [...i.risks],
    avgTicket: i.totalInvested / i.transactions.length,
    txCount: i.transactions.length,
    primaryFund: dominantFund(i.transactions)
  }));
  /* Merge NID-derived profile data (DOB → age; district → region) */
  arr.forEach(inv => {
    const p = getInvestorProfile(inv.customerId);
    inv.dob = p.dob;
    inv.permanentAddress = p.permanentAddress;
    inv.district = p.district;
    inv.divisionOverride = p.division;
    /* If DOB present, age becomes a live calculation */
    const computedAge = ageFromDob(p.dob);
    if (computedAge != null) inv.age = computedAge;
    /* If district/division entered, override the postal-code derived region */
    if (p.district || p.division) {
      inv.region = {
        area: p.permanentAddress || inv.region.area,
        city: p.district || inv.region.city,
        division: p.division || divisionForDistrict(p.district) || inv.region.division
      };
    }
  });
  arr.sort((a,b) => b.totalInvested - a.totalInvested);
  return arr;
}
function dominantFund(txs) {
  const tally = {};
  txs.forEach(t => { tally[t.fund] = (tally[t.fund] || 0) + t.amount; });
  return Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0];
}

/* ------- ONBOARDING PIPELINE (not yet invested) -------------------- */
/* For context only — leads with documents collected but no LUMPSUM/SIP yet */
const PIPELINE_LEADS = [
  { name: "T.I.M. Fahim Sahryer",      phone:"01919709958", source:"Md. Kamruzzaman Shovon", stage:"BO Account Done",            since: 46054, folder: "T.I.M. Fahim Sahryer" },
  { name: "Sabiha Nasrin",             phone:"01621200410", source:"Md. Kamruzzaman Shovon", stage:"BO Account Done",            since: 46054, folder: "Sabiha Nasrin" },
  { name: "Ashrafur Rahman",           phone:"01775641260", source:"Md. Kamruzzaman Shovon", stage:"BO Account Done",            since: 46054, folder: "Ashrafur Rahman" },
  { name: "Ashikur Rahman",            phone:"01303271747", source:"Arif",                   stage:"BO Account Done",            since: 46122, folder: "Ashikur Rahman" },
  { name: "Md. Arifur Rahman",         phone:"01728078781", source:"Imranul Gani Fira",      stage:"BO Account Done",            since: 46122, folder: "Md Arifur Rahman" },
  { name: "Md. Faisal Abe-Oakkas",     phone:"01933711583", source:"Arif",                   stage:"BO Account Done",            since: 46122, folder: "Md.Faisal Abe-Oakkas" },
  { name: "Momena Begum",              phone:"01941634858", source:"Motaleb Manager",        stage:"BO Account Done",            since: 46118, folder: "MOMENA BEGUM" },
  { name: "Md. Monir",                 phone:"01614471129", source:"Imranul Gani Fira",      stage:"Documents collected",        since: 46046, folder: "MONIR" },
  { name: "Mukta",                     phone:"01614471129", source:"Imranul Gani Fira",      stage:"Documents pending",          since: 46046, folder: "MUKTA" },
  { name: "Nadim Mahmud",              phone:"01634019074", source:"BRIDDHI.NET",            stage:"BO Account Done",            since: 46133, folder: "Nadim_Mahmud" },
  { name: "Saiful Alam",               phone:"01806734005", source:"BRIDDHI.NET",            stage:"BO Account Done",            since: 46133, folder: "Saiful Alam" },
  { name: "Rabeya Bashri Bushra",      phone:"—",            source:"BRIDDHI.NET",            stage:"Documents collected",        since: 46140, folder: "RABEYA BASHRI BUSHRA" },
  { name: "Mokammel Ahmed",            phone:"01957904433", source:"Imranul Gani Fira",      stage:"Documents pending",          since: 46051, folder: "Mokammel Ahmed" },
  { name: "Ashrafur Rahman Wife",      phone:"01775641260", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46054 },
  { name: "Taleb",                     phone:"01879623832", source:"Imranul Gani Fira",      stage:"Documents pending",          since: 46058 },
  { name: "Md. Ahad",                  phone:"01974020106", source:"Imranul Gani Fira",      stage:"No bank account",            since: 46061 },
  { name: "S. M. Nasrin Zahan",        phone:"01714404067", source:"Md. Monir",              stage:"Documents pending",          since: 46061 },
  { name: "Jubayer",                   phone:"01790538541", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46062 },
  { name: "Jubayer Wife",              phone:"01790538541", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46062 },
  { name: "Disha",                     phone:"01674530397", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46062 },
  { name: "Disha Wife",                phone:"01674530397", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46062 },
  { name: "Asheq",                     phone:"01305740121", source:"Md. Kamruzzaman Shovon", stage:"Unreachable",                since: 46062 },
  { name: "Abir Barua",                phone:"01879984077", source:"Nabil",                  stage:"Interested",                 since: 46068 },
  { name: "Rakibul Hasan Shovo",       phone:"01751659025", source:"Albin Ahamed",           stage:"Interested",                 since: 46072 },
  { name: "Abrar Shariar Kamal",       phone:"01786251414", source:"Albin Ahamed",           stage:"Documents pending",          since: 46083 },
  { name: "Fahad Nasirabad",           phone:"01876635883", source:"Albin Ahamed",           stage:"Documents pending",          since: 46083 },
  { name: "MD Salauddin Sojun",        phone:"01786262656", source:"Imranul Gani Fira",      stage:"Documents pending",          since: 46105 },
  { name: "Zaman Paltan",              phone:"01777012180", source:"Md. Kamruzzaman Shovon", stage:"Documents pending",          since: 46123 },
  { name: "Nahian Abdullah",           phone:"01824117701", source:"Imranul Gani Fira",      stage:"Documents pending",          since: 46130 },
  { name: "Medha",                     phone:"01625450122", source:"Tajwar",                 stage:"Documents pending",          since: 46123 }
];

/* ------- INVESTOR → FOLDER MAP ------------------------------------- */
/* Maps Customer ID to physical folder name under /customer/           */
const FOLDER_MAP = {
  "BFT001": "Imranul Gani Fira",
  "BFT004": "FAIYAZ HASAN",
  "BFT005": "S. M. Imam Hossain",
  "BFT006": "Al Farabi  Akash",
  "BFT007": "Sabikun Nahar Tanha",
  "BFT008": "Albin Ahamed",
  "BFT009": "Md. Imrul Hassan Prince",
  "BFT010": "Nobel",
  "BFT013": "MD. KAMRUZZAMAN SHOVON",
  "BFT014": "TARIQUL ISLAM SUFAL",
  "BFT015": "NAWREEN JAHAN RAHI",
  "BFT016": "ROWNAK JAHAN",
  "BFT017": "MD.SOHEL GAZI",
  "BFT018": "Banani Chowdhury"
  /* BFT002, BFT003, BFT011, BFT012 — no folder on file */
};

/* ------- DOCUMENT MANIFEST ----------------------------------------- */
/* Raw file list per folder (relative to that folder). Source: filesystem scan */
const FOLDER_DOCS = {
  "Al Farabi  Akash": ["Al Farabi Akash.jpeg","Al-Farabi Akash NID.jpeg","Al-Farabi Akash.jpeg","Al-Farabi Akash.txt","Bank Statement Al-Farabi Akash.pdf","BO Account AL-FARABI AKASH 460049.pdf","EKUSH GROWTH FUND.jpeg","Mr. AL-FARABI AKASH BR0002_Acknowledgement.pdf","Sig Al-Farabi Akash.png","TIN Al-Farabi Akash.pdf","USER Al-Farabi Akash.jpeg","Nominee/Nominee NID .jpeg","Nominee/Nominee Sabikun Nahar Tanha .jpeg","Nominee/Nominee Sig.png"],
  "Albin Ahamed": ["ALBIN AHAMED  BR0003.pdf","Albin Ahamed.jpeg","Albin Ahamed.txt","BANK .jpeg","BANK TRANSACTION.jpeg","BO Albin Ahamed 460041.pdf","money-receipt Midland Bank Growth Fund.pdf","Mr. ALBIN AHAMED BR0003_Acknowledgement.pdf","NID Albin Ahamed.jpeg","NID Albin Ahamed.pdf","PHOTO Albin Ahamed.jpeg","Sig Albin Ahamed.jpeg","TIN-Certificate Albin Ahamed.pdf","NOMINEE/NID Nominee Roksana Begum.jpeg","NOMINEE/NID Nominee Roksana Begum.pdf","NOMINEE/Photo Nominee .jpeg","NOMINEE/Sig Nominne.jpeg"],
  "Ashikur Rahman": ["Ashikur Rahman 460069.pdf","cheque_file_99_0011440011077.jpg","profile_photo_99.jpg","signature_file_99.jpg","User_Details_Ashikur_Rahman_2026-04-02.pdf","voter_id_file_99.jpg","NOMINEE/nominee_1_nid_Shefali_Karim.jpg","NOMINEE/nominee_1_photo_Shefali_Karim.jpg","NOMINEE/nominee_1_signature_Shefali_Karim.jpg"],
  "Ashrafur Rahman": ["Ashrafur Rahman .jpeg","Ashrafur Rahman.txt","BO Account Ashrafur Rahman 460055.pdf","Cheque .jpeg","NID Ashrafur Rahman .pdf","Photo Ashrafur Rahman .jpeg","Sig Ashrafur Rahman .jpeg","Nominee/NID Nominee .pdf","Nominee/Nominee Sig .jpeg","Nominee/Nominee.jpeg"],
  "Banani Chowdhury": ["Banani Chowdhury money receipt 355113277.pdf","Banani Chowdhury nid-8670160517.pdf","Banani Chowdhury.jpeg","Banani Chowdhury.txt","bo.jpeg","cheque .pdf","NID Banani Chowdhury.png","SIG Banani Chowdhury.jpeg","tin .pdf","tin.png","Transaction .jpeg","NOMINEE/NOMINE  NID BACK Khokan Kanti Das.jpeg","NOMINEE/NOMINE  SIG BACK Khokan Kanti Das.jpeg","NOMINEE/NOMINE Khokan Kanti Das.jpeg","NOMINEE/NOMINE NID Front Khokan Kanti Das.jpeg"],
  "FAIYAZ HASAN": ["BANK .pdf","BO Account FAIYAZ HASAN 460042.pdf","FAIYAZ HASAN..txt","NID FAIYAZ HASAN.pdf","PHOTO FAIYAZ HASAN.jpeg","Sig FAIYAZ HASAN.jpeg","NOMINEE/NOMINEE Farah Nid.pdf","NOMINEE/NOMINEE Farah Sig .jpeg","NOMINEE/NOMINEE Farah.jpeg"],
  "Imranul Gani Fira": ["BO Account IMRANUL GANI FIRA .pdf","Cheque Leaf Imranul Gani Fira  .jpg","Cheque Leaf Imranul Gani Fira  .pdf","Imranul Gani Fira .jpeg","Imranul Gani Fira .txt","Imranul Gani Fira EFUF .jpeg","Imranul Gani Fira EGF .jpeg","Imranul Gani Fira ESRF .jpeg","NID Imranul Gani Fira .pdf","Sig Imranul Gani Fira .jpeg","TIN IMRANUL GANI FIRA.pdf","Investment/Investment Update of EKUSH GROWTH FUND_A00670.pdf","Investment/Investment Update of EKUSH STABLE RETURN FUND_A00670.pdf","Investment/Payment SlipReceipt .jpeg","NOMINEE/Cheque Leaf.jpeg","NOMINEE/NOMINEE NID ROWNAK JAHAN .jpeg","NOMINEE/NOMINEE NID ROWNAK JAHAN .pdf","NOMINEE/NOMINEE ROWNAK JAHAN .jpeg","NOMINEE/NOMINEE Sig ROWNAK JAHAN .jpeg"],
  "Md Arifur Rahman": ["cheque_file_80_0050310062504.jpg","e_tin_file_80.jpg","Md Arifur Rahman.txt","MD. ARIFUR RAHMAN ARIF 460068.pdf","profile_photo_80.jpg","signature_file_80.jpg","voter_id_file_80.jpg","NOMINEE/nominee nid back_Naziat_Maowa.jpeg","NOMINEE/nominee nid_Naziat_Maowa.jpg","NOMINEE/nominee_1_photo_Naziat_Maowa.png","NOMINEE/nominee_1_signature_Naziat_Maowa.jpg"],
  "Md. Imrul Hassan Prince": ["Bank Cheque Leaf.jpeg","Bank Transfer NPSB Md. Imrul Hassan Prince .pdf","BO AC. Md. Imrul Hassan Prince 460059.pdf","Md. Imrul Hassan Prince.jpeg","Md. Imrul Hassan Prince.pdf","Md. Imrul Hassan Prince.txt","NID Md. Imrul Hassan Prince.jpeg","SIG Md. Imrul Hassan Prince.jpeg","TIN.jpeg","Nominee/NID Nominee.jpeg","Nominee/Nominee.jpeg","Nominee/SIG Nominee.jpeg"],
  "MD. KAMRUZZAMAN SHOVON": ["MD. KAMRUZZAMAN SHOVON .txt","MD. KAMRUZZAMAN SHOVON PHOTO.jpeg","MD. KAMRUZZAMAN SHOVON SIG.jpeg","NID MD. KAMRUZZAMAN SHOVON .jpeg","NOMINEE/nid-7789354169 - Tanjina Hassan.pdf","NOMINEE/Tanjian Hassan BO.pdf"],
  "Md.Faisal Abe-Oakkas": ["bank.pdf","BO 460066.pdf","NID.jpeg","profile_photo .png","signature_file_90.jpg","User_Details_Md.Faisal_Abe-Oakkas_Rakib.pdf","voter_id_file_90.pdf","nominee/NID .jpeg","nominee/nominee SIG .jpg","nominee/nominee.png","nominee/nominee_1_nid_Mst._Rotna_Begum.pdf"],
  "MD.SOHEL GAZI": ["460064.pdf","BANK.pdf","nid.jpg","photo.jpg","sig.jpg","User_Details_MD.SOHEL_GAZI_2026-03-28.pdf"],
  "Mokammel Ahmed": ["NID Mokammel Ahmed.pdf","Tin Mokammel Ahmed.pdf"],
  "MOMENA BEGUM": ["Bank.jpeg","BO MOMENA BEGUM 460067.pdf","NID MOMENA BEGUM.jpeg","PHOTO MOMENA BEGUM .jpeg","sig MOMENA BEGUM.jpeg","NOMINEE/Nominee nid.jpeg","NOMINEE/nominee photo .jpeg","NOMINEE/nominee sig.jpeg"],
  "MONIR": ["Bank Cheque Leaf.jpeg","BO Account Monir 20872.pdf","NID 1.jpeg","NID 2.jpeg","NID MONIR.pdf","PROFIL PIC.jpeg","sig .jpeg","USER.jpeg","Nominee/NOMINEES 1 NID.jpeg","Nominee/NOMINEES 1 PIC.jpeg","Nominee/NOMINEES 2 NID.jpeg","Nominee/NOMINEES 2 PIC.jpeg"],
  "MUKTA": ["Bank Cheque Leaf.jpeg","NID 1.jpeg","NID 2.jpeg","NID Mukta.pdf","PROFILE PIC.jpeg","Sig.jpeg","Nominee/NOMINEES 1 NID.jpeg","Nominee/NOMINEES 1 PIC.jpeg","Nominee/NOMINEES 2 NID.jpeg","Nominee/NOMINEES 2 PIC.jpeg"],
  "Nadim_Mahmud": ["bo_confirmation_138_1205080077365106.pdf","cheque_file_138_2219211014330.pdf","e_tin_file_138.pdf","Nadim_Mahmud.pdf","profile_photo_138.jpg","signature_file_138.jpg","user Nadim_Mahmud .pdf","voter_id_file_138.pdf","nominee/nominee_1_nid_Mst_Nasima_Begum.pdf","nominee/nominee_1_photo_Mst_Nasima_Begum.jpg","nominee/nominee_1_signature_Mst_Nasima_Begum.jpg"],
  "NAWREEN JAHAN RAHI": ["460065.pdf","Cheque Leaf.jpeg","NAWREEN JAHAN RAHI.jpeg","NID NAWREEN JAHAN RAHI.jpeg","SIG NAWREEN JAHAN RAHI.jpeg","TIN.jpeg","NOMINEE/Cheque Leaf.jpeg","NOMINEE/NOMINEE NID ROWNAK JAHAN .jpeg","NOMINEE/NOMINEE NID ROWNAK JAHAN .pdf","NOMINEE/NOMINEE ROWNAK JAHAN .jpeg","NOMINEE/NOMINEE Sig ROWNAK JAHAN .jpeg"],
  "Nobel": ["BANK .jpeg","bo.jpeg","chaq.jpeg","m.jpeg","NID Nobel Dev Nath .jpeg","NOBEL DEV NATH PROFILE.jpeg","sig.jpeg","NOMINEE/NOMINEE NID.jpeg","NOMINEE/NOMINEE PROFILE.jpeg","NOMINEE/sig.jpeg"],
  "RABEYA BASHRI BUSHRA": ["NID RABEYA BASHRI BUSHRA .pdf","PHOTO RABEYA BASHRI BUSHRA.jpeg","Sig RABEYA BASHRI BUSHRA .jpeg","Nominee/NID Nominee .pdf","Nominee/PhotoNominee .jpeg","Nominee/Sig Nominee .jpeg"],
  "ROWNAK JAHAN": ["ACK.pdf","BO.jpeg","Cheque Leaf.jpeg","NID ROWNAK JAHAN .jpeg","NID ROWNAK JAHAN .pdf","ROWNAK JAHAN .jpeg","Sig ROWNAK JAHAN .jpeg","TIN.jpeg","NOMINEE/Imranul Gani Fira .jpeg","NOMINEE/NID Imranul Gani Fira .pdf","NOMINEE/NOMINEE PHOTO.pdf","NOMINEE/Sig Imranul Gani Fira .jpeg"],
  "S. M. Imam Hossain": ["bo_confirmation_36_1201830077346588.pdf","Cheque .jpeg","money_receipt11442.pdf","NID S. M. Imam Hossain.jpg.jpeg","profile_photo_36.jpg","Signature .jpg","Transaction MIDLAND BANK GROWTH FUND .jpeg","nominee/NID Nominee .pdf","nominee/nominee Nid.jpg","nominee/nominee Signature_FARHANA_SHARMIN.jpg","nominee/NOMINEE.jpeg"],
  "Sabiha Nasrin": ["Bank StatementSabiha Nasrin.pdf","BO Account SABIHA NASRIN 460052.pdf","nbr_tin_certificateSabiha Nasrin .pdf","NID Sabiha Nasrin.jpeg","PHOTO Sabiha Nasrin .jpeg","SIG Sabiha Nasrin.jpeg","Nominee/Nominee NID T.I.M. Fahim Sahryer.jpeg","Nominee/Nominee PHOTO T.I.M. Fahim Sahryer.jpeg","Nominee/Nominee Sig T.I.M. Fahim Sahryer.jpeg"],
  "Sabikun Nahar Tanha": ["Bank Statement Al-Farabi Akash.pdf","EKUSH STABLE RETURN FUND.jpeg","Ms. SABIKUN NAHAR TANHA BR0001_Acknowledgement.pdf","Sabikun Nahar Tanha .jpeg","Sabikun Nahar Tanha NID .jpeg","Sig Al-Farabi Akash.png","TIN Al-Farabi Akash.pdf","USER Sabikun Nahar Tanha.jpeg","Nominee/Nominee Al-Farabi Akash.jpeg","Nominee/Nominee NID.jpeg","Nominee/Nominee Sig.png"],
  "Saiful Alam": ["cheque_file_122_20503710201722718.pdf","profile_photo_122.jpg","signature_file_122.jpg","User_Details_Saiful_Alam_2026-04-04.pdf","voter_id_file_122.jpg","NOMINEE/nominee_1_nid_Sanjida_Akter.jpg","NOMINEE/nominee_1_photo_Sanjida_Akter.jpg","NOMINEE/nominee_1_signature_Sanjida_Akter.jpg"],
  "T.I.M. Fahim Sahryer": ["Bank Statement T.I.M. Fahim Sahryer.pdf","BO Account T I M FAHIM SAHRYER 460051.pdf","nbr_tin_certificateSabika Nasrin.pdf","NID T.I.M. Fahim Sahryer.jpeg","PHOTO T.I.M. Fahim Sahryer.jpeg","Sig T.I.M. Fahim Sahryer.jpeg","Tin_Certificate T.I.M. Fahim Sahryer.pdf","Nominee/Nominee NID Sabika Nasrin.jpeg","Nominee/Nominee PHOTO Sabika Nasrin .jpeg","Nominee/Nominee SIG Sabika Nasrin.jpeg"],
  "TARIQUL ISLAM SUFAL": ["Bank Statement.pdf","BO ACCOUNT TARIQUL ISLAM SUFAL 460060.pdf","National ID Card.pdf","SIN TARIQUL ISLAM SUFAL.jpeg","TARIQUL ISLAM SUFAL.jpeg","Tin certificate.pdf","Nominee/NID Nominee .pdf","Nominee/Nominee .jpeg","Nominee/SIG Nominee.jpeg"]
};

/* ------- KYC CATEGORY CLASSIFIER ----------------------------------- */
const KYC_CATEGORIES = [
  { key: "photo",     label: "Profile Photo",   required: true,  icon: "📷" },
  { key: "nid",       label: "National ID",     required: true,  icon: "🪪" },
  { key: "signature", label: "Signature",       required: true,  icon: "✍️" },
  { key: "bo",        label: "BO Account",      required: true,  icon: "🏦" },
  { key: "bank",      label: "Bank Doc",        required: true,  icon: "💳" },
  { key: "tin",       label: "TIN Certificate", required: false, icon: "📄" },
  { key: "nominee",   label: "Nominee",         required: true,  icon: "👥" },
  { key: "receipt",   label: "Investment Receipt", required: false, icon: "🧾" }
];

function classifyDoc(filename) {
  const lower = filename.toLowerCase();
  const isNomineeFolder = lower.startsWith("nominee/") || lower.startsWith("nominees/");
  if (isNomineeFolder) return "nominee";
  if (/(receipt|money[-_ ]?receipt|investment[ _-]?update|payment slip|acknowledgement|transaction)/.test(lower)) return "receipt";
  if (/(\bbo\b|bo[ _]?account|bo[ _-]?confirmation|^460\d{3}|user_details|user[ ]nadim|nadim_mahmud\.pdf|saiful_alam\.pdf|md\. imrul hassan prince\.pdf|^ack\.pdf|br000\d.*acknowledgement)/.test(lower)) return "bo";
  if (/(\btin\b|e[_ ]?tin|nbr_tin|sin )/.test(lower)) return "tin";
  if (/(bank|cheque|chaq|npsb|transfer)/.test(lower)) return "bank";
  if (/(sig|signature|^sg)/.test(lower)) return "signature";
  if (/(\bnid\b|voter[_ ]id|national id)/.test(lower)) return "nid";
  if (/(photo|profil|user|^m\.jpe?g$|^[a-z. ]+\.(jpe?g|png)$)/.test(lower)) return "photo";
  return null;
}

function getDocsForFolder(folderName) {
  const files = FOLDER_DOCS[folderName] || [];
  const tally = {};
  KYC_CATEGORIES.forEach(c => { tally[c.key] = []; });
  files.forEach(f => {
    const cat = classifyDoc(f);
    if (cat && tally[cat]) tally[cat].push(f);
  });
  const present = KYC_CATEGORIES.filter(c => tally[c.key].length > 0);
  const requiredPresent = present.filter(c => c.required).length;
  const requiredTotal   = KYC_CATEGORIES.filter(c => c.required).length;
  const completion = requiredTotal ? (requiredPresent / requiredTotal) : 0;
  return { folder: folderName, files, tally, present, requiredPresent, requiredTotal, completion };
}

function getInvestorDocs(customerId) {
  const folder = FOLDER_MAP[customerId];
  if (!folder) return null;
  return getDocsForFolder(folder);
}
function getLeadDocs(lead) {
  if (!lead.folder) return null;
  return getDocsForFolder(lead.folder);
}
function docUrl(folder, file) {
  return "/customer/" + encodeURI(folder) + "/" + encodeURI(file);
}

/* ------- EXPORT TO GLOBAL ------------------------------------------ */
const BRIDDHI = {
  TRANSACTIONS,
  FUNDS,
  AMCS,
  getAMC,
  BD_DIVISIONS,
  PIPELINE_LEADS,
  FOLDER_MAP,
  FOLDER_DOCS,
  KYC_CATEGORIES,
  getRegion,
  getFund,
  excelDate,
  fmtDate,
  fmtMonth,
  monthKey,
  fmtBDT,
  fmtPct,
  fmtInt,
  buildInvestors,
  getDocsForFolder,
  getInvestorDocs,
  getLeadDocs,
  docUrl,
  POSTAL_REGIONS,
  BD_DISTRICTS_LIST,
  BD_DIVISIONS_LIST,
  divisionForDistrict,
  ageFromDob,
  getInvestorProfile,
  saveProfileOverride
};
window.BRIDDHI = BRIDDHI;
