"use client";
import React from "react";
import Skill from "../cards/skill-badge";
import useScrollAnimation from "../lib/use-animation-scroll";
import { useLanguage } from "@/src/i18n";

const SkillSection: React.FC = () => {
    const { ref, isVisible} =  useScrollAnimation<HTMLDivElement>()
    const { t } = useLanguage();

    return(
        <section
            ref={ref}
            id="skill"
            className={`mb-15 scroll-mt-15 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"}`}>
            <div className="group flex items-center mb-3 w-full bg-transparent py-5">
                <h2 className="font-ibm text-3xl font-bold">
                    <span className="text-[var(--text-color)]">{t("skill.title")}</span>
                </h2>
            </div>
            <div className="flex flex-wrap gap-3 lg:gap-4">
                <Skill icon="devicon:react" name="React"/>
                <Skill icon="devicon:javascript" name="Javascript"/>
                <Skill icon="devicon:tailwindcss" name="Tailwindcss"/>
                <Skill icon="devicon:python" name="Python"/>
                <Skill icon="devicon:typescript" name="TypeScript"/>
                <Skill icon="material-icon-theme:php" name="PHP"/>
                <Skill icon="devicon:nextjs" name="Next.js"/>
                <Skill icon="devicon:react" name="React Native"/>
                <Skill icon="devicon:figma" name="Figma"/>
                <Skill icon="simple-icons:claude" name="Claude Ai"/>
                <Skill icon="simple-icons:openai" name="ChatGPT"/>
                <Skill icon="material-icon-theme:gemini-ai" name="Google Gemini"/>
                <Skill icon="skill-icons:wordpress" name="WordPress"/>
        </div>
        </section>
    )
}

export default SkillSection