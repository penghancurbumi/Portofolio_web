import { Icon } from "@iconify/react";
import React from "react";

interface SkillProps extends React.HTMLAttributes<HTMLDivElement> {
    icon: string;
    name: string;
}

const Skill: React.FC<SkillProps> = ({icon, name, className, ...props}) => {
    return(
        <div 
            className={`
            inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md
            bg-transparent border border-[var(--border)] hover:border-[var(--color)]
            hover:bg-[var(--gray)]/20 hover:scale-105 hover:shadow-md
            transition-all duration-300 ease-in-out
            cursor-pointer select-none whitespace-nowrap
            ${className || ""}`} {...props}
            >
            <Icon icon={icon} className="w-4 h-4"/>
            <span className="font-ibm text-xs md:text-sm font-medium text-[var(--color)]">
                {name}
            </span>
        </div>
    )
}

export default Skill;