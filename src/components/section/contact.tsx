"use client"

import React from "react";
import { useLanguage } from "@/src/i18n";
import useScrollAnimation from "../lib/use-animation-scroll";
import { Icon } from "@iconify/react";
import Sosial from "@/src/components/ui/social"

const ContactSection: React.FC = () => {
    const { ref, isVisible} = useScrollAnimation<HTMLDivElement>()
    const  { t } = useLanguage();


    return(
        <section
            ref={ref}
            id="contact"
            className={`mt-20 scroll-mt-20 transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"}`}
        >
            <div className="grid md:grid-cols-2 gap-10 mx-auto max-w-6xl items-stretch ">
                <div>
                    <h2 className="font-light text-5xl mb-10">
                        <span>{t("contact.heading")}</span>
                    </h2>

                    <div className="flex items-center gap-2 mb-4">
                    <Icon
                        icon="mdi:email-outline"
                        className="text-white w-6 h-6"
                    />                    
                    <span className="text-base">{t("contact.email")}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                    <Icon
                        icon="mdi:phone"
                        className="text-white w-6 h-6"
                    />
                    <span className="text-base">{t("contact.phone")}</span>
                    </div> 
                    <div className="flex mt-10 gap-5">
                        <Sosial
                            link="https://www.linkedin.com/in/muhammad-al-fakhreza-dwi-putra-b16962301/"
                            icon="mdi:linkedin"
                        />
                        <Sosial 
                            link="https://www.instagram.com/alfakhrza"
                            icon="mdi:instagram"
                        />
                        <Sosial 
                            link="https://www.tiktok.com/@alfakhrza"
                            icon="ri:tiktok-fill"
                        />
                        <Sosial 
                            link="https://github.com/penghancurbumi"
                            icon="ri:github-fill"
                        />
                    </div>
                </div>
                <div className="w-full">
                <form className="grid md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <span className="text-sm">Your Name</span>
                        <input 
                            type="text"
                            placeholder="Your Full Name"
                            className="w-full px-4 py-2 border border-white rounded-md bg-transparent transition text-sm"
                            />
                    </div>
                    <div className="flex flex-col gap-2">  
                        <span className="text-sm">Your Email</span>
                        <input 
                            type="Email"
                            placeholder="Your Email"
                            className="w-full px-4 py-2 border border-white rounded-md bg-transparent transition text-sm" 
                        />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <span className="text-sm">Message</span>
                        <textarea 
                            rows={10}
                            placeholder="Writting Something..."
                            className="w-full px-5 py-5 border border-white rounded-md bg-transparent transition text-sm resize-none"
                        ></textarea>
                    </div>
                    <div className="md:col-span-2">
                        <button className=" w-full px-4 py-2 rounded-md text-black bg-white font-light text-sm ">
                        {t("contact.sendEmail")}</button>
                    </div>
                </form>
            </div>
        </div>
        </section>
    )
};

export default ContactSection