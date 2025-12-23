import { WifiOff, Shield, Fingerprint, ScanLine, Camera, Lock, FolderHeart, Apple, Check } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
import { GoldButton } from "@/components/GoldButton";
import { PhoneMockup } from "@/components/PhoneMockup";
import { TroveLogo } from "@/components/TroveLogo";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Trove Logo with glow */}
            <TroveLogo size="lg" withGlow className="mb-8" />

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black">
              Your Secure{" "}
              <span className="text-gradient-gold">Document Vault</span>
            </h1>

            <p className="text-lg md:text-xl text-black/70 mb-8 max-w-lg mx-auto lg:mx-0">
              Scan. Encrypt. Own.{" "}
              <span className="text-black font-medium">Completely offline.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <GoldButton
                href="https://apps.apple.com/app/trove"
                external
                className="text-base"
              >
                <Apple className="w-5 h-5" />
                Download on App Store
              </GoldButton>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
              {["Offline-first", "AES-256", "Face ID"].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 border border-black/10 text-sm text-black"
                >
                  <Check className="w-3.5 h-3.5 text-gold-dark" />
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right - Phone mockup */}
          <div className="hidden lg:flex justify-center">
            <PhoneMockup />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-black/20 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 rounded-full bg-gold-dark" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Why Choose <span className="text-gradient-gold">Trove</span>?
            </h2>
            <p className="text-black/70 max-w-2xl mx-auto">
              Your documents deserve military-grade security without the cloud.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: WifiOff,
                title: "Offline First",
                description: "No cloud. No servers. 100% on device.",
              },
              {
                icon: Shield,
                title: "AES-256 Encryption",
                description: "Military-grade security for every document.",
              },
              {
                icon: Fingerprint,
                title: "Face ID / Touch ID",
                description: "Biometric lock keeps your vault secure.",
              },
              {
                icon: ScanLine,
                title: "Smart OCR Search",
                description: "Find text inside any scanned document.",
              },
            ].map((feature, i) => (
              <GlassCard key={i}>
                <div className="feature-icon">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-black">{feature.title}</h3>
                <p className="text-black/70 text-sm">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 section bg-gradient-to-b from-transparent via-black/[0.02] to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              How It <span className="text-gradient-gold">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector lines (desktop) */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-gold/50 via-gold to-gold/50" />

            {[
              {
                icon: Camera,
                step: "1",
                title: "Scan",
                description: "Capture documents with your camera",
              },
              {
                icon: Lock,
                step: "2",
                title: "Encrypt",
                description: "AES-256 encryption applied instantly",
              },
              {
                icon: FolderHeart,
                step: "3",
                title: "Own",
                description: "Your data stays on your device",
              },
            ].map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="relative z-10 inline-flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mb-4 shadow-gold-glow">
                    <step.icon className="w-8 h-8 text-black" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-trove-bg-light border-2 border-gold-dark text-gold-dark text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-black">{step.title}</h3>
                <p className="text-black/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Simple <span className="text-gradient-gold">Pricing</span>
            </h2>
            <p className="text-black/70">
              Start with Pro to unlock unlimited document storage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Monthly */}
            <GlassCard className="text-center">
              <h3 className="text-lg font-semibold mb-2 text-black">Monthly</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-black">$4.99</span>
                <span className="text-black/60">/month</span>
              </div>
              <ul className="text-left space-y-3 mb-6">
                {["Unlimited documents", "AES-256 encryption", "Smart OCR search", "Priority support"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-black/80">
                    <Check className="w-4 h-4 text-gold-dark" />
                    {feature}
                  </li>
                ))}
              </ul>
              <GoldButton href="https://apps.apple.com/app/trove" external className="w-full">
                Get Started
              </GoldButton>
            </GlassCard>

            {/* Annual */}
            <GlassCard gold className="text-center relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full gradient-gold text-black text-xs font-semibold">
                Best Value
              </div>
              <h3 className="text-lg font-semibold mb-2 text-black">Annual</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gradient-gold">$24.99</span>
                <span className="text-black/60">/year</span>
              </div>
              <p className="text-sm text-gold-dark font-medium mb-4">Save $35/year</p>
              <ul className="text-left space-y-3 mb-6">
                {["Everything in Monthly", "2 months free", "Early access to features", "Priority support"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-black/80">
                    <Check className="w-4 h-4 text-gold-dark" />
                    {feature}
                  </li>
                ))}
              </ul>
              <GoldButton href="https://apps.apple.com/app/trove" external className="w-full">
                Get Annual
              </GoldButton>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-black/10">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/trove-logo.png"
                  alt="Trove"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-xl font-semibold text-black">Trove</span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-black/70">
              <Link href="/privacy" className="hover:text-gold-dark transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold-dark transition-colors">
                Terms of Service
              </Link>
              <a
                href="mailto:support@troveapp.com"
                className="hover:text-gold-dark transition-colors"
              >
                Contact
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-black/60">
              Made with 🔐 for your privacy
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-black/5 text-center text-sm text-black/50">
            © {new Date().getFullYear()} Trove. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
