// Advanced Web Speech API helper for Sahayak AI
// Supports native Hindi (hi-IN), Marathi (mr-IN), and Indian English (en-IN)
// Features slow, natural speech pacing (0.88), pauses, and never uses English accents for Devanagari.

export function getBestVoiceForLanguage(langCode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  // 1. Hindi (hi-IN)
  if (langCode === 'hi') {
    // Prefer exact hi-IN match or named Hindi voice
    const exact = voices.find((v) => v.lang === 'hi-IN' || v.lang === 'hi_IN');
    if (exact) return exact;

    const startsWithHi = voices.find((v) => v.lang.toLowerCase().startsWith('hi'));
    if (startsWithHi) return startsWithHi;

    const nameMatch = voices.find((v) =>
      /hindi|swara|madhur|kalpana|hemant/i.test(v.name)
    );
    if (nameMatch) return nameMatch;

    return null;
  }

  // 2. Marathi (mr-IN)
  if (langCode === 'mr') {
    // Prefer exact mr-IN match
    const exact = voices.find((v) => v.lang === 'mr-IN' || v.lang === 'mr_IN');
    if (exact) return exact;

    const startsWithMr = voices.find((v) => v.lang.toLowerCase().startsWith('mr'));
    if (startsWithMr) return startsWithMr;

    const nameMatch = voices.find((v) =>
      /marathi|aarohi|manohar/i.test(v.name)
    );
    if (nameMatch) return nameMatch;

    // Fallback: If device lacks native Marathi voice, use Hindi voice (hi-IN)
    // Both Hindi and Marathi share the Devanagari script and phonetic system.
    // A Hindi voice will pronounce Marathi accurately and respectfully.
    // NEVER fall back to an English voice!
    const hiFallback = voices.find(
      (v) =>
        v.lang === 'hi-IN' ||
        v.lang.toLowerCase().startsWith('hi') ||
        /hindi|swara|madhur/i.test(v.name)
    );
    if (hiFallback) return hiFallback;

    return null;
  }

  // 3. Indian English (en-IN)
  const indianEn = voices.find(
    (v) =>
      v.lang === 'en-IN' ||
      v.lang === 'en_IN' ||
      /india|neerja|prabhat|ravi|heera/i.test(v.name)
  );
  if (indianEn) return indianEn;

  // Fallback to general English
  const generalEn = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return generalEn || null;
}

// Clean text for speech synthesis, stripping markdown and adding natural pauses
export function cleanTextForSpeech(rawText) {
  if (!rawText) return '';
  return rawText
    .replace(/[*_#•]/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Format initial speech when several schemes are found: speaks ONLY intro & scheme names
export function formatInitialSpeech(introText, schemes, lang) {
  const cleanIntro = cleanTextForSpeech(introText);

  if (!schemes || schemes.length === 0) {
    return cleanIntro;
  }

  const schemeNames = schemes.map((s, idx) => {
    const details = s[lang] || s.en;
    const num = idx + 1;
    return `${num}. ${details.name}`;
  });

  if (lang === 'mr') {
    return `${cleanIntro}. उपलब्ध योजनांची नावे पुढीलप्रमाणे आहेत: ${schemeNames.join(
      ', '
    )}. कोणत्याही योजनेचा सविस्तर तपशील ऐकण्यासाठी त्या योजनेपुढील स्पीकर बटणावर क्लिक करा.`;
  }

  if (lang === 'hi') {
    return `${cleanIntro}। उपलब्ध योजनाओं के नाम इस प्रकार हैं: ${schemeNames.join(
      ', '
    )}। किसी भी योजना का पूरा विवरण सुनने के लिए उसके नाम के पास दिए गए स्पीकर बटन को दबाएं।`;
  }

  return `${cleanIntro}. The matching schemes are: ${schemeNames.join(
    ', '
  )}. To hear full details of any scheme, tap the speaker button beside its name.`;
}

// Format comprehensive "Details on Demand" speech for a single scheme
export function formatSchemeDetailsSpeech(scheme, lang) {
  const details = scheme[lang] || scheme.en;
  const procedureText = Array.isArray(details.applicationProcedure) && details.applicationProcedure.length > 0
    ? details.applicationProcedure.join('. ')
    : null;

  if (lang === 'mr') {
    return `योजनेचे नाव: ${details.name}.
माहिती: ${details.provides}.
कोण अर्ज करू शकतो: ${details.target}.
पात्रता: ${details.eligibility.join('. ')}.
फायदे: ${details.benefits}.
आवश्यक कागदपत्रे: ${details.documents.join(', ')}.
अर्ज कसा करावा: ${procedureText || `अर्ज करण्यासाठी शासनाच्या ${scheme.portalName} या अधिकृत संकेतस्थळाला भेट द्या.`}`;
  }

  if (lang === 'hi') {
    return `योजना का नाम: ${details.name}।
विवरण: ${details.provides}।
कौन आवेदन कर सकता है: ${details.target}।
पात्रता: ${details.eligibility.join('। ')}।
लाभ: ${details.benefits}।
आवश्यक दस्तावेज: ${details.documents.join(', ')}।
आवेदन प्रक्रिया: ${procedureText || `आवेदन हेतु सरकार की आधिकारिक वेबसाइट ${scheme.portalName} पर जाएं।`}`;
  }

  return `Scheme name: ${details.name}.
Purpose: ${details.provides}.
Who can apply: ${details.target}.
Eligibility: ${details.eligibility.join('. ')}.
Benefits: ${details.benefits}.
Required documents: ${details.documents.join(', ')}.
Application procedure: ${procedureText || `Visit the official government portal at ${scheme.portalName} to apply.`}`;
}

// Speak text using SpeechSynthesis with proper native voice and pacing
export function speakSpeech(text, lang, onStart, onEnd, onError) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  window.speechSynthesis.cancel();

  const cleanText = cleanTextForSpeech(text);
  if (!cleanText) return false;

  const utterance = new SpeechSynthesisUtterance(cleanText);

  // Set standard BCP 47 locale
  const targetLocale = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN';
  utterance.lang = targetLocale;

  // Natural pacing for senior citizens and low-literacy users (0.88 rate)
  utterance.rate = 0.88;
  utterance.pitch = 1.0;

  // Assign native voice
  const voice = getBestVoiceForLanguage(lang);
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn('Speech synthesis event error:', e);
    if (onError) onError(e);
  };

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
