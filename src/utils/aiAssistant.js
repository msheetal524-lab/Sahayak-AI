// Personalized, Multi-Category Government Scheme Advisor for Sahayak AI
// Supports natural language understanding, multi-turn memory, eligibility checks,
// non-qualification explanations, and verified multilingual responses (EN / HI / MR).

import { SCHEMES, GENERAL_DOCS, FORM_GUIDANCE } from '../data/schemesData.js';

export const INITIAL_USER_PROFILE = {
  age: null,
  childAge: null,
  childGender: null,
  gender: null,
  state: null,
  categories: [],
  occupation: null,
  educationLevel: null,
  landOwner: null,
  areaType: null,
  incomeBand: null,
  annualIncome: null,
  monthlyIncome: null,
  pregnantOrNewMother: false,
  artisanTrade: false,
  streetVendor: false
};

const INDIAN_STATES = [
  { name: 'Maharashtra', patterns: ['maharashtra', 'mumbai', 'pune', 'nagpur', 'nashik', 'thane', 'aurangabad', 'solapur', 'kolhapur', 'महाराष्ट्र', 'पुणे', 'मुंबई', 'नागपूर', 'नाशिक'] },
  { name: 'Uttar Pradesh', patterns: ['uttar pradesh', 'lucknow', 'varanasi', 'kanpur', 'noida', 'agra', 'prayagraj', 'उत्तर प्रदेश', 'यूपी', 'लखनऊ'] },
  { name: 'Bihar', patterns: ['bihar', 'patna', 'gaya', 'बिहार', 'पटना'] },
  { name: 'Madhya Pradesh', patterns: ['madhya pradesh', 'bhopal', 'indore', 'gwalior', 'jabalpur', 'मध्य प्रदेश', 'एमपी', 'भोपाल', 'इंदौर'] },
  { name: 'Rajasthan', patterns: ['rajasthan', 'jaipur', 'udaipur', 'jodhpur', 'kota', 'राजस्थान', 'जयपुर'] },
  { name: 'Gujarat', patterns: ['gujarat', 'ahmedabad', 'surat', 'vadodara', 'rajkot', 'गुजरात', 'अहमदाबाद', 'सूरत'] },
  { name: 'Karnataka', patterns: ['karnataka', 'bengaluru', 'bangalore', 'mysuru', 'कर्नाटक', 'बेंगलुरु'] },
  { name: 'Tamil Nadu', patterns: ['tamil nadu', 'chennai', 'madurai', 'coimbatore', 'तमिलनाडु', 'चेन्नई'] },
  { name: 'Delhi', patterns: ['delhi', 'new delhi', 'दिल्ली', 'नई दिल्ली'] },
  { name: 'West Bengal', patterns: ['west bengal', 'kolkata', 'howrah', 'पश्चिम बंगाल', 'कोलकाता'] },
  { name: 'Telangana', patterns: ['telangana', 'hyderabad', 'warangal', 'तेलंगाना', 'हैदराबाद'] },
  { name: 'Andhra Pradesh', patterns: ['andhra pradesh', 'vijayawada', 'visakhapatnam', 'आंध्र प्रदेश'] },
  { name: 'Kerala', patterns: ['kerala', 'kochi', 'thiruvananthapuram', 'केरल'] },
  { name: 'Punjab', patterns: ['punjab', 'ludhiana', 'amritsar', 'chandigarh', 'पंजाब'] },
  { name: 'Haryana', patterns: ['haryana', 'gurugram', 'gurgaon', 'faridabad', 'हरियाणा'] },
  { name: 'Odisha', patterns: ['odisha', 'orissa', 'bhubaneswar', 'ओडिशा'] },
  { name: 'Assam', patterns: ['assam', 'guwahati', 'असम'] },
  { name: 'Jharkhand', patterns: ['jharkhand', 'ranchi', 'झारखंड'] },
  { name: 'Chhattisgarh', patterns: ['chhattisgarh', 'raipur', 'छत्तीसगढ़'] },
  { name: 'Uttarakhand', patterns: ['uttarakhand', 'dehradun', 'उत्तराखंड'] },
  { name: 'Himachal Pradesh', patterns: ['himachal pradesh', 'shimla', 'हिमाचल'] },
  { name: 'Goa', patterns: ['goa', 'panaji', 'गोवा', 'गोवा'] },
  { name: 'Jammu and Kashmir', patterns: ['jammu', 'kashmir', 'srinagar', 'जम्मू', 'कश्मीर'] }
];

const DEVANAGARI_DIGITS = {
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
  '५': '5', '६': '6', '७': '7', '८': '8', '९': '9'
};

function normalizeDigits(str) {
  return str.replace(/[०-९]/g, (d) => DEVANAGARI_DIGITS[d] || d);
}

export function detectLanguage(userQuery, fallbackLang = 'en') {
  if (!userQuery) return fallbackLang;
  const str = userQuery.toLowerCase().trim();

  const hasDevanagari = /[\u0900-\u097F]/.test(str);
  if (hasDevanagari) {
    const marathiMarkers = [
      'शेतकरी', 'योजना', 'आहेत', 'आहे', 'सांगा', 'मला', 'माझे', 'वय', 'कागदपत्रे',
      'मिळेल', 'कशी', 'कोणत्या', 'फायदे', 'काय', 'फॉर्म', 'भरायचा', 'विद्यार्थी',
      'शिष्यवृत्ती', 'मुलगी', 'महिला', 'नोकरी', 'बेरोजगार', 'व्यवसाय', 'ज्येष्ठ', 'दाखला', 'होय', 'नाही'
    ];
    for (const marker of marathiMarkers) {
      if (str.includes(marker)) return 'mr';
    }

    const hindiMarkers = [
      'किसान', 'योजनाएं', 'दस्तावेज', 'बताइए', 'बताओ', 'क्या', 'मुझे', 'मेरा',
      'उम्र', 'मिलेगा', 'पात्र', 'हूँ', 'हैं', 'लाभ', 'छात्र', 'छात्रवृत्ति', 'भरें',
      'लड़की', 'महिला', 'नौकरी', 'बेरोजगार', 'व्यवसाय', 'बुजुर्ग', 'पेंशन', 'हाँ', 'नहीं'
    ];
    for (const marker of hindiMarkers) {
      if (str.includes(marker)) return 'hi';
    }
    return fallbackLang === 'mr' ? 'mr' : 'hi';
  }

  if (/\b(shetkari|yojana|mahiti|sanga|ahet|kagadpatra|vaya|sheti|form|shishyavrutti|vidyarthi|mulgi|naukri|dakhla|hoy|nahi)\b/i.test(str)) {
    return 'mr';
  }
  if (/\b(kisan|yojanaye|batao|bataiye|dastavez|umar|kripya|chhatravritti|vidyarthi|ladki|berozgar|naukri|haan|nahin)\b/i.test(str)) {
    return 'hi';
  }

  return fallbackLang || 'en';
}

function addUniqueCategory(list, cat) {
  if (!list.includes(cat)) {
    list.push(cat);
  }
}

function detectState(q) {
  for (const st of INDIAN_STATES) {
    for (const p of st.patterns) {
      if (q.includes(p)) return st.name;
    }
  }
  if (/\b(other state|outside maharashtra|different state)\b|अन्य राज्य|इतर राज्य/i.test(q)) {
    return 'Other State';
  }
  return null;
}

