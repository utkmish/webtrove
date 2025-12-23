import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    gold?: boolean;
}

export function GlassCard({
    children,
    className = "",
    hover = true,
    gold = false,
}: GlassCardProps) {
    return (
        <div
            className={`
        glass-card p-6
        ${hover ? "hover:scale-[1.02] transition-transform duration-200" : ""}
        ${gold ? "ring-2 ring-gold/50 shadow-gold-glow" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
