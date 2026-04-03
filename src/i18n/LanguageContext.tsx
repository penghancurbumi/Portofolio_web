"use client"

import React,{
    createContext,
    useCallback,
    useContext,
    useState,
    useSyncExternalStore
} from "react"

import en from "./langueges/en.json"
import id from "./langueges/id.json"

type Language = "en" | "id"

type Translations = typeof en;


interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    isHydrated: boolean;
}

const translations: Record<Language, Translations> = {en,id};

const DEFAULT_LANGUAGE: Language = "id";

const getInitialLanguage = (): Language => {
    if(typeof window !== "undefined"){
        const stored = localStorage.getItem("language") as Language | null;
        if(stored && (stored === "en" || stored === "id")){
            return stored;
        }
    }
    return DEFAULT_LANGUAGE
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{children: React.ReactNode}> =({children,
}) => {
    const [language, setLanguageState] = useState<Language>(getInitialLanguage);

    const isHydrated = useSyncExternalStore(
        () => () => {},
        () =>  true,
        () => false
    );

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        if(typeof window !== "undefined"){
            localStorage.setItem("language",lang)
        }
    },[])

    const t = useCallback(
        (key: string): string => {
            const keys = key.split(".");
            let value: unknown = translations[language];

            for(const k of keys) {
                if(value && typeof value === "object" && k in value){
                    value = (value as Record<string, unknown>)[k];
                }else{
                    return key;
                }
            }

            return typeof value === "string" ? value: key
        },
        [language]
    );

    return(
        <LanguageContext.Provider value={{language, setLanguage, t, isHydrated}}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if(!context){
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}