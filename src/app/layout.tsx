import type { Metadata } from "next"; 
import { LanguageProvider } from "../i18n";
import { IBM_Plex_Sans_Hebrew} from "next/font/google";
import SmoothScroll from "../components/lib/smooth.scroll";
import "./globals.css";
import LanguageSwitcher from "../button/language-switcher";
import DownloadCvButton from "../button/download-cv-button";

const sansBrew = IBM_Plex_Sans_Hebrew({
  variable: "--font-ibm-plex-sans-hebrew",
  weight:["100", "200", "300", "400", "500", "600","700"],
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Muhammad Al Fakhreza Dwi Putra - Portofolio",
  description: "Portofolio website of Muhammad Al Fakhreza Dwi Putra",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sansBrew.variable} antialiased`}
      >
        <LanguageProvider>
              <SmoothScroll/>
                      <header className="w-full px-5 lg:px-10 py-7 flex justify-end">
                        <div className="flex items-center gap-3 md:gap-6">
                          <nav className="hidden lg:flex gap-[30px] text-sm cursor-pointer">
                            <a href="#about" className="hover:text-[var(--gray)]">About</a>
                            <a href="#experience" className="hover:text-[var(--gray)]">Experience</a>
                            <a href="#project" className="hover:text-[var(--gray)]">Project</a>
                            <a href="#blog" className="hover:text-[var(--gray)]">Blog</a>
                            <a href="#contact" className="hover:text-[var(--gray)]">Contact</a>
                          </nav>
                          <LanguageSwitcher/>
                          <DownloadCvButton/>
                        </div>
                      </header>
            {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
