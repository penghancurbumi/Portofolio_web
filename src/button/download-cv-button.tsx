"use client"

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { useLanguage } from "../i18n";

interface DownloadCvProps {
    fileName?:string;
    text?:string;
}

const DownloadCvButton: React.FC<DownloadCvProps> = ({
    fileName = "Muhamad_Al_Fakhreza_Dwi_Putra.pdf",
    text,
}) => {
    const { t }   = useLanguage();
    const [ isDownloading, setIsDownloading] = useState(false);

    const buttonText = text || t("Resume");

    const handleDownload = () => {
        setIsDownloading(true);

        const link = document.createElement("a");
        link.href ="/Muhammad_Al_Fakhreza_Dwi_Putra.pdf";
        link.download = fileName;


        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => {
            setIsDownloading(false)
        },400)
    };

    return(
        <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="
                cursor-pointer
                flex items-center justify-center gap-2
                bg-transparent hover:bg-white text-color 
                hover:text-black font-semibold border 
                border-white rounded py-2 px-4 transition
                duration-300 ease-in-out text-sm cursor-pointer"
        >
            {isDownloading ? (
                <>
                    <Icon 
                        icon="mdi:loading"
                        className="w-5 h-5 animate-spin"
                    />
                    <span>{t("cv.downloading")}</span>
                </>
            ) : (
                <>
                    <span>{buttonText}</span>
                </>
            )}

        </button>
    )
};

export default DownloadCvButton