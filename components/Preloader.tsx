"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const words = [
  "Hello",
  "Bonjour",
  "Hola",
  "Ciao",
  "こんにちは",
  "안녕하세요",
  "مرحباً",
];

const spiderVerseColors = [
  "#FF004C",
  "#00B3FF",
  "#A500FF",
  "#FF6B00",
  "#F20089",
];

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // === 1. Fast flashing text ===
      words.forEach((word, i) => {
        const color = spiderVerseColors[i % spiderVerseColors.length];
        tl.call(() => {
          if (textRef.current) {
            textRef.current.innerText = word;
            textRef.current.style.color = "white";
            // textRef.current.style.textShadow = `4px 4px ${color}`;
          }
        });
        tl.to({}, { duration: 0.2 }); // quick "pa-pa-pa" pace
      });

      // === 2. Scroll the whole preloader up ===
      tl.to(containerRef.current, {
        yPercent: -100,
        ease: "power4.inOut",
        duration: 1.8,
        onComplete: () => onComplete?.(),
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed  z-9999  bg-black text-white w-full "
    ><div className="border-b-40 border-[#A500FF] h-full w-full shadow-2xl">
        <div className="border-b-40 border-[#FF6B00] h-full w-full shadow-2xl">
        <div className="border-b-40 border-[#F20089] h-full shadow-2xl ">
          <div className="h-screen flex items-center justify-center w-full">
              <span
          ref={textRef}
          className="text-5xl md:text-8xl font-caveat "
        ></span>
          </div>
        
        </div>
        </div>
        </div>
    </div>
  );
}
