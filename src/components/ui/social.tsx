import { Icon } from "@iconify/react";
import React from "react";

interface SosialProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>{
    icon: string,
    link: string,
}

const Social: React.FC<SosialProps> = ({icon, link,...props}) => {
    const className ="cursor-pointer text-white hover:text-[var(--gray)] transition-all duration-300 motion-reduce:transition-none antialiased " +
        (props.className ? `${props.className}` : "");

    return(
        <a 
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
            {...props}
            >
            <Icon icon={icon} className="w-8 h-8"/>
        </a>
    );
}


export default Social