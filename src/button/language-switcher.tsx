"use client"

import { useLanguage } from "../i18n";
import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";


const LanguageSwitcher = () => {
    const { language, setLanguage} = useLanguage();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true)
    }, [])

    const toggleLanguage = () => {
        setLanguage(language === "id" ? "en" : "id");
    };

    const flagIcon = language === "id" 
        ? "circle-flags:id"
        : "circle-flags:gb";

    return(
        <button 
            onClick={toggleLanguage}
            className="group relative flex items-center gap-2 px-2 py-2 rounded-lg border border-[var(--border)] hover:border-white transition-all duraion-300 cursor-pointer">
            <Icon 
                icon={flagIcon}
                className="w-5 h-5"
            />
            <span className="font-ibm text-xs font-semibold uppercase">
                {mounted ? language : "id"}
            </span>
                <Icon 
                    icon="mdi:swap-horizontal"
                    className="w-4 h-4 "
                />
            </button>
    )
};

export default LanguageSwitcher