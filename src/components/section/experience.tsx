import React, { useState } from "react";
import { useLanguage } from "@/src/i18n";
import useScrollAnimation from "../lib/use-animation-scroll";
import ExperienceCard from "../cards/experience-card";
import allData from "@/src/data/experience.json"
import { Icon } from "@iconify/react";

const ExperienceSection: React.FC = () => {
    const { ref, isVisible} = useScrollAnimation<HTMLElement>();
    const { t,language } = useLanguage();
    const data = allData[language as keyof typeof allData];
    const [showAll, setShowAll] = useState(false);
    const visibleData = showAll ? data : data.slice(0,4);

    return(
        <section
            ref={ref}
            id="experience"
            className={`mb-15 scroll-mt-15 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"}`}>
            <div className="group flex items-center mb-3 w-full bg-transparent py-5">
                <h2 className="font-ibm text-3xl font-bold">
                    <span className="text-[var(--text-color)]">{t("experience.title")}</span>
                </h2>
            </div>
            <div className="flex flex-col gap-4">
                {visibleData.map((item,index)=> (
                    <ExperienceCard
                        key={index}
                        title={item.title}
                        company={item.company}
                        periode={item.periode}
                        description={item.descripstion}
                    />
                ))}
            </div>
            {data.length > 4 && (
                <div 
                    onClick={() => setShowAll(!showAll)}
                    className="mt-6 inline-flex items-center gap-2 text-sm transition cursor-pointer">

                    {showAll 
                        ? t("experience.showLess")
                        : t("experience.viewMore")
                    }     
                    <Icon 
                        icon="material-symbols:arrow-forward"
                        className="w-5 h-5 transition-all duration-300 "
                    />
                </div>
            )}
        </section>
    )
}

export default ExperienceSection