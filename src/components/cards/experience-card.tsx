import React from "react";

interface ExperienceProps {
    title:string;
    company:string;
    periode:string;
    description:string[];
    className?:string;
}

const ExperienceCard: React.FC<ExperienceProps> =({
    title,
    company,
    periode,
    description,
    className,
}) => {
    return(
        <div
            className={`
                group block p-6  mb-3 rounded-lg
                bg-transparent border-[var(--border)] hover:bg-[var(--hover)]
                border hover:border-white
                transition-all duration-300 ease-in-out 
                cursor-pointer
                ${className || ""}`}
        >    
        <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
                <h3 className="font-semibold text-white text-base">
                    {title}
                </h3>
                <span className="text-sm font-semibold">
                     {periode}
                </span>
                </div>
            </div>
            <p className="text-xs mb-3 tracking-wide font-extelight">
                {company}
            </p>

            <ul className="space-y-2">
                {description.map((item, index) => (
                    <li 
                        key={index}
                        className="flex gap-2 text-sm leading-relaxed"
                    >
                        <span className="text-gray shrink-0 antialiased">
                            ◈
                        </span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    )

}

export default ExperienceCard