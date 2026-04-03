"use client"
import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10*t)),
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });

        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLAnchorElement;
            const href = target.closest("a")?.getAttribute("href");

            if(href?.startsWith("#")){
                e.preventDefault();
                const element = document.querySelector(href);
                if(element){
                    lenis.scrollTo(element as HTMLElement,{
                        offset:-80,
                        duration:1.5
                    })
                }
            }
        };

        document.addEventListener("click",handleAnchorClick)

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy();
            document.removeEventListener("click",handleAnchorClick)
        };
    },[]);
    return null;
} 
