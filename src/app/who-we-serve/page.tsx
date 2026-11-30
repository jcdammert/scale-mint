"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Car, Home, Sparkles, Shield } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { niches } from "@/data/niches";

const nicheIcons = {
  automotive: Car,
  "home-services": Home,
  "med-spas": Sparkles,
  insurance: Shield,
} as const;

export default function WhoWeServePage() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-28" />

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden pt-8 pb-10 md:pb-16">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="container relative mx-auto px-4 text-center">
          <motion.h1
            initial={isMobile ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            Built for the Businesses{" "}
            <span className="text-gradient">That Keep Things Running.</span>
          </motion.h1>
          <motion.p
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            We specialize in a small number of industries so we can actually know them. Pick yours to see how we approach it.
          </motion.p>
        </div>
      </section>

      {/* ─── NICHE CARDS ─── */}
      <section className="section-padding section-alt">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl grid gap-6 sm:grid-cols-2">
            {niches.map((niche, i) => {
              const Icon =
                nicheIcons[niche.slug as keyof typeof nicheIcons] ?? Sparkles;
              return (
                <motion.a
                  key={niche.slug}
                  href={`/who-we-serve/${niche.slug}`}
                  initial={isMobile ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-glass p-8 flex flex-col transition-all duration-300 hover:border-primary/30 group cursor-pointer"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={22} className="text-primary" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground mb-2">
                    {niche.label}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground flex-1">
                    {niche.stripDescription}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                    See how it works
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Not Sure Which <span className="text-gradient">Fits You?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Book a 20-minute call. We will tell you straight if we are a fit and what we would run for your business.
            </p>
            <a href="/book" className="inline-block">
              <Button
                variant="cta"
                size="lg"
                className="px-8 py-6 text-base animate-glow-pulse"
              >
                Request My Demo
                <ArrowRight size={18} />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
