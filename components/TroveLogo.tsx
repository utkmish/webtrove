import Image from "next/image";

interface TroveLogoProps {
    size?: "sm" | "md" | "lg" | "xl";
    withGlow?: boolean;
    className?: string;
}

const sizes = {
    sm: { container: "w-10 h-10", image: 24 },
    md: { container: "w-16 h-16", image: 40 },
    lg: { container: "w-20 h-20", image: 52 },
    xl: { container: "w-24 h-24", image: 64 },
};

export function TroveLogo({ size = "md", withGlow = true, className = "" }: TroveLogoProps) {
    const sizeConfig = sizes[size];

    return (
        <div className={`relative inline-flex items-center justify-center ${className}`}>
            {/* Golden glow behind logo */}
            {withGlow && (
                <div
                    className="absolute inset-0 blur-[20px] opacity-60"
                    style={{
                        background: "radial-gradient(circle, var(--gold) 0%, var(--gold-dark) 50%, transparent 80%)",
                        transform: "scale(1.5)",
                    }}
                />
            )}

            {/* Logo container with subtle background */}
            <div
                className={`relative ${sizeConfig.container} rounded-2xl overflow-hidden flex items-center justify-center`}
                style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(250,250,250,0.9) 100%)",
                    boxShadow: withGlow
                        ? "0 8px 32px rgba(255,215,0,0.3), 0 4px 16px rgba(0,0,0,0.1)"
                        : "0 4px 16px rgba(0,0,0,0.1)",
                }}
            >
                <Image
                    src="/trove-logo.png"
                    alt="Trove"
                    width={sizeConfig.image}
                    height={sizeConfig.image}
                    className="object-contain"
                    style={{
                        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
                    }}
                />
            </div>
        </div>
    );
}