function parseAgeInfo(q, pendingFollowUp) {
  const clean = normalizeDigits(q);
  const result = { age: null, childAge: null };

  // Child age patterns (e.g. "daughter is 6", "5 year old child", "baby of 2 years")
  const childMatch = clean.match(/(?:child|kid|daughter|son|baby|girl child|मुलगी|मुलगा|बेटा|बेटी|बच्चा|बच्ची).{0,20}?(\d{1,2})\s*(?:year|years|yr|yrs|month|months|सा?ल|वर्ष|वर्षांची|महिने)?/i)
    || clean.match(/(\d{1,2})\s*(?:year|years|yr|yrs|saal|साल|वर्ष|वर्षांची)\s*(?:old\s+)?(?:child|kid|daughter|son|baby|girl child|मुलगी|मुलगा|बेटा|बेटी|बच्चा|बच्ची)/i);

  if (childMatch) {
    const val = parseInt(childMatch[1], 10);
    if (!Number.isNaN(val) && val >= 0 && val <= 17) {
      result.childAge = val;
      return result;
    }
  }

  // General age patterns ("18-year-old", "age 24", "i am 62", "वय 45", "उम्र 19")
  const ageMatch =
    clean.match(/(\d{1,3})\s*(?:-|\s)?(?:year|years|yr|yrs|saal|साल|वर्ष|वर्षांचा|वर्षांची|वर्षे)\s*(?:old)?/i) ||
    clean.match(/(?:age|aged|वय|उम्र|आयु)\s*(?:is|:|of|=)?\s*(\d{1,3})/i) ||
    clean.match(/(?:i am|i'm|im|मी|मैं)\s*(\d{1,3})\b/i);

  if (ageMatch) {
    const parsed = parseInt(ageMatch[1], 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 110) {
      result.age = parsed;
      return result;
    }
  }

  // Standalone number when answering an age question
  if (pendingFollowUp === 'age' || pendingFollowUp === 'women_details' || pendingFollowUp === 'senior_details') {
    const bareNumber = clean.match(/^\s*(\d{1,3})\s*$/);
    if (bareNumber) {
      const parsed = parseInt(bareNumber[1], 10);
      if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 110) {
        result.age = parsed;
      }
    }
  }

  // Age range quick-option strings
  if (/60\s*(?:years?\s*or\s*above|\+|आणि त्याहून|या उससे अधिक)/i.test(clean)) {
    result.age = 62;
  } else if (/70\s*(?:\+|above|वर्ष|वर्षे)/i.test(clean)) {
    result.age = 72;
  } else if (/(?:18\s*(?:to|-|ते|से)\s*40|below 60|60 वर्षांपेक्षा कमी|60 वर्ष से कम)/i.test(clean)) {
    result.age = 30;
  }

  return result;
}

function parseIncomeInfo(q) {
  const clean = normalizeDigits(q);
  const res = { annualIncome: null, monthlyIncome: null, incomeBand: null };

  if (/\b(bpl|below poverty|poor|antyodaya|ration card|yellow ration)\b|दारिद्र्यरेषेखालील|गरीबी रेखा|बीपीएल/i.test(clean)) {
    res.incomeBand = 'bpl_low';
  }
  if (/\b(tax\s*payer|income tax|pay tax)\b|करदाता|आयकर दाता|आयकर भरणारा/i.test(clean)) {
    res.incomeBand = 'taxpayer';
  }

  // Lakh parser e.g. "2 lakh", "1.5 lakh", "2.5 लाख"
  const lakhMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lpa|लाख)/i);
  if (lakhMatch) {
    const amount = Math.round(parseFloat(lakhMatch[1]) * 100000);
    res.annualIncome = amount;
    if (amount <= 250000) res.incomeBand = 'bpl_low';
    else if (amount <= 800000) res.incomeBand = 'mid_eligible';
    return res;
  }

  // Monthly salary/income e.g. "10000 per month", "monthly income 12000"
  const monthMatch = clean.match(/(?:monthly|per month|month|महिना|मासिक|प्रति माह).{0,15}?(\d{4,6})|(\d{4,6})\s*(?:per month|\/month|pm|दरमहा|प्रति माह)/i);
  if (monthMatch) {
    const mAmt = parseInt(monthMatch[1] || monthMatch[2], 10);
    res.monthlyIncome = mAmt;
    res.annualIncome = mAmt * 12;
    if (res.annualIncome <= 250000) res.incomeBand = 'bpl_low';
    return res;
  }

  // Annual numeric amount
  const annualMatch = clean.match(/(?:annual|yearly|income|उत्पन्न|आय).{0,15}?(\d{4,7})/i);
  if (annualMatch) {
    const amt = parseInt(annualMatch[1], 10);
    if (amt >= 5000) {
      res.annualIncome = amt;
      if (amt <= 250000) res.incomeBand = 'bpl_low';
    }
  }

  return res;
}

