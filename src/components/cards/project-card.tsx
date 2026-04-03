"use client";

import { Icon } from "@iconify/react";
import React from "react";
import Skill from "./skill-badge";

interface ProjectProps {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    projectUrl?: string;
    githubUrl?: string;
    technologies: string[];
    displayedTechnologies: string[];
}

const ProjectCard: React.FC<{ project: ProjectProps }> = ({ project }) => {
    return (
        <div
            className="group relative block rounded-lg border border-[var(--border)]
                       hover:border-white w-full h-72 sm:h-80 lg:h-96
                       bg-cover bg-center bg-no-repeat overflow-hidden
                       transition-transform duration-300 ease-in-out cursor-pointer"
                        style={{ backgroundImage: `url(${project.imageUrl})` }}
        >
            <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:backdrop-blur-xs pointer-events-none" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white z-10 mb-2">                
                {project.githubUrl && (
                    <a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-3 right-3 p-2 rounded transition-all duration-300 
                            border border-[var(--border)] hover:border-white hover:scale-105">
                        <Icon
                            icon="mdi-github"
                            className="w-5 h-5"
                        />
                    </a>
                )}
                
                <div className="mb-1">
                    {project.projectUrl ? (
                        <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-lg font-semibold transition-colors duration-300"
                        >
                            {project.title}
                        </a>
                    ) : (
                        <h3 className="text-lg font-semibold">{project.title}</h3>
                    )}
                </div>

                <p className="text-sm leading-relaxed mb-2 line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                        <Skill
                            key={index}
                            icon={tech}
                            name={project.displayedTechnologies[index]}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
