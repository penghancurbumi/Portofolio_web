import React from "react";
import useScrollAnimation from "../lib/use-animation-scroll";
import { useLanguage } from "@/src/i18n";
import allData from "@/src/data/blog.json";
import BlogCard from "../cards/blog-card";

const BlogSection: React.FC = () => {
    const {ref, isVisible} = useScrollAnimation<HTMLElement>();
    const {t, language} = useLanguage();
    const data = allData[language as keyof typeof allData];

    return(
        <section
            ref={ref}
            id="blog"
            className={`mb-15 scroll-mt-15 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" 
                          : "opacity-0 translate-y-10"}
            `}>
            <div className="group flex items-center mb-3 w-full bg-transparent py-5">
                <h2 className="font-ibm text-3xl font-bold">
                    <span className="text-[var(--text-color)]">{t("blog.title")}</span>
                </h2>
            </div>
            <div className="grid grid-cols lg:grid-cols-3 gap-5">
                {data.map((blog,index) => (
                    <BlogCard 
                        key={blog.id}
                        blog={blog}
                    />
                ))}
            </div>
        </section>
    )
}

export default BlogSection