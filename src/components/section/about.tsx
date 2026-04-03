import { useLanguage } from "@/src/i18n";
import React from "react";
import useScrollAnimation from "../lib/use-animation-scroll";

const AboutSection: React.FC = () => {
    const { ref, isVisible} = useScrollAnimation<HTMLElement>();
    const {t} = useLanguage();

    return(
        <section
            ref={ref} 
            id="about"
            className={`mb-15 scroll-mt-15 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"}`}>
            <div className="group flex items-center mb-3 w-full bg-transparent py-5">
                <h2 className="font-ibm text-3xl font-bold">
                    <span className="text-[var(--text-color)]">{t("about.title")}</span>
                </h2>
            </div>
            <p className="mt-2 text-[15px] mb-6">{t("about.paragraph1")}</p>
            <p className="mt-2 text-[15px] mb-6">{t("about.paragraph2")}</p>
        </section>
    )
}

export default AboutSection