"use client"

import React from "react";
import Image from "next/image";

interface BlogProps{
    id:number;
    title:string;
    description:string;
    imageUrl:string;
}

const BlogCard: React.FC<{blog: BlogProps}> = ({blog}) => {
    return (
        <div 
            className="group p-3 border border-[var(--border)] hover:border-white
                       w-full transition-all overflow-hidden 
                      duration-300 ease-in-out cursor-pointer rounded-xl hover:scale-102"
            >
            <div className="relative w-full h-45 mb-3 overflow-hidden rounded-lg">
                <Image 
                    src={blog.imageUrl}
                    alt={blog.title}
                    fill
                    className="object-cover"
                    />
            </div>
            <div className="flex items-center justify-between gap-4">
                <h3 className="font-light text-white text-sm mb-3 ">
                    {blog.title}
                </h3>
            </div>
            <p className="text-xs leading-relaxed mb-2 line-clamp-2 text-[var(--gray)]">
                {blog.description}
            </p>
        </div>
    )
}

export default BlogCard