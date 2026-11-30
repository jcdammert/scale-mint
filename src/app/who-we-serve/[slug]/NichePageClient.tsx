"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowItWorksSection from "@/components/HowItWorksSection";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, AlertCircle, BookOpen, Eye, CalendarDays, Layers, MapPin, Camera, Repeat, PlayCircle, FileText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useIsMobile } from "@/hooks/useIsMobile";
import type { Niche } from "@/data/niches";

const medSpaConceptIcons = [BookOpen, Eye, CalendarDays];
const automotiveConceptIcons = [Layers, MapPin, Camera];
const homeServicesConceptIcons = [Repeat, PlayCircle, FileText];

const medSpaTrustFactors = [
  {
    label: "Professional website and online profile",
    width: "96%",
    description:
      "The first thing a patient does is look you up. A polished site and complete Google profile signals legitimacy before they ever reach out.",
  },
  {
    label: "Speed of first response",
    width: "84%",
    description:
      "A slow or missing reply after an inquiry reads as disorganized. The practice that responds first almost always wins the consult.",
  },
  {
    label: "Consistent follow up after first contact",
    width: "75%",
    description:
      "One message is not enough. A patient who goes quiet is usually still interested. Consistent follow up is what brings them back.",
  },
  {
    label: "Real reviews and social proof",
    width: "66%",
    description:
      "Patients read reviews before they ever fill out a form. Recency and volume matter more than a perfect score.",
  },
  {
    label: "Clear service and pricing information",
    width: "55%",
    description:
      "Vague or missing pricing creates friction. Patients who have to ask often do not ask — they move on.",
  },
];

