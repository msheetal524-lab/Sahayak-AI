import { useState, useEffect, useRef } from 'react';
import './App.css';
import { SCHEMES } from './data/schemesData.js';
import { TRANSLATIONS } from './data/translations.js';
import {
  generateAssistantResponse,
  detectLanguage,
  INITIAL_USER_PROFILE
} from './utils/aiAssistant.js';
import {
  formatInitialSpeech,
  formatSchemeDetailsSpeech,
  speakSpeech,
  stopSpeaking
} from './utils/speechUtils.js';
import SahayakLogo from './components/SahayakLogo.jsx';

let messageSeq = 100;
function getNextUniqueId(prefix) {
  messageSeq += 1;
  return `${prefix}-${messageSeq}`;
}

function getCurrentTimeStr() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function App() {
  const [language, setLanguage] = useState('en'); // 'en' | 'hi' | 'mr'
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [attachedImage, setAttachedImage] = useState(null); // { file, previewUrl, name }
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'saved' | 'how-to' | 'about' | null
  const [savedSchemeIds, setSavedSchemeIds] = useState([]);
  const [expandedSchemeIds, setExpandedSchemeIds] = useState([]); // Schemes expanded on demand
  const [recentConversations, setRecentConversations] = useState([
    {
      id: 'recent-1',
      title: 'Farmer Support Schemes (PM-KISAN)',
      time: 'Earlier today',
      initialQuery: 'Which government schemes are available for farmers?'
    },
    {
      id: 'recent-2',
      title: 'Student Scholarships (NSP)',
      time: 'Yesterday',
      initialQuery: 'Are there scholarships for students?'
    }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [currentlySpeaking, setCurrentlySpeaking] = useState(null); // { id, label }
  const [pendingFollowUp, setPendingFollowUp] = useState(null);
  const [userProfile, setUserProfile] = useState(INITIAL_USER_PROFILE);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const fileInputRef = useRef(null);
  const spokenQueryRef = useRef('');
  const silenceTimerRef = useRef(null);
  const cancelledSpeechRef = useRef(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening, attachedImage, currentlySpeaking, expandedSchemeIds]);

  // Cleanup speech synthesis and recognition on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  // Handle Form Photo Selection
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPEG or PNG) of your government form.');
        return;
      }
      const previewUrl = URL.createObjectURL(file);
      setAttachedImage({
        file,
        previewUrl,
        name: file.name
      });
      if (!inputValue.trim()) {
        const defaultPrompt =
          language === 'mr'
            ? 'हा सरकारी फॉर्म कसा भरायचा ते सांगा.'
            : language === 'hi'
            ? 'यह सरकारी फॉर्म कैसे भरें, समझाइए।'
            : 'How do I fill this government form?';
        setInputValue(defaultPrompt);
      }
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveAttachment = () => {
    if (attachedImage?.previewUrl) {
      URL.revokeObjectURL(attachedImage.previewUrl);
    }
    setAttachedImage(null);
  };

  // Handle Speech Recognition (Microphone)
  const handleToggleVoice = () => {
    setSpeechError('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError(t.micErrorText);
      setTimeout(() => setSpeechError(''), 5000);
      return;
    }

    if (isListening) {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    // Stop active audio before listening
    handleStopAudio();
    spokenQueryRef.current = '';
    cancelledSpeechRef.current = false;

    try {
      const recognition = new SpeechRecognition();
      // Keep continuous listening active so natural pauses do not cut off the user prematurely
      recognition.continuous = true;
      recognition.interimResults = true;

      // Map language locale
      if (language === 'hi') {
        recognition.lang = 'hi-IN';
      } else if (language === 'mr') {
        recognition.lang = 'mr-IN';
      } else {
        recognition.lang = 'en-IN';
      }

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError('');
      };

      recognition.onresult = (event) => {
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
        }

        const transcript = Array.from(event.results)
          .map((res) => res[0].transcript)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();

        if (transcript) {
          // Put recognized speech into input field for citizen verification
          setInputValue(transcript);
          spokenQueryRef.current = transcript;

          // Wait 2.8 seconds of silence after the last spoken word before finalizing
          silenceTimerRef.current = setTimeout(() => {
            if (recognitionRef.current) {
              try {
                recognitionRef.current.stop();
              } catch {
                // ignore if already stopped
              }
            }
          }, 2800);
        }
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          if (silenceTimerRef.current) {
            clearTimeout(silenceTimerRef.current);
            silenceTimerRef.current = null;
          }
          setSpeechError('Microphone permission was denied. Please allow microphone access or type your question.');
          setIsListening(false);
          setTimeout(() => setSpeechError(''), 5000);
        } else if (event.error === 'aborted') {
          setIsListening(false);
        } else if (event.error !== 'no-speech') {
          setSpeechError(t.micErrorText);
          setIsListening(false);
          setTimeout(() => setSpeechError(''), 5000);
        }
      };

      recognition.onend = () => {
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = null;
        }
        setIsListening(false);

        if (cancelledSpeechRef.current) {
          cancelledSpeechRef.current = false;
          spokenQueryRef.current = '';
          return;
        }

        const textToSubmit = spokenQueryRef.current.trim();
        if (textToSubmit) {
          spokenQueryRef.current = '';
          // Directly submit and auto-speak answer through voice
          handleSendMessage(textToSubmit, true);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Speech recognition failed to start:', err);
      setSpeechError(t.micErrorText);
      setIsListening(false);
      setTimeout(() => setSpeechError(''), 5000);
    }
  };

  const handleCancelListening = () => {
    cancelledSpeechRef.current = true;
    spokenQueryRef.current = '';
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        recognitionRef.current.stop();
      }
    }
    setIsListening(false);
  };

  // Stop active speech playback
  const handleStopAudio = () => {
    stopSpeaking();
    setCurrentlySpeaking(null);
  };

  // Toggle scheme expansion (Details on demand)
  const handleToggleExpandScheme = (schemeId) => {
    setExpandedSchemeIds((prev) =>
      prev.includes(schemeId) ? prev.filter((id) => id !== schemeId) : [...prev, schemeId]
    );
  };

  // Read message bubble aloud (Speaks ONLY intro + scheme names list)
  const handleSpeakBubble = (msg) => {
    if (currentlySpeaking?.id === msg.id) {
      handleStopAudio();
      return;
    }

    const targetLang = msg.lang || language;
    const speechText = formatInitialSpeech(msg.text, msg.schemes, targetLang);

    setCurrentlySpeaking({
      id: msg.id,
      label: t.appName
    });

    speakSpeech(
      speechText,
      targetLang,
      () => {},
      () => setCurrentlySpeaking(null),
      () => setCurrentlySpeaking(null)
    );
  };

  // Read specific scheme details on demand
  const handleSpeakSchemeDetails = (scheme, msgLang) => {
    const schemeSpeechId = 'scheme-' + scheme.id;

    if (currentlySpeaking?.id === schemeSpeechId) {
      handleStopAudio();
      return;
    }

    // Automatically expand this scheme so text and speech match
    if (!expandedSchemeIds.includes(scheme.id)) {
      setExpandedSchemeIds((prev) => [...prev, scheme.id]);
    }

    const targetLang = msgLang || language;
    const schemeDetails = scheme[targetLang] || scheme.en;
    const speechText = formatSchemeDetailsSpeech(scheme, targetLang);

    setCurrentlySpeaking({
      id: schemeSpeechId,
      label: schemeDetails.name
    });

    speakSpeech(
      speechText,
      targetLang,
      () => {},
      () => setCurrentlySpeaking(null),
      () => setCurrentlySpeaking(null)
    );
  };

  // Send message
  const handleSendMessage = (textToSend = null, autoSpeak = false) => {
    const query = (textToSend !== null ? textToSend : inputValue).trim();
    if (!query && !attachedImage) return;

    handleStopAudio();

    const currentImage = attachedImage;
    const hasImage = Boolean(currentImage);

    const actualQuery =
      query ||
      (language === 'mr'
        ? 'हा सरकारी फॉर्म कसा भरायचा ते सांगा.'
        : language === 'hi'
        ? 'यह सरकारी फॉर्म कैसे भरें, समझाइए।'
        : 'How do I fill this government form?');

    // If user chose Hindi or Marathi, honor their choice strictly
    const effectiveLang = language === 'hi' ? 'hi' : language === 'mr' ? 'mr' : detectLanguage(actualQuery, language);

    const userMessageId = getNextUniqueId('user');
    const botMessageId = getNextUniqueId('bot');
    const timeNow = getCurrentTimeStr();

    const newUserMsg = {
      id: userMessageId,
      sender: 'user',
      text: actualQuery,
      imageAttachment: currentImage ? { ...currentImage } : null,
      timestamp: timeNow
    };

    // Generate assistant response using persistent user profile context
    const botReply = generateAssistantResponse(actualQuery, effectiveLang, {
      pendingFollowUp,
      userProfile
    }, hasImage);

    const newBotMsg = {
      id: botMessageId,
      sender: 'assistant',
      text: botReply.text,
      lang: botReply.lang,
      formGuidance: botReply.formGuidance || null,
      schemes: botReply.schemes || [],
      quickOptions: botReply.quickOptions || [],
      timestamp: timeNow
    };

    setMessages((prev) => [...prev, newUserMsg, newBotMsg]);
    setInputValue('');
    setAttachedImage(null);
    setPendingFollowUp(botReply.followUpKey || null);
    if (botReply.updatedProfile) {
      setUserProfile(botReply.updatedProfile);
    }

    // If single scheme or form was returned, expand it automatically for convenience
    if (botReply.schemes && botReply.schemes.length === 1) {
      setExpandedSchemeIds((prev) => [...prev, botReply.schemes[0].id]);
    }

    // Direct answer via speech if asked through microphone
    if (autoSpeak) {
      const targetSpeechLang = botReply.lang || effectiveLang;
      const speechText = formatInitialSpeech(botReply.text, botReply.schemes, targetSpeechLang);

      setCurrentlySpeaking({
        id: botMessageId,
        label: t.appName
      });

      speakSpeech(
        speechText,
        targetSpeechLang,
        () => {},
        () => setCurrentlySpeaking(null),
        () => setCurrentlySpeaking(null)
      );
    }

    // Save into recent conversations if this was the start of conversation
    if (messages.length === 0) {
      const newRecent = {
        id: getNextUniqueId('recent'),
        title: actualQuery.length > 32 ? actualQuery.substring(0, 32) + '...' : actualQuery,
        time: 'Just now',
        initialQuery: actualQuery
      };
      setRecentConversations((prev) => [newRecent, ...prev.slice(0, 5)]);
    }
  };

  // Toggle bookmark scheme
  const handleToggleSaveScheme = (schemeId) => {
    setSavedSchemeIds((prev) =>
      prev.includes(schemeId) ? prev.filter((id) => id !== schemeId) : [...prev, schemeId]
    );
  };

  // Start new conversation
  const handleNewConversation = () => {
    handleStopAudio();
    setMessages([]);
    setPendingFollowUp(null);
    setUserProfile(INITIAL_USER_PROFILE);
    setInputValue('');
    setExpandedSchemeIds([]);
    handleRemoveAttachment();
    setSidebarOpen(false);
  };

  // Load a recent conversation query
  const handleSelectRecent = (recentItem) => {
    handleNewConversation();
    setTimeout(() => {
      handleSendMessage(recentItem.initialQuery);
    }, 100);
  };

  const savedSchemesList = SCHEMES.filter((s) => savedSchemeIds.includes(s.id));

  return (
    <div className="app-container">
      {/* Top Header: Minimal, Clean, ChatGPT-like */}
      <header className="top-nav">
        <div className="nav-left">
          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
            title="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <div className="brand-group" onClick={handleNewConversation} role="button" tabIndex={0} title="Sahayak AI Home">
            <span className="brand-icon"><SahayakLogo size={28} /></span>
            <span className="brand-title">{t.appName}</span>
          </div>
        </div>

        <div className="nav-right">
          {/* Subtle Language Selector */}
          <div className="lang-pill">
            <span className="lang-globe-icon">🌐</span>
            <select
              id="lang-select"
              className="lang-select-input"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Select Interface Language"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="main-layout">
        {/* Collapsible Sidebar */}
        <div
          className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <div className="sidebar-title">
              <SahayakLogo size={24} />
              <span>{t.appName}</span>
            </div>
            <button
              type="button"
              className="close-sidebar-btn"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <div className="sidebar-body">
            {/* 1. New Conversation */}
            <button
              type="button"
              className="sidebar-new-chat-btn"
              onClick={handleNewConversation}
            >
              <span>➕</span>
              <span>{t.newChat}</span>
            </button>

            {/* Menu Items */}
            <div className="sidebar-links-list">
              {/* 2. Recent Conversations */}
              <div className="sidebar-section">
                <div className="sidebar-section-title">
                  <span>🕒</span>
                  <span>{t.recentChats}</span>
                </div>
                {recentConversations.length === 0 ? (
                  <p className="sidebar-empty-note">{t.noRecentChats}</p>
                ) : (
                  <div className="recent-list">
                    {recentConversations.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="recent-item-btn"
                        onClick={() => {
                          handleSelectRecent(item);
                          setSidebarOpen(false);
                        }}
                      >
                        <span className="recent-item-icon">💬</span>
                        <div className="recent-item-texts">
                          <span className="recent-item-title">{item.title}</span>
                          <span className="recent-item-time">{item.time}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Saved Schemes */}
              <button
                type="button"
                className="sidebar-link-btn"
                onClick={() => {
                  setActiveModal('saved');
                  setSidebarOpen(false);
                }}
              >
                <span className="link-icon">⭐</span>
                <span>{t.savedSchemes}</span>
                {savedSchemeIds.length > 0 && (
                  <span className="count-pill">{savedSchemeIds.length}</span>
                )}
              </button>

              {/* 4. Language Settings */}
              <div className="sidebar-section">
                <div className="sidebar-section-title">
                  <span>🌐</span>
                  <span>{t.languageSettings}</span>
                </div>
                <div className="lang-buttons-row">
                  <button
                    type="button"
                    className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                    onClick={() => setLanguage('en')}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
                    onClick={() => setLanguage('hi')}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    className={`lang-btn ${language === 'mr' ? 'active' : ''}`}
                    onClick={() => setLanguage('mr')}
                  >
                    मराठी
                  </button>
                </div>
              </div>

              {/* 5. How to Use */}
              <button
                type="button"
                className="sidebar-link-btn"
                onClick={() => {
                  setActiveModal('how-to');
                  setSidebarOpen(false);
                }}
              >
                <span className="link-icon">💡</span>
                <span>{t.howToUse}</span>
              </button>

              {/* 6. About Sahayak AI */}
              <button
                type="button"
                className="sidebar-link-btn"
                onClick={() => {
                  setActiveModal('about');
                  setSidebarOpen(false);
                }}
              >
                <span className="link-icon">ℹ️</span>
                <span>{t.aboutApp}</span>
              </button>
            </div>

            <div className="sidebar-bottom-note">
              <span>● {t.officialPortalBadge}</span>
              <p>Simple & verified information. No login required.</p>
            </div>
          </div>
        </aside>

        {/* Chat Main Screen */}
        <main className="chat-main">
          <div className="chat-scroll-area">
            {/* Center Welcome Screen */}
            {messages.length === 0 ? (
              <div className="welcome-container">
                <div className="welcome-inner">
                  <div className="welcome-namaste-icon">🙏</div>
                  <h1 className="welcome-heading">{t.greeting}</h1>
                  <p className="welcome-desc">{t.subtitle}</p>

                  <div className="example-prompts-wrapper">
                    <p className="example-prompts-title">{t.sampleQuestionsTitle}</p>
                    <div className="example-pills-list">
                      {t.sampleQuestions.map((qText, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="example-pill-btn"
                          onClick={() => handleSendMessage(qText)}
                        >
                          <span className="pill-dot">✦</span>
                          <span className="pill-text">{qText}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Message Thread */
              <div className="messages-stream">
                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  const isBubbleSpeaking = currentlySpeaking?.id === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className={`message-line ${isUser ? 'user-line' : 'bot-line'}`}
                    >
                      {!isUser && (
                        <div className="bot-avatar" title="Sahayak AI">
                          <SahayakLogo size={22} />
                        </div>
                      )}

                      <div className={`message-card ${isUser ? 'user-card' : 'bot-card'}`}>
                        {/* Audio speaker bar for assistant message */}
                        {!isUser && (
                          <div className="message-header-bar">
                            <span className="sender-name">{t.appName}</span>
                            <div className="audio-actions">
                              <button
                                type="button"
                                className={`speaker-btn ${isBubbleSpeaking ? 'speaking-active' : ''}`}
                                onClick={() => handleSpeakBubble(msg)}
                                title={isBubbleSpeaking ? t.stopListening : (msg.schemes?.length > 0 ? 'Listen to scheme names' : t.listen)}
                                aria-label={isBubbleSpeaking ? t.stopListening : t.listen}
                              >
                                <span>{isBubbleSpeaking ? '⏹️' : '🔊'}</span>
                                <span>{isBubbleSpeaking ? t.stopListening : t.listen}</span>
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Uploaded Form Photo Preview inside user message */}
                        {isUser && msg.imageAttachment && (
                          <div className="user-attached-image-container">
                            <img
                              src={msg.imageAttachment.previewUrl}
                              alt="Uploaded government form"
                              className="user-form-image"
                            />
                            <div className="image-caption">
                              <span>📄 {msg.imageAttachment.name}</span>
                            </div>
                          </div>
                        )}

                        {/* Text message content */}
                        <div className="message-text">
                          {msg.text.split('\n').map((line, i) => {
                            if (!line) return <br key={i} />;
                            const boldChunk = line.split(/(\*\*.*?\*\*)/g).map((chunk, ci) => {
                              if (chunk.startsWith('**') && chunk.endsWith('**')) {
                                return <strong key={ci}>{chunk.slice(2, -2)}</strong>;
                              }
                              return chunk;
                            });
                            return <p key={i}>{boldChunk}</p>;
                          })}
                        </div>

                        {/* Government Form Filling Guide Card */}
                        {msg.formGuidance && (
                          <div className="form-guidance-card">
                            <div className="form-guide-header">
                              <span className="guide-icon">📋</span>
                              <h3>{t.formGuidanceTitle}</h3>
                            </div>

                            <div className="form-guide-section">
                              <h4>{t.formPurposeTitle}</h4>
                              <p>{msg.formGuidance.purpose}</p>
                            </div>

                            <div className="form-guide-section">
                              <h4>{t.fieldInstructionsTitle}</h4>
                              <div className="fields-grid">
                                {msg.formGuidance.fields.map((fieldItem, fIdx) => (
                                  <div key={fIdx} className="field-card">
                                    <strong className="field-name">{fieldItem.section}</strong>
                                    <p className="field-instructions">{fieldItem.instructions}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="form-guide-section">
                              <h4>{t.attachDocsTitle}</h4>
                              <ul className="guide-list">
                                {msg.formGuidance.documentsToAttach.map((docItem, dIdx) => (
                                  <li key={dIdx}>{docItem}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="form-guide-section">
                              <h4>{t.whereToSubmitTitle}</h4>
                              <ul className="guide-list">
                                {msg.formGuidance.submissionPlaces.map((place, pIdx) => (
                                  <li key={pIdx}>{place}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="form-verification-notice">
                              <p>{msg.formGuidance.verificationNotice}</p>
                            </div>
                          </div>
                        )}

                        {/* Follow-up Question Quick Option Chips */}
                        {msg.quickOptions && msg.quickOptions.length > 0 && (
                          <div className="quick-chips-wrapper">
                            {msg.quickOptions.map((optText, optIdx) => (
                              <button
                                key={optIdx}
                                type="button"
                                className="quick-chip-btn"
                                onClick={() => handleSendMessage(optText)}
                              >
                                {optText}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Scheme Results Cards (With Details on Demand and Scheme-Level Speaker) */}
                        {msg.schemes && msg.schemes.length > 0 && (
                          <div className="schemes-stack">
                            {msg.schemes.map((scheme) => {
                              const schemeLang = msg.lang || language;
                              const schemeDetails = scheme[schemeLang] || scheme.en;
                              const isSaved = savedSchemeIds.includes(scheme.id);
                              const isExpanded = expandedSchemeIds.includes(scheme.id);
                              const isSchemeSpeaking = currentlySpeaking?.id === 'scheme-' + scheme.id;

                              return (
                                <div key={scheme.id} className={`scheme-box ${isExpanded ? 'expanded' : 'compact'}`}>
                                  <div className="scheme-box-header">
                                    <div className="scheme-title-area">
                                      <span className="gov-tag">🏛️ {t.officialPortalBadge}</span>
                                      <div className="scheme-heading-row">
                                        <h3 className="scheme-heading">{schemeDetails.name}</h3>

                                        {/* Individual Scheme Speaker Button */}
                                        <button
                                          type="button"
                                          className={`scheme-speaker-btn ${isSchemeSpeaking ? 'speaking-active' : ''}`}
                                          onClick={() => handleSpeakSchemeDetails(scheme, msg.lang)}
                                          title={isSchemeSpeaking ? t.stopAudio : t.listenToDetails}
                                          aria-label={isSchemeSpeaking ? t.stopAudio : t.listenToDetails}
                                        >
                                          <span>{isSchemeSpeaking ? '⏹️' : '🔊'}</span>
                                          <span className="scheme-speaker-label">
                                            {isSchemeSpeaking ? t.stopAudio : t.listenToDetails}
                                          </span>
                                        </button>
                                      </div>
                                    </div>

                                    <div className="scheme-header-actions">
                                      {/* Toggle Details on Demand Button */}
                                      <button
                                        type="button"
                                        className="details-toggle-btn"
                                        onClick={() => handleToggleExpandScheme(scheme.id)}
                                      >
                                        {isExpanded ? `▴ ${t.hideDetails}` : `▾ ${t.viewDetails}`}
                                      </button>

                                      {/* Bookmark scheme button */}
                                      <button
                                        type="button"
                                        className={`scheme-bookmark-btn ${isSaved ? 'bookmarked' : ''}`}
                                        onClick={() => handleToggleSaveScheme(scheme.id)}
                                        title={isSaved ? t.saved : t.saveScheme}
                                      >
                                        <span>{isSaved ? '★' : '☆'}</span>
                                      </button>
                                    </div>
                                  </div>

                                  {/* Compact quick explanation always visible */}
                                  <p className="scheme-quick-summary">{schemeDetails.provides}</p>

                                  {/* Details on Demand: Expanded View */}
                                  {isExpanded && (
                                    <div className="scheme-box-body">
                                      {/* Who can apply */}
                                      <div className="scheme-row">
                                        <strong>👥 {t.whoCanApply}:</strong>
                                        <p>{schemeDetails.target}</p>
                                      </div>

                                      {/* Eligibility */}
                                      <div className="scheme-row">
                                        <strong>✔️ {t.eligibility}:</strong>
                                        <ul className="bullet-list">
                                          {schemeDetails.eligibility.map((cond, cIdx) => (
                                            <li key={cIdx}>{cond}</li>
                                          ))}
                                        </ul>
                                      </div>

                                      {/* Required documents */}
                                      <div className="scheme-row">
                                        <strong>📄 {t.requiredDocs}:</strong>
                                        <ul className="bullet-list">
                                          {schemeDetails.documents.map((doc, dIdx) => (
                                            <li key={dIdx}>{doc}</li>
                                          ))}
                                        </ul>
                                      </div>

                                      {/* Benefits */}
                                      <div className="benefits-highlight">
                                        <span className="benefits-badge-icon">🎁</span>
                                        <div>
                                          <strong>{t.benefits}:</strong> {schemeDetails.benefits}
                                        </div>
                                      </div>

                                      {/* Application Procedure */}
                                      {Array.isArray(schemeDetails.applicationProcedure) && schemeDetails.applicationProcedure.length > 0 && (
                                        <div className="scheme-row">
                                          <strong>📝 {t.applicationProcedure}:</strong>
                                          <ol className="bullet-list">
                                            {schemeDetails.applicationProcedure.map((step, sIdx) => (
                                              <li key={sIdx}>{step}</li>
                                            ))}
                                          </ol>
                                        </div>
                                      )}

                                      {/* Verified Official Link */}
                                      <div className="scheme-link-bar">
                                        <a
                                          href={scheme.officialUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="verified-gov-btn"
                                        >
                                          <span>🌐 {t.openOfficialSite}</span>
                                          <span className="domain-text">({scheme.portalName})</span>
                                          <span>↗</span>
                                        </a>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="message-timestamp">{msg.timestamp}</div>
                      </div>
                    </div>
                  );
                })}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Chat Input Dock */}
          <div className="input-dock">
            {speechError && (
              <div className="speech-alert-bar" role="alert">
                <span>⚠️ {speechError}</span>
              </div>
            )}

            {/* Clear Listening Feedback with Cancel Button */}
            {isListening && (
              <div className="listening-bar">
                <span className="pulsing-record-dot"></span>
                <span>{t.listeningText} ({language === 'hi' ? 'हिन्दी' : language === 'mr' ? 'मराठी' : 'English'})</span>
                <button
                  type="button"
                  className="cancel-record-btn"
                  onClick={handleCancelListening}
                  title={t.micCancelTooltip}
                >
                  ✕
                </button>
              </div>
            )}

            {/* Active Speech Playback Indicator & Global Stop Button */}
            {currentlySpeaking && (
              <div className="active-audio-bar">
                <span className="sound-wave-icon">🔊</span>
                <span className="active-audio-label">
                  {t.audioPlaying} <strong>{currentlySpeaking.label}</strong>
                </span>
                <button
                  type="button"
                  className="global-stop-btn"
                  onClick={handleStopAudio}
                  title={t.stopAudio}
                >
                  <span>⏹️</span>
                  <span>{t.stopAudio}</span>
                </button>
              </div>
            )}

            {/* Attached Image Thumbnail Preview in Dock */}
            {attachedImage && (
              <div className="attachment-chip">
                <img src={attachedImage.previewUrl} alt="Attached form preview" className="thumb-preview" />
                <span className="attachment-filename">{attachedImage.name}</span>
                <button
                  type="button"
                  className="remove-thumb-btn"
                  onClick={handleRemoveAttachment}
                  title={t.removeAttachmentTooltip}
                  aria-label={t.removeAttachmentTooltip}
                >
                  ✕
                </button>
              </div>
            )}

            <form
              className="dock-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              {/* Hidden file input for government form upload */}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/*"
                onChange={handleFileSelect}
              />

              <div className="dock-pill">
                {/* Paperclip / Attachment Button */}
                <button
                  type="button"
                  className="dock-icon-btn attachment-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title={t.attachTooltip}
                  aria-label={t.attachTooltip}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                  </svg>
                </button>

                {/* Text input */}
                <input
                  type="text"
                  className="dock-text-input"
                  placeholder={t.inputPlaceholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  aria-label="Type your question or form query"
                />

                {/* Microphone Button (User speaks to assistant) */}
                <button
                  type="button"
                  className={`dock-icon-btn mic-btn ${isListening ? 'listening-active' : ''}`}
                  onClick={handleToggleVoice}
                  title={isListening ? t.stopListening : t.micTooltip}
                  aria-label={isListening ? t.stopListening : t.micTooltip}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="22"></line>
                    <line x1="8" y1="22" x2="16" y2="22"></line>
                  </svg>
                </button>

                {/* Send Button */}
                <button
                  type="submit"
                  className="dock-send-btn"
                  disabled={!inputValue.trim() && !attachedImage}
                  title={t.sendTooltip}
                  aria-label={t.sendTooltip}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </div>
            </form>

            <div className="dock-disclaimer">
              <span>🛡️ {t.officialDisclaimer}</span>
            </div>
          </div>
        </main>
      </div>

      {/* Modal: Saved Schemes */}
      {activeModal === 'saved' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>⭐ {t.savedSchemes}</h2>
              <button
                type="button"
                className="modal-x-btn"
                onClick={() => setActiveModal(null)}
                aria-label={t.modalClose}
              >
                ✕
              </button>
            </div>
            <div className="modal-content">
              {savedSchemesList.length === 0 ? (
                <div className="empty-modal-state">
                  <span className="empty-symbol">⭐</span>
                  <p>{t.noSavedSchemes}</p>
                </div>
              ) : (
                <div className="saved-items-container">
                  {savedSchemesList.map((scheme) => {
                    const details = scheme[language] || scheme.en;
                    return (
                      <div key={scheme.id} className="saved-scheme-row">
                        <div className="saved-scheme-top">
                          <h4>{details.name}</h4>
                          <button
                            type="button"
                            className="remove-bookmark-btn"
                            onClick={() => handleToggleSaveScheme(scheme.id)}
                            title="Remove bookmark"
                          >
                            ✕
                          </button>
                        </div>
                        <p className="saved-scheme-summary">{details.provides}</p>
                        <a
                          href={scheme.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="verified-gov-btn"
                        >
                          🌐 {t.openOfficialSite} ({scheme.portalName}) ↗
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: How to Use */}
      {activeModal === 'how-to' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>💡 {t.howToUse}</h2>
              <button
                type="button"
                className="modal-x-btn"
                onClick={() => setActiveModal(null)}
                aria-label={t.modalClose}
              >
                ✕
              </button>
            </div>
            <div className="modal-content">
              <div className="steps-flow">
                <div className="step-item">
                  <div className="step-circle">1</div>
                  <div className="step-text-group">
                    <h3>{t.steps.step1Title}</h3>
                    <p>{t.steps.step1Desc}</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-circle">2</div>
                  <div className="step-text-group">
                    <h3>{t.steps.step2Title}</h3>
                    <p>{t.steps.step2Desc}</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-circle">3</div>
                  <div className="step-text-group">
                    <h3>{t.steps.step3Title}</h3>
                    <p>{t.steps.step3Desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: About Sahayak AI */}
      {activeModal === 'about' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>ℹ️ {t.about.title}</h2>
              <button
                type="button"
                className="modal-x-btn"
                onClick={() => setActiveModal(null)}
                aria-label={t.modalClose}
              >
                ✕
              </button>
            </div>
            <div className="modal-content">
              <p className="about-desc">{t.about.mission}</p>

              <div className="about-trust-card">
                <h4>🛡️ {t.about.trustTitle}</h4>
                <p>{t.about.trustDesc}</p>
              </div>

              <div className="official-portals-section">
                <h4>{t.about.officialResources}</h4>
                <div className="portals-tags">
                  <a href="https://www.myscheme.gov.in" target="_blank" rel="noopener noreferrer" className="portal-tag">
                    🏛️ myScheme.gov.in
                  </a>
                  <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="portal-tag">
                    🎓 scholarships.gov.in
                  </a>
                  <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="portal-tag">
                    🌾 pmkisan.gov.in
                  </a>
                  <a href="https://beneficiary.nha.gov.in" target="_blank" rel="noopener noreferrer" className="portal-tag">
                    🏥 Ayushman Bharat (NHA)
                  </a>
                  <a href="https://nsap.nic.in" target="_blank" rel="noopener noreferrer" className="portal-tag">
                    👴 NSAP Old Age Pension
                  </a>
                </div>
              </div>

              <p className="about-disclaimer-text">{t.about.disclaimer}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
