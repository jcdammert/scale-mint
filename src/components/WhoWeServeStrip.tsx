"use client";

import { motion } from "framer-motion";
import { ArrowRight, Car, Home, Sparkles, Shield } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const niches = [
  {
    icon: Car,
    label: "Automotive",
    description: "Window tint, PPF, ceramic coating, wraps, and detailing.",
    href: "/who-we-serve/automotive",
  },
  {
    icon: Home,
    label: "Home Services",
    description: "Remodeling, pressure washing, epoxy, and window cleaning.",
    href: "/who-we-serve/home-services",
  },
  {
    icon: Sparkles,
    label: "Med Spas",
    description: "Aesthetic treatments and consult driven services.",
    href: "/who-we-serve/med-spas",
  },
  {
    icon: Shield,
    label: "Insurance",
    description: "Life insurance and health insurance agents.",
    href: "/who-we-serve/insurance",
  },
];

const WhoWeServeStrip = () => {
  const isMobile = useIsMobile();
  return (
    <section className="section-padding section-alt">
      <div className="container mx-auto px-4">
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
            Industries We Specialize In
          </p>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Who We <span className="text-gradient">Serve.</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            We specialize in a small number of industries so we can actually know them.
          </p>
        </motion.div>

        <div className="mx-auto max-w-6xl grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {niches.map((niche, i) => (
            <motion.a
              key={niche.label}
              href={niche.href}
              initial={isMobile ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-glass p-6 flex flex-col transition-all duration-300 hover:border-primary/30 group cursor-pointer"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-transform duration-300 group-hover:scale-110">
                <niche.icon size={20} className="text-primary" />
              </div>
              <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
                {niche.label}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground flex-1">
                {niche.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-primary">
                  See how it works
                </span>
                <ArrowRight
                  size={14}
                  className="text-primary/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary"
                />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={isMobile ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <a
            href="/who-we-serve"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            View all industries
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeServeStrip;