export default function NichePageClient({ niche }: { niche: Niche }) {
  const isMobile = useIsMobile();
  const bookHref = "/book";

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-28" />

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden pt-8 pb-10 md:pb-16">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5"
          >
            <Sparkles size={12} className="text-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              {niche.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={isMobile ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            {niche.h1Main}{" "}
            <span className="text-gradient">{niche.h1Gradient}</span>
          </motion.h1>

          <motion.p
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {niche.subheadline}
          </motion.p>

          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-10"
          >
            <a href={bookHref} className="inline-block">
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

      {/* ─── AUTOMOTIVE: PROBLEMS (diagnostic panel) ─── */}
      {niche.slug === "automotive" && niche.problems && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Sound Familiar
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                The Problems We <span className="text-gradient">Fix.</span>
              </h2>
            </motion.div>

            <div className="mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-card/50 overflow-hidden divide-y divide-border/40">
              {niche.problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={isMobile ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 items-start px-8 py-7 hover:bg-primary/5 transition-colors duration-200"
                >
                  <div className="mt-1.5 shrink-0 relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/50 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── AUTOMOTIVE: AD CONCEPTS (horizontal rows) ─── */}
      {niche.slug === "automotive" && niche.adConcepts && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                What We Run
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                What the Ads <span className="text-gradient">Look Like.</span>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Examples of the ad angles we build for this market.
              </p>
            </motion.div>

            <div className="mx-auto max-w-3xl space-y-4">
              {niche.adConcepts.map((concept, i) => {
                const Icon = automotiveConceptIcons[i];
                return (
                  <motion.div
                    key={concept.title}
                    initial={isMobile ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-5 items-start rounded-2xl border border-border/60 bg-card/50 p-6 hover:border-primary/30 transition-colors duration-300 group"
                  >
                    <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-colors duration-300">
                      {Icon && <Icon size={22} className="text-primary" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="font-heading text-base font-bold text-foreground">
                          {concept.title}
                        </h3>
                        <span className="shrink-0 text-[10px] font-bold tracking-widest text-primary/40 uppercase">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {concept.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ─── HOME SERVICES: PROBLEMS (vertical timeline) ─── */}
      {niche.slug === "home-services" && niche.problems && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Sound Familiar
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                The Problems We <span className="text-gradient">Fix.</span>
              </h2>
            </motion.div>

            <div className="mx-auto max-w-2xl relative">
              <div className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
              {niche.problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={isMobile ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="relative flex gap-7 pb-12 last:pb-0"
                >
                  <div className="shrink-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background">
                    <span className="text-xs font-bold text-primary">{i + 1}</span>
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── HOME SERVICES: AD CONCEPTS (featured + split grid) ─── */}
      {niche.slug === "home-services" && niche.adConcepts && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                What We Run
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                What the Ads <span className="text-gradient">Look Like.</span>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Examples of the ad angles we build for this market.
              </p>
            </motion.div>

            <div className="mx-auto max-w-5xl space-y-4">
              {/* Featured first card */}
              {niche.adConcepts[0] && (() => {
                const Icon = homeServicesConceptIcons[0];
                return (
                  <motion.div
                    initial={isMobile ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-2xl border border-primary/25 bg-card/60 p-8 md:p-10 group hover:border-primary/40 transition-colors duration-300"
                  >
                    <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-primary/8 blur-3xl" />
                    <div className="relative flex flex-col md:flex-row md:items-start gap-6">
                      <div className="shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
                        {Icon && <Icon size={26} className="text-primary" />}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold tracking-widest text-primary/50 uppercase">Concept 01</span>
                        <h3 className="font-heading text-xl font-bold text-foreground mt-1 mb-3">
                          {niche.adConcepts![0].title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground max-w-2xl">
                          {niche.adConcepts![0].body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              {/* Two smaller cards below */}
              <div className="grid gap-4 sm:grid-cols-2">
                {niche.adConcepts.slice(1).map((concept, i) => {
                  const Icon = homeServicesConceptIcons[i + 1];
                  return (
                    <motion.div
                      key={concept.title}
                      initial={isMobile ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i + 1) * 0.1 }}
                      className="rounded-2xl border border-border/60 bg-card/50 p-6 hover:border-primary/30 transition-colors duration-300 group"
                    >
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-colors duration-300">
                        {Icon && <Icon size={20} className="text-primary" />}
                      </div>
                      <span className="text-[10px] font-bold tracking-widest text-primary/50 uppercase">
                        Concept {String(i + 2).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-base font-bold text-foreground mt-1.5 mb-2">
                        {concept.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {concept.body}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── MED SPA: PROBLEMS (editorial numbered) ─── */}
      {niche.slug === "med-spas" && niche.problems && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Sound Familiar
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                The Problems We <span className="text-gradient">Fix.</span>
              </h2>
            </motion.div>

            <div className="mx-auto max-w-3xl">
              {niche.problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={isMobile ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="flex gap-8 md:gap-12 py-10 border-b border-border/40 last:border-0"
                >
                  <div className="shrink-0 pt-1 select-none">
                    <span className="font-heading text-6xl md:text-7xl font-bold leading-none text-primary/15 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── STANDARD: PROBLEMS (fallback for future niches) ─── */}
      {niche.variant === "standard" && niche.problems && niche.slug !== "med-spas" && niche.slug !== "automotive" && niche.slug !== "home-services" && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Sound Familiar
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                The Problems We <span className="text-gradient">Fix.</span>
              </h2>
            </motion.div>

            <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
              {niche.problems.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={isMobile ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-glass p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                    <AlertCircle size={18} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── MED SPA: AD CONCEPTS (premium icon cards) ─── */}
      {niche.slug === "med-spas" && niche.adConcepts && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                What We Run
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                What the Ads <span className="text-gradient">Look Like.</span>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Examples of the ad angles we build for this market.
              </p>
            </motion.div>

            <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
              {niche.adConcepts.map((concept, i) => {
                const Icon = medSpaConceptIcons[i];
                return (
                  <motion.div
                    key={concept.title}
                    initial={isMobile ? false : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 group hover:border-primary/30 transition-colors duration-300"
                  >
                    <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-28 w-36 rounded-full bg-primary/8 blur-2xl" />

                    <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/15 transition-colors duration-300">
                      {Icon && <Icon size={22} className="text-primary" />}
                    </div>

                    <span className="text-[10px] font-bold tracking-widest text-primary/50 uppercase">
                      Concept {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="relative font-heading text-base font-bold text-foreground mt-1.5 mb-3">
                      {concept.title}
                    </h3>
                    <p className="relative text-sm leading-relaxed text-muted-foreground">
                      {concept.body}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ─── STANDARD: AD CONCEPTS (fallback for future niches) ─── */}
      {niche.variant === "standard" && niche.adConcepts && niche.slug !== "med-spas" && niche.slug !== "automotive" && niche.slug !== "home-services" && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                What We Run
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                What the Ads <span className="text-gradient">Look Like.</span>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Examples of the ad angles we build for this market.
              </p>
            </motion.div>

            <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
              {niche.adConcepts.map((concept, i) => (
                <motion.div
                  key={concept.title}
                  initial={isMobile ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-glass p-6 relative overflow-hidden"
                >
                  <div className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-primary/8 blur-2xl" />
                  <div className="relative">
                    <span className="text-[10px] font-bold tracking-widest text-primary/60 uppercase">
                      Ad Concept {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-heading text-base font-semibold text-foreground mt-2 mb-3">
                      {concept.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {concept.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── MED SPA: TRUST SIGNALS ─── */}
      {niche.slug === "med-spas" && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl"
            >
              <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Why Patients Choose
              </p>
              <h2 className="text-center font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                Trust Is What{" "}
                <span className="text-gradient">Closes the Consult.</span>
              </h2>
              <p className="text-center text-sm text-muted-foreground mb-10 max-w-xl mx-auto">
                Before a patient ever fills out a form, they have already evaluated your brand across multiple touchpoints. The practices that win are the ones that look credible at every single one of them.
              </p>

              <div className="card-glass p-8 md:p-10 space-y-7">
                {medSpaTrustFactors.map((factor, i) => (
                  <div key={factor.label}>
                    <p className="text-sm font-semibold text-foreground mb-2">
                      {factor.label}
                    </p>
                    <div className="h-2.5 w-full rounded-full bg-primary/10 mb-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: factor.width }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: i * 0.12,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-primary/50 to-primary"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── HOW IT WORKS (both variants) ─── */}
      <HowItWorksSection />

      {/* ─── OFFER LINE ─── */}
      {niche.offerLine && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl"
            >
              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-8 md:p-10 text-center">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
                  Our Promise
                </p>
                <p className="relative text-base md:text-lg text-foreground leading-relaxed font-medium">
                  {niche.offerLine}
                </p>
                <p className="relative mt-4 text-sm text-primary font-semibold">
                  We only make money if you make money.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── SERVICE TYPES LIST ─── */}
      {niche.serviceTypes && niche.serviceTypes.length > 0 && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-4xl"
            >
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Home Service Businesses{" "}
                <span className="text-gradient">We Work With.</span>
              </h2>
              <div className="flex flex-wrap gap-3 justify-center">
                {niche.serviceTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── INSURANCE: INDUSTRY EXPLAINER ─── */}
      {niche.variant === "insurance" && niche.industryExplainer && (
        <section className="section-padding section-alt">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Context
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">
                {niche.industryExplainerTitle ?? "How This Market Works"}
              </h2>
              <div className="card-glass p-8 md:p-10 space-y-5">
                {niche.industryExplainer.map((para, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── INSURANCE: SEO BLOCK ─── */}
      {niche.variant === "insurance" && niche.seoBlock && (
        <section className="section-padding">
          <div className="container mx-auto px-4">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Organic Reach
              </p>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">
                {niche.seoBlockTitle ?? "Being Found Online"}
              </h2>
              <div className="card-glass p-8 md:p-10">
                <p className="text-base leading-relaxed text-muted-foreground">
                  {niche.seoBlock}{" "}
                  <a
                    href="/seo"
                    className="text-primary hover:underline underline-offset-4"
                  >
                    Learn more about our SEO service.
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── FAQ ─── */}
      <section className="section-padding section-alt">
        <div className="container mx-auto px-4">
          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
              Questions
            </p>
            <h2 className="text-center font-heading text-2xl md:text-3xl font-bold text-foreground mb-10">
              <span className="text-gradient">FAQs.</span>
            </h2>
            <div className="card-glass overflow-hidden">
              <Accordion type="single" collapsible className="divide-y divide-border/60">
                {niche.faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="border-0 px-6"
                  >
                    <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline py-5">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="section-padding section-alt">
        <div className="container mx-auto px-4">
          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to See What This{" "}
              <span className="text-gradient">Looks Like for You?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              20-minute call. We walk through your business, show you exactly
              what we would run, and tell you straight if it fits.
            </p>
            <a href={bookHref} className="inline-block">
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
