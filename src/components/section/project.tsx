"use client";

import ProjectCard from "../cards/project-card";
import allData from "@/src/data/project.json";
import { useLanguage } from "@/src/i18n";
import useScrollAnimation from "../lib/use-animation-scroll";
import React from "react";

const ProjectSection: React.FC = () => {
    const { ref, isVisible} = useScrollAnimation<HTMLElement>();
    const { t, language } = useLanguage();

    const data = allData[language as keyof typeof allData];

    return(
        <section
            ref={ref}
            id="project"
            className={`mb-15 scroll-mt-15 lg:scroll-mt-24 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"}`}
        >
        <div className="group flex items-center mb-3 w-full bg-transparent py-5">
            <h2 className="font-ibm text-3xl font-bold">
                <span className="text-[var(--text-color)]">{t("project.title")}</span>
            </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {data.map((project, index) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                />
            ))}
        </div>
        </section>
    )
}

export default ProjectSection