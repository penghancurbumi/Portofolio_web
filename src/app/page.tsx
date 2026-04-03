"use client"
import Social from "../components/ui/social";
import { useLanguage } from "../i18n";
import AboutSection from "../components/section/about";
import SkillSection from "../components/section/skill";
import ExperienceSection from "../components/section/experience";
import ProjectSection from "../components/section/project";
import BlogSection from "../components/section/blog";
import ContactSection from "../components/section/contact";

export default function Home() {
  const {t} = useLanguage();
  return (
    <div className="inset-0 z-30 transition duration-300 overflow-hidden">
        <div className="mx-auto min-h-screen max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16 py-12 md:py-16 z-10">
          <div className="lg:flex lg:flex-col lg:gap-4">
            <header className="lg:top-0 lg:flex lg:max-h-screen lg:w-[55%] lg:flex-col lg:justify-between lg:py-10 xl:py-20 ">
              <div>
                <div className="flex items-center gap-10 mb-4">
                  <span className="font-plex text-color">
                    {t("greeting")}
                  </span>
                </div>
                <h1 className="font-title text-4xl font-bold leading-tight text-color sm:text-5xl mt-4">
                  Muhammad<br/>
                  Al Fakhreza Dwi Putra.
                </h1>
                <p className="mt-4 max-w-screen mb-6">
                  <span className="text-color font-semibold text-lg">
                    {t("title")}
                  </span>{" "}
                  <br />
                  <span className="text-sm text-color font-light">
                    {t("subtitle")}
                  </span>
                </p>
                <div className="flex-row gap-5 flex">
                    <Social
                      link="https://www.linkedin.com/in/muhammad-al-fakhreza-dwi-putra-b16962301/"
                      icon="mdi:linkedin"
                    />
                    <Social
                      link="https://www.instagram.com/alfakhrza"
                      icon="mdi:instagram"
                    />
                    <Social 
                      link="https://www.tiktok.com/@alfakhrza"
                      icon="ri:tiktok-fill"
                    />
                    <Social
                      link="https://github.com/penghancurbumi"
                      icon="ri:github-fill"
                    />
                </div>
              </div>
            </header>
            <main className="pt-25 lg:py-25">
              <AboutSection/>
              <SkillSection/>
              <ExperienceSection/>
              <ProjectSection/>
              <BlogSection/>
              <ContactSection/>
            </main>
          </div>
        </div>
    </div>
  );
}
