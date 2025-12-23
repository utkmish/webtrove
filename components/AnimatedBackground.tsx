"use client";

import { useEffect, useState } from "react";

interface Bubble {
    id: number;
    size: number;
    x: number;
    y: number;
    color: "gold" | "white" | "silver";
    delay: number;
    duration: number;
}

export function AnimatedBackground() {
    const [bubbles, setBubbles] = useState<Bubble[]>([]);

    useEffect(() => {
        // Generate random bubbles on mount
        const generatedBubbles: Bubble[] = Array.from({ length: 8 }, (_, i) => ({
            id: i,
            size: Math.random() * 300 + 150,
            x: Math.random() * 100,
            y: Math.random() * 100,
            color: (["gold", "white", "silver"] as const)[Math.floor(Math.random() * 3)],
            delay: Math.random() * -28,
            duration: 20 + Math.random() * 16,
        }));
        setBubbles(generatedBubbles);
    }, []);

    const getColorClass = (color: Bubble["color"]) => {
        switch (color) {
            case "gold":
                return "liquid-bubble-gold";
            case "white":
                return "liquid-bubble-white";
            case "silver":
                return "liquid-bubble-silver";
        }
    };

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Base gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)",
                }}
            />

            {/* Floating bubbles */}
            {bubbles.map((bubble) => (
                <div
                    key={bubble.id}
                    className={`liquid-bubble ${getColorClass(bubble.color)}`}
                    style={{
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        left: `${bubble.x}%`,
                        top: `${bubble.y}%`,
                        animationDelay: `${bubble.delay}s`,
                        animationDuration: `${bubble.duration}s`,
                    }}
                />
            ))}

            {/* Vignette overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 0%, var(--background) 70%)",
                }}
            />
        </div>
    );
}
