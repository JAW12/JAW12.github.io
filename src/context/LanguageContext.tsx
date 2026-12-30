"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { translations, Language, TranslationContent } from "@/data/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "jem_portfolio_lang";
const CHANGE_EVENT = "jem-portfolio-lang-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "id" || saved === "zh" ? saved : "en";
}

function getServerSnapshot(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // localStorage is an external store: read it via useSyncExternalStore
  // instead of syncing it into state from an effect. The server snapshot
  // keeps static prerendering in English, matching previous behavior.
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const handleSetLanguage = (lang: Language) => {
    localStorage.setItem(STORAGE_KEY, lang);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  const toggleLanguage = () => {
    const order: Language[] = ["en", "id", "zh"];
    const currentIndex = order.indexOf(language);
    const next = order[(currentIndex + 1) % order.length];
    handleSetLanguage(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
