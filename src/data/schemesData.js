// Verified Government Schemes & Public Services Database for Sahayak AI
// All URLs are official .gov.in / .nic.in / government-designated portals. No invented information.

export const SCHEMES = [
  // =========================================================================
  // 1. FARMERS
  // =========================================================================
  {
    id: 'pm-kisan',
    category: 'farmers',
    categories: ['farmer'],
    rules: {
      requiresLand: true,
      incomeTaxExcluded: true,
      states: 'all'
    },
    tags: ['farmer', 'kisan', 'agriculture', 'money', 'financial', 'शेतकरी', 'किसान', 'शेती', 'पैसे'],
    officialUrl: 'https://pmkisan.gov.in',
    portalName: 'pmkisan.gov.in',
    en: {
      name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      provides: 'Direct income support of ₹6,000 per year to cultivable landholding farmer families across India.',
      target: 'Small, marginal, and landholding farmer families owning cultivable land.',
      eligibility: [
        'Applicant family must own cultivable agricultural land in their name',
        'Valid Aadhaar card linked with an active bank account (DBT enabled)',
        'Should not be an institutional landholder, serving/retired government officer, or income-tax payer',
        'Mandatory e-KYC completion on PM-KISAN portal'
      ],
      documents: [
        'Aadhaar Card',
        'Landholding documents (7/12 extract / Khasra / Khatauni)',
        'Active Bank Account Passbook (IFSC & Account number)',
        'Mobile number linked to Aadhaar'
      ],
      benefits: '₹6,000 per year credited directly to your bank account in three equal installments of ₹2,000 every 4 months.',
      applicationProcedure: [
        'Visit pmkisan.gov.in and select "New Farmer Registration", or visit your nearest CSC (Common Service Centre) / Village Patwari / Talathi.',
        'Enter your Aadhaar number, state, and land record (Khata/Survey) details.',
        'Complete e-KYC via Aadhaar OTP or biometric authentication at a CSC center.',
        'After state revenue verification, installments are transferred directly via DBT.'
      ]
    },
    hi: {
      name: 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
      provides: 'खेती योग्य भूमि वाले किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आर्थिक सहायता।',
      target: 'भारत के सभी पात्र भूमिधारक किसान परिवार।',
      eligibility: [
        'आवेदक परिवार के नाम पर खेती योग्य भूमि होनी चाहिए',
        'बैंक खाते से लिंक आधार कार्ड (DBT सक्रिय) होना अनिवार्य है',
        'आवेदक आयकर दाता, सरकारी कर्मचारी या संवैधानिक पद पर नहीं होना चाहिए',
        'पीएम-किसान पोर्टल पर e-KYC पूर्ण होना आवश्यक है'
      ],
      documents: [
        'आधार कार्ड',
        'जमीन के दस्तावेज (खसरा / खतौनी / जमाबंदी)',
        'सक्रिय बैंक खाता पासबुक (IFSC कोड सहित)',
        'आधार से जुड़ा मोबाइल नंबर'
      ],
      benefits: 'प्रति वर्ष ₹6,000 सीधे बैंक खाते में (डीबीटी द्वारा ₹2,000 की 3 समान किस्तें)।',
      applicationProcedure: [
        'pmkisan.gov.in पर "New Farmer Registration" चुनें या नजदीकी CSC केंद्र / पटवारी से संपर्क करें।',
        'आधार नंबर, राज्य और जमीन (खसरा/खतौनी) का विवरण दर्ज करें।',
        'आधार OTP या CSC बायोमेट्रिक के माध्यम से e-KYC पूरा करें।',
        'राज्य सरकार द्वारा सत्यापन के बाद राशि सीधे खाते में आती है।'
      ]
    },
    mr: {
      name: 'पीएम-किसान (प्रधानमंत्री किसान सन्मान निधी)',
      provides: 'शेतीयोग्य जमीन असलेल्या शेतकरी कुटुंबांना दरवर्षी ₹६,००० चे थेट आर्थिक साहाय्य.',
      target: 'भारतातील सर्व पात्र शेतजमीनधारक शेतकरी कुटुंबे.',
      eligibility: [
        'अर्जदाराच्या स्वतःच्या नावावर शेतजमीन असणे आवश्यक आहे',
        'आधार कार्ड बँक खात्याशी जोडलेले (DBT सक्षम) असणे गरजेचे आहे',
        'अर्जदार आयकर भरणारा किंवा नियमित सरकारी नोकरदार नसावा',
        'पीएम-किसान पोर्टलवर e-KYC पूर्ण असणे बंधनकारक आहे'
      ],
      documents: [
        'आधार कार्ड',
        'जमिनीचा ७/१२ आणि ८-अ उतारा',
        'बँक पासबुक झेरॉक्स (IFSC कोडसह)',
        'आधार लिंक असलेला मोबाईल क्रमांक'
      ],
      benefits: 'दरवर्षी ₹६,००० थेट बँक खात्यात जमा (दर ४ महिन्यांनी ₹२,००० चे ३ हप्ते).',
      applicationProcedure: [
        'pmkisan.gov.in वर "New Farmer Registration" निवडा किंवा जवळच्या CSC / आपले सरकार सेवा केंद्र किंवा तलाठ्याकडे जा.',
        'आधार क्रमांक, राज्य व ७/१२ गट क्रमांक नोंदवा.',
        'आधार OTP किंवा CSC केंद्रावर बायोमेट्रिक द्वारे e-KYC पूर्ण करा.',
        'तपासणी पूर्ण झाल्यावर पैसे थेट बँक खात्यात जमा होतात.'
      ]
    }
  },
  {
    id: 'namo-shetkari-mh',
    category: 'farmers',
    categories: ['farmer'],
    rules: {
      states: ['Maharashtra'],
      requiresLand: true,
      requiresPmKisan: true
    },
    tags: ['farmer', 'maharashtra', 'namo', 'shetkari', 'kisan', 'शेतकरी', 'महाराष्ट्र', 'नमो', 'शेती'],
    officialUrl: 'https://mahadbt.maharashtra.gov.in',
    portalName: 'mahadbt.maharashtra.gov.in',
    en: {
      name: 'Namo Shetkari Mahasanman Nidhi Yojana (Maharashtra)',
      provides: 'Additional ₹6,000 per year from the Government of Maharashtra to PM-KISAN beneficiary farmers in Maharashtra.',
      target: 'Landholding farmers residing in Maharashtra who are approved PM-KISAN beneficiaries.',
      eligibility: [
        'Must be a permanent resident of Maharashtra with agricultural land in Maharashtra',
        'Must already be an approved beneficiary under the Central PM-KISAN scheme',
        'Bank account must be Aadhaar-seeded (DBT active) and PM-KISAN e-KYC completed'
      ],
      documents: [
        'Aadhaar Card',
        'Maharashtra Land 7/12 & 8-A Extract',
        'Bank Account passbook linked to Aadhaar (DBT active)',
        'Registered PM-KISAN Beneficiary ID'
      ],
      benefits: 'Extra ₹6,000 per year in 3 installments (combined with PM-KISAN, eligible Maharashtra farmers receive ₹12,000/year).',
      applicationProcedure: [
        'No separate fresh registration is needed if you are already verified under PM-KISAN in Maharashtra.',
        'Ensure your PM-KISAN e-KYC and land seeding status are verified on pmkisan.gov.in and mahadbt.maharashtra.gov.in.',
        'Check beneficiary status using your registration number or mobile number through the official Maharashtra portal or Village Talathi.'
      ]
    },
    hi: {
      name: 'नमो शेतकरी महासम्मान निधि योजना (महाराष्ट्र)',
      provides: 'महाराष्ट्र सरकार द्वारा राज्य के पीएम-किसान लाभार्थी किसानों को प्रति वर्ष ₹6,000 की अतिरिक्त सहायता।',
      target: 'महाराष्ट्र राज्य के सभी पात्र पीएम-किसान लाभार्थी किसान।',
      eligibility: [
        'आवेदक महाराष्ट्र राज्य का निवासी और भूमिधारक किसान होना चाहिए',
        'केंद्र की पीएम-किसान योजना का सक्रिय लाभार्थी होना अनिवार्य है',
        'जमीन सत्यापन, e-KYC और आधार सीडिंग (DBT) पूर्ण होनी चाहिए'
      ],
      documents: [
        'आधार कार्ड',
        '7/12 और 8-अ भू-अभिलेख उतारा',
        'आधार से जुड़ा बैंक पासबुक',
        'पीएम-किसान पंजीकरण संख्या'
      ],
      benefits: 'प्रति वर्ष ₹6,000 अतिरिक्त (पीएम-किसान के ₹6,000 मिलाकर कुल ₹12,000 प्रति वर्ष)।',
      applicationProcedure: [
        'महाराष्ट्र में पीएम-किसान के पंजीकृत किसानों को अलग से आवेदन की आवश्यकता नहीं होती।',
        'सुनिश्चित करें कि आपकी e-KYC और बैंक DBT स्थिति सक्रिय है।',
        'अधिकृत पोर्टल mahadbt.maharashtra.gov.in या ग्राम तलाठी के पास अपनी पात्रता स्थिति जांचें।'
      ]
    },
    mr: {
      name: 'नमो शेतकरी महासन्मान निधी योजना (महाराष्ट्र शासन)',
      provides: 'महाराष्ट्र शासनाकडून राज्यातील पीएम-किसान लाभार्थी शेतकऱ्यांना दरवर्षी अतिरिक्त ₹६,००० चे अनुदान.',
      target: 'महाराष्ट्र राज्यातील सर्व पात्र शेतकरी ज्यांना पीएम-किसान योजनेचा लाभ मिळतो.',
      eligibility: [
        'अर्जदार महाराष्ट्राचा रहिवासी असून राज्यात शेतजमीन असणे आवश्यक',
        'केंद्राच्या पीएम-किसान (PM-KISAN) योजनेचा मान्यताप्राप्त लाभार्थी असावा',
        'पीएम-किसान e-KYC आणि बँक खाते आधार लिंक (DBT) असणे बंधनकारक'
      ],
      documents: [
        'आधार कार्ड',
        'महाराष्ट्रातील ७/१२ आणि ८-अ उतारा',
        'डीबीटी (DBT) सक्रिय असलेले बँक पासबुक',
        'पीएम-किसान लाभार्थी क्रमांक'
      ],
      benefits: 'दरवर्षी अतिरिक्त ₹६,००० (पीएम-किसानचे ₹६,००० + नमो शेतकरीचे ₹६,००० = एकूण ₹१२,००० दरवर्षी).',
      applicationProcedure: [
        'तुम्ही पीएम-किसानचे लाभार्थी असल्यास वेगळ्या अर्जाची आवश्यकता नाही.',
        'पीएम-किसान पोर्टलवर e-KYC, लँड सीडिंग आणि बँक DBT सक्रिय असल्याची खात्री करा.',
        'mahadbt.maharashtra.gov.in वर किंवा आपल्या गावच्या तलाठी/कृषी सहाय्यकाकडे लाभार्थी स्थिती तपासा.'
      ]
    }
  },
  {
    id: 'pm-fasal-bima',
    category: 'farmers',
    categories: ['farmer'],
    rules: {
      requiresLand: false, // Owner, tenant, AND sharecropper farmers qualify!
      states: 'all'
    },
    tags: ['farmer', 'crop', 'insurance', 'bima', 'fasal', 'tenant', 'शेतकरी', 'पीक', 'विमा', 'किसान', 'फसल'],
    officialUrl: 'https://pmfby.gov.in',
    portalName: 'pmfby.gov.in',
    en: {
      name: 'PM Fasal Bima Yojana (PMFBY - Crop Insurance)',
      provides: 'Affordable crop insurance against floods, drought, hailstorms, pest attacks, and unseasonal rainfall.',
      target: 'Owner farmers, tenant farmers, and sharecroppers cultivating notified crops.',
      eligibility: [
        'Open to landowner farmers, tenant farmers, and sharecroppers cultivating notified crops in notified areas',
        'Low farmer premium: 2% for Kharif, 1.5% for Rabi, and 5% for annual commercial/horticultural crops',
        'Enrollment must be completed before the seasonal cut-off date'
      ],
      documents: [
        'Land possession certificate / 7/12 extract / valid tenancy/lease agreement',
        'Sowing certificate / self-declaration of sown crop',
        'Aadhaar Card',
        'Bank passbook photocopy'
      ],
      benefits: 'Direct bank payout compensating crop loss from prevented sowing, standing crop damage, or post-harvest calamity.',
      applicationProcedure: [
        'Apply online on pmfby.gov.in ("Farmer Corner"), at your nearest CSC center, or through your crop-loan bank branch.',
        'Register with Aadhaar and bank details, select season/crop/land area, and upload land or lease proof.',
        'Pay the nominal farmer premium share and download your insurance policy receipt.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
      provides: 'बाढ़, सूखा, ओलावृष्टि, कीट प्रकोप और बेमौसम बारिश से फसल नुकसान पर बीमा सुरक्षा।',
      target: 'भूमि मालिक किसान, बटाईदार और किरायेदार किसान।',
      eligibility: [
        'अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले मालिक, बटाईदार और किरायेदार किसान पात्र हैं',
        'कम प्रीमियम: खरीफ के लिए 2%, रबी के लिए 1.5% और बागवानी फसलों के लिए 5%',
        'सीजन की अंतिम तिथि से पहले आवेदन अनिवार्य है'
      ],
      documents: [
        'जमीन के दस्तावेज (खतौनी/खसरा) या वैध बटाई/किराया अनुबंध',
        'बुवाई प्रमाण पत्र / स्व-घोषणा पत्र',
        'आधार कार्ड',
        'बैंक खाता पासबुक'
      ],
      benefits: 'फसल खराब होने पर बीमा मुआवजा सीधे किसान के बैंक खाते में भेजा जाता है।',
      applicationProcedure: [
        'pmfby.gov.in के "Farmer Corner" से ऑनलाइन आवेदन करें या नजदीकी CSC केंद्र / बैंक शाखा में जाएं।',
        'आधार, बैंक विवरण, फसल और क्षेत्रफल की जानकारी भरें तथा दस्तावेज अपलोड करें।',
        'निर्धारित न्यूनतम प्रीमियम जमा करके रसीद सुरक्षित रखें।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री पीक विमा योजना (PMFBY)',
      provides: 'अतिवृष्टी, दुष्काळ, गारपीट, कीड रोग आणि अवकाळी पावसामुळे पिकांचे नुकसान झाल्यास आर्थिक संरक्षण.',
      target: 'जमीन मालक शेतकरी तसेच भाडेपट्ट्याने किंवा वाट्याने शेती करणारे शेतकरी.',
      eligibility: [
        'अधिसूचित पिके घेणारे खातेदार व भाडेकरू/कुळ शेतकरी पात्र आहेत',
        'कमी विमा हप्ता: खरीपासाठी २%, रब्बीसाठी १.५% आणि नगदी/बागायती पिकांसाठी ५%',
        'शासनाने जाहीर केलेल्या अंतिम मुदतीपूर्वी नोंदणी आवश्यक'
      ],
      documents: [
        '७/१२ व ८-अ उतारा किंवा भाडेकरार पत्र',
        'पीक पेरा दाखला / स्वयंघोषणा पत्र',
        'आधार कार्ड',
        'बँक पासबुक झेरॉक्स'
      ],
      benefits: 'पिकांचे नुकसान झाल्यास थेट बँक खात्यात विमा नुकसानभरपाई मिळते.',
      applicationProcedure: [
        'pmfby.gov.in वर स्वतः किंवा जवळच्या CSC केंद्र / बँक शाखेद्वारे अर्ज करा.',
        'आधार, बँक खाते आणि पिकाचे क्षेत्र भरून कागदपत्रे जोडा.',
        'शेतकरी हिस्सा विमा हप्ता भरून पावती घ्या.'
      ]
    }
  },
  {
    id: 'pm-kmy',
    category: 'farmers',
    categories: ['farmer'],
    rules: {
      minAge: 18,
      maxAge: 40,
      requiresLand: true,
      maxLandHectares: 2,
      states: 'all'
    },
    tags: ['farmer', 'pension', 'kisan', 'mandhan', 'maandhan', 'शेतकरी', 'पेन्शन', 'किसान', 'पेंशन'],
    officialUrl: 'https://maandhan.in',
    portalName: 'maandhan.in',
    en: {
      name: 'PM Kisan Maandhan Yojana (PM-KMY) - Farmer Pension',
      provides: 'Assured monthly pension of ₹3,000 for small and marginal farmers after reaching age 60.',
      target: 'Small and marginal farmers aged 18 to 40 years owning up to 2 hectares of cultivable land.',
      eligibility: [
        'Entry age strictly between 18 and 40 years',
        'Cultivable landholding up to 2 hectares (approx. 5 acres)',
        'Monthly contribution of ₹55 to ₹200 depending on entry age (matched 100% by Central Government)',
        'Not covered under NPS, ESIC, EPFO, and not an income-tax payer'
      ],
      documents: [
        'Aadhaar Card',
        'Savings Bank Account / Jan Dhan account passbook',
        'Land ownership records (7/12 extract or Khasra)',
        'Active Mobile Number'
      ],
      benefits: 'Guaranteed ₹3,000/month pension after age 60, plus 50% family pension to spouse after subscriber demise.',
      applicationProcedure: [
        'Visit your nearest Common Service Centre (CSC) or enroll online at maandhan.in using Self Enrollment.',
        'Provide Aadhaar, bank account (with auto-debit mandate), and land details.',
        'Pay the first monthly contribution in cash at CSC or online to generate your Kisan Pension Card.'
      ]
    },
    hi: {
      name: 'पीएम किसान मानधन योजना (PM-KMY - किसान पेंशन)',
      provides: 'छोटे और सीमांत किसानों को 60 वर्ष की आयु के बाद ₹3,000 प्रति माह की निश्चित पेंशन।',
      target: '18 से 40 वर्ष की आयु वाले छोटे व सीमांत किसान (2 हेक्टेयर तक भूमि)।',
      eligibility: [
        'प्रवेश के समय आयु 18 से 40 वर्ष के बीच होनी चाहिए',
        'खेती योग्य जमीन अधिकतम 2 हेक्टेयर (लगभग 5 एकड़) तक होनी चाहिए',
        'उम्र के अनुसार ₹55 से ₹200 प्रतिमाह अंशदान (बराबर राशि केंद्र सरकार देती है)',
        'EPFO, ESIC, NPS का सदस्य या आयकर दाता नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड',
        'बचत बैंक या जनधन खाता पासबुक',
        'जमीन की खतौनी / खसरा दस्तावेज',
        'मोबाइल नंबर'
      ],
      benefits: '60 वर्ष पूरे होने पर ₹3,000 प्रति माह निश्चित पेंशन तथा मृत्यु उपरांत जीवनसाथी को 50% पारिवारिक पेंशन।',
      applicationProcedure: [
        'maandhan.in पर Self Enrollment से या नजदीकी CSC केंद्र पर जाकर पंजीकरण कराएं।',
        'आधार, बैंक खाता (ऑटो-डेबिट हेतु) और भूमि का विवरण दें।',
        'पहला मासिक अंशदान जमा करके अपना किसान पेंशन कार्ड प्राप्त करें।'
      ]
    },
    mr: {
      name: 'पीएम किसान मानधन योजना (PM-KMY - शेतकरी पेन्शन)',
      provides: 'अल्प व अल्पभूधारक शेतकऱ्यांना वयाची ६० वर्षे पूर्ण झाल्यावर दरमहा ₹३,००० ची निश्चित पेन्शन.',
      target: '१८ ते ४० वयोगटातील २ हेक्टरपर्यंत जमीन असलेले अल्पभूधारक शेतकरी.',
      eligibility: [
        'अर्ज करतेवेळी वय १८ ते ४० वर्षांच्या दरम्यान असावे',
        'स्वतःच्या नावावर २ हेक्टर (सुमारे ५ एकर) पर्यंत शेतजमीन असावी',
        'वयानुसार दरमहा ₹५५ ते ₹२०० हप्ता (तेवढाच वाटा केंद्र सरकार भरते)',
        'EPFO, ESIC, NPS धारक किंवा आयकर भरणारे नसावेत'
      ],
      documents: [
        'आधार कार्ड',
        'बचत बँक किंवा जनधन खाते पासबुक',
        '७/१२ आणि ८-अ उतारा',
        'मोबाईल क्रमांक'
      ],
      benefits: 'वयाची ६० वर्षे पूर्ण झाल्यावर दरमहा ₹३,००० पेन्शन आणि जोडीदारास ५०% कुटुंब पेन्शन.',
      applicationProcedure: [
        'maandhan.in वर ऑनलाइन किंवा जवळच्या CSC केंद्रावर जाऊन नोंदणी करा.',
        'आधार कार्ड, बँक खाते (ऑटो-डेबिट संमती) आणि जमिनीचा तपशील द्या.',
        'पहिला हप्ता भरून किसान पेन्शन कार्ड मिळवा.'
      ]
    }
  },

  // =========================================================================
  // 2. STUDENTS
  // =========================================================================
  {
    id: 'nsp-scholarship',
    category: 'students',
    categories: ['student', 'parent_child'],
    rules: {
      requiresEducation: true,
      states: 'all'
    },
    tags: ['student', 'scholarship', 'education', 'college', 'school', 'fee', 'child', 'विद्यार्थी', 'शिष्यवृत्ती', 'शिक्षण', 'छात्र', 'छात्रवृत्ति', 'पढ़ाई'],
    officialUrl: 'https://scholarships.gov.in',
    portalName: 'scholarships.gov.in',
    en: {
      name: 'National Scholarship Portal (NSP) - Central & State Scholarships',
      provides: 'One-stop official portal for Pre-Matric (school), Post-Matric (college/ITI/diploma), and Merit-cum-Means scholarships.',
      target: 'School, college, and university students across India fulfilling scheme income/category/merit rules.',
      eligibility: [
        'Enrolled as a regular student in a recognized school, college, ITI, diploma, or university',
        'Income, caste/minority category (SC, ST, OBC, EWS, Minority, PwD), and minimum marks vary by specific scholarship scheme',
        'Must hold a valid One Time Registration (OTR) ID and Aadhaar-seeded bank account'
      ],
      documents: [
        'Student Aadhaar Card (for OTR & e-KYC)',
        'Previous year Marksheet / Passing Certificate',
        'Current year School/College Fee receipt and Bonafide Certificate',
        'Family Income Certificate issued by Tehsildar / competent authority',
        'Caste / Disability Certificate (if applicable)',
        'Bank Passbook linked with student\'s Aadhaar'
      ],
      benefits: 'Tuition fee reimbursement and maintenance allowance (typically ₹3,000 to ₹50,000+ per year depending on scheme) directly via DBT.',
      applicationProcedure: [
        'Visit scholarships.gov.in and generate your One Time Registration (OTR) using Aadhaar face/OTP e-KYC.',
        'Log in with your OTR, check eligible central/state scholarships, and fill the application form.',
        'Upload required certificates and submit; get the form verified online by your school/college Nodal Officer.'
      ]
    },
    hi: {
      name: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) - प्री एवं पोस्ट मैट्रिक छात्रवृत्ति',
      provides: 'स्कूल, कॉलेज, आईटीआई एवं उच्च शिक्षा के छात्रों के लिए केंद्रीय व राज्य छात्रवृत्तियों का एकीकृत पोर्टल।',
      target: 'मान्यता प्राप्त स्कूल, कॉलेज और विश्वविद्यालय के पात्र विद्यार्थी।',
      eligibility: [
        'मान्यता प्राप्त स्कूल, कॉलेज या विश्वविद्यालय में नियमित विद्यार्थी होना चाहिए',
        'आय सीमा, वर्ग (SC/ST/OBC/EWS/अल्पसंख्यक/दिव्यांग) और अंक संबंधी शर्तें चुनी गई योजना के अनुसार लागू होती हैं',
        'One Time Registration (OTR) और आधार से जुड़ा बैंक खाता आवश्यक है'
      ],
      documents: [
        'विद्यार्थी का आधार कार्ड',
        'पिछली कक्षा की अंकतालिका (मार्कशीट)',
        'चालू वर्ष की फीस रसीद व बोनाफाइड प्रमाण पत्र',
        'तहसीलदार द्वारा जारी पारिवारिक आय प्रमाण पत्र',
        'जाति / दिव्यांगता प्रमाण पत्र (यदि लागू हो)',
        'विद्यार्थी का आधार लिंक बैंक पासबुक'
      ],
      benefits: 'योजना के अनुसार ट्यूशन फीस सहायता व ₹3,000 से ₹50,000+ प्रति वर्ष तक की छात्रवृत्ति सीधे बैंक खाते में।',
      applicationProcedure: [
        'scholarships.gov.in पर जाकर आधार e-KYC द्वारा One Time Registration (OTR) नंबर बनाएं।',
        'लॉगिन करके अपनी पात्रता वाली छात्रवृत्ति योजना चुनें और आवेदन फॉर्म भरें।',
        'दस्तावेज अपलोड कर सबमिट करें और अपने स्कूल/कॉलेज से ऑनलाइन सत्यापन कराएं।'
      ]
    },
    mr: {
      name: 'राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP) - शालेय व महाविद्यालयीन शिष्यवृत्ती',
      provides: 'शाळा, ज्युनिअर/सिनिअर कॉलेज, आयटीआय आणि विद्यापीठातील विद्यार्थ्यांसाठी केंद्र व राज्य शिष्यवृत्ती मंच.',
      target: 'मान्यताप्राप्त शाळा व महाविद्यालयांमधील पात्र विद्यार्थी-विद्यार्थिनी.',
      eligibility: [
        'मान्यताप्राप्त शाळा, आयटीआय, डिप्लोमा किंवा महाविद्यालयात नियमित प्रवेश घेतलेला असावा',
        'उत्पन्न मर्यादा, प्रवर्ग (SC/ST/OBC/EWS/अल्पसंख्याक/दिव्यांग) व गुण निकष संबंधित शिष्यवृत्तीनुसार लागू असतात',
        'One Time Registration (OTR) आणि आधार लिंक बँक खाते असणे आवश्यक'
      ],
      documents: [
        'विद्यार्थ्याचे आधार कार्ड',
        'मागील वर्षाची गुणपत्रिका (मार्कशीट)',
        'चालू वर्षाची फी पावती व बोनाफाइड प्रमाणपत्र',
        'तहसीलदारांचा उत्पन्नाचा दाखला',
        'जात / दिव्यांग प्रमाणपत्र (लागू असल्यास)',
        'स्वतःच्या नावाचे आधार लिंक बँक पासबुक'
      ],
      benefits: 'निवडलेल्या योजनेनुसार शिक्षण शुल्क सवलत व दरवर्षी ₹३,००० ते ₹५०,०००+ पर्यंत शिष्यवृत्ती थेट खात्यात.',
      applicationProcedure: [
        'scholarships.gov.in वर आधार e-KYC करून One Time Registration (OTR) तयार करा.',
        'लॉगिन करून पात्र शिष्यवृत्ती निवडा, फॉर्म भरा आणि आवश्यक कागदपत्रे अपलोड करा.',
        'अर्ज सबमिट करून तुमच्या शाळा किंवा कॉलेजच्या नोडल ऑफिसरकडून ऑनलाइन पडताळणी करून घ्या.'
      ]
    }
  },
  {
    id: 'pm-vidyalaxmi',
    category: 'students',
    categories: ['student'],
    rules: {
      requiresEducation: true,
      educationLevel: ['college'],
      states: 'all'
    },
    tags: ['student', 'education loan', 'college', 'higher education', 'vidyalaxmi', 'शिक्षण कर्ज', 'विद्यार्थी', 'उच्च शिक्षण', 'लोन'],
    officialUrl: 'https://www.vidyalakshmi.co.in',
    portalName: 'vidyalakshmi.co.in',
    en: {
      name: 'PM-Vidyalaxmi / Vidya Lakshmi Higher Education Loan Portal',
      provides: 'Single-window official portal for collateral-free education loans and government interest subsidy for higher studies.',
      target: 'Students admitted to recognized colleges/universities for Graduation, Post-Graduation, Engineering, Medical, or Diploma courses.',
      eligibility: [
        'Indian national with confirmed admission in an approved higher education institution',
        'Collateral-free, guarantor-free loans up to ₹7.5 Lakh under credit guarantee support',
        'Interest subvention (subsidy) available to eligible low/middle-income families as per Central scheme norms'
      ],
      documents: [
        'Confirmed Admission Offer Letter from College/University',
        'Aadhaar & PAN of student and co-applicant parent',
        'Official Fee Structure issued by the institution',
        '10th, 12th, and Entrance Exam scorecards',
        'Family Income Certificate issued by competent authority'
      ],
      benefits: 'Access collateral-free education loans and apply to multiple banks through one common form with interest subsidy benefits.',
      applicationProcedure: [
        'Visit vidyalakshmi.co.in (or pmsvanidhi / jansamarth education loan links if redirected) and register as a student.',
        'Fill the Common Education Loan Application Form (CELAF) with academic and fee details.',
        'Select up to three preferred banks, submit documents, and track loan approval status online.'
      ]
    },
    hi: {
      name: 'पीएम-विद्यालक्ष्मी (उच्च शिक्षा ऋण एवं ब्याज सब्सिडी पोर्टल)',
      provides: 'उच्च शिक्षा (कॉलेज, इंजीनियरिंग, मेडिकल, डिग्री) के लिए बिना गारंटी शिक्षा ऋण और सरकारी ब्याज सब्सिडी का पोर्टल।',
      target: 'उच्च शिक्षण संस्थानों में प्रवेश प्राप्त पात्र भारतीय विद्यार्थी।',
      eligibility: [
        'मान्यता प्राप्त उच्च शिक्षण संस्थान में प्रवेश प्राप्त होना चाहिए',
        '₹7.5 लाख तक के ऋण हेतु संपत्ति गिरवी या तीसरे पक्ष की गारंटी की आवश्यकता नहीं',
        'पात्र आय वर्ग के छात्रों को सरकारी नियमों के अनुसार ब्याज सब्सिडी मिलती है'
      ],
      documents: [
        'कॉलेज का प्रवेश प्रमाण पत्र (Admission Letter)',
        'विद्यार्थी और अभिभावक का आधार व पैन कार्ड',
        'संस्थान द्वारा जारी आधिकारिक फीस विवरण',
        '10वीं, 12वीं की अंकतालिका',
        'पारिवारिक आय प्रमाण पत्र'
      ],
      benefits: 'एक ही आवेदन से कई बैंकों में आसान शिक्षा ऋण और पढ़ाई के दौरान ब्याज सब्सिडी का लाभ।',
      applicationProcedure: [
        'vidyalakshmi.co.in पर जाकर विद्यार्थी के रूप में पंजीकरण करें।',
        'Common Education Loan Application Form (CELAF) में शैक्षणिक व फीस विवरण भरें।',
        'पसंदीदा बैंकों का चयन कर आवेदन जमा करें और ऑनलाइन स्थिति ट्रैक करें।'
      ]
    },
    mr: {
      name: 'पीएम-विद्यालक्ष्मी (उच्च शिक्षण कर्ज व व्याज अनुदान पोर्टल)',
      provides: 'पदवी, अभियांत्रिकी, वैद्यकीय किंवा उच्च शिक्षणासाठी हमीमुक्त शैक्षणिक कर्ज व व्याज सवलतीचे अधिकृत पोर्टल.',
      target: 'मान्यताप्राप्त उच्च शिक्षण संस्थेत प्रवेश घेतलेले विद्यार्थी.',
      eligibility: [
        'मान्यताप्राप्त महाविद्यालय किंवा विद्यापीठात प्रवेश निश्चित झालेला असावा',
        '₹७.५ लाखांपर्यंतच्या कर्जासाठी तारण किंवा जामीनदाराची गरज नाही',
        'पात्र उत्पन्न गटातील कुटुंबांना शासकीय नियमांनुसार व्याज सवलत मिळते'
      ],
      documents: [
        'महाविद्यालयाचे प्रवेश पत्र (Admission Letter)',
        'विद्यार्थी व पालकांचे आधार व पॅन कार्ड',
        'महाविद्यालयाचे अधिकृत फी विवरण पत्र',
        '१० वी, १२ वी गुणपत्रिका',
        'उत्पन्नाचा दाखला'
      ],
      benefits: 'एकाच अर्जाद्वारे विविध बँकांकडून सुलभ शिक्षण कर्ज आणि व्याज अनुदानाचा लाभ.',
      applicationProcedure: [
        'vidyalakshmi.co.in वर विद्यार्थी नोंदणी करा.',
        'कॉमन एज्युकेशन लोन फॉर्म (CELAF) मध्ये प्रवेश व फी माहिती भरा.',
        'पसंतीच्या बँका निवडून अर्ज सबमिट करा आणि अर्जाची स्थिती ऑनलाइन पहा.'
      ]
    }
  },

  // =========================================================================
  // 3. CHILDREN & PARENTS
  // =========================================================================
  {
    id: 'sukanya-samriddhi',
    category: 'children',
    categories: ['parent_child', 'women'],
    rules: {
      maxChildAge: 9, // Girl child must be under 10 years at opening
      childGender: 'female',
      states: 'all'
    },
    tags: ['child', 'girl', 'daughter', 'parent', 'sukanya', 'ssy', 'saving', 'मुलगी', 'बालिका', 'सुकन्या', 'पालक', 'बेटी', 'बच्चे'],
    officialUrl: 'https://www.nsiindia.gov.in',
    portalName: 'nsiindia.gov.in',
    en: {
      name: 'Sukanya Samriddhi Yojana (SSY - Girl Child Savings Scheme)',
      provides: 'Government-backed high-interest, tax-free long-term savings account opened by parents for their girl child\'s education and future.',
      target: 'Parents or legal guardians of a girl child aged below 10 years.',
      eligibility: [
        'Girl child must be an Indian resident and strictly below 10 years of age at the time of account opening',
        'Maximum 2 accounts allowed per family (exception for twins/triplets)',
        'Minimum deposit ₹250/year; maximum ₹1.50 Lakh/year'
      ],
      documents: [
        'Girl child\'s Birth Certificate',
        'Identity & Address Proof of Parent / Legal Guardian (Aadhaar / PAN)',
        'Passport-size photographs of parent and child'
      ],
      benefits: 'High government-notified interest rate, EEE tax-free returns, and up to 50% withdrawal allowed for higher education once she turns 18 (or passes 10th).',
      applicationProcedure: [
        'Download or collect the SSY Account Opening Form from any Post Office or authorised public/private bank.',
        'Fill child and guardian details and attach the Birth Certificate and guardian KYC.',
        'Deposit the initial amount (minimum ₹250) to receive your official SSY passbook.'
      ]
    },
    hi: {
      name: 'सुकन्या समृद्धि योजना (SSY - बेटी बचाओ, बेटी पढ़ाओ बचत योजना)',
      provides: 'बालिका की उच्च शिक्षा और भविष्य की सुरक्षा हेतु माता-पिता द्वारा खोला जाने वाला उच्च ब्याज और कर-मुक्त सरकारी बचत खाता।',
      target: '10 वर्ष से कम आयु की बालिका के माता-पिता या कानूनी अभिभावक।',
      eligibility: [
        'खाता खोलते समय बालिका की आयु 10 वर्ष से कम होनी चाहिए (भारत निवासी)',
        'एक परिवार में अधिकतम 2 बेटियों के नाम खाता खोला जा सकता है (जुड़वां होने पर अपवाद)',
        'न्यूनतम जमा ₹250 प्रति वर्ष तथा अधिकतम ₹1.50 लाख प्रति वर्ष'
      ],
      documents: [
        'बालिका का जन्म प्रमाण पत्र',
        'माता-पिता या अभिभावक का पहचान व पता प्रमाण पत्र (आधार / पैन)',
        'माता-पिता व बालिका के पासपोर्ट फोटो'
      ],
      benefits: 'उच्च सरकारी ब्याज दर, पूर्णतः कर-मुक्त (Tax-Free) रिटर्न और 18 वर्ष की आयु के बाद उच्च शिक्षा हेतु 50% निकासी की सुविधा।',
      applicationProcedure: [
        'अपने नजदीकी डाकघर (Post Office) या अधिकृत बैंक शाखा से सुकन्या समृद्धि खाता फॉर्म प्राप्त करें।',
        'बालिका और अभिभावक का विवरण भरकर जन्म प्रमाण पत्र व आधार/पैन संलग्न करें।',
        'न्यूनतम ₹250 की शुरुआती राशि जमा कर पासबुक प्राप्त करें।'
      ]
    },
    mr: {
      name: 'सुकन्या समृद्धी योजना (SSY - मुलीच्या शिक्षणासाठी बचत योजना)',
      provides: 'मुलीच्या उच्च शिक्षण आणि भविष्यासाठी पालकांनी उघडायचे सर्वाधिक व्याज देणारे व करमुक्त शासकीय बचत खाते.',
      target: '१० वर्षांपेक्षा कमी वयाच्या मुलीचे आई-वडील किंवा कायदेशीर पालक.',
      eligibility: [
        'खाते उघडताना मुलीचे वय १० वर्षांपेक्षा कमी असावे व ती भारतीय रहिवासी असावी',
        'एका कुटुंबात जास्तीत जास्त २ मुलींसाठी खाते उघडता येते (जुळ्या मुलींना सवलत)',
        'किमान वार्षिक ठेव ₹२५० आणि कमाल ₹१.५० लाख'
      ],
      documents: [
        'मुलीचा जन्म दाखला',
        'पालकांचे ओळख व पत्त्याचे पुरावे (आधार कार्ड / पॅन कार्ड)',
        'पालक व मुलीचे पासपोर्ट फोटो'
      ],
      benefits: 'आकर्षक सरकारी व्याजदर, संपूर्ण करमुक्त परतावा आणि वय १८ पूर्ण झाल्यावर उच्च शिक्षणासाठी ५०% रक्कम काढण्याची सोय.',
      applicationProcedure: [
        'जवळच्या पोस्ट ऑफिसमध्ये किंवा अधिकृत बँक शाखेत जाऊन SSY खाते उघडण्याचा अर्ज घ्या.',
        'जन्म दाखला व पालकांचे KYC जोडून अर्ज भरा.',
        'किमान ₹२५० भरून खाते सुरू करा व अधिकृत पासबुक घ्या.'
      ]
    }
  },
  {
    id: 'pmmvy-maternity',
    category: 'women',
    categories: ['women', 'parent_child'],
    rules: {
      genders: ['female'],
      minAge: 18,
      states: 'all'
    },
    tags: ['pregnant', 'mother', 'maternity', 'child', 'baby', 'newborn', 'women', 'मातृत्व', 'गर्भवती', 'महिला', 'मुल', 'माँ', 'शिशु'],
    officialUrl: 'https://pmmvy.wcd.gov.in',
    portalName: 'pmmvy.wcd.gov.in',
    en: {
      name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
      provides: 'Direct cash maternity benefit for pregnant women and lactating mothers to support health, rest, nutrition, and newborn immunization.',
      target: 'Pregnant women and lactating mothers from socially & economically disadvantaged households (1st child, and 2nd child if girl).',
      eligibility: [
        'Pregnant or lactating mother aged 19+ / eligible disadvantaged category per WCD norms',
        'Not in regular Central/State Government or PSU employment receiving paid maternity leave',
        'Must register pregnancy and complete antenatal check-up / child immunization milestones'
      ],
      documents: [
        'Aadhaar Card of mother',
        'Mother and Child Protection (MCP) Card',
        'Aadhaar-linked Bank / Post Office Passbook',
        'Eligibility proof (e.g., BPL/Ration/E-Shram/MGNREGA/SC-ST/PM-JAY/Kisan Samman card as applicable)'
      ],
      benefits: '₹5,000 in two installments for the first living child, and ₹6,000 in a single installment if the second child is a girl.',
      applicationProcedure: [
        'Register at your nearest Anganwadi Centre (AWC) / ASHA worker, or apply via citizen login at pmmvy.wcd.gov.in.',
        'Submit MCP Card, Aadhaar, and eligibility category document.',
        'Installments are credited directly to your Aadhaar-seeded bank account after health check-up and child vaccination verification.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
      provides: 'गर्भवती महिलाओं और स्तनपान कराने वाली माताओं को पोषण, स्वास्थ्य जांच और शिशु टीकाकरण हेतु सीधे बैंक खाते में सहायता।',
      target: 'पात्र व आर्थिक/सामाजिक रूप से कमजोर वर्ग की गर्भवती एवं धात्री माताएं।',
      eligibility: [
        'पात्र वर्ग की गर्भवती महिला या स्तनपान कराने वाली माता (सरकारी सेवा में सवैतनिक मातृत्व अवकाश प्राप्त न हो)',
        'गर्भावस्था का पंजीकरण, कम से कम एक प्रसव-पूर्व जांच (ANC) और बच्चे के जन्म व टीकाकरण का पंजीकरण आवश्यक',
        'दूसरी संतान बालिका होने पर भी ₹6,000 का लाभ मिलता है'
      ],
      documents: [
        'माता का आधार कार्ड',
        'मातृ एवं शिशु सुरक्षा (MCP) कार्ड',
        'आधार से जुड़ा बैंक या पोस्ट ऑफिस पासबुक',
        'पात्रता श्रेणी प्रमाण (बीपीएल/ई-श्रम/आयुष्मान/राशन/एससी-एसटी आदि)'
      ],
      benefits: 'पहली संतान पर ₹5,000 (दो किस्तों में) और दूसरी संतान बेटी होने पर ₹6,000 (एक किस्त में) सीधे बैंक खाते में।',
      applicationProcedure: [
        'अपनी नजदीकी आंगनवाड़ी कार्यकर्ता (AWW) या आशा दीदी के माध्यम से पंजीकरण करें, अथवा pmmvy.wcd.gov.in पर ऑनलाइन आवेदन करें।',
        'MCP कार्ड, आधार कार्ड और बैंक विवरण अपलोड करें।',
        'स्वास्थ्य जांच व टीकाकरण सत्यापन के बाद राशि DBT द्वारा खाते में आती है।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
      provides: 'गर्भवती महिला आणि स्तनदा मातांना आरोग्य, पोषण व बालकाच्या लसीकरणासाठी थेट बँक खात्यात आर्थिक मदत.',
      target: 'पात्र वंचित आणि अल्प उत्पन्न घटकांतील गर्भवती व स्तनदा माता.',
      eligibility: [
        'पात्र घटकातील गर्भवती किंवा स्तनदा माता (सरकारी नोकरीत सशुल्क प्रसूती रजा नसावी)',
        'गर्भधारणा नोंदणी, प्रसूतीपूर्व तपासणी व बाळाचे जन्म/लसीकरण पूर्ण असणे आवश्यक',
        'दुसरे अपत्य मुलगी असल्यास ₹६,००० चा विशेष लाभ मिळतो'
      ],
      documents: [
        'मातेचे आधार कार्ड',
        'माता व बाल संरक्षण (MCP) कार्ड',
        'आधार लिंक बँक / पोस्ट ऑफिस पासबुक',
        'पात्रता पुरावा (रेशन कार्ड / ई-श्रम / आयुष्मान / मनरेगा / जात प्रमाणपत्र इ.)'
      ],
      benefits: 'पहिल्या अपत्यासाठी ₹५,००० (२ हप्त्यांत) आणि दुसरे अपत्य मुलगी असल्यास ₹६,००० (एका हप्त्यात) थेट बँक खात्यात.',
      applicationProcedure: [
        'जवळच्या अंगणवाडी सेविका किंवा आशा वर्करकडे नोंदणी करा, किंवा pmmvy.wcd.gov.in वर नागरिक लॉगिनद्वारे अर्ज करा.',
        'MCP कार्ड, आधार व बँक तपशील जमा करा.',
        'तपासणी व लसीकरण पडताळणीनंतर पैसे थेट बँक खात्यात जमा होतात.'
      ]
    }
  },

  // =========================================================================
  // 4. WOMEN
  // =========================================================================
  {
    id: 'ladki-bahin-mh',
    category: 'women',
    categories: ['women'],
    rules: {
      genders: ['female'],
      minAge: 21,
      maxAge: 65,
      states: ['Maharashtra'],
      maxIncomeAnnual: 250000,
      incomeTaxExcluded: true
    },
    tags: ['women', 'maharashtra', 'ladki bahin', 'female', 'mahila', 'महिला', 'महाराष्ट्र', 'लाडकी बहीण'],
    officialUrl: 'https://ladakibahin.maharashtra.gov.in',
    portalName: 'ladakibahin.maharashtra.gov.in',
    en: {
      name: 'Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)',
      provides: 'Monthly financial support of ₹1,500 directly into the bank accounts of eligible women in Maharashtra.',
      target: 'Women residents of Maharashtra aged 21 to 65 years with annual family income up to ₹2.50 Lakh.',
      eligibility: [
        'Must be a permanent resident (domicile) of Maharashtra',
        'Age must be strictly between 21 and 65 years',
        'Combined annual family income must not exceed ₹2,50,000',
        'Married, widowed, divorced, abandoned, destitute women, and one unmarried woman per family are eligible',
        'Family members must not be income-tax payers or permanent government employees'
      ],
      documents: [
        'Aadhaar Card (linked to own bank account)',
        'Maharashtra Domicile Certificate (or 15-year-old Ration Card / Voter ID / School LC / Birth Certificate)',
        'Income Certificate (below ₹2.50 Lakh) or Orange/Yellow Ration Card',
        'Bank Account Passbook (DBT enabled)'
      ],
      benefits: '₹1,500 per month transferred directly via DBT for financial independence, health, and nutrition.',
      applicationProcedure: [
        'Apply online at ladakibahin.maharashtra.gov.in (or Nari Shakti Doot app), or offline at Anganwadi / Setu / Aaple Sarkar Kendra.',
        'Complete Aadhaar verification, upload domicile/income/ration proof, and submit self-declaration.',
        'Complete e-KYC when notified on the official portal to continue receiving monthly installments.'
      ]
    },
    hi: {
      name: 'मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र)',
      provides: 'महाराष्ट्र की पात्र महिलाओं को आर्थिक आत्मनिर्भरता और स्वास्थ्य हेतु ₹1,500 प्रति माह सीधी वित्तीय सहायता।',
      target: 'महाराष्ट्र की 21 से 65 वर्ष आयु की पात्र महिलाएं (वार्षिक पारिवारिक आय ₹2.50 लाख तक)।',
      eligibility: [
        'आवेदक महिला महाराष्ट्र राज्य की स्थायी निवासी होनी चाहिए',
        'आयु 21 से 65 वर्ष के बीच होनी आवश्यक है',
        'परिवार की कुल वार्षिक आय ₹2,50,000 से अधिक नहीं होनी चाहिए',
        'विवाहित, विधवा, तलाकशुदा, परित्यक्ता, निराश्रित और परिवार की एक अविवाहित महिला पात्र है',
        'परिवार में कोई आयकर दाता या नियमित सरकारी कर्मचारी नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड',
        'महाराष्ट्र अधिवास प्रमाण पत्र (या 15 वर्ष पुराना राशन कार्ड / वोटर आईडी / जन्म या स्कूल प्रमाण पत्र)',
        'आय प्रमाण पत्र (₹2.50 लाख से कम) या पीला/नारंगी राशन कार्ड',
        'स्वयं का आधार लिंक बैंक पासबुक'
      ],
      benefits: 'प्रति माह ₹1,500 सीधे लाभार्थी महिला के बैंक खाते में।',
      applicationProcedure: [
        'ladakibahin.maharashtra.gov.in पर ऑनलाइन आवेदन करें या नजदीकी आंगनवाड़ी / सेतु / आपले सरकार केंद्र पर फॉर्म जमा करें।',
        'आधार, बैंक, निवास और आय/राशन कार्ड विवरण अपलोड करें और हमीपत्र स्वीकार करें।',
        'आधिकारिक पोर्टल पर मांगे जाने पर e-KYC पूर्ण करें।'
      ]
    },
    mr: {
      name: 'मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र शासन)',
      provides: 'महाराष्ट्रातील पात्र महिलांना आर्थिक स्वावलंबनासाठी व पोषणासाठी दरमहा ₹१,५०० थेट बँक खात्यात.',
      target: 'महाराष्ट्रातील २१ ते ६५ वयोगटातील पात्र महिला (वार्षिक कुटुंब उत्पन्न ₹२.५० लाखांपर्यंत).',
      eligibility: [
        'अर्जदार महिला महाराष्ट्र राज्याची कायमची रहिवासी असावी',
        'वय २१ ते ६५ वर्षांच्या दरम्यान असणे आवश्यक आहे',
        'कुटुंबाचे एकत्रित वार्षिक उत्पन्न ₹२,५०,००० पेक्षा जास्त नसावे',
        'विवाहित, विधवा, घटस्फोटित, परित्यक्ता, निराधार आणि कुटुंबातील एक अविवाहित महिला पात्र',
        'कुटुंबात कोणीही आयकर भरणारे किंवा कायमस्वरूपी सरकारी नोकरदार नसावे'
      ],
      documents: [
        'आधार कार्ड',
        'महाराष्ट्र अधिवास प्रमाणपत्र (किंवा १५ वर्षांपूर्वीचे रेशन कार्ड / मतदान कार्ड / शाळा सोडल्याचा दाखला)',
        '₹२.५० लाखांआतील उत्पन्न दाखला किंवा पिवळे/केशरी रेशन कार्ड',
        'स्वतःच्या नावाचे आधार लिंक (DBT) बँक पासबुक'
      ],
      benefits: 'दरमहा ₹१,५०० थेट महिलेच्या आधार संलग्न बँक खात्यात जमा.',
      applicationProcedure: [
        'ladakibahin.maharashtra.gov.in वर ऑनलाइन अर्ज करा किंवा अंगणवाडी सेविका / सेतू / आपले सरकार केंद्रात अर्ज भरा.',
        'आधार, रहिवासी पुरावा, उत्पन्न/रेशन कार्ड व बँक तपशील अपलोड करून हमीपत्र सादर करा.',
        'पोर्टलवरील सूचनेनुसार e-KYC पूर्ण करा.'
      ]
    }
  },
  {
    id: 'pm-ujjwala',
    category: 'women',
    categories: ['women'],
    rules: {
      genders: ['female'],
      minAge: 18,
      incomeLevel: 'low',
      states: 'all'
    },
    tags: ['women', 'lpg', 'gas', 'cylinder', 'ujjwala', 'kitchen', 'female', 'महिला', 'गॅस', 'उज्ज्वला', 'गैस'],
    officialUrl: 'https://www.pmuy.gov.in',
    portalName: 'pmuy.gov.in',
    en: {
      name: 'Pradhan Mantri Ujjwala Yojana (PMUY - Free LPG Connection)',
      provides: 'Deposit-free LPG cooking gas connection for adult women from low-income and deprived households.',
      target: 'Adult women (18+ years) from poor/BPL/SC/ST/AAY/PMAY households with no existing LPG connection.',
      eligibility: [
        'Applicant must be an adult woman aged 18 years or above',
        'Household must belong to an eligible poor category (AAY, PMAY-G, SC/ST, SECC, Most Backward Classes, Forest Dwellers, or Ujjwala 2.0 poor household declaration)',
        'No existing LPG connection from any Oil Marketing Company in the same household'
      ],
      documents: [
        'e-KYC & Aadhaar Card of applicant',
        'Ration Card / State household document (or family composition self-declaration for migrants under Ujjwala 2.0)',
        'Aadhaar of adult family members appearing in Ration Card',
        'Bank Account number & IFSC'
      ],
      benefits: 'Deposit-free LPG connection with financial support for cylinder, pressure regulator, safety hose, plus first refill & stove support per scheme terms.',
      applicationProcedure: [
        'Visit pmuy.gov.in ("Apply for New Ujjwala Connection") or visit your nearest LPG distributor (Indane, Bharatgas, HP Gas).',
        'Select your distributor, complete e-KYC, submit Ration/Deprivation proof and bank details.',
        'Once verified by the distributor, receive your deposit-free LPG connection.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री उज्ज्वला योजना (PMUY - मुफ्त रसोई गैस कनेक्शन)',
      provides: 'गरीब और वंचित परिवारों की वयस्क महिलाओं को बिना सिक्योरिटी डिपॉजिट के मुफ्त रसोई गैस (LPG) कनेक्शन।',
      target: '18+ वर्ष की पात्र गरीब परिवार की महिलाएं जिनके घर में पहले से कोई गैस कनेक्शन नहीं है।',
      eligibility: [
        'आवेदक वयस्क महिला होनी चाहिए (न्यूनतम आयु 18 वर्ष)',
        'परिवार पात्र गरीब श्रेणी (अंत्योदय, PMAY-G, SC/ST, SECC या उज्ज्वला 2.0 गरीब परिवार घोषणा) में होना चाहिए',
        'घर में किसी अन्य सदस्य के नाम पर पहले से LPG कनेक्शन नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड और e-KYC',
        'राशन कार्ड या परिवार विवरण स्व-घोषणा पत्र (प्रवासियों के लिए उज्ज्वला 2.0 में)',
        'बैंक खाता संख्या व IFSC कोड',
        'परिवार के वयस्क सदस्यों के आधार विवरण'
      ],
      benefits: 'बिना डिपॉजिट के LPG कनेक्शन, रेगुलेटर, पाइप और नियमानुसार पहला भरा सिलेंडर व चूल्हा सहायता।',
      applicationProcedure: [
        'pmuy.gov.in पर ऑनलाइन आवेदन करें या अपने नजदीकी गैस एजेंसी (Indane / Bharatgas / HP Gas) पर जाएं।',
        'आधार e-KYC, राशन कार्ड / पात्रता घोषणा और बैंक खाता विवरण जमा करें।',
        'एजेंसी द्वारा सत्यापन के बाद गैस कनेक्शन प्राप्त करें।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री उज्ज्वला योजना (PMUY - मोफत गॅस कनेक्शन)',
      provides: 'गरजू आणि अल्प उत्पन्न कुटुंबांतील प्रौढ महिलांना अनामत रकमेविना मोफत घरगुती एलपीजी (LPG) गॅस कनेक्शन.',
      target: '१८+ वयोगटातील गरीब कुटुंबातील महिला (ज्यांच्या घरात आधीपासून गॅस कनेक्शन नाही).',
      eligibility: [
        'अर्जदार महिला किमान १८ वर्षे किंवा त्यावरील वयाची असावी',
        'कुटुंब पात्र गरीब घटकातील (अंत्योदय, PMAY-G, SC/ST, SECC किंवा उज्ज्वला २.० घोषणापत्र) असावे',
        'कुटुंबात कोणाच्याही नावावर आधीचे गॅस कनेक्शन नसावे'
      ],
      documents: [
        'आधार कार्ड (e-KYC साठी)',
        'रेशन कार्ड किंवा स्थलांतरितांसाठी कुटुंब स्वयंघोषणा पत्र',
        'बँक खाते पासबुक (IFSC कोडसह)',
        'कुटुंबातील प्रौढ सदस्यांचे आधार क्रमांक'
      ],
      benefits: 'डिपॉझिटशिवाय गॅस कनेक्शन, रेग्युलेटर, सुरक्षा नळी आणि नियमांनुसार पहिले सिलेंडर व शेगडी साहाय्य.',
      applicationProcedure: [
        'pmuy.gov.in वर ऑनलाइन अर्ज करा किंवा जवळच्या गॅस एजन्सीमध्ये (Indane / Bharatgas / HP Gas) जा.',
        'e-KYC, रेशन कार्ड व बँक तपशील देऊन अर्ज जमा करा.',
        'तपासणीनंतर मोफत गॅस कनेक्शन दिले जाते.'
      ]
    }
  },

  // =========================================================================
  // 5. EMPLOYED PEOPLE (Salaried & Unorganised Workers)
  // =========================================================================
  {
    id: 'epfo-services',
    category: 'employed',
    categories: ['employed'],
    rules: {
      employment: ['salaried'],
      minAge: 18,
      states: 'all'
    },
    tags: ['employed', 'job', 'salaried', 'epf', 'epfo', 'pf', 'provident fund', 'नोकरी', 'पगारदार', 'नौकरी', 'पीएफ'],
    officialUrl: 'https://www.epfindia.gov.in',
    portalName: 'epfindia.gov.in',
    en: {
      name: 'EPFO (Employees\' Provident Fund, EPS Pension & EDLI Insurance)',
      provides: 'Mandatory retirement savings (EPF), monthly pension after retirement (EPS-95), and free life insurance (EDLI up to ₹7 Lakh) for salaried employees.',
      target: 'Salaried employees working in EPF-registered companies/factories/organizations.',
      eligibility: [
        'Employed in an establishment covered under the EPF & MP Act (typically 20+ employees)',
        'Active Universal Account Number (UAN) seeded with Aadhaar and bank details',
        'EPS pension eligibility applies after 10 years of eligible service upon reaching age 58'
      ],
      documents: [
        'Universal Account Number (UAN) & Aadhaar Card',
        'PAN Card (for tax-free withdrawal norms)',
        'Bank Account Passbook / Cancelled Cheque linked to UAN',
        'e-Nomination on EPFO Member Portal'
      ],
      benefits: 'Tax-free retirement corpus with employer matching contribution, monthly pension after age 58, partial advances for medical/housing/marriage, and EDLI family life cover.',
      applicationProcedure: [
        'Activate your UAN via the Member e-Sewa portal linked from epfindia.gov.in (or via UMANG app).',
        'Verify your Aadhaar, PAN, and Bank KYC and complete your digital e-Nomination.',
        'Use "Online Services -> Claim" for PF advances, transfers, or final settlement without employer paper signatures.'
      ]
    },
    hi: {
      name: 'ईपीएफओ (EPFO - कर्मचारी भविष्य निधि, पेंशन एवं EDLI जीवन बीमा)',
      provides: 'वेतनभोगी कर्मचारियों के लिए भविष्य निधि बचत (EPF), सेवानिवृत्ति पेंशन (EPS) और ₹7 लाख तक का मुफ्त जीवन बीमा (EDLI)।',
      target: 'पीएफ पंजीकृत निजी/सरकारी संस्थानों में कार्यरत वेतनभोगी कर्मचारी।',
      eligibility: [
        'EPF के अंतर्गत पंजीकृत संस्थान/कंपनी में कार्यरत वेतनभोगी कर्मचारी',
        'आधार व बैंक से जुड़ा सक्रिय UAN (Universal Account Number) होना चाहिए',
        '10 वर्ष की पात्र सेवा व 58 वर्ष आयु के बाद EPS मासिक पेंशन की पात्रता'
      ],
      documents: [
        'UAN नंबर व आधार कार्ड',
        'पैन कार्ड',
        'UAN से लिंक बैंक खाता विवरण',
        'ऑनलाइन ई-नॉमिनेशन (e-Nomination)'
      ],
      benefits: 'नियोक्ता के बराबर योगदान से सुरक्षित रिटायरमेंट फंड, 58 वर्ष बाद पेंशन, बीमारी/घर हेतु आंशिक निकासी और परिवार के लिए बीमा सुरक्षा।',
      applicationProcedure: [
        'epfindia.gov.in या UMANG ऐप पर जाकर अपना UAN सक्रिय करें।',
        'आधार, पैन, बैंक KYC अपडेट करें और ऑनलाइन e-Nomination पूरा करें।',
        'जरूरत पड़ने पर "Online Services -> Claim" से सीधे बैंक खाते में पीएफ ट्रांसफर या निकासी के लिए आवेदन करें।'
      ]
    },
    mr: {
      name: 'ईपीएफओ (EPFO - कर्मचारी भविष्य निर्वाह निधी, पेन्शन व EDLI विमा)',
      provides: 'पगारदार कर्मचाऱ्यांसाठी भविष्य निर्वाह निधी (PF), निवृत्तीनंतर पेन्शन (EPS) आणि ₹७ लाखांपर्यंत मोफत जीवन विमा संरक्षण.',
      target: 'EPF नोंदणीकृत कंपन्या व संस्थांमध्ये काम करणारे पगारदार कर्मचारी.',
      eligibility: [
        'EPF कायद्यांतर्गत नोंदणीकृत संस्थेत नोकरी करणारा पगारदार कर्मचारी',
        'आधार व बँक खात्याशी जोडलेला सक्रिय UAN क्रमांक आवश्यक',
        'किमान १० वर्षे सेवा आणि वय ५८ पूर्ण झाल्यावर EPS मासिक पेन्शन पात्रता'
      ],
      documents: [
        'UAN क्रमांक व आधार कार्ड',
        'पॅन कार्ड',
        'UAN ला जोडलेले बँक खाते तपशील',
        'पोर्टलवर पूर्ण केलेले e-Nomination'
      ],
      benefits: 'निवृत्ती निधी, ५८ वर्षांनंतर मासिक पेन्शन, घर/आजारपणासाठी आगाऊ रक्कम आणि कुटुंबासाठी EDLI विमा कवच.',
      applicationProcedure: [
        'epfindia.gov.in किंवा UMANG अ‍ॅपवरून तुमचा UAN सक्रिय करा.',
        'आधार, पॅन, बँक KYC अद्ययावत करा आणि e-Nomination भरा.',
        '"Online Services" मधून पीएफ काढण्यासाठी किंवा ट्रान्सफरसाठी ऑनलाइन अर्ज करा.'
      ]
    }
  },
  {
    id: 'pm-sym',
    category: 'employed',
    categories: ['employed', 'self_employed'],
    rules: {
      minAge: 18,
      maxAge: 40,
      maxIncomeMonthly: 15000,
      incomeTaxExcluded: true,
      excludesOrganizedSocialSecurity: true,
      states: 'all'
    },
    tags: ['worker', 'labour', 'unorganised', 'shram yogi', 'employed', 'pension', 'कामगार', 'मजदूर', 'असंघटित', 'श्रमिक'],
    officialUrl: 'https://maandhan.in',
    portalName: 'maandhan.in',
    en: {
      name: 'PM Shram Yogi Maan-dhan (PM-SYM - Unorganised Worker Pension)',
      provides: 'Assured monthly pension of ₹3,000 after age 60 for unorganised sector workers.',
      target: 'Unorganised workers aged 18–40 years earning ₹15,000/month or less (domestic workers, drivers, construction workers, tailors, vendors, etc.).',
      eligibility: [
        'Must be an unorganised sector worker aged strictly between 18 and 40 years',
        'Monthly income must be ₹15,000 or less',
        'Must NOT be covered under EPFO, ESIC, or NPS, and must NOT be an income-tax payer'
      ],
      documents: [
        'Aadhaar Card',
        'Savings Bank Account / Jan Dhan Passbook with IFSC',
        'Active Mobile Number'
      ],
      benefits: 'Guaranteed ₹3,000/month pension after age 60 (100% matching government contribution) plus 50% spouse pension.',
      applicationProcedure: [
        'Visit your nearest Common Service Centre (CSC) with Aadhaar and bank passbook, or use Self-Enrollment on maandhan.in.',
        'Select PM-SYM, verify OTP/biometrics, and authorize monthly auto-debit (₹55–₹200 based on age).',
        'Download your Shram Yogi Pension Card upon completion.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री श्रम योगी मानधन योजना (PM-SYM)',
      provides: 'असंगठित क्षेत्र के कामगारों को 60 वर्ष की आयु के बाद ₹3,000 प्रति माह निश्चित पेंशन।',
      target: '18 से 40 वर्ष के असंगठित कामगार (घरेलू कामगार, ड्राइवर, मजदूर, दर्जी, रिक्शा चालक आदि) जिनकी मासिक आय ₹15,000 तक हो।',
      eligibility: [
        'आयु 18 से 40 वर्ष के बीच होनी चाहिए',
        'मासिक आय ₹15,000 या उससे कम होनी चाहिए',
        'EPFO, ESIC या NPS का सदस्य नहीं होना चाहिए और आयकर दाता नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड',
        'बचत बैंक या जनधन खाता पासबुक (IFSC सहित)',
        'सक्रिय मोबाइल नंबर'
      ],
      benefits: '60 वर्ष बाद जीवनभर ₹3,000 प्रति माह पेंशन (सरकार बराबर अंशदान देती है) और जीवनसाथी को 50% पारिवारिक पेंशन।',
      applicationProcedure: [
        'नजदीकी CSC केंद्र पर आधार और बैंक पासबुक लेकर जाएं या maandhan.in पर Self-Enrollment करें।',
        'बायोमेट्रिक/OTP सत्यापन और ऑटो-डेबिट की अनुमति दें (उम्र के अनुसार ₹55–₹200 मासिक)।',
        'पंजीकरण के बाद अपना श्रम योगी पेंशन कार्ड प्राप्त करें।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री श्रम योगी मानधन योजना (PM-SYM)',
      provides: 'असंघटित क्षेत्रातील कष्टकरी कामगारांना वयाच्या ६० वर्षांनंतर दरमहा ₹३,००० निश्चित पेन्शन.',
      target: '१८ ते ४० वयोगटातील असंघटित कामगार (घरकाम, बांधकाम कामगार, चालक, शिंपी, विक्रेते इ.) ज्यांचे मासिक उत्पन्न ₹१५,००० पर्यंत आहे.',
      eligibility: [
        'वय १८ ते ४० वर्षांच्या दरम्यान असावे',
        'मासिक उत्पन्न ₹१५,००० किंवा त्यापेक्षा कमी असावे',
        'EPFO, ESIC, NPS चे सदस्य नसावेत आणि आयकर भरणारे नसावेत'
      ],
      documents: [
        'आधार कार्ड',
        'बचत बँक किंवा जनधन खाते पासबुक',
        'मोबाईल क्रमांक'
      ],
      benefits: '६० वर्षांनंतर दरमहा ₹३,००० पेन्शन (सरकार तेवढाच हप्ता भरते) व जोडीदारास ५०% कुटुंब पेन्शन.',
      applicationProcedure: [
        'जवळच्या CSC केंद्रावर जाऊन किंवा maandhan.in वर ऑनलाइन नोंदणी करा.',
        'आधार पडताळणी व बँक ऑटो-डेबिट संमती द्या (वयानुसार ₹५५ ते ₹२०० हप्ता).',
        'नोंदणीनंतर श्रम योगी पेन्शन कार्ड डाउनलोड करा.'
      ]
    }
  },
  {
    id: 'atal-pension',
    category: 'pension',
    categories: ['employed', 'self_employed', 'women'],
    rules: {
      minAge: 18,
      maxAge: 40,
      incomeTaxExcluded: true,
      states: 'all'
    },
    tags: ['pension', 'apy', 'atal', 'saving', 'employed', 'पेन्शन', 'अटल', 'पेंशन'],
    officialUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    portalName: 'npscra.nsdl.co.in',
    en: {
      name: 'Atal Pension Yojana (APY)',
      provides: 'Guaranteed government monthly pension of ₹1,000 to ₹5,000 after age 60 based on chosen slab and entry age.',
      target: 'Indian citizens aged 18 to 40 years who are not income-tax payers.',
      eligibility: [
        'Age strictly between 18 and 40 years',
        'Active savings bank or post office account with auto-debit facility',
        'Must not be an income-tax payer (w.e.f. October 1, 2022)'
      ],
      documents: [
        'Aadhaar Card',
        'Savings Bank / Post Office Account Details',
        'Active Mobile Number'
      ],
      benefits: 'Guaranteed lifetime monthly pension (₹1,000/₹2,000/₹3,000/₹4,000/₹5,000) after age 60, continuing to spouse after demise.',
      applicationProcedure: [
        'Visit your bank branch or use your bank\'s netbanking/mobile app ("Social Security / Atal Pension Yojana").',
        'Select your desired pension slab (₹1,000 to ₹5,000) and nominate a beneficiary.',
        'Authorize monthly/quarterly/half-yearly auto-debit and collect your PRAN acknowledgement.'
      ]
    },
    hi: {
      name: 'अटल पेंशन योजना (APY)',
      provides: '60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 तक निश्चित मासिक पेंशन की सरकारी गारंटी।',
      target: '18 से 40 वर्ष के भारतीय नागरिक जो आयकर दाता नहीं हैं।',
      eligibility: [
        'आयु 18 से 40 वर्ष के बीच होनी चाहिए',
        'बैंक या पोस्ट ऑफिस में सक्रिय बचत खाता (ऑटो-डेबिट सहित)',
        'आवेदक आयकर दाता नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड',
        'बैंक खाता पासबुक',
        'मोबाइल नंबर'
      ],
      benefits: '60 वर्ष बाद आजीवन चुनी हुई पेंशन, मृत्यु पर जीवनसाथी को वही पेंशन तथा नामित व्यक्ति को संचित राशि।',
      applicationProcedure: [
        'अपनी बैंक शाखा में जाकर APY फॉर्म भरें या अपने बैंक की नेटबैंकिंग / मोबाइल ऐप से आवेदन करें।',
        '₹1,000 से ₹5,000 तक का पेंशन विकल्प चुनें और नॉमिनी दर्ज करें।',
        'ऑटो-डेबिट की स्वीकृति दें और अपना PRAN नंबर प्राप्त करें।'
      ]
    },
    mr: {
      name: 'अटल पेन्शन योजना (APY)',
      provides: 'वयाच्या ६० वर्षांनंतर दरमहा ₹१,००० ते ₹५,००० पर्यंत हमीची सरकारी पेन्शन.',
      target: '१८ ते ४० वयोगटातील सर्व भारतीय नागरिक (आयकर भरणारे सोडून).',
      eligibility: [
        'वय १८ ते ४० वर्षांच्या दरम्यान असावे',
        'बँकेत किंवा पोस्टात बचत खाते असावे',
        'अर्जदार आयकर भरणारा नसावा'
      ],
      documents: [
        'आधार कार्ड',
        'बँक खाते पासबुक',
        'मोबाईल क्रमांक'
      ],
      benefits: 'वयाच्या ६० वर्षांनंतर आजीवन पेन्शन व जोडीदारास तेवढीच पेन्शन.',
      applicationProcedure: [
        'तुमच्या बँक शाखेत APY अर्ज भरा किंवा बँकेच्या मोबाइल अ‍ॅप / नेटबँकिंगमधून नोंदणी करा.',
        'निवडलेला पेन्शन हप्ता (₹१,००० ते ₹५,०००) आणि वारसदार नोंदवा.',
        'ऑटो-डेबिट संमती दिल्यानंतर तुमचा PRAN क्रमांक तयार होतो.'
      ]
    }
  },

  // =========================================================================
  // 6. UNEMPLOYED PEOPLE
  // =========================================================================
  {
    id: 'pmkvy-skill',
    category: 'unemployed',
    categories: ['unemployed', 'student', 'women'],
    rules: {
      minAge: 15,
      maxAge: 45,
      states: 'all'
    },
    tags: ['unemployed', 'skill', 'training', 'job', 'course', 'pmkvy', 'youth', 'बेरोजगार', 'कौशल्य', 'नोकरी', 'प्रशिक्षण', 'रोजगार'],
    officialUrl: 'https://www.skillindiadigital.gov.in',
    portalName: 'skillindiadigital.gov.in',
    en: {
      name: 'PMKVY (Pradhan Mantri Kaushal Vikas Yojana) - Skill India Digital',
      provides: 'Free industry-recognized short-term skill training and certification to help youth and unemployed citizens secure jobs or self-employment.',
      target: 'Unemployed youth, school/college dropouts, women, and job seekers aged 15 to 45 years.',
      eligibility: [
        'Indian citizen aged 15 to 45 years (Short-Term Training)',
        'Valid Aadhaar card for mandatory e-KYC on Skill India Digital Hub',
        'Course-specific educational prerequisites vary (many tracks accept Class 8th/10th/12th pass or dropouts)'
      ],
      documents: [
        'Aadhaar Card',
        'Educational qualification marksheet (if required for chosen job role)',
        'Active Bank Account & Mobile Number'
      ],
      benefits: '100% free government-sponsored training, official Skill India certificate, and job placement / entrepreneurship linkage.',
      applicationProcedure: [
        'Visit skillindiadigital.gov.in and register as a "Learner" using your mobile number and Aadhaar e-KYC.',
        'Browse PMKVY skill courses near your district (IT, healthcare, electronics, tailoring, agriculture, retail, etc.).',
        'Select your preferred training center and apply directly on the portal.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री कौशल विकास योजना (PMKVY - स्किल इंडिया डिजिटल)',
      provides: 'बेरोजगार युवाओं और नौकरी खोज रहे नागरिकों के लिए मुफ्त व्यावसायिक कौशल प्रशिक्षण व सरकारी प्रमाणपत्र।',
      target: '15 से 45 वर्ष के बेरोजगार युवा, स्कूल/कॉलेज छोड़ चुके छात्र व रोजगार की तलाश कर रहे नागरिक।',
      eligibility: [
        'भारतीय नागरिक जिसकी आयु 15 से 45 वर्ष के बीच हो',
        'Skill India Digital पोर्टल पर e-KYC हेतु मान्य आधार कार्ड होना चाहिए',
        'शैक्षणिक योग्यता चुने गए कोर्स के अनुसार होती है (कई कोर्स 8वीं/10वीं पास या ड्रॉपआउट के लिए भी खुले हैं)'
      ],
      documents: [
        'आधार कार्ड',
        'शैक्षणिक प्रमाण पत्र (चुने गए कोर्स के अनुसार)',
        'बैंक खाता और सक्रिय मोबाइल नंबर'
      ],
      benefits: 'पूरी तरह मुफ्त प्रशिक्षण, भारत सरकार द्वारा मान्यता प्राप्त सर्टिफिकेट और रोजगार/स्वरोजगार सहायता।',
      applicationProcedure: [
        'skillindiadigital.gov.in पर "Learner" के रूप में मोबाइल और आधार e-KYC से पंजीकरण करें।',
        'अपने जिले में उपलब्ध PMKVY कौशल प्रशिक्षण कोर्स खोजें।',
        'नजदीकी प्रशिक्षण केंद्र चुनकर ऑनलाइन आवेदन करें।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री कौशल्य विकास योजना (PMKVY - स्किल इंडिया डिजिटल)',
      provides: 'बेरोजगार तरुण आणि काम शोधणाऱ्या नागरिकांसाठी मोफत कौशल्य प्रशिक्षण आणि शासकीय प्रमाणपत्र.',
      target: '१५ ते ४५ वयोगटातील बेरोजगार युवक, शिक्षण सोडलेले विद्यार्थी आणि नोकरी इच्छुक नागरिक.',
      eligibility: [
        'वय १५ ते ४५ वर्षांच्या दरम्यान असलेला भारतीय नागरिक',
        'Skill India Digital पोर्टलवर e-KYC साठी आधार कार्ड आवश्यक',
        'निवडलेल्या अभ्यासक्रमानुसार किमान शैक्षणिक पात्रता (अनेक कोर्सेस ८ वी / १० वी साठी उपलब्ध)'
      ],
      documents: [
        'आधार कार्ड',
        'शैक्षणिक गुणपत्रिका (कोर्सनुसार आवश्यक असल्यास)',
        'बँक खाते आणि मोबाईल क्रमांक'
      ],
      benefits: 'पूर्णपणे मोफत प्रशिक्षण, अधिकृत प्रमाणपत्र आणि नोकरी/स्वयंरोजगार मार्गदर्शन.',
      applicationProcedure: [
        'skillindiadigital.gov.in वर "Learner" म्हणून आधार e-KYC सह नोंदणी करा.',
        'तुमच्या जिल्ह्यातील उपलब्ध PMKVY कोर्सेस पहा आणि केंद्र निवडा.',
        'पोर्टलवरून थेट प्रशिक्षणासाठी अर्ज करा.'
      ]
    }
  },
  {
    id: 'ncs-employment',
    category: 'unemployed',
    categories: ['unemployed', 'student'],
    rules: {
      minAge: 18,
      states: 'all'
    },
    tags: ['unemployed', 'job', 'vacancy', 'career', 'ncs', 'employment', 'बेरोजगार', 'नोकरी', 'रोजगार', 'नौकरी'],
    officialUrl: 'https://www.ncs.gov.in',
    portalName: 'ncs.gov.in',
    en: {
      name: 'National Career Service (NCS) Portal - Official Job Portal',
      provides: 'Free Ministry of Labour & Employment platform connecting job seekers with verified employers, career counseling, and local job fairs.',
      target: 'Unemployed citizens, fresh graduates, diploma/ITI holders, and experienced job seekers across India.',
      eligibility: [
        'Open to all Indian citizens seeking employment (minimum working age applies)',
        'Registration is completely free for all education levels (from 10th pass/unskilled to graduates)'
      ],
      documents: [
        'Aadhaar Card / PAN / Passport / UAN (any valid ID for registration)',
        'Educational & Experience details (Resume)',
        'Mobile Number & Email ID'
      ],
      benefits: 'Free access to lakhs of verified private & government-contract job listings, resume builder, career counselors, and Rojgar Melas.',
      applicationProcedure: [
        'Visit ncs.gov.in and click "Register" -> choose "Jobseeker".',
        'Verify your Aadhaar/ID, enter your skills, education, and preferred location.',
        'Search vacancies and apply directly online, or visit your district Model Career Centre / Employment Exchange.'
      ]
    },
    hi: {
      name: 'नेशनल करियर सर्विस (NCS) - आधिकारिक सरकारी रोजगार पोर्टल',
      provides: 'श्रम एवं रोजगार मंत्रालय का आधिकारिक मंच जहाँ बेरोजगार नागरिक मुफ्त में नौकरी खोज सकते हैं व करियर मार्गदर्शन पा सकते हैं।',
      target: 'नौकरी की तलाश कर रहे सभी शिक्षित और कुशल/अकुशल भारतीय नागरिक।',
      eligibility: [
        'रोजगार की तलाश करने वाला कोई भी पात्र भारतीय नागरिक पंजीकरण कर सकता है',
        '10वीं, 12वीं, आईटीआई, डिप्लोमा और स्नातक सभी वर्गों के लिए निःशुल्क'
      ],
      documents: [
        'आधार कार्ड / पैन कार्ड / अन्य वैध पहचान पत्र',
        'शैक्षणिक योग्यता व अनुभव का विवरण',
        'मोबाइल नंबर और ईमेल आईडी'
      ],
      benefits: 'सत्यापित नौकरियों की जानकारी, मुफ्त रिज्यूमे निर्माण, रोजगार मेला सूचना और करियर काउंसलिंग।',
      applicationProcedure: [
        'ncs.gov.in पर जाएं और "Register -> Jobseeker" पर क्लिक करें।',
        'अपना आधार/पहचान, शिक्षा और कौशल दर्ज कर प्रोफाइल बनाएं।',
        'अपनी योग्यता के अनुसार नौकरियों के लिए सीधे ऑनलाइन आवेदन करें।'
      ]
    },
    mr: {
      name: 'नॅशनल करिअर सर्व्हिस (NCS) - अधिकृत रोजगार पोर्टल',
      provides: 'केंद्र सरकारच्या कामगार मंत्रालयाचे मोफत रोजगार पोर्टल, जिथे नोकरी शोध, करिअर समुपदेशन आणि रोजगार मेळाव्यांची माहिती मिळते.',
      target: 'नोकरी शोधणारे सर्व सुशिक्षित आणि कौशल्यधारक बेरोजगार नागरिक.',
      eligibility: [
        'काम शोधणारा कोणताही पात्र भारतीय नागरिक मोफत नोंदणी करू शकतो',
        '१० वी, १२ वी, आयटीआय, पदविका आणि पदवीधर सर्वांसाठी उपयुक्त'
      ],
      documents: [
        'आधार कार्ड / पॅन कार्ड किंवा इतर वैध ओळखपत्र',
        'शैक्षणिक व अनुभवाचा तपशील',
        'मोबाईल नंबर आणि ईमेल आयडी'
      ],
      benefits: 'खात्रीशीर नोकरीच्या संधी, मोफत बायोडेटा तयार करण्याची सुविधा व रोजगार मेळाव्यांची माहिती.',
      applicationProcedure: [
        'ncs.gov.in वर जाऊन "Register -> Jobseeker" निवडा.',
        'आधार पडताळणी करून शिक्षण, कौशल्य आणि पसंतीचे शहर भरा.',
        'पोर्टलवरून थेट नोकऱ्यांसाठी अर्ज करा.'
      ]
    }
  },
  {
    id: 'mgnrega-jobs',
    category: 'unemployed',
    categories: ['unemployed'],
    rules: {
      minAge: 18,
      areaType: 'rural',
      states: 'all'
    },
    tags: ['mgnrega', 'nrega', 'rural', 'labour', 'wage', 'unemployed', 'job card', 'मनरेगा', 'ग्रामीण', 'रोजगार', 'मजुरी'],
    officialUrl: 'https://nrega.nic.in',
    portalName: 'nrega.nic.in',
    en: {
      name: 'MGNREGA (100 Days Guaranteed Rural Wage Employment)',
      provides: 'Legal guarantee of at least 100 days of paid unskilled manual work per financial year to every rural household.',
      target: 'Adult members (18+ years) of rural households willing to do local unskilled manual work.',
      eligibility: [
        'Applicant must be an adult (18+ years) residing in a rural Gram Panchayat area',
        'Household must apply for a MGNREGA Job Card at the local Gram Panchayat',
        'Unemployment allowance applies if work is not provided within 15 days of written demand'
      ],
      documents: [
        'Aadhaar Card of adult household members',
        'Bank / Post Office Passbook (Aadhaar-linked for DBT wages)',
        'Ration Card / Residence proof of the Gram Panchayat & passport photos'
      ],
      benefits: 'Guaranteed 100 days of local wage employment per household per year, paid directly to bank account within 15 days.',
      applicationProcedure: [
        'Submit a simple written or prescribed application for a Job Card at your Village Gram Panchayat (Rozgar Sevak / Gram Sevak).',
        'After verification, collect your free MGNREGA Job Card (valid for 5 years).',
        'Submit a written demand for work whenever you need employment; work is allotted within 5 km of your village.'
      ]
    },
    hi: {
      name: 'मनरेगा (MGNREGA - 100 दिन ग्रामीण रोजगार गारंटी योजना)',
      provides: 'प्रत्येक ग्रामीण परिवार को प्रति वित्तीय वर्ष कम से कम 100 दिनों के सवैतनिक अकुशल रोजगार की कानूनी गारंटी।',
      target: 'ग्रामीण क्षेत्रों के वयस्क नागरिक (18+ वर्ष) जो अकुशल शारीरिक कार्य करने के इच्छुक हैं।',
      eligibility: [
        'आवेदक ग्रामीण ग्राम पंचायत क्षेत्र का निवासी और वयस्क (18+ वर्ष) होना चाहिए',
        'ग्राम पंचायत में मनरेगा जॉब कार्ड के लिए आवेदन करना आवश्यक है',
        'काम मांगने के 15 दिनों के भीतर काम न मिलने पर बेरोजगारी भत्ते का प्रावधान है'
      ],
      documents: [
        'परिवार के वयस्क सदस्यों का आधार कार्ड',
        'आधार से जुड़ा बैंक / पोस्ट ऑफिस खाता पासबुक',
        'राशन कार्ड / ग्राम निवास प्रमाण और पासपोर्ट फोटो'
      ],
      benefits: 'प्रति परिवार वर्ष में 100 दिन के निश्चित रोजगार की गारंटी और मजदूरी का सीधा बैंक खाते में भुगतान।',
      applicationProcedure: [
        'अपनी ग्राम पंचायत (ग्राम रोजगार सेवक / सरपंच / सचिव) के पास जॉब कार्ड के लिए लिखित आवेदन दें।',
        'सत्यापन के बाद निःशुल्क जॉब कार्ड प्राप्त करें।',
        'जब भी काम की आवश्यकता हो, ग्राम पंचायत में काम की मांग का आवेदन दें; गांव के 5 किमी के दायरे में काम मिलता है।'
      ]
    },
    mr: {
      name: 'मनरेगा / रोहयो (MGNREGA - १०० दिवस ग्रामीण रोजगार हमी योजना)',
      provides: 'प्रत्येक ग्रामीण कुटुंबाला वर्षातून किमान १०० दिवसांच्या मजुरीच्या कामाची कायदेशीर हमी.',
      target: 'ग्रामीण भागातील काम करण्यास इच्छुक प्रौढ नागरिक (वय १८+ वर्षे).',
      eligibility: [
        'अर्जदार ग्रामीण ग्रामपंचायत क्षेत्रातील रहिवासी आणि किमान १८ वर्षे वयाचा असावा',
        'ग्रामपंचायतीकडे मनरेगा जॉब कार्ड नोंदणी केलेली असावी',
        'कामाची मागणी केल्यापासून १५ दिवसांत काम न मिळाल्यास बेरोजगारी भत्त्याची तरतूद आहे'
      ],
      documents: [
        'प्रौढ सदस्यांचे आधार कार्ड',
        'आधार संलग्न बँक / पोस्ट ऑफिस पासबुक',
        'ग्रामपंचायत रहिवासी पुरावा / रेशन कार्ड व फोटो'
      ],
      benefits: 'प्रति कुटुंब वर्षाला १०० दिवस कामाची हमी आणि थेट बँक खात्यात मजुरी जमा.',
      applicationProcedure: [
        'आपल्या ग्रामपंचायतीत (ग्रामसेवक / रोजगार सेवक) जॉब कार्डसाठी लेखी अर्ज करा.',
        'पडताळणीनंतर मोफत जॉब कार्ड मिळवा.',
        'काम हवे असल्यास ग्रामपंचायतीत कामाच्या मागणीचा अर्ज द्या; गावाच्या ५ किमी परिसरात काम दिले जाते.'
      ]
    }
  },

  // =========================================================================
  // 7. SENIOR CITIZENS & PENSION
  // =========================================================================
  {
    id: 'ignoaps-pension',
    category: 'elderly',
    categories: ['senior'],
    rules: {
      minAge: 60,
      incomeLevel: 'low',
      states: 'all'
    },
    tags: ['pension', 'elderly', 'old age', 'senior', 'nsap', 'bpl', 'पेन्शन', 'वृद्ध', 'ज्येष्ठ नागरिक', 'पेंशन', 'बुजुर्ग'],
    officialUrl: 'https://nsap.nic.in',
    portalName: 'nsap.nic.in',
    en: {
      name: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
      provides: 'Monthly social security financial pension for senior citizens belonging to Below Poverty Line (BPL) households.',
      target: 'Senior citizens aged 60 years and above from BPL households.',
      eligibility: [
        'Age must be 60 years or above',
        'Applicant must belong to a Below Poverty Line (BPL) household as per government criteria',
        'Permanent resident of India with own bank or post office account'
      ],
      documents: [
        'Proof of Age (Aadhaar Card / Voter ID / Birth Certificate)',
        'BPL Ration Card or authorized BPL Listing Proof',
        'Bank Account / Post Office Passbook copy',
        'Passport-size photographs'
      ],
      benefits: 'Monthly pension deposited directly into bank/post office account (central share ₹200 for 60–79 yrs / ₹500 for 80+, topped up by State Governments to ₹1,000–₹2,500+).',
      applicationProcedure: [
        'Apply offline at your Village Gram Panchayat / Municipal Ward Office / Tehsil Social Welfare Office, or via your State e-District / UMANG portal (nsap.nic.in).',
        'Submit age proof, BPL card, and bank passbook copy.',
        'After local revenue and social welfare verification, monthly pension starts automatically.'
      ]
    },
    hi: {
      name: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
      provides: 'गरीबी रेखा से नीचे (BPL) रहने वाले बुजुर्ग नागरिकों को हर महीने सामाजिक सुरक्षा पेंशन।',
      target: 'बीपीएल परिवार के 60 वर्ष और उससे अधिक आयु के वरिष्ठ नागरिक।',
      eligibility: [
        'आवेदक की आयु 60 वर्ष या उससे अधिक होनी चाहिए',
        'आवेदक गरीबी रेखा (BPL) परिवार सूची में शामिल होना चाहिए',
        'बैंक या डाकघर में स्वयं के नाम से सक्रिय खाता होना चाहिए'
      ],
      documents: [
        'आयु प्रमाण पत्र (आधार कार्ड / मतदाता पहचान पत्र)',
        'बीपीएल राशन कार्ड या बीपीएल सूची प्रमाण',
        'बैंक या पोस्ट ऑफिस पासबुक की प्रति',
        'पासपोर्ट साइज फोटो'
      ],
      benefits: 'हर माह सीधे बैंक खाते में पेंशन (केंद्र व राज्य सहायता मिलाकर राज्यों के अनुसार ₹1,000 से ₹2,500+ प्रति माह)।',
      applicationProcedure: [
        'ग्राम पंचायत / नगर निकाय / तहसील समाज कल्याण कार्यालय में आवेदन पत्र जमा करें, या राज्य के e-District / UMANG पोर्टल (nsap.nic.in) से आवेदन करें।',
        'आयु प्रमाण, BPL कार्ड व बैंक पासबुक संलग्न करें।',
        'सत्यापन के बाद पेंशन हर महीने बैंक खाते में आती है।'
      ]
    },
    mr: {
      name: 'इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना (IGNOAPS)',
      provides: 'दारिद्र्यरेषेखालील (BPL) ज्येष्ठ नागरिकांना दरमहा सामाजिक सुरक्षा आर्थिक पेन्शन.',
      target: '६० वर्षे व त्याहून अधिक वयाचे BPL कुटुंबातील ज्येष्ठ नागरिक.',
      eligibility: [
        'अर्जदाराचे वय ६० वर्षे किंवा त्याहून अधिक असावे',
        'अर्जदार दारिद्र्यरेषेखालील (BPL) यादीतील असावा',
        'बँकेत किंवा पोस्टात स्वतःच्या नावावर खाते असावे'
      ],
      documents: [
        'वयाचा दाखला (आधार कार्ड / मतदान कार्ड / जन्म दाखला)',
        'BPL रेशनकार्ड किंवा BPL यादीतील पुरावा',
        'बँक किंवा पोस्ट ऑफिस पासबुक झेरॉक्स',
        'पासपोर्ट आकाराचे फोटो'
      ],
      benefits: 'दरमहा थेट बँक खात्यात पेन्शन (केंद्र व राज्य अनुदान मिळून ₹१,००० ते ₹२,५००+ पर्यंत).',
      applicationProcedure: [
        'ग्रामपंचायत / नगरपालिका / तहसीलदार समाजकल्याण कार्यालयात किंवा राज्याच्या ऑनलाइन पोर्टलवरून (nsap.nic.in) अर्ज करा.',
        'वयाचा दाखला, BPL कार्ड व बँक पासबुक जोडा.',
        'तपासणी मंजूर झाल्यावर दरमहा पेन्शन खात्यात जमा होते.'
      ]
    }
  },
  {
    id: 'scss-senior',
    category: 'elderly',
    categories: ['senior'],
    rules: {
      minAge: 60, // Also 55+ for VRS retirees and 50+ for retired defence personnel
      states: 'all'
    },
    tags: ['senior', 'savings', 'interest', 'retired', 'scss', 'elderly', 'ज्येष्ठ नागरिक', 'बचत', 'निवृत्त', 'वरिष्ठ नागरिक'],
    officialUrl: 'https://www.nsiindia.gov.in',
    portalName: 'nsiindia.gov.in',
    en: {
      name: 'Senior Citizens Savings Scheme (SCSS)',
      provides: 'Safe, government-backed savings scheme offering regular quarterly interest income for retirees and senior citizens.',
      target: 'Citizens aged 60+ (or 55–59 retired under superannuation/VRS; 50+ retired Defence personnel).',
      eligibility: [
        'Indian resident aged 60 years or above',
        'Individuals aged 55–60 who retired on superannuation/VRS (must open within 1 month of receiving retirement benefits)',
        'Retired Defense Services personnel aged 50+ (subject to prescribed conditions)',
        'Deposit allowed from ₹1,000 up to ₹30 Lakh'
      ],
      documents: [
        'Aadhaar Card & PAN Card',
        'Age Proof (Passport / Senior Citizen Card / Voter ID / Birth Certificate)',
        'Retirement certificate & disbursal proof (if aged 55–59 or retired Defence 50+)',
        'Passport-size photographs'
      ],
      benefits: 'High government-backed quarterly interest payouts with 5-year tenure (extendable by 3 years) and tax deduction benefits under eligible rules.',
      applicationProcedure: [
        'Visit any Indian Post Office or authorised public/private sector bank branch.',
        'Fill out the SCSS Account Opening Form and attach KYC and age/retirement proofs.',
        'Deposit funds via cheque/DD/transfer to receive regular quarterly interest directly in your savings account.'
      ]
    },
    hi: {
      name: 'वरिष्ठ नागरिक बचत योजना (SCSS - Senior Citizens Savings Scheme)',
      provides: 'वरिष्ठ नागरिकों व सेवानिवृत्त लोगों के लिए पूर्णतः सुरक्षित सरकारी बचत योजना जिसमें हर तिमाही नियमित ब्याज मिलता है।',
      target: '60+ वर्ष के नागरिक (या 55+ सेवानिवृत्त/VRS कर्मचारी तथा 50+ सेवानिवृत्त रक्षा कर्मी)।',
      eligibility: [
        'भारतीय निवासी जिनकी आयु 60 वर्ष या अधिक हो',
        '55–60 वर्ष के सेवानिवृत्त/VRS कर्मचारी (रिटायरमेंट लाभ मिलने के 1 माह के भीतर खाता खोलना आवश्यक)',
        '50+ वर्ष के सेवानिवृत्त रक्षा कर्मी (नियमानुसार)',
        'न्यूनतम जमा ₹1,000 से अधिकतम ₹30 लाख तक'
      ],
      documents: [
        'आधार कार्ड और पैन कार्ड',
        'आयु प्रमाण पत्र',
        'सेवानिवृत्ति प्रमाण पत्र (यदि आयु 60 से कम हो)',
        'पासपोर्ट साइज फोटो'
      ],
      benefits: 'सरकारी गारंटी के साथ उच्च ब्याज दर, हर 3 महीने में नियमित ब्याज भुगतान और 5 वर्ष की अवधि (3 वर्ष आगे बढ़ाने योग्य)।',
      applicationProcedure: [
        'नजदीकी डाकघर (Post Office) या अधिकृत बैंक शाखा में जाएं।',
        'SCSS खाता खोलने का फॉर्म भरें और KYC तथा आयु/सेवानिवृत्ति प्रमाण लगाएं।',
        'राशि जमा करके पासबुक प्राप्त करें; हर तिमाही ब्याज आपके बचत खाते में आएगा।'
      ]
    },
    mr: {
      name: 'वरिष्ठ नागरिक बचत योजना (SCSS - Senior Citizens Savings Scheme)',
      provides: 'ज्येष्ठ नागरिक आणि निवृत्त व्यक्तींसाठी सरकारी हमीची सुरक्षित बचत योजना (दर तीन महिन्यांनी नियमित व्याज उत्पन्न).',
      target: '६०+ वयाचे नागरिक (तसेच ५५+ निवृत्त/VRS कर्मचारी आणि ५०+ निवृत्त संरक्षण दलाचे जवान).',
      eligibility: [
        'वय ६० वर्षे किंवा त्याहून अधिक असलेला भारतीय रहिवासी',
        '५५ ते ६० वयाचे निवृत्त/VRS कर्मचारी (निवृत्ती रक्कम मिळाल्यापासून १ महिन्याच्या आत)',
        '५०+ वयाचे निवृत्त संरक्षण दलातील कर्मचारी',
        '₹१,००० ते जास्तीत जास्त ₹३० लाखांपर्यंत ठेव'
      ],
      documents: [
        'आधार कार्ड आणि पॅन कार्ड',
        'वयाचा पुरावा',
        'सेवानिवृत्ती प्रमाणपत्र (६० वर्षांखालील निवृत्त असल्यास)',
        'पासपोर्ट फोटो'
      ],
      benefits: 'आकर्षक सरकारी व्याजदर, दर तिमाहीस निश्चित व्याज आणि ५ वर्षांची सुरक्षित गुंतवणूक.',
      applicationProcedure: [
        'जवळच्या पोस्ट ऑफिस किंवा अधिकृत बँकेत जा.',
        'SCSS खाते अर्ज भरून KYC व वयाचा/निवृत्तीचा पुरावा जोडा.',
        'रक्कम जमा करा; तुमच्या बचत खात्यात दर तिमाहीला व्याज जमा होते.'
      ]
    }
  },
  {
    id: 'sanjay-gandhi-niradhar',
    category: 'elderly',
    categories: ['senior', 'women'],
    rules: {
      minAge: 65,
      states: ['Maharashtra'],
      maxIncomeAnnual: 21000
    },
    tags: ['elderly', 'destitute', 'maharashtra', 'pension', 'widow', 'sanjay gandhi', 'निराधार', 'संजय गांधी', 'ज्येष्ठ', 'महाराष्ट्र', 'वृद्ध', 'विधवा'],
    officialUrl: 'https://sjsa.maharashtra.gov.in',
    portalName: 'sjsa.maharashtra.gov.in',
    en: {
      name: 'Sanjay Gandhi Niradhar Anudan Yojana (Maharashtra)',
      provides: 'Monthly state pension for destitute senior citizens (65+), destitute widows, orphans, and persons with severe disabilities in Maharashtra.',
      target: 'Destitute residents of Maharashtra living with annual family income below ₹21,000.',
      eligibility: [
        'Senior citizens aged 65 years or above, or destitute widows/disabled/chronically ill persons',
        'Must have resided in Maharashtra for at least 15 years',
        'Annual family income must be strictly below ₹21,000'
      ],
      documents: [
        'Age Certificate (Aadhaar / School LC / Civil Surgeon certificate)',
        'Tehsildar Income Certificate showing income below ₹21,000/year',
        '15-year Maharashtra Domicile / Residence proof',
        'Bank Passbook copy'
      ],
      benefits: 'Monthly financial grant of ₹1,500 deposited directly into the beneficiary\'s bank account.',
      applicationProcedure: [
        'Apply at your Taluka Tehsildar Office (Sanjay Gandhi Yojana desk), Setu Kendra, or online via Aaple Sarkar (aaplesarkar.mahaonline.gov.in).',
        'Attach age, 15-year residence, and Tehsildar income proof (below ₹21,000).',
        'Once approved by the Taluka Committee, pension starts monthly via DBT.'
      ]
    },
    hi: {
      name: 'संजय गांधी निराधार अनुदान योजना (महाराष्ट्र)',
      provides: 'महाराष्ट्र के निराधार बुजुर्गों (65+ वर्ष), विधवाओं और दिव्यांग नागरिकों को मासिक वित्तीय सहायता।',
      target: 'महाराष्ट्र के अत्यंत निर्धन व निराधार नागरिक (वार्षिक आय ₹21,000 से कम)।',
      eligibility: [
        'बुजुर्गों के लिए आयु 65 वर्ष या अधिक (अथवा निराधार विधवा/दिव्यांग)',
        'महाराष्ट्र राज्य में कम से कम 15 वर्ष का निवास होना चाहिए',
        'पारिवारिक वार्षिक आय ₹21,000 से कम होनी चाहिए'
      ],
      documents: [
        'आयु प्रमाण पत्र (65+ वर्ष)',
        'तहसीलदार द्वारा जारी आय प्रमाण पत्र (₹21,000 से कम)',
        '15 वर्ष का महाराष्ट्र अधिवास प्रमाण पत्र',
        'बैंक खाता पासबुक'
      ],
      benefits: 'हर महीने ₹1,500 की वित्तीय सहायता सीधे बैंक खाते में।',
      applicationProcedure: [
        'तहसीलदार कार्यालय या सेतु/आपले सरकार केंद्र में आवेदन पत्र जमा करें (अधिकृत जानकारी: sjsa.maharashtra.gov.in)।',
        'आयु, 15 वर्ष निवास और ₹21,000 से कम आय प्रमाण पत्र संलग्न करें।',
        'तालुका समिति की स्वीकृति के बाद मासिक अनुदान शुरू होता है।'
      ]
    },
    mr: {
      name: 'संजय गांधी निराधार अनुदान योजना (महाराष्ट्र शासन)',
      provides: 'महाराष्ट्रातील निराधार ज्येष्ठ नागरिक (वय ६५+), विधवा, परित्यक्ता व दिव्यांगांना दरमहा आर्थिक अनुदान.',
      target: 'महाराष्ट्रातील किमान १५ वर्षे रहिवासी असलेले अत्यंत अल्प उत्पन्न (₹२१,००० पेक्षा कमी) नागरिक.',
      eligibility: [
        'ज्येष्ठ नागरिकांचे वय ६५ वर्षे किंवा अधिक असावे (किंवा निराधार विधवा/दिव्यांग)',
        'किमान १५ वर्षे महाराष्ट्राचा रहिवासी असावा',
        'कुटुंबाचे वार्षिक उत्पन्न ₹२१,००० पेक्षा कमी असावे'
      ],
      documents: [
        'वयाचा दाखला',
        'तहसीलदारांचा ₹२१,००० च्या आतील उत्पन्नाचा दाखला',
        '१५ वर्षे वास्तव्याचा पुरावा (अधिवास प्रमाणपत्र)',
        'बँक पासबुक झेरॉक्स'
      ],
      benefits: 'दरमहा ₹१,५०० थेट बँक खात्यात अनुदान.',
      applicationProcedure: [
        'तहसीलदार कार्यालयातील संजय गांधी योजना विभाग, सेतू केंद्र किंवा आपले सरकार पोर्टलवरून अर्ज करा.',
        'वय, १५ वर्षे वास्तव्य आणि उत्पन्नाचा दाखला जोडा.',
        'तालुका समितीच्या मंजुरीनंतर दरमहा अनुदान सुरू होते.'
      ]
    }
  },
  {
    id: 'ayushman-bharat',
    category: 'health',
    categories: ['senior', 'farmer', 'women', 'employed', 'unemployed', 'parent_child'],
    rules: {
      // Universal for 70+ senior citizens! Otherwise SECC / eligible ration card households
      universalFromAge: 70,
      incomeLevel: 'low',
      states: 'all'
    },
    tags: ['health', 'hospital', 'medical', 'ayushman', 'pmjay', 'senior', '70', 'आरोग्य', 'दवाखाना', 'उपचार', 'स्वास्थ्य', 'इलाज'],
    officialUrl: 'https://beneficiary.nha.gov.in',
    portalName: 'beneficiary.nha.gov.in',
    en: {
      name: 'Ayushman Bharat PM-JAY & Vay Vandana Card (₹5 Lakh Free Health Cover)',
      provides: 'Cashless hospital treatment cover of ₹5,00,000 per year across 29,000+ empaneled government and private hospitals.',
      target: 'Eligible low-income families (SECC/Ration card), and ALL senior citizens aged 70+ years regardless of income.',
      eligibility: [
        'ALL senior citizens aged 70 years and above qualify regardless of income (Ayushman Vay Vandana Card)',
        'For citizens under 70: family must be listed under SECC 2011 / state Ration Card eligibility database',
        'Covers pre-existing diseases from day one, surgeries, medicines, and diagnostics'
      ],
      documents: [
        'Aadhaar Card (mandatory for e-KYC)',
        'Ration Card / Family ID (for families under 70)',
        'Active mobile number for OTP'
      ],
      benefits: '100% cashless hospitalization, surgeries, and tests up to ₹5,00,000 per year.',
      applicationProcedure: [
        'Visit beneficiary.nha.gov.in or download the "Ayushman App" and log in with your mobile number.',
        'For 70+ citizens: select "Enroll for 70+ Vay Vandana Card"; for others: check eligibility by Ration Card / Aadhaar.',
        'Complete Aadhaar e-KYC and download your Ayushman Card (or visit an Ayushman Mitra desk at any empaneled hospital).'
      ]
    },
    hi: {
      name: 'आयुष्मान भारत (PM-JAY एवं 70+ आयुष्मान वय वंदना कार्ड)',
      provides: 'प्रति वर्ष ₹5,00,000 तक का मुफ्त व कैशलेस अस्पताल उपचार एवं ऑपरेशन सुविधा।',
      target: 'पात्र गरीब/राशन कार्ड परिवार तथा 70 वर्ष व उससे अधिक उम्र के सभी वरिष्ठ नागरिक (बिना किसी आय सीमा के)।',
      eligibility: [
        '70 वर्ष या अधिक आयु के सभी वरिष्ठ नागरिक बिना किसी आय शर्त के सीधे पात्र हैं (वय वंदना कार्ड)',
        '70 से कम उम्र के लिए: SECC सूची या पात्र राशन कार्ड डेटाबेस में नाम होना आवश्यक है',
        'पहले से मौजूद बीमारियाँ पहले दिन से कवर होती हैं'
      ],
      documents: [
        'आधार कार्ड (e-KYC हेतु अनिवार्य)',
        'राशन कार्ड या परिवार पहचान पत्र (70 से कम आयु हेतु)',
        'ओटीपी के लिए मोबाइल नंबर'
      ],
      benefits: 'सूचीबद्ध सरकारी व निजी अस्पतालों में ₹5 लाख तक पूर्णतः कैशलेस इलाज।',
      applicationProcedure: [
        'beneficiary.nha.gov.in या "Ayushman App" पर मोबाइल नंबर से लॉगिन करें।',
        '70+ आयु वाले नागरिक "Vay Vandana Card" विकल्प चुनें; अन्य नागरिक राशन/आधार से पात्रता जांचें।',
        'आधार e-KYC पूरा कर कार्ड डाउनलोड करें या नजदीकी अस्पताल के आयुष्मान मित्र से बनवाएं।'
      ]
    },
    mr: {
      name: 'आयुष्मान भारत (PM-JAY व ७०+ वय वंदना कार्ड - ₹५ लाख मोफत उपचार)',
      provides: 'नोंदणीकृत शासकीय व खाजगी रुग्णालयांमध्ये दरवर्षी ₹५,००,००० पर्यंत संपूर्ण कॅशलेस मोफत उपचार.',
      target: 'पात्र रेशन कार्ड कुटुंबे तसेच ७० वर्षे व त्यावरील सर्व ज्येष्ठ नागरिक (कोणत्याही उत्पन्न अटीशिवाय).',
      eligibility: [
        '७० वर्षे व त्यावरील सर्व ज्येष्ठ नागरिक कोणत्याही उत्पन्नाच्या अटीशिवाय पात्र आहेत (वय वंदना कार्ड)',
        '७० वर्षांखालील कुटुंबांसाठी रेशन कार्ड किंवा SECC पात्रता यादीत नाव असणे आवश्यक',
        'सर्व जुने व नवे आजार पहिल्या दिवसापासून समाविष्ट'
      ],
      documents: [
        'आधार कार्ड (e-KYC साठी)',
        'रेशन कार्ड / कुटुंब ओळखपत्र (७० वर्षांखालील व्यक्तींसाठी)',
        'मोबाईल क्रमांक'
      ],
      benefits: 'दरवर्षी ₹५ लाखांपर्यंत मोफत शस्त्रक्रिया, तपासण्या आणि औषधोपचार.',
      applicationProcedure: [
        'beneficiary.nha.gov.in वर किंवा "Ayushman App" वर मोबाईल नंबरने लॉगिन करा.',
        '७०+ नागरिकांनी "Vay Vandana Card" निवडावे; इतरांनी रेशन कार्ड/आधारने पात्रता तपासावी.',
        'आधार e-KYC पूर्ण करून कार्ड डाउनलोड करा किंवा रुग्णालयातील आयुष्मान मित्राकडे जा.'
      ]
    }
  },

  // =========================================================================
  // 8. SELF-EMPLOYED & BUSINESS OWNERS
  // =========================================================================
  {
    id: 'pm-mudra',
    category: 'business',
    categories: ['self_employed', 'women', 'unemployed'],
    rules: {
      minAge: 18,
      states: 'all'
    },
    tags: ['business', 'self employed', 'loan', 'mudra', 'shop', 'startup', 'msme', 'entrepreneur', 'व्यवसाय', 'कर्ज', 'दुकान', 'व्यापार', 'लोन'],
    officialUrl: 'https://www.jansamarth.in',
    portalName: 'jansamarth.in',
    en: {
      name: 'Pradhan Mantri MUDRA Yojana (PMMY - Business Loans via JanSamarth)',
      provides: 'Collateral-free micro and small business loans for starting or expanding non-farm shops, trading, services, or manufacturing.',
      target: 'Self-employed individuals, small shopkeepers, micro-entrepreneurs, women entrepreneurs, and allied agri businesses.',
      eligibility: [
        'Indian citizen (18+ years) with a viable non-farm income-generating business plan (or allied agriculture)',
        'Loan slabs: Shishu (up to ₹50,000), Kishore (₹50,000–₹5 Lakh), Tarun (₹5–₹10 Lakh), Tarun Plus (up to ₹20 Lakh for prior Tarun repayers)',
        'Must not be a loan defaulter with any bank or financial institution'
      ],
      documents: [
        'Aadhaar Card & PAN Card',
        'Business address & activity proof / Project report (for higher slabs)',
        'Last 6 months Bank Statement (if existing business) & Passport photos'
      ],
      benefits: 'Collateral-free business capital from ₹50,000 up to ₹10–20 Lakh through public/private banks and NBFCs (detailed info also at mudra.org.in).',
      applicationProcedure: [
        'Visit jansamarth.in -> select "Business Activity Loan" -> "Pradhan Mantri MUDRA Yojana (PMMY)".',
        'Complete the digital "Check Eligibility" questionnaire and register via OTP.',
        'Upload KYC and business details to receive digital in-principle loan approval from participating banks.'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री मुद्रा योजना (PMMY - जनसमर्थ पोर्टल व्यवसाय ऋण)',
      provides: 'अपना छोटा व्यवसाय, दुकान, सेवा या लघु उद्योग शुरू करने व बढ़ाने के लिए बिना गारंटी का सरकारी ऋण।',
      target: 'स्वरोजगार करने वाले नागरिक, दुकानदार, महिला उद्यमी और छोटे व्यवसायी।',
      eligibility: [
        '18+ वर्ष का भारतीय नागरिक जिसका गैर-कृषि व्यवसाय या संबंधित कार्य हो',
        'ऋण श्रेणियाँ: शिशु (₹50,000 तक), किशोर (₹5 लाख तक), तरुण (₹10 लाख तक) और तरुण प्लस (₹20 लाख तक)',
        'आवेदक किसी भी बैंक का डिफॉल्टर नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड और पैन कार्ड',
        'व्यवसाय/दुकान का प्रमाण व प्रोजेक्ट विवरण (बड़े ऋण हेतु)',
        'बैंक खाता स्टेटमेंट व पासपोर्ट फोटो'
      ],
      benefits: 'संपत्ति गिरवी रखे बिना आसान व्यवसाय ऋण (आधिकारिक विवरण mudra.org.in पर भी उपलब्ध)।',
      applicationProcedure: [
        'jansamarth.in पर जाएं और "Business Activity Loan -> Pradhan Mantri MUDRA Yojana" चुनें।',
        'अपनी व्यवसाय आवश्यकता और आय भरकर "Check Eligibility" करें।',
        'KYC व दस्तावेज अपलोड कर ऑनलाइन बैंक स्वीकृति प्राप्त करें (या नजदीकी बैंक शाखा जाएं)।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री मुद्रा योजना (PMMY - जनसमर्थ पोर्टल व्यवसाय कर्ज)',
      provides: 'दुकान, छोटा उद्योग, सेवा किंवा स्वतःचा व्यवसाय सुरू करण्यासाठी व वाढवण्यासाठी विनातारण कर्ज.',
      target: 'स्वयंरोजगार करणारे नागरिक, दुकानदार, महिला उद्योजक आणि लघुउद्योजक.',
      eligibility: [
        '१८+ वयोगटातील भारतीय नागरिक (उत्पादन, व्यापार, सेवा किंवा शेतीपूरक व्यवसाय)',
        'कर्ज प्रकार: शिशु (₹५०,००० पर्यंत), किशोर (₹५ लाखांपर्यंत), तरुण (₹१० लाखांपर्यंत), तरुण प्लस (₹२० लाखांपर्यंत)',
        'अर्जदार कोणत्याही बँकेचा थकबाकीदार (defaulter) नसावा'
      ],
      documents: [
        'आधार कार्ड व पॅन कार्ड',
        'व्यवसायाचा पत्ता / प्रकल्प अहवाल (मोठ्या कर्जासाठी)',
        'बँक स्टेटमेंट व पासपोर्ट फोटो'
      ],
      benefits: 'कोणतीही मालमत्ता गहाण न ठेवता सहज व्यवसाय कर्ज (अधिक माहिती mudra.org.in वर देखील उपलब्ध).',
      applicationProcedure: [
        'jansamarth.in वर जाऊन "Business Activity Loan -> PM MUDRA Yojana" निवडा.',
        '"Check Eligibility" मधून व्यवसायाची माहिती भरून पात्रता तपासा.',
        'KYC व कागदपत्रे अपलोड करा किंवा जवळच्या बँक शाखेशी संपर्क साधा.'
      ]
    }
  },
  {
    id: 'pm-vishwakarma',
    category: 'business',
    categories: ['self_employed'],
    rules: {
      minAge: 18,
      employment: ['self_employed', 'artisan'],
      states: 'all'
    },
    tags: ['artisan', 'vishwakarma', 'tailor', 'carpenter', 'potter', 'barber', 'mason', 'cobbler', 'goldsmith', 'blacksmith', 'self employed', 'कारागीर', 'शिंपी', 'सुतार', 'विश्वकर्मा', 'कारीगर'],
    officialUrl: 'https://pmvishwakarma.gov.in',
    portalName: 'pmvishwakarma.gov.in',
    en: {
      name: 'PM Vishwakarma Yojana (For Traditional Artisans & Craftspeople)',
      provides: 'Recognition ID card, free skill training (₹500/day stipend), ₹15,000 toolkit voucher, and 5% interest collateral-free loans up to ₹3 Lakh.',
      target: 'Self-employed artisans (18+ yrs) in 18 traditional trades (Carpenter, Blacksmith, Goldsmith, Potter, Cobbler, Mason, Tailor, Barber, Washerman, Basket Maker, etc.).',
      eligibility: [
        'Must be self-employed in the unorganized sector working with hands & tools in one of 18 listed trades',
        'Minimum age 18 years on registration date',
        'Only one member per family eligible; government employees & their family members are excluded',
        'Must not have active unpaid loans under PMEGP, PM SVANidhi, or MUDRA in the past 5 years'
      ],
      documents: [
        'Aadhaar Card (linked to mobile)',
        'Ration Card (or Aadhaar of all family members if Ration Card unavailable)',
        'Bank Account Details (Aadhaar-seeded)'
      ],
      benefits: 'PM Vishwakarma ID Card, ₹500/day training stipend, ₹15,000 e-voucher for modern tools, and ₹1L + ₹2L loans at capped 5% interest.',
      applicationProcedure: [
        'Visit your nearest Common Service Centre (CSC) to register on pmvishwakarma.gov.in via Aadhaar biometric authentication.',
        'Select your traditional trade and submit family & bank details.',
        'Once verified at Gram Panchayat / ULB & District level, receive your Vishwakarma ID card and training schedule.'
      ]
    },
    hi: {
      name: 'पीएम विश्वकर्मा योजना (पारंपरिक कारीगर व शिल्पकार सहायता)',
      provides: 'कारीगर पहचान पत्र, प्रशिक्षण (₹500/दिन भत्ता), ₹15,000 टूलकिट वाउचर और 5% ब्याज पर ₹3 लाख तक का बिना गारंटी ऋण।',
      target: '18 पारंपरिक व्यवसायों में स्व-रोजगार करने वाले 18+ वर्ष के कारीगर (बढ़ई, लोहार, सुनार, कुम्हार, मोची, राजमिस्त्री, दर्जी, नाई, धोबी, टोकरी निर्माता आदि)।',
      eligibility: [
        'सूचीबद्ध 18 पारंपरिक हस्तशिल्प/कारीगर व्यवसायों में स्व-रोजगार से जुड़ा होना चाहिए',
        'न्यूनतम आयु 18 वर्ष होनी चाहिए',
        'प्रति परिवार केवल एक सदस्य पात्र (सरकारी कर्मचारी व उनके परिजन अपात्र)',
        'पिछले 5 वर्षों में PMEGP/SVANidhi/MUDRA का बकाया ऋण नहीं होना चाहिए'
      ],
      documents: [
        'आधार कार्ड (मोबाइल से लिंक)',
        'राशन कार्ड (या परिवार के सदस्यों के आधार)',
        'बैंक खाता विवरण'
      ],
      benefits: 'मुफ्त प्रशिक्षण के दौरान ₹500 प्रतिदिन स्टाइपेंड, ₹15,000 टूलकिट ई-वाउचर और ₹1 लाख + ₹2 लाख का सस्ता ऋण (5% ब्याज)।',
      applicationProcedure: [
        'pmvishwakarma.gov.in पर पंजीकरण हेतु नजदीकी CSC केंद्र पर जाएं (आधार बायोमेट्रिक अनिवार्य)।',
        'अपना पारंपरिक व्यवसाय चुनें और परिवार व बैंक विवरण दर्ज कराएं।',
        'ग्राम पंचायत / नगर निकाय व जिला स्तर के सत्यापन के बाद पहचान पत्र व टूलकिट लाभ मिलता है।'
      ]
    },
    mr: {
      name: 'पीएम विश्वकर्मा योजना (पारंपरिक कारागीर व हस्तकलाकारांसाठी)',
      provides: 'ओळखपत्र, मोफत प्रशिक्षण (दररोज ₹५०० स्टायपेंड), ₹१५,००० टूलकिट व्हाउचर आणि ५% व्याजाने ₹३ लाखांपर्यंत विनातारण कर्ज.',
      target: '१८ पारंपरिक व्यवसायांत काम करणारे १८+ वयाचे स्वयंरोजगारी कारागीर (सुतार, लोहार, सोनार, कुंभार, चांभार, गवंडी, शिंपी, न्हावी, धोबी इ.).',
      eligibility: [
        'नोंदणीकृत १८ पारंपरिक कारागीर व्यवसायांपैकी एकात हाताने काम करणारा स्वयंरोजगारी असावा',
        'किमान वय १८ वर्षे पूर्ण असावे',
        'एका कुटुंबातून फक्त एकच सदस्य पात्र (सरकारी नोकरदार व त्यांचे कुटुंबीय अपात्र)',
        'मागील ५ वर्षांत PMEGP/MUDRA/SVANidhi चे थकीत कर्ज नसावे'
      ],
      documents: [
        'आधार कार्ड (मोबाईल लिंक)',
        'रेशन कार्ड (किंवा कुटुंबातील सदस्यांचे आधार)',
        'बँक खाते तपशील'
      ],
      benefits: 'प्रशिक्षणादरम्यान ₹५००/दिवस भत्ता, ₹१५,००० टूलकिट ई-व्हाउचर व ५% व्याजदराने ₹३ लाखांपर्यंत कर्ज.',
      applicationProcedure: [
        'pmvishwakarma.gov.in वर नोंदणीसाठी जवळच्या CSC केंद्रात जाऊन आधार बायोमेट्रिक पडताळणी करा.',
        'तुमचा व्यवसाय, कुटुंब व बँक माहिती नोंदवा.',
        'ग्रामपंचायत/नगरपालिका व जिल्हा पातळीवर मंजुरीनंतर ओळखपत्र व टूलकिट मिळते.'
      ]
    }
  },
  {
    id: 'pm-svanidhi',
    category: 'business',
    categories: ['self_employed'],
    rules: {
      minAge: 18,
      areaType: 'urban',
      states: 'all'
    },
    tags: ['street vendor', 'vendor', 'hawker', 'svanidhi', 'cart', 'thela', 'self employed', 'फेरीवाला', 'पथविक्रेता', 'ठेला', 'रेहड़ी'],
    officialUrl: 'https://pmsvanidhi.mohua.gov.in',
    portalName: 'pmsvanidhi.mohua.gov.in',
    en: {
      name: 'PM SVANidhi (Street Vendors Working Capital Loan)',
      provides: 'Collateral-free micro-working capital loans (₹10,000 -> ₹20,000 -> ₹50,000) with 7% interest subsidy for street vendors.',
      target: 'Urban and peri-urban street vendors, hawkers, vegetable/fruit/tea sellers holding vending certificates or Letter of Recommendation.',
      eligibility: [
        'Street vendor operating in urban/peri-urban areas (18+ years)',
        'Must hold a Certificate of Vending (CoV) / ID Card issued by ULB/TVC, OR a Letter of Recommendation (LoR)',
        'Active Aadhaar-linked bank account and mobile number'
      ],
      documents: [
        'Aadhaar Card',
        'Certificate of Vending (CoV) / Vendor ID / Letter of Recommendation (LoR) from Municipal Body',
        'Bank Account Passbook'
      ],
      benefits: 'Collateral-free loan starting at ₹10,000 (scaling to ₹20,000 & ₹50,000 on timely repayment), 7% annual interest subsidy, and digital payment cashback.',
      applicationProcedure: [
        'Apply online on pmsvanidhi.mohua.gov.in or visit your nearest CSC center / Municipal Urban Local Body (ULB) office.',
        'Log in with mobile OTP, enter Aadhaar & CoV/LoR details, and select a lending bank.',
        'Once approved by the bank, working capital is credited directly to your account.'
      ]
    },
    hi: {
      name: 'पीएम स्वनिधि योजना (PM SVANidhi - पथ विक्रेता / रेहड़ी-पटरी ऋण)',
      provides: 'रेहड़ी-पटरी, ठेले व फेरी लगाने वाले विक्रेताओं को 7% ब्याज सब्सिडी के साथ बिना गारंटी कार्यशील पूंजी ऋण।',
      target: 'शहरी व कस्बाई क्षेत्रों के पथ विक्रेता (सब्जी, फल, चाय, ठेला विक्रेता आदि)।',
      eligibility: [
        'शहरी/अर्ध-शहरी क्षेत्र में काम करने वाले पथ विक्रेता (18+ वर्ष)',
        'नगर निकाय द्वारा जारी वेंडिंग प्रमाणपत्र (CoV) / पहचान पत्र या सिफारिश पत्र (LoR) होना चाहिए',
        'आधार से जुड़ा मोबाइल और बैंक खाता'
      ],
      documents: [
        'आधार कार्ड',
        'वेंडिंग प्रमाण पत्र (CoV) / आईडी कार्ड या नगर निगम सिफारिश पत्र (LoR)',
        'बैंक पासबुक'
      ],
      benefits: '₹10,000 से शुरुआत (सही भुगतान पर ₹20,000 और ₹50,000 तक), 7% ब्याज सब्सिडी व डिजिटल पेमेंट कैशबैक।',
      applicationProcedure: [
        'pmsvanidhi.mohua.gov.in पर ऑनलाइन आवेदन करें या नजदीकी CSC केंद्र / नगर पालिका कार्यालय जाएं।',
        'मोबाइल OTP, आधार और वेंडर प्रमाणपत्र विवरण भरें।',
        'बैंक स्वीकृति के बाद ऋण सीधे खाते में प्राप्त होता है।'
      ]
    },
    mr: {
      name: 'पीएम स्वनिधी योजना (PM SVANidhi - पथविक्रेते / फेरीवाले कर्ज)',
      provides: 'फेरीवाले, हातगाडी व रस्त्यावरील छोट्या विक्रेत्यांना ७% व्याज अनुदानासह विनातारण खेळते भांडवल कर्ज.',
      target: 'शहरी व निमशहरी भागातील सर्व पथविक्रेते (भाजीपाला, फळे, चहा, हातगाडी विक्रेते इ.).',
      eligibility: [
        'शहरी/निमशहरी भागातील पथविक्रेता (वय १८+ वर्षे)',
        'नगरपालिका/महानगरपालिकेचे व्हेंडिंग प्रमाणपत्र (CoV) किंवा शिफारस पत्र (LoR) असावे',
        'आधार लिंक मोबाईल व बँक खाते'
      ],
      documents: [
        'आधार कार्ड',
        'व्हेंडिंग प्रमाणपत्र (CoV) / ओळखपत्र किंवा महानगरपालिका शिफारस पत्र (LoR)',
        'बँक पासबुक'
      ],
      benefits: '₹१०,००० पासून कर्ज (वेळेत परतफेडीवर ₹२०,००० व ₹५०,००० पर्यंत), ७% व्याज अनुदान आणि डिजिटल व्यवहार कॅशबॅक.',
      applicationProcedure: [
        'pmsvanidhi.mohua.gov.in वर ऑनलाइन अर्ज करा किंवा जवळच्या CSC केंद्र / नगरपालिकेशी संपर्क साधा.',
        'मोबाईल OTP, आधार आणि CoV/LoR तपशील भरा.',
        'बँक मंजुरीनंतर कर्जाची रक्कम थेट खात्यात जमा होते.'
      ]
    }
  },

  // =========================================================================
  // 9. HOUSING & PUBLIC SERVICES / GOVERNMENT DOCUMENTS
  // =========================================================================
  {
    id: 'pm-awas-gramin',
    category: 'housing',
    categories: ['farmer', 'unemployed', 'women', 'senior'],
    rules: {
      areaType: 'rural',
      incomeLevel: 'low',
      states: 'all'
    },
    tags: ['housing', 'home', 'house', 'awas', 'gramin', 'घरकुल', 'घर', 'आवास', 'मकान'],
    officialUrl: 'https://pmayg.nic.in',
    portalName: 'pmayg.nic.in',
    en: {
      name: 'PM Awas Yojana - Gramin (PMAY-G)',
      provides: 'Financial grant to rural homeless families and those living in kutcha/dilapidated houses to build a pucca house.',
      target: 'Eligible rural homeless families or households living in zero/one/two-room kutcha houses.',
      eligibility: [
        'Listed in SECC 2011 / Awas+ verified beneficiary survey list',
        'Should not own a pucca house anywhere in India',
        'Should not have regular government employees or motorized agricultural/four-wheeler assets per exclusion rules'
      ],
      documents: [
        'Aadhaar Card of applicant & family',
        'Active Bank Account Passbook',
        'MGNREGA Job Card',
        'Site / Land document or Gram Sabha allotment record'
      ],
      benefits: '₹1,20,000 grant (plain areas) / ₹1,30,000 (hilly areas) + 90 days MGNREGA wages + ₹12,000 toilet assistance.',
      applicationProcedure: [
        'Check your name in the verified PMAY-G Beneficiary List on pmayg.nic.in or at your Village Gram Panchayat.',
        'If eligible and missed, contact your Gram Panchayat / Block Development Officer during Awas+ survey windows.',
        'Once sanctioned, installments are released directly via DBT at each construction stage (plinth, lintel, roof).'
      ]
    },
    hi: {
      name: 'प्रधानमंत्री आवास योजना - ग्रामीण (PMAY-G)',
      provides: 'ग्रामीण क्षेत्रों में बेघर एवं कच्चे मकानों में रहने वाले गरीब परिवारों को पक्का घर बनाने हेतु सरकारी अनुदान।',
      target: 'एसईसीसी / आवास+ सर्वे सूची में शामिल ग्रामीण बेघर या कच्चे मकान वाले परिवार।',
      eligibility: [
        'SECC सूची या आवास+ सर्वे में नाम होना चाहिए',
        'भारत में कहीं भी पक्का मकान नहीं होना चाहिए',
        'परिवार में कोई सरकारी कर्मचारी या चार पहिया वाहन नहीं होना चाहिए'
      ],
      documents: [
        'परिवार के सदस्यों का आधार कार्ड',
        'बैंक खाता पासबुक',
        'मनरेगा जॉब कार्ड',
        'जमीन या भूखंड दस्तावेज'
      ],
      benefits: 'मैदानी क्षेत्रों में ₹1,20,000 व पहाड़ी क्षेत्रों में ₹1,30,000 अनुदान + 90 दिन मनरेगा मजदूरी + ₹12,000 शौचालय सहायता।',
      applicationProcedure: [
        'pmayg.nic.in पर या अपनी ग्राम पंचायत में लाभार्थी सूची में नाम जांचें।',
        'पात्र होने पर ग्राम विकास अधिकारी / ब्लॉक कार्यालय के माध्यम से आवास+ सर्वे में पंजीकरण कराएं।',
        'स्वीकृति के बाद निर्माण के प्रत्येक चरण पर किस्तें सीधे बैंक खाते में आती हैं।'
      ]
    },
    mr: {
      name: 'प्रधानमंत्री ग्रामीण आवास योजना (घरकुल योजना - PMAY-G)',
      provides: 'ग्रामीण भागातील बेघर व कच्च्या घरात राहणाऱ्या कुटुंबांना पक्के घर बांधण्यासाठी थेट आर्थिक अनुदान.',
      target: 'आवास+ / SECC सर्वेक्षण यादीतील पात्र ग्रामीण कुटुंबे.',
      eligibility: [
        'आवास+ यादी किंवा ग्रामपंचायत पात्रता यादीत नाव असणे आवश्यक',
        'भारतात कोठेही पक्के घर नसावे',
        'कुटुंबात कोणीही सरकारी नोकरदार नसावा'
      ],
      documents: [
        'कुटुंबातील सदस्यांचे आधार कार्ड',
        'बँक पासबुक झेरॉक्स',
        'मनरेगा जॉब कार्ड',
        'जागेचा उतारा / नमुना ८'
      ],
      benefits: '₹१,२०,००० घरकुल अनुदान + ₹१२,००० शौचालय अनुदान + ९० दिवसांची मनरेगा मजुरी.',
      applicationProcedure: [
        'pmayg.nic.in वर किंवा ग्रामपंचायतीत तुमचे नाव पात्रता यादीत आहे का ते पहा.',
        'नसल्यास ग्रामपंचायत / पंचायत समितीकडे आवास+ सर्वेक्षणासाठी संपर्क साधा.',
        'मंजुरीनंतर बांधकामाच्या टप्प्यानुसार पैसे थेट बँक खात्यात जमा होतात.'
      ]
    }
  },
  {
    id: 'serviceplus-certs',
    category: 'documents',
    categories: ['documents', 'student', 'farmer', 'women', 'senior'],
    rules: {
      states: 'all'
    },
    tags: ['certificate', 'income certificate', 'caste certificate', 'domicile', 'birth certificate', 'document', 'serviceplus', 'दाखला', 'प्रमाणपत्र', 'कागदपत्रे', 'दस्तावेज', 'जाती', 'उत्पन्न'],
    officialUrl: 'https://serviceonline.gov.in',
    portalName: 'serviceonline.gov.in',
    en: {
      name: 'ServicePlus (Online Income, Caste, Domicile & Birth Certificates)',
      provides: 'Unified Government of India e-Services portal to apply online for official certificates across states.',
      target: 'Any citizen requiring Income, Caste, Domicile/Residence, Birth/Death certificates, or state public services.',
      eligibility: [
        'Open to all residents requiring state/district-issued official certificates',
        'State-specific portals (such as Aaple Sarkar in Maharashtra, e-District in UP/Delhi, Saral in Haryana) also integrate with ServicePlus'
      ],
      documents: [
        'Aadhaar Card / Identity Proof',
        'Address Proof (Ration Card / Electricity Bill / Voter ID)',
        'Self-Declaration & Supporting Proof (Salary/Talathi report for Income; school/ancestor record for Caste; school/birth record for Domicile)'
      ],
      benefits: 'Apply from home or a CSC/Setu center and receive digitally signed government certificates directly.',
      applicationProcedure: [
        'Visit serviceonline.gov.in (or your state e-District / Aaple Sarkar portal) and register via JanParichay / MeriPehchaan.',
        'Select your State and the certificate you need (Income, Caste, Domicile, Birth, etc.).',
        'Fill out the form, upload scanned proofs, pay the nominal government fee, and download the signed certificate once approved.'
      ]
    },
    hi: {
      name: 'सर्विसप्लस (ServicePlus - आय, जाति, निवास व जन्म प्रमाणपत्र पोर्टल)',
      provides: 'आय, जाति, मूल निवास, जन्म/मृत्यु प्रमाणपत्र सहित राज्य और केंद्र की ऑनलाइन सरकारी सेवाओं का एकीकृत पोर्टल।',
      target: 'आधिकारिक सरकारी प्रमाणपत्र और दस्तावेज बनवाने वाले सभी नागरिक।',
      eligibility: [
        'कोई भी भारतीय नागरिक अपने राज्य के नियमों के अनुसार प्रमाणपत्र के लिए आवेदन कर सकता है',
        'आप अपने राज्य के e-District / लोक सेवा केंद्र पोर्टल से भी यह सेवा प्राप्त कर सकते हैं'
      ],
      documents: [
        'आधार कार्ड / पहचान पत्र',
        'पता प्रमाण (राशन कार्ड / बिजली बिल / मतदाता कार्ड)',
        'स्व-घोषणा पत्र एवं संबंधित सहायक दस्तावेज (जैसे आय हेतु पटवारी रिपोर्ट, जाति हेतु पुराना रिकॉर्ड)'
      ],
      benefits: 'बिना दफ्तरों के चक्कर लगाए डिजिटल हस्ताक्षरित सरकारी प्रमाणपत्र ऑनलाइन प्राप्त करें।',
      applicationProcedure: [
        'serviceonline.gov.in (या राज्य के e-District पोर्टल) पर जाकर JanParichay / मोबाइल OTP से लॉगिन करें।',
        'अपना राज्य और आवश्यक प्रमाणपत्र (आय/जाति/निवास) चुनें।',
        'दस्तावेज अपलोड कर निर्धारित सरकारी शुल्क भरें और स्वीकृति के बाद डिजिटल प्रमाणपत्र डाउनलोड करें।'
      ]
    },
    mr: {
      name: 'सर्व्हिसप्लस (ServicePlus - उत्पन्न, जात, रहिवासी व जन्म दाखला सेवा)',
      provides: 'उत्पन्नाचा दाखला, जातीचा दाखला, अधिवास (Domicile) आणि जन्म/मृत्यू प्रमाणपत्रांसाठी अधिकृत सरकारी ऑनलाइन पोर्टल.',
      target: 'अधिकृत शासकीय दाखले व कागदपत्रे हवी असलेले सर्व नागरिक (तसेच महाराष्ट्रातील आपले सरकार सेवा केंद्र).',
      eligibility: [
        'संबंधित राज्याच्या रहिवाशांसाठी सर्व आवश्यक दाखले व नागरी सेवा उपलब्ध',
        'महाराष्ट्रातील नागरिक आपले सरकार पोर्टल (aaplesarkar.mahaonline.gov.in) किंवा सेतू केंद्राचाही वापर करू शकतात'
      ],
      documents: [
        'आधार कार्ड / ओळखपत्र',
        'पत्त्याचा पुरावा (रेशन कार्ड / वीज बिल / मतदान कार्ड)',
        'स्वयंघोषणा पत्र व संबंधित पुरावा (तलाठी अहवाल / शाळा सोडल्याचा दाखला इ.)'
      ],
      benefits: 'घरबसल्या किंवा सेतू केंद्रातून डिजिटल स्वाक्षरी असलेले अधिकृत दाखले मिळवा.',
      applicationProcedure: [
        'serviceonline.gov.in वर (किंवा महाराष्ट्रात aaplesarkar.mahaonline.gov.in वर) नोंदणी करा.',
        'हवा असलेला दाखला निवडा, फॉर्म भरा आणि कागदपत्रे अपलोड करा.',
        'नियमानुसार सरकारी शुल्क भरून मंजुरीनंतर डिजिटल दाखला डाउनलोड करा.'
      ]
    }
  },
  {
    id: 'digilocker-docs',
    category: 'documents',
    categories: ['documents', 'student'],
    rules: {
      states: 'all'
    },
    tags: ['digilocker', 'certificate', 'marksheet', 'driving license', 'pan', 'ration card', 'document', 'कागदपत्रे', 'दस्तावेज', 'डिजिलॉकर'],
    officialUrl: 'https://www.digilocker.gov.in',
    portalName: 'digilocker.gov.in',
    en: {
      name: 'DigiLocker (Official Digital Document Wallet)',
      provides: 'Government of India cloud wallet to fetch & store legally valid digital Aadhaar, PAN, Driving License, Vehicle RC, Marksheets, and Caste/Income certificates.',
      target: 'All Indian residents with an Aadhaar card or mobile number.',
      eligibility: [
        'Open to every Indian citizen',
        'Documents fetched directly from issuers inside DigiLocker are legally equivalent to originals under IT Rules, 2016'
      ],
      documents: [
        'Aadhaar Card linked with an active Mobile Number'
      ],
      benefits: '100% free, paperless, legally valid digital copies of marksheets, certificates, PAN, and Driving License anytime on phone.',
      applicationProcedure: [
        'Visit digilocker.gov.in or install the official DigiLocker app.',
        'Sign up using your Aadhaar number / mobile number and verify with OTP.',
        'Go to "Search Documents", select your Board/University/State/Transport issuer, and fetch your authentic digital document.'
      ]
    },
    hi: {
      name: 'डिजिलॉकर (DigiLocker - आधिकारिक डिजिटल दस्तावेज वॉल्ट)',
      provides: 'आधार, पैन कार्ड, ड्राइविंग लाइसेंस, मार्कशीट और सरकारी प्रमाणपत्रों को कानूनी रूप से मान्य डिजिटल रूप में सुरक्षित रखने का सरकारी मंच।',
      target: 'आधार व मोबाइल नंबर वाले सभी भारतीय नागरिक एवं विद्यार्थी।',
      eligibility: [
        'सभी भारतीय नागरिकों के लिए निःशुल्क उपलब्ध',
        'डिजिलॉकर से जारी दस्तावेज मूल कागजात के समान कानूनी रूप से मान्य हैं'
      ],
      documents: [
        'मोबाइल नंबर से लिंक आधार कार्ड'
      ],
      benefits: 'असली कागजात खोने का डर नहीं; कभी भी मोबाइल से मान्य डिजिटल प्रमाणपत्र दिखाएं या डाउनलोड करें।',
      applicationProcedure: [
        'digilocker.gov.in या DigiLocker ऐप खोलें और आधार/मोबाइल नंबर से साइन अप करें।',
        'OTP से सत्यापन कर अपना 6 अंकों का सुरक्षा पिन सेट करें।',
        '"Search Documents" में जाकर अपनी बोर्ड मार्कशीट, पैन, लाइसेंस या राज्य प्रमाणपत्र तुरंत प्राप्त करें।'
      ]
    },
    mr: {
      name: 'डिजिलॉकर (DigiLocker - अधिकृत डिजिटल कागदपत्र वॉल्ट)',
      provides: 'आधार, पॅन, ड्रायव्हिंग लायसन्स, गुणपत्रिका आणि शासकीय दाखले कायदेशीररीत्या वैध डिजिटल स्वरूपात ठेवण्याची सरकारी सुविधा.',
      target: 'आधार व मोबाईल क्रमांक असलेले सर्व भारतीय नागरिक आणि विद्यार्थी.',
      eligibility: [
        'भारतातील सर्व नागरिकांसाठी पूर्णपणे मोफत',
        'डिजिलॉकरमधील कागदपत्रे मूळ प्रमाणपत्रांइतकीच कायदेशीर मानली जातात'
      ],
      documents: [
        'मोबाईल नंबरशी लिंक असलेले आधार कार्ड'
      ],
      benefits: 'मूळ कागदपत्रे सोबत नेण्याची गरज नाही; सर्व दाखले सुरक्षित डिजिटल स्वरूपात उपलब्ध.',
      applicationProcedure: [
        'digilocker.gov.in वर किंवा DigiLocker अ‍ॅपवर आधार क्रमांकाने लॉगिन करा.',
        'OTP पडताळणी पूर्ण करून खाते सुरू करा.',
        '"Search Documents" मधून बोर्ड मार्कशीट, पॅन, लायसन्स किंवा दाखले डाउनलोड करा.'
      ]
    }
  },
  {
    id: 'uidai-aadhaar',
    category: 'documents',
    categories: ['documents'],
    rules: {
      states: 'all'
    },
    tags: ['aadhaar', 'aadhar', 'uidai', 'pvc', 'address update', 'kyc', 'आधार', 'पत्ता बदल', 'आधार कार्ड'],
    officialUrl: 'https://myaadhaar.uidai.gov.in',
    portalName: 'myaadhaar.uidai.gov.in',
    en: {
      name: 'myAadhaar (UIDAI Official Aadhaar Self-Service Portal)',
      provides: 'Download e-Aadhaar, update address online, order Aadhaar PVC card, check bank seeding status, and lock/unlock biometrics.',
      target: 'All Aadhaar holders across India.',
      eligibility: [
        'Open to all residents holding an Aadhaar number',
        'Registered mobile number required for online self-service OTP login (for mobile/biometric updates, visit an Aadhaar Seva Kendra)'
      ],
      documents: [
        'Aadhaar Number & Registered Mobile Number',
        'Valid Proof of Address (for online address update)'
      ],
      benefits: 'Download authentic e-Aadhaar, order durable PVC card (₹50), and check Aadhaar-Bank DBT status securely.',
      applicationProcedure: [
        'Visit myaadhaar.uidai.gov.in and log in using your 12-digit Aadhaar number and OTP.',
        'Choose the service you need (Download Aadhaar, Address Update, Bank Seeding Status, or Order PVC Card).',
        'For new Aadhaar enrollment, child update, or mobile number linking, book an appointment at an Aadhaar Seva Kendra.'
      ]
    },
    hi: {
      name: 'माई-आधार (myAadhaar - UIDAI आधिकारिक आधार सेवा पोर्टल)',
      provides: 'ई-आधार डाउनलोड, ऑनलाइन पता सुधार, PVC आधार कार्ड ऑर्डर और बैंक-आधार लिंक (DBT) स्थिति की जांच।',
      target: 'सभी आधार कार्ड धारक नागरिक।',
      eligibility: [
        'सभी भारतीय आधार धारकों के लिए उपलब्ध',
        'ऑनलाइन सेवा हेतु आधार से मोबाइल नंबर जुड़ा होना आवश्यक है (मोबाइल/बायोमेट्रिक बदलाव के लिए आधार सेवा केंद्र जाएं)'
      ],
      documents: [
        'आधार संख्या व पंजीकृत मोबाइल नंबर',
        'पते का वैध प्रमाण पत्र (पता बदलने हेतु)'
      ],
      benefits: 'घर बैठे ई-आधार डाउनलोड करें, बैंक DBT लिंक जांचें और ₹50 में PVC कार्ड मंगाएं।',
      applicationProcedure: [
        'myaadhaar.uidai.gov.in पर आधार नंबर व OTP से लॉगिन करें।',
        'आवश्यक सेवा (Download Aadhaar / Address Update / Bank Seeding Status) चुनें।',
        'मोबाइल नंबर जोड़ने या बायोमेट्रिक अपडेट के लिए नजदीकी आधार सेवा केंद्र का अपॉइंटमेंट बुक करें।'
      ]
    },
    mr: {
      name: 'माय-आधार (myAadhaar - UIDAI अधिकृत आधार सेवा पोर्टल)',
      provides: 'ई-आधार डाउनलोड करणे, ऑनलाइन पत्ता बदलणे, PVC आधार कार्ड मागवणे आणि बँक आधार सीडिंग (DBT) तपासणे.',
      target: 'सर्व आधार कार्ड धारक नागरिक.',
      eligibility: [
        'सर्व आधार धारकांसाठी उपलब्ध',
        'ऑनलाइन सुविधेसाठी मोबाईल नंबर आधारशी लिंक असणे आवश्यक (मोबाईल/बायोमेट्रिक बदलासाठी आधार सेवा केंद्रात जा)'
      ],
      documents: [
        'आधार क्रमांक व लिंक मोबाईल नंबर',
        'पत्त्याचा वैध पुरावा (पत्ता बदलायचा असल्यास)'
      ],
      benefits: 'घरबसल्या ई-आधार डाउनलोड व बँक DBT स्थिती तपासण्याची सोय.',
      applicationProcedure: [
        'myaadhaar.uidai.gov.in वर आधार क्रमांक व OTP ने लॉगिन करा.',
        'हवी असलेली सेवा निवडा (Download Aadhaar / Address Update / Bank Seeding Status).',
        'नवीन आधार किंवा मोबाईल लिंक करण्यासाठी जवळच्या आधार सेवा केंद्राची वेळ (Appointment) बुक करा.'
      ]
    }
  },
  {
    id: 'nvsp-voter',
    category: 'documents',
    categories: ['documents'],
    rules: {
      minAge: 18,
      states: 'all'
    },
    tags: ['voter', 'voter id', 'election', 'epic', 'voting', 'मतदान', 'मतदार ओळखपत्र', 'वोटर आईडी'],
    officialUrl: 'https://voters.eci.gov.in',
    portalName: 'voters.eci.gov.in',
    en: {
      name: 'Voters\' Service Portal (Election Commission of India - Voter ID)',
      provides: 'Apply for a new Voter ID card (Form 6), correct details/transfer address (Form 8), search electoral roll, and download e-EPIC.',
      target: 'Indian citizens aged 18 years and above.',
      eligibility: [
        'Must be an Indian citizen aged 18 years or above on qualifying date (can apply in advance after turning 17+)',
        'Must be an ordinary resident of the constituency where applying'
      ],
      documents: [
        'Passport-size Photograph',
        'Age Proof (Birth Certificate / 10th Marksheet / Aadhaar / PAN / Driving License)',
        'Address Proof (Aadhaar / Electricity-Water bill / Ration Card / Bank Passbook)'
      ],
      benefits: 'Free registration on electoral roll, physical EPIC card delivery, and instant digital e-EPIC download.',
      applicationProcedure: [
        'Visit voters.eci.gov.in (or Voter Helpline App) and sign up with your mobile number.',
        'Select "Form 6" for a new Voter ID (or "Form 8" for corrections/shifting).',
        'Fill details, upload age & address proofs, and track your application status using the reference ID.'
      ]
    },
    hi: {
      name: 'मतदाता सेवा पोर्टल (ECI - नया वोटर आईडी एवं सुधार)',
      provides: 'नया मतदाता पहचान पत्र बनवाने (Form 6), नाम/पता सुधारने (Form 8) और डिजिटल e-EPIC डाउनलोड करने का आधिकारिक पोर्टल।',
      target: '18 वर्ष या उससे अधिक आयु के सभी भारतीय नागरिक।',
      eligibility: [
        'आवेदक भारतीय नागरिक और 18 वर्ष या उससे अधिक आयु का होना चाहिए (17+ वर्ष होने पर अग्रिम आवेदन संभव)',
        'संबंधित निर्वाचन क्षेत्र का सामान्य निवासी होना आवश्यक है'
      ],
      documents: [
        'पासपोर्ट साइज फोटो',
        'आयु प्रमाण (आधार / जन्म प्रमाण / 10वीं मार्कशीट / पैन)',
        'पता प्रमाण (आधार / बिजली बिल / राशन कार्ड / बैंक पासबुक)'
      ],
      benefits: 'निःशुल्क मतदाता पंजीकरण, डाक द्वारा EPIC कार्ड एवं डिजिटल e-EPIC डाउनलोड की सुविधा।',
      applicationProcedure: [
        'voters.eci.gov.in या Voter Helpline ऐप पर मोबाइल नंबर से लॉगिन करें।',
        'नए कार्ड के लिए "Form 6" और सुधार या ट्रांसफर के लिए "Form 8" चुनें।',
        'विवरण व दस्तावेज अपलोड करें और रेफरेंस नंबर से आवेदन की स्थिति ट्रैक करें।'
      ]
    },
    mr: {
      name: 'मतदार सेवा पोर्टल (ECI - नवीन मतदान कार्ड व दुरुस्ती)',
      provides: 'नवीन मतदार ओळखपत्र (Form 6), पत्ता/नाव दुरुस्ती (Form 8) आणि डिजिटल e-EPIC डाउनलोड करण्यासाठी अधिकृत पोर्टल.',
      target: '१८ वर्षे व त्यावरील सर्व भारतीय नागरिक.',
      eligibility: [
        'अर्जदार भारतीय नागरिक असावा आणि वय १८ वर्षे पूर्ण असावे (१७+ वयात आगाऊ नोंदणी शक्य)',
        'संबंधित मतदारसंघातील कायमचा रहिवासी असावा'
      ],
      documents: [
        'पासपोर्ट आकाराचा फोटो',
        'वयाचा पुरावा (जन्म दाखला / १० वी मार्कशीट / आधार / पॅन)',
        'पत्त्याचा पुरावा (आधार / वीज बिल / रेशन कार्ड / बँक पासबुक)'
      ],
      benefits: 'मोफत मतदार नोंदणी, घरपोच मतदान ओळखपत्र आणि ऑनलाइन e-EPIC डाउनलोड सुविधा.',
      applicationProcedure: [
        'voters.eci.gov.in किंवा Voter Helpline अ‍ॅपवर मोबाईल नंबरने नोंदणी करा.',
        'नवीन मतदान कार्डासाठी "Form 6" आणि बदलांसाठी "Form 8" निवडा.',
        'माहिती व कागदपत्रे अपलोड करा आणि संदर्भ क्रमांकाद्वारे अर्जाची स्थिती पहा.'
      ]
    }
  },
  {
    id: 'myscheme-portal',
    category: 'general',
    categories: ['general'],
    rules: {
      states: 'all'
    },
    tags: ['all', 'schemes', 'search', 'portal', 'government', 'योजना', 'सर्व', 'सरकारी', 'पोर्टल'],
    officialUrl: 'https://www.myscheme.gov.in',
    portalName: 'myscheme.gov.in',
    en: {
      name: 'myScheme National Portal (All Central & State Schemes)',
      provides: 'Official Government of India discovery platform to check eligibility across 1,000+ central and state schemes.',
      target: 'All citizens of India looking for state-specific or specialized government schemes.',
      eligibility: [
        'Open to every Indian citizen',
        'Filter schemes by age, state, gender, social category, occupation, and income'
      ],
      documents: [
        'No documents required just to search and check eligibility'
      ],
      benefits: 'Quickly verify state-specific schemes and official department application portals in one place.',
      applicationProcedure: [
        'Visit myscheme.gov.in and click "Find Schemes for You".',
        'Enter your age, gender, state, social category, and occupation details.',
        'Review the matched schemes and click the official application link listed under each scheme.'
      ]
    },
    hi: {
      name: 'myScheme राष्ट्रीय पोर्टल (केंद्र व सभी राज्यों की योजना खोज)',
      provides: 'भारत सरकार का आधिकारिक मंच जहाँ 1,000+ केंद्रीय व राज्य सरकारी योजनाओं की पात्रता जाँची जा सकती है।',
      target: 'अपने राज्य और श्रेणी के अनुसार सभी सरकारी योजनाओं की खोज करने वाले नागरिक।',
      eligibility: [
        'सभी भारतीय नागरिकों के लिए निःशुल्क उपलब्ध',
        'आयु, राज्य, लिंग, व्यवसाय और आय के अनुसार योजनाओं की सटीक खोज'
      ],
      documents: [
        'पोर्टल पर खोज करने के लिए किसी दस्तावेज की आवश्यकता नहीं है'
      ],
      benefits: 'सभी केंद्रीय व राज्य विशेष योजनाओं की सही जानकारी और सीधे आधिकारिक आवेदन लिंक।',
      applicationProcedure: [
        'myscheme.gov.in पर जाकर "Find Schemes for You" पर क्लिक करें।',
        'अपनी आयु, राज्य, लिंग, वर्ग और व्यवसाय की जानकारी चुनें।',
        'दिखाई गई पात्र योजनाओं में से संबंधित विभाग के आधिकारिक आवेदन लिंक पर जाएं।'
      ]
    },
    mr: {
      name: 'myScheme राष्ट्रीय पोर्टल (सर्व केंद्र व राज्य योजना शोध मंच)',
      provides: 'भारत सरकारचे अधिकृत पोर्टल, जिथे १,०००+ केंद्र आणि राज्य सरकारी योजनांची पात्रता तपासता येते.',
      target: 'आपल्या राज्यानुसार व परिस्थितीनुसार सरकारी योजना शोधणारे सर्व नागरिक.',
      eligibility: [
        'भारतातील सर्व नागरिकांसाठी पूर्णपणे मोफत',
        'वय, राज्य, लिंग, व्यवसाय आणि उत्पन्नानुसार अचूक योजना शोधण्याची सुविधा'
      ],
      documents: [
        'माहिती शोधण्यासाठी कोणत्याही कागदपत्राची गरज नाही'
      ],
      benefits: 'सर्व राज्य-स्तरीय व केंद्रीय योजनांची खात्रीशीर माहिती व थेट अधिकृत अर्ज लिंक.',
      applicationProcedure: [
        'myscheme.gov.in वर जाऊन "Find Schemes for You" निवडा.',
        'तुमचे वय, राज्य, लिंग, प्रवर्ग आणि व्यवसाय निवडा.',
        'दिसणाऱ्या योजनांमधील संबंधित विभागाच्या अधिकृत लिंकवर जाऊन अर्ज करा.'
      ]
    }
  }
];

export const GENERAL_DOCS = {
  en: {
    title: 'Standard Documents Required for Most Government Schemes',
    description: 'Most central and state government schemes require the following basic verified documents. Keeping these ready ensures fast and hassle-free application:',
    items: [
      { name: 'Aadhaar Card', detail: 'Must have active mobile number linked for OTP verification and biometric authentication.' },
      { name: 'Bank Passbook / Account', detail: 'Must have Aadhaar Seeding / DBT enabled to receive monetary benefits directly.' },
      { name: 'Ration Card (BPL / AAY / Priority)', detail: 'Required for food security, housing, pension, and healthcare subsidies.' },
      { name: 'Land Record (7/12 Extract, Khasra, Khatauni)', detail: 'Required for agricultural and farmer schemes (PM-KISAN, crop insurance).' },
      { name: 'Income Certificate', detail: 'Issued by Tehsildar / Talathi for schemes targeted at economically weaker sections.' },
      { name: 'Age Proof / Senior Citizen Card', detail: 'Required for pension schemes like IGNOAPS (Aadhaar, Voter ID, or Birth Certificate).' }
    ],
    officialAdvice: 'Never pay anyone money to apply for government schemes. Apply directly at your nearest Gram Panchayat, CSC (Common Service Centre / Aaple Sarkar Seva Kendra), or official .gov.in portals.'
  },
  hi: {
    title: 'अधिकांश सरकारी योजनाओं के लिए आवश्यक दस्तावेज',
    description: 'केंद्र एवं राज्य सरकार की अधिकांश योजनाओं में निम्नलिखित बुनियादी दस्तावेजों की आवश्यकता होती है। इन्हें तैयार रखने से आपका आवेदन शीघ्र स्वीकृत होता है:',
    items: [
      { name: 'आधार कार्ड', detail: 'ओटीपी सत्यापन के लिए मोबाइल नंबर से लिंक होना अनिवार्य है।' },
      { name: 'बैंक पासबुक / खाता', detail: 'सीधे खाते में सहायता प्राप्त करने के लिए आधार सीडिंग (DBT) सक्रिय होना चाहिए।' },
      { name: 'राशन कार्ड (बीपीएल / अंत्योदय / प्राथमिकता)', detail: 'खाद्य सुरक्षा, आवास, पेंशन एवं स्वास्थ्य योजनाओं के लिए आवश्यक।' },
      { name: 'भूमि दस्तावेज (खसरा / खतौनी / जमाबंदी)', detail: 'किसान योजनाओं (जैसे पीएम-किसान, फसल बीमा) के लिए आवश्यक।' },
      { name: 'आय प्रमाण पत्र', detail: 'तहसीलदार द्वारा जारी, कमजोर आय वर्ग की योजनाओं के लिए जरूरी।' },
      { name: 'आयु प्रमाण पत्र', detail: 'वृद्धावस्था पेंशन हेतु (आधार कार्ड, मतदाता पहचान पत्र या जन्म प्रमाण पत्र)।' }
    ],
    officialAdvice: 'किसी भी सरकारी योजना के आवेदन हेतु बिचौलियों को पैसे न दें। अपने नजदीकी सीएससी केंद्र (CSC / जन सेवा केंद्र), ग्राम पंचायत या आधिकारिक .gov.in पोर्टल पर ही संपर्क करें।'
  },
  mr: {
    title: 'बहुतांश सरकारी योजनांसाठी लागणारी आवश्यक कागदपत्रे',
    description: 'केंद्र व राज्य सरकारच्या बहुतेक कल्याणकारी योजनांसाठी पुढील मूलभूत कागदपत्रांची आवश्यकता असते. ही कागदपत्रे तयार ठेवल्यास अर्ज प्रक्रिया सहज आणि वेगाने होते:',
    items: [
      { name: 'आधार कार्ड', detail: 'ओटीपी पडताळणीसाठी आधार कार्ड मोबाईल क्रमांकाशी लिंक असणे अत्यंत गरजेचे आहे.' },
      { name: 'बँक खाते पासबुक', detail: 'अनुदानाचे पैसे थेट खात्यात येण्यासाठी आधार सीडिंग (DBT सक्षम) असणे आवश्यक आहे.' },
      { name: 'रेशन कार्ड (पिवळे / केशरी / BPL)', detail: 'आरोग्य, घरकुल, अन्नधान्य आणि पेन्शन योजनांसाठी मुख्य पुरावा.' },
      { name: 'जमिनीचा ७/१२ आणि ८-अ उतारा', detail: 'शेतकरी योजनांसाठी (पीएम-किसान, पीक विमा, नमो शेतकरी) चालू वर्षाचा उतारा.' },
      { name: 'तहसीलदार उत्पन्नाचा दाखला', detail: 'कमी उत्पन्न गटातील योजनांसाठी आवश्यक असलेला चालू वर्षाचा दाखला.' },
      { name: 'वयाचा पुरावा', detail: 'ज्येष्ठ नागरिक निवृत्तीवेतनासाठी (आधार कार्ड, शाळा सोडल्याचा दाखला किंवा मतदान कार्ड).' }
    ],
    officialAdvice: 'सरकारी योजनेच्या लाभासाठी कोणालाही पैसे देऊ नका. आपल्या नजीकच्या ग्रामपंचायत, आपले सरकार सेवा केंद्र (CSC) किंवा अधिकृत .gov.in संकेतस्थळावरच अर्ज करा.'
  }
};

export const FORM_GUIDANCE = {
  en: {
    title: 'Government Application Form Guide',
    purpose: 'Standard official government application form used to register for welfare benefits, direct bank transfers (DBT), or official certificates.',
    fields: [
      {
        section: '1. Personal Details',
        instructions: 'Write your Full Name in CAPITAL letters exactly as printed on your Aadhaar card. Fill Date of Birth (DD/MM/YYYY), Gender, and Father/Spouse name.'
      },
      {
        section: '2. Address & Location',
        instructions: 'Fill your complete Village / Ward name, Post Office, Taluka / Tehsil, District, and 6-digit PIN code. Enter your active 10-digit mobile number for SMS alerts.'
      },
      {
        section: '3. Bank Account & Aadhaar (Crucial for DBT)',
        instructions: 'Carefully enter your Bank Name, Branch, 11-digit IFSC code, and full Account Number. Ensure your bank account is Aadhaar-seeded (DBT enabled).'
      },
      {
        section: '4. Scheme / Category Details',
        instructions: 'For Farmer schemes: Enter Land Survey/Khata/7-12 number. For Students: Enter School/College name, Course, and Roll number. For Pension: Mention exact age proof details.'
      },
      {
        section: '5. Declaration & Signature',
        instructions: 'Put your signature or clear Left Thumb Impression (LTI) in the designated signature box. Do not sign across borders. Mention the Date and Place.'
      }
    ],
    documentsToAttach: [
      'Photocopy of Aadhaar Card (self-attested)',
      'Photocopy of Bank Passbook front page showing Account No. and IFSC',
      '2 passport-size recent color photographs',
      'Supporting eligibility document (Land 7/12 extract for farmers, Fee receipt for students, or BPL/Income certificate)'
    ],
    submissionPlaces: [
      'Your Village Gram Panchayat Office (Gram Sevak / Talathi)',
      'Tehsildar / Sub-Divisional Office (SDO)',
      'Nearest CSC Center (Common Service Center / Aaple Sarkar Kendra)',
      'Designated Bank Branch'
    ],
    verificationNotice: '⚠️ Important: Since this is an uploaded photo, please check the field numbers on your physical paper form to make sure they match. If any field or box is unclear, ask me about that specific section!'
  },
  hi: {
    title: 'सरकारी आवेदन पत्र (फॉर्म) भरने का मार्गदर्शन',
    purpose: 'यह आधिकारिक सरकारी आवेदन पत्र कल्याणकारी योजनाओं, प्रत्यक्ष बैंक अंतरण (DBT) अथवा प्रमाणपत्रों के पंजीकरण हेतु उपयोग किया जाता है।',
    fields: [
      {
        section: '१. व्यक्तिगत विवरण (Personal Details)',
        instructions: 'अपना पूरा नाम बड़े अक्षरों (CAPITAL letters) में लिखें, जैसा आपके आधार कार्ड पर छपा है। जन्म तिथि (दिन/माह/वर्ष), लिंग और पिता/पति का नाम लिखें।'
      },
      {
        section: '२. संपर्क व पता (Address)',
        instructions: 'अपना गांव/वार्ड, डाकघर, तहसील/ब्लॉक, जिला और 6 अंकों का पिन कोड लिखें। संदेश (SMS) सूचना प्राप्त करने हेतु चालू मोबाइल नंबर दर्ज करें।'
      },
      {
        section: '३. बैंक खाता व आधार विवरण (DBT के लिए आवश्यक)',
        instructions: 'बैंक का नाम, शाखा, 11 अंकों का IFSC कोड और खाता संख्या बिल्कुल सही लिखें। ध्यान रहे कि आपका खाता आधार से लिंक (DBT सक्षम) होना चाहिए।'
      },
      {
        section: '४. योजना व पात्रता विवरण',
        instructions: 'किसानों के लिए: खसरा/खतौनी संख्या लिखें। विद्यार्थियों के लिए: स्कूल/कॉलेज का नाम, कक्षा और रोल नंबर। पेंशन हेतु: आयु प्रमाण पत्र का विवरण।'
      },
      {
        section: '५. घोषणा व हस्ताक्षर (Signature)',
        instructions: 'निर्धारित बॉक्स के भीतर अपने हस्ताक्षर करें या बाएं हाथ के अंगूठे का निशान लगाएं। तारीख और स्थान अवश्य लिखें।'
      }
    ],
    documentsToAttach: [
      'आधार कार्ड की स्व-हस्ताक्षरित फोटोकॉपी',
      'बैंक पासबुक के प्रथम पृष्ठ की स्पष्ट फोटोकॉपी (खाता व IFSC कोड सहित)',
      '२ हालिया पासपोर्ट साइज रंगीन फोटो',
      'पात्रता प्रमाण (जमीन की खतौनी/खसरा, आय प्रमाण पत्र या स्कूल की फीस रसीद)'
    ],
    submissionPlaces: [
      'अपनी ग्राम पंचायत कार्यालय (ग्राम विकास अधिकारी / पटवारी)',
      'तहसीलदार कार्यालय / उपखंड अधिकारी (SDM) कार्यालय',
      'नजदीकी सीएससी (CSC / जन सेवा केंद्र)',
      'संबंधित राष्ट्रीयकृत बैंक शाखा'
    ],
    verificationNotice: '⚠️ सूचना: चूंकि यह अपलोड किया गया फोटो है, कृपया अपने हाथ में पकड़े कागज पर छपे बॉक्स नंबरों की पुष्टि कर लें। यदि कोई कॉलम समझ न आए, तो मुझसे उस कॉलम के बारे में तुरंत पूछें!'
  },
  mr: {
    title: 'शासकीय अर्ज (फॉर्म) भरण्यासाठी सोपे मार्गदर्शन',
    purpose: 'हा अधिकृत शासकीय अर्ज कल्याणकारी योजनांचा लाभ, थेट बँक खात्यात अनुदान (DBT) किंवा दाखला मिळवण्यासाठी वापरला जातो.',
    fields: [
      {
        section: '१. वैयक्तिक माहिती (Personal Details)',
        instructions: 'आपले पूर्ण नाव आधार कार्डावर जसे आहे तसे स्पष्ट अक्षरांमध्ये लिहा. जन्मतारीख (दिनांक/महिना/वर्ष), लिंग आणि वडील किंवा पतीचे नाव अचूक भरा.'
      },
      {
        section: '२. पत्ता व संपर्क (Address & Contact)',
        instructions: 'आपले गाव/वॉर्ड, पोस्ट ऑफिस, तालुका, जिल्हा आणि ६ अंकी पिन कोड लिहा. शासकीय सूचना मिळण्यासाठी चालू असलेला १० अंकी मोबाईल नंबर नोंदवा.'
      },
      {
        section: '३. बँक खाते व आधार माहिती (अनुदानासाठी अत्यंत महत्त्वाचे)',
        instructions: 'बँकेचे नाव, शाखा, ११ अंकी IFSC कोड आणि बँक खाते क्रमांक अतिशय काळजीपूर्वक भरा. बँक खाते आधार लिंक (DBT सक्षम) असणे बंधनकारक आहे.'
      },
      {
        section: '४. योजना व वर्गवारी माहिती',
        instructions: 'शेतकऱ्यांसाठी: गट क्रमांक/खाते क्रमांक व ७/१२ तपशील. विद्यार्थ्यांसाठी: शाळा/कॉलेजचे नाव, इयत्ता व हजेरी क्रमांक. पेन्शनसाठी: वयाचा दाखला.'
      },
      {
        section: '५. हमीपत्र व सही/अंगठ्याचा ठसा',
        instructions: 'दिलेल्या चौकटीत स्वतःची सही करा किंवा डाव्या हाताच्या अंगठ्याचा स्पष्ट ठसा उमटवा. चौकटीबाहेर सही करू नका. दिनांक व ठिकाण लिहा.'
      }
    ],
    documentsToAttach: [
      'आधार कार्डाची स्वतःची सही केलेली झेरॉक्स',
      'बँक पासबुकच्या पहिल्या पानाची स्पष्ट झेरॉक्स (खाते क्र. व IFSC कोड दिसणारे)',
      '२ अलीकडील पासपोर्ट आकाराचे रंगीत फोटो',
      'योजनेनुसार आवश्यक पुरावा (चालू वर्षाचा ७/१२ उतारा, तहसीलदार उत्पन्नाचा दाखला किंवा बोनाफाइड प्रमाणपत्र)'
    ],
    submissionPlaces: [
      'आपल्या गावचे ग्रामपंचायत कार्यालय (ग्रामसेवक / तलाठी)',
      'तहसीलदार कार्यालय / सेतू केंद्र',
      'नजीकचे आपले सरकार सेवा केंद्र (CSC सेंटर)',
      'संबंधित बँकेची शाखा'
    ],
    verificationNotice: '⚠️ महत्त्वाची सूचना: हा फोटो असल्याने, प्रत्यक्ष अर्जावरील रकाने व अनुक्रमांक तपासून घ्या. जर एखादा रकाना समजण्यास अडचण येत असेल, तर मला त्या रकान्याबद्दल लगेच विचारा!'
  }
};
