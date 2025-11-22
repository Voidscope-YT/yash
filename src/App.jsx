import { useState, useEffect } from 'react';
import './App.css';

// Supported languages for the free API (subset)
const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'hi', name: 'Hindi' },
];

function App() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLang}|${targetLang}`
      );
      const data = await response.json();
      
      if (data.responseStatus === 200) {
        setTranslatedText(data.responseData.translatedText);
      } else {
        console.error('Translation error:', data);
        setTranslatedText('Error: Could not translate. Try again later.');
      }
    } catch (error) {
      console.error('Network error:', error);
      setTranslatedText('Error: Network issue.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    // Optional: Show a toast
  };

  const handleSpeak = (text, lang) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>LinguaFlow</h1>
        <p>Seamless Neural Translation</p>
      </header>

      <main className="translator-card glass-panel">
        {/* Controls */}
        <div className="controls">
          <div className="lang-select-group">
            <select 
              value={sourceLang} 
              onChange={(e) => setSourceLang(e.target.value)}
              className="lang-select"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>

          <button className="swap-btn" onClick={() => {
            setSourceLang(targetLang);
            setTargetLang(sourceLang);
            setInputText(translatedText);
            setTranslatedText(inputText);
          }}>
            ⇄
          </button>

          <div className="lang-select-group">
            <select 
              value={targetLang} 
              onChange={(e) => setTargetLang(e.target.value)}
              className="lang-select"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Input/Output Area */}
        <div className="translation-area">
          <div className="input-box">
            <textarea
              placeholder="Enter text to translate..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={500}
            />
            <div className="box-actions">
              <span className="char-count">{inputText.length}/500</span>
              <div className="action-buttons">
                 {inputText && (
                    <button onClick={() => handleSpeak(inputText, sourceLang)} title="Listen">
                      🔊
                    </button>
                 )}
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <div className="output-box">
             {isLoading ? (
               <div className="loading-placeholder">Translating...</div>
             ) : (
               <div className="translated-content">
                 {translatedText || <span className="placeholder-text">Translation will appear here</span>}
               </div>
             )}
             
             <div className="box-actions">
               <div className="action-buttons">
                 {translatedText && (
                   <>
                     <button onClick={() => handleSpeak(translatedText, targetLang)} title="Listen">
                       🔊
                     </button>
                     <button onClick={() => handleCopy(translatedText)} title="Copy">
                       📋
                     </button>
                   </>
                 )}
               </div>
             </div>
          </div>
        </div>

        <div className="main-action">
          <button 
            className="translate-btn" 
            onClick={handleTranslate}
            disabled={isLoading || !inputText.trim()}
          >
            {isLoading ? 'Translating...' : 'Translate'}
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
