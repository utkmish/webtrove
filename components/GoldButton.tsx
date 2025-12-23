import { ReactNode } from "react";
import Link from "next/link";

interface GoldButtonProps {
    children: ReactNode;
    className?: string;
    href?: string;
    onClick?: () => void;
    external?: boolean;
}

export function GoldButton({
    children,
    className = "",
    href,
    onClick,
    external = false,
}: GoldButtonProps) {
    const buttonClasses = `
    glass-button-gold 
    px-8 py-4 
    font-semibold 
    inline-flex items-center justify-center gap-2
    cursor-pointer
    ${className}
  `;

    if (href) {
        if (external) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} className={buttonClasses}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={buttonClasses}>
            {children}
        </button>
    );
}
