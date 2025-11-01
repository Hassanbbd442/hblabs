"use client";

import React from "react";
import { RefreshCcw, Wrench } from "lucide-react"; // modern icons
import Logo from "@/components/ui/Logo";
import GlowEffect from "@/components/ui/GlowEffect";
import AnimatedText from "@/components/ui/AnimatedText";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function MaintenancePage() {
  return (
    <main className="relative flex flex-col items-center justify-between min-h-screen overflow-hidden gradient-motion">
      {/* Ambient Glow Layers */}
      <GlowEffect size={420} intensity="strong" className="-top-32 -left-32" />
      <GlowEffect size={280} color="#a020f0" className="bottom-16 right-16" />

      {/* Centered Content */}
      <div className="flex flex-col items-center justify-center flex-1 text-center px-6">
        <Logo size={140} animated className="mb-8 fade-in" />

        <AnimatedText
          text="Welcome to HbabalduLabs"
          animation="fade"
          glow
          className="text-3xl sm:text-4xl font-bold text-[var(--accent-primary)] mb-4"
        />

        <AnimatedText
          text="Our site is undergoing routine maintenance to upgrade your experience."
          animation="slide"
          delay={400}
          glow={false}
          className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed mb-6"
        />

        {/* Maintenance Icon */}
        <div className="flex items-center justify-center mb-6 animate-pulse">
          <Wrench size={100} className="text-[var(--accent-secondary)] drop-shadow-lg" />
        </div>


        <AnimatedText
          text="We’ll be back soon — stronger, faster, smarter."
          animation="typewriter"
          glow
          loop
          className="text-sm sm:text-base text-[var(--accent-secondary)] mb-10"
        />

        {/* Refined Refresh Button */}
        <Button
          variant="outline"
          size="lg"
          className="group relative flex items-center gap-2 px-6 py-3 border border-[var(--accent-primary)] text-[var(--accent-primary)] rounded-full hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-all duration-300 shadow-md hover:shadow-[0_0_15px_var(--accent-secondary)]"
          onClick={() => window.location.reload()}
        >
          <RefreshCcw
            size={24}
            className="group-hover:rotate-180 transition-transform duration-500"
          />
          Refresh Page
        </Button>
      </div>

      <Footer />
    </main>
  );
}
