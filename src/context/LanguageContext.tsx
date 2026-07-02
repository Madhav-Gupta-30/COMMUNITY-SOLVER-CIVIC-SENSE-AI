import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, getTranslation } from '../utils/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = localStorage.getItem('ch_language') as Language;
    if (stored === 'en' || stored === 'hi' || stored === 'mr') {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ch_language', lang);
  };

  const t = (key: string): string => {
    return getTranslation(key, language);
  };

  // Automated Real-Time DOM Translation for All App Pages & Components
  useEffect(() => {
    if (language === 'en') {
      const wasTranslated = localStorage.getItem('ch_was_translated');
      if (wasTranslated === 'true') {
        localStorage.removeItem('ch_was_translated');
        window.location.reload();
      }
      return;
    }

    localStorage.setItem('ch_was_translated', 'true');

    // Helper function to translate a single node
    const translateNode = (node: Node) => {
      // If text node, translate its contents
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue || '';
        const trimmed = text.trim();
        if (trimmed && trimmed.length > 1) {
          const translated = getTranslation(trimmed, language);
          if (translated && translated !== trimmed) {
            node.nodeValue = text.replace(trimmed, translated);
          }
        }
      } else {
        const el = node as Element;
        if (!el || !el.tagName) return;

        // Skip script, style tags, and certain interactive fields we want to preserve
        if (
          el.tagName === 'SCRIPT' || 
          el.tagName === 'STYLE' || 
          el.tagName === 'TEXTAREA' || 
          el.classList.contains('no-translate')
        ) {
          return;
        }

        // Translate inputs and placeholder values
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          const placeholder = el.getAttribute('placeholder');
          if (placeholder) {
            const translated = getTranslation(placeholder, language);
            if (translated && translated !== placeholder) {
              el.setAttribute('placeholder', translated);
            }
          }
          return;
        }

        // Recursively translate child nodes
        for (let i = 0; i < node.childNodes.length; i++) {
          translateNode(node.childNodes[i]);
        }
      }
    };

    // Run initial translation on the entire document body
    setTimeout(() => {
      translateNode(document.body);
    }, 50);

    // Setup MutationObserver to translate any dynamic updates/renders in the view
    const observer = new MutationObserver((mutations) => {
      // Disconnect observer temporarily to prevent feedback loops
      observer.disconnect();

      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            translateNode(node);
          });
        } else if (mutation.type === 'characterData') {
          translateNode(mutation.target);
        }
      });

      // Reconnect observer
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => {
      observer.disconnect();
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

