import React, { createContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const LangContext = createContext();

export const LangProvider = ({ children }) => {
    const { i18n } = useTranslation();
    const [language, setLanguage] = useState(localStorage.getItem('lang') || 'en');

    useEffect(() => {
        i18n.changeLanguage(language);
        localStorage.setItem('lang', language);
    }, [language, i18n]);

    const changeLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <LangContext.Provider value={{ language, changeLanguage }}>
            {children}
        </LangContext.Provider>
    );
};
