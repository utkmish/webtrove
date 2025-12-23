"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const screenshots = [
    { src: "/app-screenshot-2.png", alt: "Trove vault with documents" },
    { src: "/app-screenshot-3.png", alt: "Trove vault light mode" },
    { src: "/app-screenshot-1.png", alt: "Trove empty vault" },
];

export function PhoneMockup() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % screenshots.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className="relative mx-auto"
            style={{
                perspective: "1400px",
            }}
        >
            {/* Ambient glow behind phone */}
            <div
                className="absolute inset-0 blur-[100px] opacity-50"
                style={{
                    background: "radial-gradient(ellipse at center, var(--gold) 0%, var(--gold-dark) 40%, transparent 70%)",
                    transform: "scale(1.8)",
                }}
            />

            <div
                className="relative"
                style={{
                    transform: "rotateY(-6deg) rotateX(2deg)",
                    transformStyle: "preserve-3d",
                }}
            >
                {/* iPhone 17 Pro Max frame - LARGER */}
                <div
                    className="relative"
                    style={{
                        width: "380px",
                        height: "780px",
                    }}
                >
                    {/* Titanium frame - outer with premium brushed metal effect */}
                    <div
                        className="absolute inset-0 rounded-[58px]"
                        style={{
                            background: "linear-gradient(145deg, #5a5a5a 0%, #3a3a3a 30%, #2a2a2a 60%, #1a1a1a 100%)",
                            boxShadow: `
                0 60px 120px rgba(0, 0, 0, 0.6),
                0 30px 60px rgba(0, 0, 0, 0.4),
                0 10px 20px rgba(0, 0, 0, 0.2),
                inset 0 1px 0 rgba(255, 255, 255, 0.15),
                inset 0 -1px 0 rgba(0, 0, 0, 0.4)
              `,
                        }}
                    />

                    {/* Frame edge highlight - premium */}
                    <div
                        className="absolute inset-0 rounded-[58px] pointer-events-none"
                        style={{
                            background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.03) 100%)",
                        }}
                    />

                    {/* Side buttons - left */}
                    <div
                        className="absolute left-[-3px] top-[140px] w-[4px] h-[40px] rounded-l-sm"
                        style={{
                            background: "linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 50%, #2a2a2a 100%)",
                            boxShadow: "inset 0 0 1px rgba(255,255,255,0.1)",
                        }}
                    />
                    <div
                        className="absolute left-[-3px] top-[200px] w-[4px] h-[70px] rounded-l-sm"
                        style={{
                            background: "linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 50%, #2a2a2a 100%)",
                            boxShadow: "inset 0 0 1px rgba(255,255,255,0.1)",
                        }}
                    />
                    <div
                        className="absolute left-[-3px] top-[290px] w-[4px] h-[70px] rounded-l-sm"
                        style={{
                            background: "linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 50%, #2a2a2a 100%)",
                            boxShadow: "inset 0 0 1px rgba(255,255,255,0.1)",
                        }}
                    />

                    {/* Side button - right (power) */}
                    <div
                        className="absolute right-[-3px] top-[220px] w-[4px] h-[100px] rounded-r-sm"
                        style={{
                            background: "linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 50%, #2a2a2a 100%)",
                            boxShadow: "inset 0 0 1px rgba(255,255,255,0.1)",
                        }}
                    />

                    {/* Inner bezel - black */}
                    <div
                        className="absolute inset-[4px] rounded-[54px]"
                        style={{
                            background: "#000",
                        }}
                    />

                    {/* Screen area */}
                    <div
                        className="absolute inset-[6px] rounded-[52px] overflow-hidden bg-black"
                    >
                        {/* Dynamic Island - larger for Pro Max */}
                        <div
                            className="absolute top-[14px] left-1/2 -translate-x-1/2 z-20 flex items-center"
                            style={{
                                width: "160px",
                                height: "42px",
                                background: "#000",
                                borderRadius: "24px",
                            }}
                        >
                            {/* Camera lens with subtle reflection */}
                            <div
                                className="absolute left-[22px] w-[13px] h-[13px] rounded-full"
                                style={{
                                    background: "radial-gradient(circle at 30% 30%, #2a2a4a 0%, #0a0a1a 50%, #000 100%)",
                                    boxShadow: "inset 0 0 3px rgba(255,255,255,0.1), 0 0 1px rgba(0,0,0,0.5)",
                                }}
                            />
                            {/* Lens reflection dot */}
                            <div
                                className="absolute left-[25px] top-[4px] w-[3px] h-[3px] rounded-full bg-white/20"
                            />
                        </div>

                        {/* Screenshot carousel */}
                        <div className="relative w-full h-full">
                            {screenshots.map((screenshot, index) => (
                                <div
                                    key={index}
                                    className="absolute inset-0 transition-opacity duration-700"
                                    style={{
                                        opacity: index === currentIndex ? 1 : 0,
                                    }}
                                >
                                    <Image
                                        src={screenshot.src}
                                        alt={screenshot.alt}
                                        fill
                                        className="object-cover object-top"
                                        priority={index === 0}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Screen glass reflection overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: `
                  linear-gradient(135deg, 
                    rgba(255,255,255,0.1) 0%, 
                    transparent 25%, 
                    transparent 75%, 
                    rgba(255,255,255,0.05) 100%
                  )
                `,
                            }}
                        />
                    </div>

                    {/* Screen inner edge highlight */}
                    <div
                        className="absolute inset-[6px] rounded-[52px] pointer-events-none"
                        style={{
                            boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.08)",
                        }}
                    />
                </div>

                {/* Ground shadow */}
                <div
                    className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[300px] h-[30px] rounded-full opacity-40"
                    style={{
                        background: "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 70%)",
                        filter: "blur(12px)",
                    }}
                />
            </div>

            {/* Carousel indicators */}
            <div className="flex justify-center gap-2 mt-10">
                {screenshots.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                ? "bg-gold w-8"
                                : "bg-white/30 hover:bg-white/50 w-2"
                            }`}
                        aria-label={`View screenshot ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
