import { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Crown } from "lucide-react";

interface LegalPageLayoutProps {
    children: ReactNode;
    title: string;
    lastUpdated: string;
}

export function LegalPageLayout({
    children,
    title,
    lastUpdated,
}: LegalPageLayoutProps) {
    return (
        <div className="min-h-screen relative bg-trove-bg-light">
            {/* Subtle background */}
            <div
                className="fixed inset-0 pointer-events-none z-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)",
                }}
            />

            <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
                {/* Header */}
                <header className="mb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-black/60 hover:text-gold-dark transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
                            <Crown className="w-5 h-5 text-black" />
                        </div>
                        <span className="text-2xl font-semibold text-black">Trove</span>
                    </div>
                </header>

                {/* Content */}
                <main className="glass-card p-8 md:p-12">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 text-black">{title}</h1>
                    <p className="text-black/60 mb-8">Last Updated: {lastUpdated}</p>

                    <div className="prose prose-zinc max-w-none">
                        {children}
                    </div>
                </main>

                {/* Footer */}
                <footer className="mt-12 text-center text-sm text-black/60">
                    <p>© {new Date().getFullYear()} Trove. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}
