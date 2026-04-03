import React from "react";

interface SkeletionProps extends React.HTMLAttributes<HTMLDivElement>{
    className?: string;
}

const Skeleton: React.FC<SkeletionProps> = ({className = "", ...props}) => {
    return(
        <div
        className={`animate-pulse bg-color/10 rounded ${className}`}{...props}></div>
    );
};

// skeleton text 
export const SkeletonText: React.FC<{width?: string; className?: string}> =({
    width= "w-full",
    className="",
}) =>{
    return <Skeleton className={`h-4 ${width} rounded ${className}`}/>
}

//  skeleton circle 
export const SkeletonCircle: React.FC<{size?: string; className?: string}> =({
    size= "w-10 h-10",
    className= "",
}) => {
    return <Skeleton className={`${size} rounded-full ${className}`}/>
};

// skeleton box
export const SkeletonBox: React.FC<{
    width?: string,
    height?: string,
    className?: string;
}> = ({ width= "w-full", height="h-20", className=""}) => {
    return <Skeleton className={`${width} ${height} rounded-lg ${className}`}/>;
};

export default Skeleton