export function extractProfileUpdates(userQuery, prevProfile = INITIAL_USER_PROFILE, pendingFollowUp = null) {
  const q = normalizeDigits(userQuery.toLowerCase().trim());
  const profile = {
    ...INITIAL_USER_PROFILE,
    ...prevProfile,
    categories: [...(prevProfile?.categories || [])]
  };
  const currentMessageCategories = [];

  // 1. State detection
  const detectedState = detectState(q);
  if (detectedState) {
    profile.state = detectedState;
  }

  // 2. Age & Child Age
  const ageInfo = parseAgeInfo(q, pendingFollowUp);
  if (ageInfo.age !== null) {
    profile.age = ageInfo.age;
    if (ageInfo.age >= 60) {
      addUniqueCategory(profile.categories, 'senior');
    }
  }
  if (ageInfo.childAge !== null) {
    profile.childAge = ageInfo.childAge;
    addUniqueCategory(profile.categories, 'parent_child');
    addUniqueCategory(currentMessageCategories, 'parent_child');
  }

  // 3. Gender detection
  if (/\b(girl|woman|women|female|lady|ladies|mother|mom|pregnant|maternity|widow|wife|daughter|sister|mahila|stree|mulgi|ladki|aurat|bai)\b|महिला|मुलगी|लड़की|औरत|स्त्री|गर्भवती|विधवा|आई|माँ|बेटी|बहन/i.test(q)) {
    // Distinguish "my daughter / girl child" vs "I am a girl / woman"
    if (/\b(my daughter|girl child|baby girl|for my girl)\b|माझ्या मुलीसाठी|माझी मुलगी|मेरी बेटी/i.test(q)) {
      profile.childGender = 'female';
      addUniqueCategory(profile.categories, 'parent_child');
      addUniqueCategory(currentMessageCategories, 'parent_child');
    } else {
      profile.gender = 'female';
      addUniqueCategory(profile.categories, 'women');
      addUniqueCategory(currentMessageCategories, 'women');
    }
  } else if ((/\b(boy|man|men|male|husband|father|mr)\b|पुरुष|मुलगा|लड़का/i.test(q)) && !(/\b(my son)\b|माझा मुलगा|मेरा बेटा/i.test(q))) {
    profile.gender = 'male';
  }

  if (/\b(pregnant|pregnancy|lactating|newborn|maternity|delivery)\b|गर्भवती|प्रसूती|मातृत्व|स्तनदा/i.test(q)) {
    profile.gender = 'female';
    profile.pregnantOrNewMother = true;
    addUniqueCategory(profile.categories, 'women');
    addUniqueCategory(profile.categories, 'parent_child');
    addUniqueCategory(currentMessageCategories, 'women');
  }

  // 4. Parent / Child welfare signals
  if (/\b(child|children|kid|kids|parent|parents|daughter|son|baby|infant|newborn|sukanya|balika)\b|अल्पवयीन|बालक|बालिका|मुलगा|मुलगी|बच्चा|बच्चे|पालक|माता-पिता|बेटी|बेटा/i.test(q)) {
    if (!/\b(i am a|i'm a)\b.*\b(girl|boy)\b/i.test(q) || ageInfo.childAge !== null || /\b(my|child|children|parent|daughter|son|baby|sukanya)\b|पालक|मुलांसाठी|बच्चों|मुलगी|बेटी|मुलगा|बेटा/i.test(q)) {
      addUniqueCategory(profile.categories, 'parent_child');
      addUniqueCategory(currentMessageCategories, 'parent_child');
    }
    if (/\b(daughter|girl child|sukanya)\b|मुलगी|बेटी|बालिका/i.test(q)) {
      profile.childGender = 'female';
    }
  }

  // 5. Student & Education signals
  if (/\b(student|students|studying|study|scholarship|scholarships|college|school|university|iti|diploma|degree|engineering|medical|fees|fee|education|vidyarthi|chhatravritti|shishyavrutti|nsp|vidyalaxmi)\b|विद्यार्थी|शिष्यवृत्ती|शिक्षण|शाळा|कॉलेज|छात्र|छात्रवृत्ति|पढ़ाई|स्कूल|फीस/i.test(q)) {
    addUniqueCategory(profile.categories, 'student');
    addUniqueCategory(currentMessageCategories, 'student');
    profile.occupation = profile.occupation || 'studying';

    if (/\b(college|university|degree|graduation|btech|engineering|medical|mba|post matric|diploma|iti|higher education|education loan)\b|कॉलेज|पदवी|महाविद्यालय|उच्च शिक्षण/i.test(q)) {
      profile.educationLevel = 'college';
    } else if (/\b(school|pre matric|class|std|10th|9th|8th)\b|शाळा|स्कूल|शालेय/i.test(q)) {
      profile.educationLevel = 'school';
    }
  }

  // 6. Farmer signals
  if (/\b(farmer|farmers|farming|agriculture|kisan|shetkari|crop|crops|bima|fasal|paddy|wheat|land|acre|hectare|7\/12|khasra)\b|शेतकरी|किसान|शेती|खेती|पीक|फसल|शेतजमीन|जमीन/i.test(q)) {
    addUniqueCategory(profile.categories, 'farmer');
    addUniqueCategory(currentMessageCategories, 'farmer');
    profile.occupation = 'farmer';

    if (/\b(tenant|sharecropper|lease|rented land|no land|don't own land|do not own|landless)\b|बटाई|किराये|खंडाने|जमीन नाही|जमीन नहीं|भूमिहीन/i.test(q)) {
      profile.landOwner = false;
    } else if (/\b(own land|own agricultural|have land|acre|hectare|7\/12|khasra|khatauni|landowner)\b|मालकीची|स्वतःची जमीन|खुद की जमीन|मेरे नाम पर जमीन|माझ्या नावावर जमीन|माझ्या नावावर शेतजमीन|जमीन आहे|जमीन है|एकड़|हेक्टेयर|एकर/i.test(q)) {
      profile.landOwner = true;
    } else if (pendingFollowUp === 'farmer_details' && (/\b(yes|haan|hoy)\b/i.test(q) || /होय|हाँ/.test(q))) {
      profile.landOwner = true;
    } else if (pendingFollowUp === 'farmer_details' && (/\b(no|nahi)\b/i.test(q) || /नाही|नहीं/.test(q))) {
      profile.landOwner = false;
    }
  } else if (pendingFollowUp === 'farmer_details') {
    if (/\b(own|yes|acre|hectare|7\/12)\b|होय|हाँ|स्वतःची|जमीन आहे|जमीन है/i.test(q)) profile.landOwner = true;
    if (/\b(tenant|sharecropper|lease|no land)\b|नाही|नहीं|खंडाने|बटाई|जमीन नाही|जमीन नहीं/i.test(q)) profile.landOwner = false;
  }

  // 7. Employed vs Unemployed vs Self-Employed
  if (/\b(unemployed|jobless|no job|looking for job|need job|seeking job|job seeker|fresher|berozgar|skill training|pmkvy|mgnrega)\b|बेरोजगार|काम नाही|नोकरी हवी|नौकरी चाहिए|रोजगार चाहिए/i.test(q)) {
    addUniqueCategory(profile.categories, 'unemployed');
    addUniqueCategory(currentMessageCategories, 'unemployed');
    profile.occupation = 'unemployed';
  }

  if (/\b(salaried|employee|employed|office|company job|pf|epf|epfo|working in|private job|government job|factory worker|unorganised worker|domestic worker|daily wage|labour|labor|mazdoor|kamgar|shram yogi)\b|पगारदार|कर्मचारी|नोकरी करत|नौकरी करता|नौकरी करती|कामगार|मजदूर|श्रमिक/i.test(q)) {
    addUniqueCategory(profile.categories, 'employed');
    addUniqueCategory(currentMessageCategories, 'employed');
    if (/\b(unorganised|unorganized|domestic|daily wage|labour|labor|driver|helper|mazdoor|kamgar)\b|श्रमिक|मजदूर|असंघटित/i.test(q)) {
      profile.occupation = 'unorganised_worker';
    } else {
      profile.occupation = 'salaried';
    }
  }

  if (/\b(self employed|self-employed|business|startup|shop|shopkeeper|store|msme|mudra|loan for business|entrepreneur|trade|artisan|craftsman|vishwakarma|tailor|carpenter|potter|barber|blacksmith|goldsmith|cobbler|mason|street vendor|vendor|hawker|thela)\b|व्यवसाय|स्वयंरोजगार|स्वरोजगार|दुकान|उद्योग|व्यापार|कारागीर|कारीगर|शिंपी|दर्जी|सुतार|बढ़ई|फेरीवाला|पथविक्रेता/i.test(q)) {
    addUniqueCategory(profile.categories, 'self_employed');
    addUniqueCategory(currentMessageCategories, 'self_employed');
    profile.occupation = 'self_employed';

    if (/\b(artisan|vishwakarma|tailor|carpenter|potter|barber|blacksmith|goldsmith|cobbler|mason)\b|कारागीर|कारीगर|शिंपी|दर्जी|सुतार|बढ़ई|कुम्हार|लोहार|सोनार/i.test(q)) {
      profile.artisanTrade = true;
    }
    if (/\b(street vendor|vendor|hawker|thela|cart|svanidhi)\b|फेरीवाला|पथविक्रेता|रेहड़ी|ठेला/i.test(q)) {
      profile.streetVendor = true;
    }
  }

  // 8. Senior citizen / Pension signals
  if (/\b(senior citizen|senior|elderly|old age|retired|pension|pensioner|ignoaps|scss)\b|वय वंदना|ज्येष्ठ|वृद्ध|बुजुर्ग|वरिष्ठ|पेन्शन|पेंशन|निवृत्तीवेतन/i.test(q)) {
    if (/\b(senior|elderly|old age|retired)\b|ज्येष्ठ|वृद्ध|बुजुर्ग|वरिष्ठ|निवृत्त/i.test(q)) {
      addUniqueCategory(profile.categories, 'senior');
      addUniqueCategory(currentMessageCategories, 'senior');
      if (!profile.occupation) profile.occupation = 'retired';
    }
  }

  // 9. Documents & Public Services signals
  if (/\b(aadhaar|aadhar|uidai|voter|epic|election card|digilocker|income certificate|caste certificate|domicile|birth certificate|death certificate|ration card|passport|certificate|public service|serviceplus|documents required|document)\b|आधार|मतदार|वोटर|डिजिलॉकर|दाखला|प्रमाणपत्र|कागदपत्रे|दस्तावेज|रेशन कार्ड|राशन कार्ड/i.test(q)) {
    addUniqueCategory(profile.categories, 'documents');
    addUniqueCategory(currentMessageCategories, 'documents');
  }

  // 10. Rural / Urban area
  if (/\b(village|rural|gram panchayat|gramin)\b|गाँव|गांव|ग्रामीण/i.test(q)) {
    profile.areaType = 'rural';
  } else if (/\b(city|urban|town|municipal|metro)\b|शहर|शहरी|नगर/i.test(q)) {
    profile.areaType = 'urban';
  }

  // 11. Income updates
  const inc = parseIncomeInfo(q);
  if (inc.annualIncome !== null) profile.annualIncome = inc.annualIncome;
  if (inc.monthlyIncome !== null) profile.monthlyIncome = inc.monthlyIncome;
  if (inc.incomeBand !== null) profile.incomeBand = inc.incomeBand;

  return { profile, currentMessageCategories };
}

// Check whether a single scheme matches the user's known profile,
// and record explicit eligibility mismatches or verification notes.
function evaluateSchemeForProfile(scheme, profile, lang) {
  const r = scheme.rules || {};
  const details = scheme[lang] || scheme.en;

  // 1. State check
  if (Array.isArray(r.states) && profile.state && profile.state !== 'All') {
    if (!r.states.includes(profile.state)) {
      return {
        eligible: false,
        reason:
          lang === 'mr'
            ? `${details.name} ही योजना फक्त ${r.states.join(', ')} राज्यापुरती मर्यादित आहे.`
            : lang === 'hi'
            ? `${details.name} केवल ${r.states.join(', ')} राज्य के निवासियों के लिए है।`
            : `${details.name} is only for residents of ${r.states.join(', ')}.`
      };
    }
  }

  // 2. Gender check
  if (Array.isArray(r.genders) && profile.gender && !r.genders.includes(profile.gender)) {
    return { eligible: false, reason: null }; // Quietly filter out opposite-gender schemes
  }

  // 3. Age check (unless scheme is universal from another age or parent-held for child)
  if (profile.age !== null && !r.maxChildAge) {
    if (r.minAge && profile.age < r.minAge) {
      return {
        eligible: false,
        reason:
          lang === 'mr'
            ? `${details.name}: यासाठी किमान वय ${r.minAge} वर्षे आवश्यक आहे (तुमचे वय ${profile.age} वर्षे आहे).`
            : lang === 'hi'
            ? `${details.name}: इसके लिए न्यूनतम आयु ${r.minAge} वर्ष आवश्यक है (आपकी आयु ${profile.age} वर्ष है)।`
            : `${details.name}: Requires minimum age ${r.minAge} (your age is ${profile.age}), so you do not qualify yet.`
      };
    }
    if (r.maxAge && profile.age > r.maxAge) {
      return {
        eligible: false,
        reason:
          lang === 'mr'
            ? `${details.name}: ही योजना ${r.minAge || 18} ते ${r.maxAge} वयोगटासाठी आहे (तुमचे वय ${profile.age} वर्षे असल्याने लागू होत नाही).`
            : lang === 'hi'
            ? `${details.name}: यह योजना ${r.minAge || 18} से ${r.maxAge} वर्ष की आयु के लिए है (आयु ${profile.age} वर्ष होने के कारण पात्र नहीं)।`
            : `${details.name}: Entry age limit is ${r.minAge || 18}–${r.maxAge} years, so at age ${profile.age} you do not qualify.`
      };
    }
  }

  // 4. Child age/gender check (for Sukanya Samriddhi Yojana)
  if (r.maxChildAge !== undefined) {
    if (profile.childGender && profile.childGender !== r.childGender) {
      return {
        eligible: false,
        reason:
          lang === 'mr'
            ? `${details.name}: ही बचत योजना फक्त मुलीसाठी आहे.`
            : lang === 'hi'
            ? `${details.name}: यह बचत योजना केवल बालिका (बेटी) के लिए है।`
            : `${details.name}: This savings scheme is strictly for a girl child.`
      };
    }
    if (profile.childAge !== null && profile.childAge > r.maxChildAge) {
      return {
        eligible: false,
        reason:
          lang === 'mr'
            ? `${details.name}: खाते उघडताना मुलीचे वय १० वर्षांपेक्षा कमी असणे आवश्यक आहे.`
            : lang === 'hi'
            ? `${details.name}: खाता खोलते समय बालिका की आयु 10 वर्ष से कम होनी चाहिए।`
            : `${details.name}: The girl child must be under 10 years old at the time of opening.`
      };
    }
  }

  // 5. Land ownership check (farmers)
  if (r.requiresLand && profile.landOwner === false) {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: यासाठी स्वतःच्या नावावर शेतजमीन असणे आवश्यक आहे (भाडेपट्टा/भूमिहीन शेतकऱ्यांसाठी लागू नाही).`
          : lang === 'hi'
          ? `${details.name}: इसके लिए स्वयं के नाम पर खेती योग्य जमीन होना अनिवार्य है (बटाईदार/भूमिहीन किसानों के लिए लागू नहीं)।`
          : `${details.name}: Requires cultivable agricultural land in your own/family name, so tenant/landless farmers do not qualify.`
    };
  }

  // 6. Income & Taxpayer checks
  if (r.incomeTaxExcluded && profile.incomeBand === 'taxpayer') {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: आयकर भरणारे नागरिक या योजनेसाठी पात्र नाहीत.`
          : lang === 'hi'
          ? `${details.name}: आयकर दाता इस योजना के लिए पात्र नहीं हैं।`
          : `${details.name}: Income-tax payers are excluded from this scheme.`
    };
  }

  if (r.maxIncomeAnnual && profile.annualIncome !== null && profile.annualIncome > r.maxIncomeAnnual) {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: कौटुंबिक वार्षिक उत्पन्न मर्यादा ₹${r.maxIncomeAnnual.toLocaleString('en-IN')} आहे.`
          : lang === 'hi'
          ? `${details.name}: पारिवारिक वार्षिक आय सीमा ₹${r.maxIncomeAnnual.toLocaleString('en-IN')} है।`
          : `${details.name}: Annual family income must not exceed ₹${r.maxIncomeAnnual.toLocaleString('en-IN')}.`
    };
  }

  if (r.maxIncomeMonthly && profile.monthlyIncome !== null && profile.monthlyIncome > r.maxIncomeMonthly) {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: मासिक उत्पन्न ₹${r.maxIncomeMonthly.toLocaleString('en-IN')} किंवा त्यापेक्षा कमी असणे आवश्यक आहे.`
          : lang === 'hi'
          ? `${details.name}: मासिक आय ₹${r.maxIncomeMonthly.toLocaleString('en-IN')} या उससे कम होनी चाहिए।`
          : `${details.name}: Monthly income must be ₹${r.maxIncomeMonthly.toLocaleString('en-IN')} or less.`
    };
  }

  // 7. Salaried vs unorganised worker check
  if (scheme.id === 'epfo-services' && profile.occupation && profile.occupation !== 'salaried') {
    return { eligible: false, reason: null };
  }
  if (scheme.id === 'pm-sym' && profile.occupation === 'salaried') {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: EPFO/ESIC पगारदार कर्मचारी या योजनेसाठी पात्र नसतात.`
          : lang === 'hi'
          ? `${details.name}: EPFO/ESIC से जुड़े वेतनभोगी कर्मचारी इस योजना के पात्र नहीं हैं।`
          : `${details.name}: Workers covered under EPFO/ESIC are excluded from PM-SYM.`
    };
  }

  // 8. Street vendor / Artisan specificity
  if (scheme.id === 'pm-svanidhi' && profile.occupation === 'self_employed' && !profile.streetVendor && profile.artisanTrade) {
    return { eligible: false, reason: null };
  }
  if (scheme.id === 'pm-svanidhi' && profile.areaType === 'rural' && !profile.streetVendor) {
    return { eligible: false, reason: null };
  }
  if (scheme.id === 'mgnrega-jobs' && profile.areaType === 'urban') {
    return {
      eligible: false,
      reason:
        lang === 'mr'
          ? `${details.name}: ही योजना फक्त ग्रामीण भागातील कुटुंबांसाठी आहे.`
          : lang === 'hi'
          ? `${details.name}: यह योजना केवल ग्रामीण परिवारों के लिए है।`
          : `${details.name}: MGNREGA applies strictly to rural households.`
    };
  }

  // 9. Ayushman Bharat for under-70 needs SECC/Ration check; for 70+ it's universal
  if (scheme.id === 'ayushman-bharat' && profile.age !== null && profile.age < 70 && !profile.categories.includes('senior') && profile.incomeBand === 'taxpayer') {
    return { eligible: false, reason: null };
  }

  // 10. Contextual relevance for maternity (PMMVY) & state-specific Ladki Bahin
  if (scheme.id === 'pmmvy-maternity' && !profile.pregnantOrNewMother && !(profile.childAge !== null && profile.childAge <= 1)) {
    return { eligible: false, reason: null };
  }
  if (scheme.id === 'ladki-bahin-mh' && !profile.gender && profile.categories.includes('parent_child') && !profile.categories.includes('women')) {
    return { eligible: false, reason: null };
  }

  return { eligible: true, reason: null };
}

function findDirectNamedSchemes(q) {
  const matches = [];
  const nameMap = [
    { id: 'pm-kisan', re: /\bpm[\s-]?kisan\b|किसान सम्मान|किसान सन्मान/i },
    { id: 'namo-shetkari-mh', re: /\bnamo\s*shetkari\b|नमो शेतकरी/i },
    { id: 'pm-fasal-bima', re: /\bfasal\s*bima\b|\bpmfby\b|फसल बीमा|पीक विमा/i },
    { id: 'pm-kmy', re: /\bmaandhan\b|\bpm[\s-]?kmy\b|किसान मानधन/i },
    { id: 'nsp-scholarship', re: /\bnsp\b|national scholarship|राष्ट्रीय छात्रवृत्ति|राष्ट्रीय शिष्यवृत्ती/i },
    { id: 'pm-vidyalaxmi', re: /\bvidyalaxmi\b|\bvidya\s*lakshmi\b|विद्यालक्ष्मी/i },
    { id: 'sukanya-samriddhi', re: /\bsukanya\b|\bssy\b|सुकन्या/i },
    { id: 'pmmvy-maternity', re: /\bpmmvy\b|matru\s*vandana|मातृ वंदना/i },
    { id: 'ladki-bahin-mh', re: /\bladki\s*bahin\b|लाडकी बहीण|लाडकी बहन/i },
    { id: 'pm-ujjwala', re: /\bujjwala\b|\bpmuy\b|उज्ज्वला/i },
    { id: 'epfo-services', re: /\bepf\b|\bepfo\b|\buan\b|ईपीएफओ/i },
    { id: 'pm-sym', re: /\bpm[\s-]?sym\b|shram\s*yogi|श्रम योगी/i },
    { id: 'atal-pension', re: /\batal\s*pension\b|\bapy\b|अटल पेंशन|अटल पेन्शन/i },
    { id: 'pmkvy-skill', re: /\bpmkvy\b|skill india|कौशल विकास|कौशल्य विकास/i },
    { id: 'ncs-employment', re: /\bncs\b|national career service/i },
    { id: 'mgnrega-jobs', re: /\bmgnrega\b|\bnrega\b|मनरेगा|रोहयो/i },
    { id: 'ignoaps-pension', re: /\bignoaps\b|\bnsap\b|old age pension|वृद्धावस्था पेंशन|वृद्धापकाळ निवृत्तीवेतन/i },
    { id: 'scss-senior', re: /\bscss\b|senior citizen.*saving|वरिष्ठ नागरिक बचत/i },
    { id: 'sanjay-gandhi-niradhar', re: /\bsanjay gandhi\b|निराधार अनुदान/i },
    { id: 'ayushman-bharat', re: /\bayushman\b|\bpmjay\b|vay vandana|आयुष्मान/i },
    { id: 'pm-mudra', re: /\bmudra\b|\bpmmy\b|\bjansamarth\b|मुद्रा योजना/i },
    { id: 'pm-vishwakarma', re: /\bvishwakarma\b|विश्वकर्मा/i },
    { id: 'pm-svanidhi', re: /\bsvanidhi\b|स्वनिधि|स्वनिधी/i },
    { id: 'pm-awas-gramin', re: /\bawas\b|\bpmay\b|आवास योजना|घरकुल/i },
    { id: 'serviceplus-certs', re: /\bserviceplus\b|income certificate|caste certificate|domicile|birth certificate|उत्पन्नाचा दाखला|जातीचा दाखला|आय प्रमाण|जाति प्रमाण/i },
    { id: 'digilocker-docs', re: /\bdigilocker\b|डिजिलॉकर/i },
    { id: 'uidai-aadhaar', re: /\baadhaar\b|\baadhar\b|\buidai\b|आधार कार्ड/i },
    { id: 'nvsp-voter', re: /\bvoter\s*id\b|\bepic\b|\bform\s*6\b|मतदार ओळखपत्र|वोटर आईडी/i }
  ];

  for (const item of nameMap) {
    if (item.re.test(q)) {
      const found = SCHEMES.find((s) => s.id === item.id);
      if (found) matches.push(found);
    }
  }
  return matches;
}

// Determine which critical details are missing so we ask helpful follow-up questions
// instead of dumping unrelated schemes prematurely.
function checkMissingClarification(profile, currentCategories, q, lang) {
  const bypassKeywords = /\b(show all|list all|tell me all|anyway|just show)\b|सर्व दाखवा|सभी दिखाएं/i;
  if (bypassKeywords.test(q)) return null;

  const activeCats = currentCategories.length > 0 ? currentCategories : profile.categories;

  // 1. User mentioned gender/age like "I am an 18-year-old girl" without state or activity/category
  const onlyDemographic =
    (profile.gender !== null || profile.age !== null) &&
    !activeCats.some((c) => ['student', 'farmer', 'employed', 'unemployed', 'self_employed', 'parent_child', 'documents'].includes(c)) &&
    !profile.pregnantOrNewMother;

  if (onlyDemographic && profile.age !== null && profile.age < 60 && (!profile.state || !profile.occupation)) {
    if (lang === 'mr') {
      return {
        text: `समजले — तुमचे वय ${profile.age} वर्षे आहे${profile.gender === 'female' ? ' (महिला/तरुणी)' : ''}. तुम्हाला अचूक पात्र सरकारी योजना सुचवण्यासाठी कृपया सांगा:\n\n1. तुम्ही कोणत्या **राज्यात** राहता?\n2. तुम्ही सध्या **शिक्षण घेत आहात (विद्यार्थी)**, **नोकरी करत आहात**, **कौशल्य/कामाच्या शोधात आहात**, की **स्वतःचा व्यवसाय** करू इच्छिता?`,
        followUpKey: 'women_details',
        quickOptions: [
          'मी महाराष्ट्रात राहते आणि कॉलेजमध्ये शिकत आहे',
          'मी नोकरी किंवा कौशल्य प्रशिक्षण शोधत आहे',
          'मी घरगुती / स्वतःचा व्यवसाय सुरू करू इच्छिते',
          'इतर राज्य (State)'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: `समझ गया — आपकी आयु ${profile.age} वर्ष है${profile.gender === 'female' ? ' (युवती/महिला)' : ''}। आपके लिए बिल्कुल सही सरकारी योजनाएं बताने हेतु कृपया यह बताएं:\n\n1. आप किस **राज्य** में रहते हैं?\n2. आप अभी **पढ़ाई कर रहे हैं (छात्र)**, **नौकरी कर रहे हैं**, **कौशल प्रशिक्षण / रोजगार की तलाश में हैं**, या **अपना व्यवसाय** शुरू करना चाहते हैं?`,
        followUpKey: 'women_details',
        quickOptions: [
          'मैं महाराष्ट्र से हूँ और कॉलेज में पढ़ रही हूँ',
          'मैं कौशल प्रशिक्षण या नौकरी ढूंढ रही हूँ',
          'मैं खुद का व्यवसाय शुरू करना चाहती हूँ',
          'अन्य राज्य (Other State)'
        ]
      };
    }
    return {
      text: `Got it — I understand you are ${profile.age} years old${profile.gender === 'female' ? ' (female)' : profile.gender === 'male' ? ' (male)' : ''}. To recommend schemes you actually qualify for rather than guessing, could you please share:\n\n1. Which **State** do you live in?\n2. Are you currently **studying**, **working**, **looking for a job/skill training**, or **planning a small business**?`,
      followUpKey: 'women_details',
      quickOptions: [
        'I live in Maharashtra and I am studying in college',
        'I am looking for skill training or a job',
        'I want to start a small business / self-employment',
        'I live in another state'
      ]
    };
  }

  // 2. Farmer query without State or Land ownership details
  if (activeCats.includes('farmer') && (profile.state === null || profile.landOwner === null)) {
    const missingParts = [];
    if (!profile.state) {
      missingParts.push(lang === 'mr' ? 'तुमचे राज्य (उदा. महाराष्ट्र, उत्तर प्रदेश इ.)' : lang === 'hi' ? 'आपका राज्य (जैसे महाराष्ट्र, उत्तर प्रदेश आदि)' : 'Which State you farm in');
    }
    if (profile.landOwner === null) {
      missingParts.push(lang === 'mr' ? 'तुमच्या नावावर स्वतःची शेतजमीन आहे की तुम्ही खंडाने/वाट्याने शेती करता?' : lang === 'hi' ? 'क्या आपके नाम पर खुद की खेती योग्य जमीन है या आप बटाई/किराए पर खेती करते हैं?' : 'Whether you own agricultural land in your name or farm as a tenant/sharecropper');
    }

    if (lang === 'mr') {
      return {
        text: `मी शेतकरी योजनांसाठी अचूक मदत करू शकतो. योग्य योजना सुचवण्यापूर्वी कृपया सांगा:\n\n${missingParts.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n*(पर्यायी: पेन्शन पात्रतेसाठी तुमचे वयही सांगू शकता.)*`,
        followUpKey: 'farmer_details',
        quickOptions: [
          'मी महाराष्ट्रातील असून माझ्या नावावर शेतजमीन आहे',
          'माझ्या नावावर जमीन आहे (इतर राज्य)',
          'मी खंडाने / वाट्याने शेती करतो (जमीन नाही)'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: `मैं आपको सही किसान योजनाएं बताने में मदद कर सकता हूँ। कृपया पहले यह बताएं:\n\n${missingParts.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n*(वैकल्पिक: किसान पेंशन की जांच के लिए अपनी उम्र भी बता सकते हैं।)*`,
        followUpKey: 'farmer_details',
        quickOptions: [
          'मैं महाराष्ट्र से हूँ और मेरे नाम पर जमीन है',
          'मेरे नाम पर खेती की जमीन है (अन्य राज्य)',
          'मैं बटाई या किराए पर खेती करता हूँ (जमीन नहीं है)'
        ]
      };
    }
    return {
      text: `I can match you with the exact farmer schemes you qualify for. Before showing schemes, could you please tell me:\n\n${missingParts.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n*(Optional: your approximate age, so I can also check farmer pension eligibility.)*`,
      followUpKey: 'farmer_details',
      quickOptions: [
        'Maharashtra, and I own agricultural land',
        'Other state, and I own agricultural land',
        'I am a tenant / sharecropper farmer (no land in my name)'
      ]
    };
  }

  // 3. Pension query without age
  const askedPension = /\b(pension|पेन्शन|पेंशन|निवृत्तीवेतन)\b/i.test(q);
  if (askedPension && profile.age === null) {
    if (lang === 'mr') {
      return {
        text: 'तुम्हाला योग्य पेन्शन योजना सुचवण्यासाठी कृपया तुमचे **वय**, **काम/व्यवसाय** (शेतकरी, कामगार, की निवृत्त), आणि **राज्य** सांगा:',
        followUpKey: 'age',
        quickOptions: [
          'वय ६० वर्षे किंवा अधिक (ज्येष्ठ नागरिक)',
          'वय १८ ते ४० वर्षे (असंघटित कामगार / शेतकरी)',
          'वय ६५+ आणि महाराष्ट्र रहिवासी'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'सही पेंशन योजना बताने के लिए कृपया अपनी **उम्र**, **कार्य/व्यवसाय** (किसान, कामगार या सेवानिवृत्त) और **राज्य** बताएं:',
        followUpKey: 'age',
        quickOptions: [
          '60 वर्ष या उससे अधिक (वरिष्ठ नागरिक)',
          '18 से 40 वर्ष (किसान या असंगठित कामगार)',
          '65+ वर्ष और महाराष्ट्र निवासी'
        ]
      };
    }
    return {
      text: 'To guide you to the right pension scheme, could you share your **age**, **work status** (farmer, unorganised worker, salaried, or retired), and **state**?',
      followUpKey: 'age',
      quickOptions: [
        '60 years or above (Senior citizen)',
        '18 to 40 years (Farmer / Unorganised worker)',
        '65+ years living in Maharashtra'
      ]
    };
  }

  // 4. Student query without education level
  if (activeCats.includes('student') && profile.educationLevel === null && profile.age === null) {
    if (lang === 'mr') {
      return {
        text: 'होय नक्कीच! विद्यार्थ्यांसाठी शासकीय शिष्यवृत्ती व शैक्षणिक मदत उपलब्ध आहे. अचूक योजना सुचवण्यासाठी कृपया सांगा — तुम्ही **शाळेत** आहात की **कॉलेज/उच्च शिक्षणात**, आणि तुमचे राज्य कोणते?',
        followUpKey: 'student_details',
        quickOptions: [
          'मी कॉलेज / उच्च शिक्षण घेत आहे',
          'मी शालेय विद्यार्थी आहे',
          'मला उच्च शिक्षणासाठी कर्ज (Education Loan) हवे आहे'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'हाँ बिल्कुल! विद्यार्थियों के लिए सरकारी छात्रवृत्ति व शिक्षा सहायता योजनाएं उपलब्ध हैं। सटीक जानकारी के लिए कृपया बताएं — आप **स्कूल** में पढ़ते हैं या **कॉलेज/उच्च शिक्षा** में, और किस राज्य से हैं?',
        followUpKey: 'student_details',
        quickOptions: [
          'मैं कॉलेज / उच्च शिक्षा का छात्र हूँ',
          'मैं स्कूल का विद्यार्थी हूँ',
          'मुझे उच्च शिक्षा ऋण (Education Loan) की जानकारी चाहिए'
        ]
      };
    }
    return {
      text: 'Yes, verified government schemes and scholarships are available for students! To recommend the most accurate ones, are you currently in **school** or **college/higher education**, and which **state** are you from?',
      followUpKey: 'student_details',
      quickOptions: [
        'I am in college / higher education',
        'I am a school student',
        'I need higher education loan support'
      ]
    };
  }

  // 5. Child / Parent query without child age or gender
  if (activeCats.includes('parent_child') && profile.childAge === null && !profile.pregnantOrNewMother && !activeCats.includes('student')) {
    if (lang === 'mr') {
      return {
        text: 'मुलांच्या कल्याणासाठी आणि पालकांसाठी अचूक योजना सांगता याव्यात म्हणून कृपया **मुलाचे/मुलीचे वय**, **मुलगा आहे की मुलगी**, आणि तुम्हाला **बचत, शिक्षण की आरोग्य/मातृत्व** योजना हवी आहे ते सांगा:',
        followUpKey: 'child_details',
        quickOptions: [
          'माझी मुलगी १० वर्षांपेक्षा लहान आहे (बचत योजना)',
          'शाळकरी मुलासाठी शिष्यवृत्ती हवी आहे',
          'गर्भवती माता किंवा नवजात बाळासाठी योजना'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'बच्चों और माता-पिता के लिए सही योजना बताने हेतु कृपया **बच्चे की उम्र**, **बेटा है या बेटी**, और आप **बचत, पढ़ाई या मातृत्व/पोषण** योजना खोज रहे हैं, यह बताएं:',
        followUpKey: 'child_details',
        quickOptions: [
          'मेरी बेटी 10 वर्ष से छोटी है (बचत योजना)',
          'स्कूल जाने वाले बच्चे के लिए छात्रवृत्ति',
          'गर्भवती महिला / नवजात शिशु सहायता योजना'
        ]
      };
    }
    return {
      text: 'To recommend the right child & parent welfare scheme, could you share your **child\'s age**, whether it is a **girl or boy**, and whether you are looking for **savings, school scholarship, or maternity/infant care**?',
      followUpKey: 'child_details',
      quickOptions: [
        'My daughter is under 10 years old (savings scheme)',
        'School scholarship for my child',
        'Maternity & newborn child support'
      ]
    };
  }

  // 6. Unemployed query without clarification on rural/urban or goal
  if (activeCats.includes('unemployed') && profile.areaType === null && !/\b(skill|training|job|mgnrega|business|loan|कौशल्य|प्रशिक्षण|कौशल|मनरेगा|व्यवसाय)\b/i.test(q)) {
    if (lang === 'mr') {
      return {
        text: 'काम आणि रोजगारासाठी योग्य सरकारी योजना सुचवण्याकरता कृपया सांगा — तुम्ही **ग्रामीण भागात** राहता की **शहरी भागात**, आणि तुम्हाला **मोफत कौशल्य प्रशिक्षण**, **नोकरी शोध मदत**, की **स्वतःचा व्यवसाय** हवा आहे?',
        followUpKey: 'unemployed_details',
        quickOptions: [
          'मला मोफत कौशल्य प्रशिक्षण (Skill Training) व नोकरी हवी आहे',
          'मी ग्रामीण भागात राहतो (मनरेगा / रोजगार)',
          'मला छोटा व्यवसाय सुरू करण्यासाठी कर्ज हवे आहे'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'सही रोजगार योजना बताने के लिए कृपया बताएं — आप **ग्रामीण** क्षेत्र में रहते हैं या **शहरी** क्षेत्र में, और क्या आप **मुफ्त कौशल प्रशिक्षण**, **नौकरी की तलाश**, या **स्वरोजगार/व्यवसाय** शुरू करना चाहते हैं?',
        followUpKey: 'unemployed_details',
        quickOptions: [
          'मुझे मुफ्त कौशल प्रशिक्षण और नौकरी की तलाश है',
          'मैं ग्रामीण क्षेत्र से हूँ (मनरेगा / रोजगार)',
          'मैं छोटा व्यवसाय शुरू करने के लिए ऋण चाहता हूँ'
        ]
      };
    }
    return {
      text: 'To match you with the best employment support, do you live in a **rural or urban area**, and are you looking for **free skill training**, **job placement**, or **support to start a small business**?',
      followUpKey: 'unemployed_details',
      quickOptions: [
        'I want free skill training and job placement',
        'I live in a rural area looking for wage work',
        'I want to start a small business / self-employment'
      ]
    };
  }

  // 7. Self-employed query without business type
  if (activeCats.includes('self_employed') && !profile.artisanTrade && !profile.streetVendor && !/\b(loan|mudra|shop|startup|कर्ज|लोन|दुकान)\b/i.test(q)) {
    if (lang === 'mr') {
      return {
        text: 'स्वयंरोजगार व व्यवसाय योजनांसाठी कृपया सांगा — तुम्ही **पारंपरिक कारागीर** (सुतार, शिंपी, कुंभार, लोहार, न्हावी इ.), **पथविक्रेता/फेरीवाला**, की **इतर छोटे दुकान/व्यवसाय** चालवता किंवा सुरू करू इच्छिता?',
        followUpKey: 'business_details',
        quickOptions: [
          'मी पारंपरिक कारागीर आहे (शिंपी, सुतार, कुंभार इ.)',
          'मी शहरी फेरीवाला / पथविक्रेता आहे',
          'मला दुकान किंवा व्यवसायासाठी कर्ज (MUDRA) हवे आहे'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'सटीक व्यवसाय योजना बताने के लिए कृपया बताएं — क्या आप **पारंपरिक कारीगर** (बढ़ई, दर्जी, कुम्हार, लोहार, नाई आदि), **रेहड़ी-पटरी/पथ विक्रेता**, या **कोई दुकान/लघु व्यवसाय** चलाते हैं या शुरू करना चाहते हैं?',
        followUpKey: 'business_details',
        quickOptions: [
          'मैं पारंपरिक कारीगर हूँ (बढ़ई, दर्जी, कुम्हार आदि)',
          'मैं शहरी पथ विक्रेता / ठेला लगाता हूँ',
          'मुझे दुकान या व्यवसाय के लिए मुद्रा ऋण चाहिए'
        ]
      };
    }
    return {
      text: 'To recommend the best self-employment scheme, could you tell me what kind of work or business you do (or plan to start) — e.g., **traditional artisan/craftsperson**, **urban street vendor**, or **shop / micro-business loan**?',
      followUpKey: 'business_details',
      quickOptions: [
        'Traditional artisan (carpenter, tailor, potter, etc.)',
        'Urban street vendor / hawker',
        'Shop or small business needing a loan'
      ]
    };
  }

  // 8. Employed query without salaried vs unorganised distinction
  if (activeCats.includes('employed') && !profile.occupation && profile.age === null) {
    if (lang === 'mr') {
      return {
        text: 'काम करणाऱ्या नागरिकांसाठी योजना तुमचे **वय** आणि **कामाच्या प्रकारावर** अवलंबून असतात. तुम्ही **पगारदार कर्मचारी (PF/EPFO सह)** आहात की **असंघटित क्षेत्रातील कामगार**, आणि तुमचे वय किती आहे?',
        followUpKey: 'employed_details',
        quickOptions: [
          'मी पगारदार कर्मचारी आहे (PF / EPFO)',
          'मी असंघटित कामगार आहे (वय १८–४०, मासिक उत्पन्न ₹१५,००० पेक्षा कमी)'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'नौकरी करने वाले नागरिकों के लिए योजनाएं आपकी **उम्र** और **काम के प्रकार** पर निर्भर करती हैं। क्या आप **वेतनभोगी कर्मचारी (PF/EPFO)** हैं या **असंगठित क्षेत्र के कामगार**, और आपकी उम्र क्या है?',
        followUpKey: 'employed_details',
        quickOptions: [
          'मैं वेतनभोगी कर्मचारी हूँ (PF / EPFO)',
          'मैं असंगठित कामगार हूँ (आयु 18–40, मासिक आय ₹15,000 तक)'
        ]
      };
    }
    return {
      text: 'Schemes for working citizens depend on your work type and age. Are you a **salaried employee (with PF/EPFO)** or an **unorganised sector worker**, and roughly how old are you?',
      followUpKey: 'employed_details',
      quickOptions: [
        'I am a salaried employee (PF / EPFO)',
        'I am an unorganised worker (age 18–40, income under ₹15,000/month)'
      ]
    };
  }

  // 9. Senior citizen query without age or state
  if (activeCats.includes('senior') && profile.age === null && !/\b(ayushman|health|hospital|saving|scss|आरोग्य|बचत|स्वास्थ्य)\b/i.test(q)) {
    if (lang === 'mr') {
      return {
        text: 'ज्येष्ठ नागरिकांसाठी अनेक योजना वयाच्या ६०+, ६५+ आणि ७०+ नुसार वेगळ्या आहेत. कृपया तुमचे **अचूक वय** आणि **राज्य** सांगा:',
        followUpKey: 'senior_details',
        quickOptions: [
          'वय ७०+ वर्षे (आरोग्य व पेन्शन योजना)',
          'वय ६०–६९ वर्षे (महाराष्ट्र)',
          'वय ६०+ वर्षे (इतर राज्य)'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'वरिष्ठ नागरिकों की योजनाएं 60+, 65+ और 70+ आयु के अनुसार अलग होती हैं। कृपया अपनी **आयु** और **राज्य** बताएं:',
        followUpKey: 'senior_details',
        quickOptions: [
          'आयु 70+ वर्ष (स्वास्थ्य एवं पेंशन योजना)',
          'आयु 60–69 वर्ष (महाराष्ट्र)',
          'आयु 60+ वर्ष (अन्य राज्य)'
        ]
      };
    }
    return {
      text: 'Senior citizen schemes vary by exact age bracket (60+, 65+, and 70+) and state. Could you share your **exact age** and **state**?',
      followUpKey: 'senior_details',
      quickOptions: [
        'Age 70+ (Health cover & Pension)',
        'Age 60–69 in Maharashtra',
        'Age 60+ in another state'
      ]
    };
  }

  // 10. Women query without age/state/situation
  if (activeCats.includes('women') && activeCats.length === 1 && (profile.age === null || profile.state === null) && !profile.pregnantOrNewMother) {
    if (lang === 'mr') {
      return {
        text: 'महिलांसाठी अचूक योजना सांगता याव्यात म्हणून कृपया तुमचे **वय**, **राज्य** आणि सध्याची परिस्थिती (उदा. विद्यार्थी, गृहिणी, गर्भवती माता, की स्वतःचा व्यवसाय) सांगा:',
        followUpKey: 'women_details',
        quickOptions: [
          'वय २१–६५, महाराष्ट्र (मासिक आर्थिक मदत)',
          'गर्भवती महिला / माता',
          'स्वतःचा छोटा व्यवसाय / स्वयंरोजगार',
          'अल्प उत्पन्न कुटुंब (मोफत LPG गॅस)'
        ]
      };
    }
    if (lang === 'hi') {
      return {
        text: 'महिलाओं के लिए सटीक योजनाएं बताने हेतु कृपया अपनी **उम्र**, **राज्य** और स्थिति (छात्रा, गृहिणी, गर्भवती माता या स्वरोजगार) बताएं:',
        followUpKey: 'women_details',
        quickOptions: [
          'आयु 21–65, महाराष्ट्र (मासिक सहायता)',
          'गर्भवती महिला / माता',
          'खुद का छोटा व्यवसाय / रोजगार',
          'गरीब परिवार (मुफ्त रसोई गैस)'
        ]
      };
    }
    return {
      text: 'To identify the right schemes for women, could you share your **age**, **state**, and current situation (e.g., student, homemaker, pregnant/new mother, or looking for work/business)?',
      followUpKey: 'women_details',
      quickOptions: [
        'Age 21–65 living in Maharashtra',
        'Pregnant woman or new mother',
        'Looking to start a business or skill training',
        'Low-income household needing LPG gas support'
      ]
    };
  }

  return null;
}

function buildProfileSummaryLabel(profile, lang) {
  const parts = [];
  if (profile.age !== null) {
    parts.push(lang === 'mr' ? `वय: ${profile.age}` : lang === 'hi' ? `आयु: ${profile.age}` : `Age ${profile.age}`);
  }
  if (profile.gender === 'female') {
    parts.push(lang === 'mr' ? 'महिला' : lang === 'hi' ? 'महिला' : 'Female');
  } else if (profile.gender === 'male') {
    parts.push(lang === 'mr' ? 'पुरुष' : lang === 'hi' ? 'पुरुष' : 'Male');
  }
  if (profile.state) {
    parts.push(profile.state);
  }
  if (profile.occupation) {
    const occMap = {
      studying: { en: 'Student', hi: 'विद्यार्थी', mr: 'विद्यार्थी' },
      farmer: { en: 'Farmer', hi: 'किसान', mr: 'शेतकरी' },
      salaried: { en: 'Salaried', hi: 'वेतनभोगी', mr: 'पगारदार' },
      unorganised_worker: { en: 'Unorganised Worker', hi: 'असंगठित कामगार', mr: 'असंघटित कामगार' },
      unemployed: { en: 'Job Seeker', hi: 'रोजगार इच्छुक', mr: 'काम शोधत असलेले' },
      self_employed: { en: 'Self-Employed', hi: 'स्वरोजगार', mr: 'स्वयंरोजगार' },
      retired: { en: 'Senior / Retired', hi: 'वरिष्ठ / सेवानिवृत्त', mr: 'ज्येष्ठ / निवृत्त' }
    };
    if (occMap[profile.occupation]) {
      parts.push(occMap[profile.occupation][lang] || occMap[profile.occupation].en);
    }
  }
  return parts.join(' • ');
}

export function generateAssistantResponse(userQuery, activeLang = 'en', conversationContext = {}, hasAttachment = false) {
  const lang = (!activeLang || activeLang === 'en')
    ? detectLanguage(userQuery, 'en')
    : activeLang;

  const q = userQuery.toLowerCase().trim();
  const prevProfile = conversationContext.userProfile || INITIAL_USER_PROFILE;
  const pendingFollowUp = conversationContext.pendingFollowUp || null;

  // 1. Form Photo Assistance (Preserve existing feature!)
  const isFormQuery =
    hasAttachment ||
    /\b(form|fill|how to fill)\b|फॉर्म|अर्ज|भरायचा|भरें|कसा भरावा/i.test(q);

  if (isFormQuery) {
    const formGuide = FORM_GUIDANCE[lang] || FORM_GUIDANCE.en;
    const intro = lang === 'mr'
      ? (hasAttachment
        ? 'मी तुमच्या शासकीय फॉर्मचा फोटो पाहिला आहे. हा अर्ज कसा भरावा, प्रत्येक रकान्यात काय लिहावे आणि कुठे जमा करावा याचे सोपे मार्गदर्शन खालीलप्रमाणे आहे:'
        : 'शासकीय अर्ज (फॉर्म) अचूक भरण्यासाठी सोपे आणि खात्रीशीर मार्गदर्शन खालीलप्रमाणे आहे:')
      : lang === 'hi'
      ? (hasAttachment
        ? 'मैंने आपके सरकारी फॉर्म का फोटो देख लिया है। इस फॉर्म को कैसे भरें, प्रत्येक कॉलम में क्या लिखना है और इसे कहाँ जमा करना है, इसका विवरण नीचे दिया गया है:'
        : 'सरकारी आवेदन पत्र (फॉर्म) को सही तरीके से भरने का चरणबद्ध मार्गदर्शन नीचे दिया गया है:')
      : (hasAttachment
        ? 'I have received your government form photograph. Here is a clear, step-by-step guide explaining each section, what to write in each field, required attachments, and where to submit it:'
        : 'Here is a step-by-step guide to filling out a standard government application form:');

    return {
      text: intro,
      lang,
      formGuidance: formGuide,
      schemes: [],
      updatedProfile: prevProfile,
      quickOptions: [
        lang === 'mr' ? 'कागदपत्रे कोणती जोडायची?' : lang === 'hi' ? 'दस्तावेज क्या लगेंगे?' : 'What documents to attach?',
        lang === 'mr' ? 'फॉर्म कुठे जमा करावा?' : lang === 'hi' ? 'फॉर्म कहाँ जमा करें?' : 'Where to submit?'
      ]
    };
  }

  // 2. Extract and merge persistent profile details across turns
  const { profile, currentMessageCategories } = extractProfileUpdates(userQuery, prevProfile, pendingFollowUp);

  // 3. Direct Named Scheme lookup (e.g., "Tell me about PM-KISAN" or "Sukanya Samriddhi")
  const namedMatches = findDirectNamedSchemes(q);
  if (namedMatches.length > 0 && !(/\b(i am|i'm|my age)\b|मी |मैं /i.test(q))) {
    const validNamed = [];
    const ineligibleNotes = [];

    for (const s of namedMatches) {
      const check = evaluateSchemeForProfile(s, profile, lang);
      if (check.eligible) {
        validNamed.push(s);
      } else if (check.reason) {
        ineligibleNotes.push(check.reason);
      }
    }

    let text;
    if (validNamed.length > 0) {
      text =
        lang === 'mr'
          ? 'तुम्ही विचारलेल्या शासकीय योजनेची / सेवेची पडताळलेली माहिती खालीलप्रमाणे आहे (अंतिम पात्रतेसाठी अधिकृत पोर्टलवरील सर्व अटी तपासा):'
          : lang === 'hi'
          ? 'आपने जिस सरकारी योजना / सेवा के बारे में पूछा है, उसकी सत्यापित जानकारी नीचे दी गई है (अंतिम पात्रता हेतु कृपया सभी शर्तें जांच लें):'
          : 'Here is the verified official information for the scheme/service you asked about (please verify all income, category, and state conditions on the official portal):';
    } else {
      text =
        lang === 'mr'
          ? 'तुम्ही दिलेल्या माहितीनुसार या योजनेच्या पात्रतेत खालील अडचण दिसत आहे:'
          : lang === 'hi'
          ? 'आपकी बताई जानकारी के अनुसार इस योजना की पात्रता में यह स्थिति सामने आई है:'
          : 'Based on the details you shared, here is an important eligibility note:';
    }

    if (ineligibleNotes.length > 0) {
      text += `\n\n⚠️ ${ineligibleNotes.join('\n⚠️ ')}`;
    }

    return {
      text,
      lang,
      schemes: validNamed.length > 0 ? validNamed : namedMatches,
      updatedProfile: profile,
      quickOptions: []
    };
  }

  // 4. General Document Checklist query ("What documents are required for government schemes?")
  const isGeneralDocsChecklist =
    /\b(documents required|what documents|document list|papers required|कागदपत्रे|दस्तावेज)\b/i.test(q) &&
    !/\b(aadhaar|aadhar|voter|digilocker|income certificate|caste certificate|domicile|birth certificate|आधार|मतदार|वोटर|डिजिलॉकर|दाखला|प्रमाणपत्र)\b/i.test(q);

  if (isGeneralDocsChecklist) {
    const docInfo = GENERAL_DOCS[lang] || GENERAL_DOCS.en;
    let text = `${docInfo.title}\n\n${docInfo.description}\n\n`;
    docInfo.items.forEach((item) => {
      text += `• **${item.name}**: ${item.detail}\n`;
    });
    text += `\n⚠️ *${docInfo.officialAdvice}*`;

    return {
      text,
      lang,
      schemes: [SCHEMES.find((s) => s.id === 'serviceplus-certs'), SCHEMES.find((s) => s.id === 'digilocker-docs')].filter(Boolean),
      updatedProfile: profile,
      quickOptions: [
        lang === 'mr' ? 'मला उत्पन्नाचा / जातीचा दाखला काढायचा आहे' : lang === 'hi' ? 'मुझे आय / जाति प्रमाणपत्र बनवाना है' : 'How to apply for Income / Caste certificate',
        lang === 'mr' ? 'आधार किंवा मतदान कार्ड सेवा' : lang === 'hi' ? 'आधार या वोटर आईडी सेवा' : 'Aadhaar or Voter ID update'
      ]
    };
  }

  // 5. Check if critical personal/location info is missing before recommending schemes
  if (profile.categories.length > 0 || profile.age !== null || profile.gender !== null) {
    const clarification = checkMissingClarification(profile, currentMessageCategories, q, lang);
    if (clarification) {
      return {
        text: clarification.text,
        lang,
        schemes: [],
        followUpKey: clarification.followUpKey,
        quickOptions: clarification.quickOptions || [],
        updatedProfile: profile
      };
    }
  }

  // 6. Score and Filter Schemes across ALL matching user categories!
  const targetCategories = profile.categories.length > 0 ? profile.categories : currentMessageCategories;

  if (targetCategories.length > 0) {
    const matchedSchemes = [];
    const nonQualifyingReasons = [];

    for (const scheme of SCHEMES) {
      if (scheme.id === 'myscheme-portal') continue;
      const schemeCats = scheme.categories || [scheme.category];

      const hasCategoryOverlap = schemeCats.some((c) => targetCategories.includes(c));
      if (!hasCategoryOverlap) continue;

      const check = evaluateSchemeForProfile(scheme, profile, lang);
      if (check.eligible) {
        // Compute relevance score so primary category matches appear before secondary utilities
        let score = 0;
        schemeCats.forEach((c) => {
          if (targetCategories.includes(c)) score += 2;
        });

        // Primary focus boosts
        if (targetCategories.includes('student') && (scheme.id === 'nsp-scholarship' || scheme.id === 'pm-vidyalaxmi')) {
          score += 5;
        }
        if (targetCategories.includes('farmer') && scheme.category === 'farmers') {
          score += 4;
        }
        if (targetCategories.includes('self_employed') && (scheme.id === 'pm-mudra' || scheme.id === 'pm-vishwakarma' || scheme.id === 'pm-svanidhi')) {
          score += 4;
        }
        if (targetCategories.includes('women') && scheme.category === 'women') {
          score += 3;
        }
        if (targetCategories.includes('senior') && (scheme.category === 'elderly' || scheme.id === 'ayushman-bharat')) {
          score += 4;
        }
        if (targetCategories.includes('unemployed') && scheme.category === 'unemployed') {
          score += 4;
        }
        if (targetCategories.includes('employed') && scheme.category === 'employed') {
          score += 4;
        }
        if (targetCategories.includes('parent_child') && (scheme.id === 'sukanya-samriddhi' || scheme.id === 'pmmvy-maternity' || scheme.id === 'nsp-scholarship')) {
          score += 4;
        }

        // State & situational boosts
        if (scheme.rules?.states && Array.isArray(scheme.rules.states) && scheme.rules.states.includes(profile.state)) {
          score += 3;
        }
        if (profile.artisanTrade && scheme.id === 'pm-vishwakarma') score += 5;
        if (profile.streetVendor && scheme.id === 'pm-svanidhi') score += 5;
        if (profile.pregnantOrNewMother && scheme.id === 'pmmvy-maternity') score += 5;
        if (profile.educationLevel === 'college' && scheme.id === 'pm-vidyalaxmi') score += 2;
        if (profile.age !== null && profile.age >= 70 && scheme.id === 'ayushman-bharat') score += 5;

        // Avoid letting secondary document/health/housing utilities crowd out primary schemes unless relevant
        if (scheme.category === 'documents' && !targetCategories.includes('documents')) {
          score -= 3;
        }
        if ((scheme.id === 'ayushman-bharat' || scheme.id === 'pm-awas-gramin') &&
            !targetCategories.includes('senior') &&
            profile.incomeBand !== 'bpl_low') {
          score -= 1;
        }

        matchedSchemes.push({ scheme, score });
      } else if (check.reason) {
        nonQualifyingReasons.push(check.reason);
      }
    }

    // Sort by relevance and cap to top 4 most relevant schemes (avoid overwhelming the user)
    matchedSchemes.sort((a, b) => b.score - a.score);
    let finalSchemes = matchedSchemes.slice(0, 4).map((m) => m.scheme);

    // If user is in a state other than Maharashtra, include myScheme portal to check state-level schemes transparently
    const mySchemePortal = SCHEMES.find((s) => s.id === 'myscheme-portal');
    const isNonMhState = profile.state && profile.state !== 'Maharashtra';
    if ((finalSchemes.length === 0 || isNonMhState) && mySchemePortal && !finalSchemes.some((s) => s.id === 'myscheme-portal')) {
      finalSchemes.push(mySchemePortal);
    }

    const summaryTag = buildProfileSummaryLabel(profile, lang);
    let responseText;

    if (finalSchemes.length > 0) {
      if (lang === 'mr') {
        responseText = `${summaryTag ? `**तुमची माहिती:** ${summaryTag}\n\n` : ''}तुमच्या माहितीवर आधारित खालील शासकीय योजना तुमच्यासाठी उपयुक्त व संभाव्य पात्र ठरू शकतात (कृपया प्रत्येक योजनेतील उत्पन्न, वय व कागदपत्रांच्या अटी तपासून घ्या):`;
      } else if (lang === 'hi') {
        responseText = `${summaryTag ? `**आपकी जानकारी:** ${summaryTag}\n\n` : ''}आपकी स्थिति के अनुसार निम्नलिखित सत्यापित सरकारी योजनाएं आपके लिए उपयोगी हो सकती हैं (अंतिम पात्रता के लिए कृपया सभी आय और दस्तावेज शर्तें सत्यापित करें):`;
      } else {
        responseText = `${summaryTag ? `**Your profile:** ${summaryTag}\n\n` : ''}Based on your details, here are the most relevant verified government schemes you may qualify for (please verify remaining income, category, and document conditions on the official portal):`;
      }

      if (isNonMhState) {
        const stateNote =
          lang === 'mr'
            ? `\n\nℹ️ **राज्य टीप (${profile.state}):** माझ्याकडे सध्या केंद्र शासनाच्या सर्व योजना व महाराष्ट्राच्या राज्य योजनांची पडताळलेली माहिती आहे. ${profile.state} राज्याच्या विशेष योजनांसाठी खालील **myScheme राष्ट्रीय पोर्टल** तपासा.`
            : lang === 'hi'
            ? `\n\nℹ️ **राज्य नोट (${profile.state}):** मेरे डेटाबेस में सभी केंद्रीय योजनाएं व महाराष्ट्र राज्य योजनाएं सत्यापित हैं। ${profile.state} राज्य की विशेष योजनाओं की पुष्टि के लिए नीचे **myScheme पोर्टल** देखें।`
            : `\n\nℹ️ **State note (${profile.state}):** I have verified details for Central schemes and Maharashtra state schemes. To verify state-specific schemes in **${profile.state}** without guessing, please check the official **myScheme National Portal** included below.`;
        responseText += stateNote;
      }
    } else {
      responseText =
        lang === 'mr'
          ? 'तुम्ही दिलेल्या माहितीनुसार माझ्याकडील थेट योजनांपैकी कोणतीही योजना पूर्ण जुळली नाही. अचूक पात्रता तपासण्यासाठी कृपया खालील राष्ट्रीय पोर्टल पहा किंवा अधिक माहिती द्या:'
          : lang === 'hi'
          ? 'आपकी दी गई जानकारी के आधार पर सीधा मिलान नहीं हो पाया। सटीक जांच के लिए नीचे दिए गए राष्ट्रीय पोर्टल पर अपनी पात्रता देखें या अधिक विवरण बताएं:'
          : 'None of the specialized schemes in my current verified list fully matched all your criteria. Please check the official national discovery portal below or share additional details:';
    }

    if (nonQualifyingReasons.length > 0) {
      const header =
        lang === 'mr'
          ? '**पात्र नसलेल्या योजनांबद्दल स्पष्टीकरण:**'
          : lang === 'hi'
          ? '**अपात्रता / शर्त संबंधी महत्वपूर्ण जानकारी:**'
          : '**Why certain schemes do not qualify:**';
      responseText += `\n\n${header}\n• ${nonQualifyingReasons.slice(0, 3).join('\n• ')}`;
    }

    // Remind user what extra info could refine results (income / category)
    if (profile.incomeBand === null && profile.annualIncome === null && !targetCategories.includes('documents')) {
      const incomePrompt =
        lang === 'mr'
          ? '\n\n💡 *अचूक पात्रता तपासण्यासाठी तुम्ही तुमच्या कुटुंबाचे अंदाजे वार्षिक उत्पन्न किंवा शिधापत्रिका (BPL/उत्पन्न गट) सांगू शकता.*'
          : lang === 'hi'
          ? '\n\n💡 *सटीक पात्रता की पुष्टि के लिए आप अपने परिवार की वार्षिक आय या राशन कार्ड श्रेणी भी बता सकते हैं।*'
          : '\n\n💡 *To verify income-based eligibility more accurately, you can also tell me your approximate annual family income or ration card category.*';
      responseText += incomePrompt;
    }

    const nextQuickOptions = [];
    if (profile.incomeBand === null && profile.annualIncome === null && !targetCategories.includes('documents')) {
      nextQuickOptions.push(
        lang === 'mr' ? 'कुटुंबाचे वार्षिक उत्पन्न ₹२.५ लाखांपेक्षा कमी आहे' : lang === 'hi' ? 'परिवार की वार्षिक आय ₹2.5 लाख से कम है' : 'Family annual income is under ₹2.5 Lakh'
      );
    }
    if (!targetCategories.includes('documents')) {
      nextQuickOptions.push(
        lang === 'mr' ? 'यासाठी कागदपत्रे कशी काढायची?' : lang === 'hi' ? 'इसके लिए दस्तावेज कैसे बनवाएं?' : 'Need help with certificates/documents'
      );
    }

    return {
      text: responseText,
      lang,
      schemes: finalSchemes,
      quickOptions: nextQuickOptions,
      updatedProfile: profile
    };
  }

  // 7. Welcoming Personalized Greeting / Unrecognized General Query
  // Ask who they are so we can guide them properly instead of dumping random schemes
  const greetingText =
    lang === 'mr'
      ? 'नमस्ते! मी तुमचा डिजिटल सरकारी सहाय्यक आहे. तुमच्यासाठी योग्य सरकारी योजना शोधण्यासाठी तुम्ही कोण आहात किंवा तुम्हाला कशाची मदत हवी आहे ते मला सांगा (उदा. तुमचे वय, राज्य, विद्यार्थी, शेतकरी, महिला, कामगार किंवा व्यवसायाबद्दल सांगा):'
      : lang === 'hi'
      ? 'नमस्ते! मैं आपका डिजिटल सरकारी सहायक हूँ। आपके लिए सही सरकारी योजनाएं खोजने के लिए कृपया अपने बारे में बताएं — जैसे आपकी उम्र, राज्य, और क्या आप छात्र, किसान, महिला, नौकरीपेशा, बेरोजगार, व्यवसायी या वरिष्ठ नागरिक हैं?'
      : 'Namaste! To recommend schemes tailored to your exact situation, please tell me a little about yourself — such as your **age, state, and whether you are a student, parent, farmer, employed, unemployed, woman, senior citizen, business owner, or looking for government documents**:';

  return {
    text: greetingText,
    lang,
    schemes: [],
    updatedProfile: profile,
    quickOptions: [
      lang === 'mr' ? 'मी विद्यार्थी आहे (शिष्यवृत्ती)' : lang === 'hi' ? 'मैं एक छात्र हूँ (छात्रवृत्ति)' : 'I am a student looking for scholarships',
      lang === 'mr' ? 'मी शेतकरी आहे' : lang === 'hi' ? 'मैं एक किसान हूँ' : 'I am a farmer',
      lang === 'mr' ? 'मी १८ वर्षांची तरुणी आहे' : lang === 'hi' ? 'मैं 18 साल की लड़की हूँ' : 'I am an 18-year-old girl',
      lang === 'mr' ? 'सरकारी दाखले किंवा कागदपत्रे हवी आहेत' : lang === 'hi' ? 'सरकारी दस्तावेज या प्रमाणपत्र चाहिए' : 'I need help with government documents'
    ]
  };
}
