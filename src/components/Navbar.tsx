"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Workflow, Globe, Phone, Megaphone, TrendingUp, Car, Home, Sparkles, Shield } from "lucide-react";
import Image from "next/image";

const serviceLinks = [
  { label: "Business OS", href: "/business-software", icon: Workflow },
  { label: "Meta Ads", href: "/meta-ads", icon: Megaphone },
  { label: "SEO", href: "/seo", icon: TrendingUp },
  { label: "Custom Websites", href: "/services/ai-websites", icon: Globe },
  { label: "AI Employee", href: "/ai-employee", icon: Phone },
];

const nicheLinks = [
  { label: "Automotive", href: "/who-we-serve/automotive", icon: Car },
  { label: "Home Services", href: "/who-we-serve/home-services", icon: Home },
  { label: "Med Spas", href: "/who-we-serve/med-spas", icon: Sparkles },
  { label: "Insurance", href: "/who-we-serve/insurance", icon: Shield },
];

const navLinks = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Why Us", href: "/why-us" },
  { label: "FAQ", href: "/faq" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [nichesOpen, setNichesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileNichesOpen, setMobileNichesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const nichesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (nichesDropdownRef.current && !nichesDropdownRef.current.contains(e.target as Node)) {
        setNichesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="/" className="flex items-center">
          <Image src="/logo.png" alt="ScaleMint" width={1525} height={481} className="h-14 w-auto" priority />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {/* Services dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Services
              <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 rounded-xl border border-border bg-card/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/40">
                {serviceLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                  >
                    <link.icon size={18} className="text-primary shrink-0" />
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Who We Serve dropdown */}
          <div ref={nichesDropdownRef} className="relative">
            <button
              onClick={() => setNichesOpen(!nichesOpen)}
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Who We Serve
              <ChevronDown size={14} className={`transition-transform duration-200 ${nichesOpen ? "rotate-180" : ""}`} />
            </button>

            {nichesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 rounded-xl border border-border bg-card/95 backdrop-blur-xl p-2 shadow-2xl shadow-black/40">
                {nicheLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setNichesOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                  >
                    <link.icon size={18} className="text-primary shrink-0" />
                    {link.label}
                  </a>
                ))}
                <div className="mt-1 border-t border-border/50 pt-1">
                  <a
                    href="/who-we-serve"
                    onClick={() => setNichesOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                  >
                    View All Industries
                  </a>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex md:items-center md:gap-3">
          <a href="/book">
            <Button variant="hero" size="sm">Request My Demo</Button>
          </a>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 md:hidden max-h-[80vh] overflow-y-auto">
          {/* Mobile services accordion */}
          <button
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            className="flex w-full items-center justify-between py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Services
            <ChevronDown size={14} className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileServicesOpen && (
            <div className="mb-2 ml-2 space-y-1 border-l border-border pl-3">
              {serviceLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <link.icon size={16} className="text-primary" />
                  {link.label}
                </a>
              ))}
            </div>
          )}

          {/* Mobile Who We Serve accordion */}
          <button
            onClick={() => setMobileNichesOpen(!mobileNichesOpen)}
            className="flex w-full items-center justify-between py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Who We Serve
            <ChevronDown size={14} className={`transition-transform duration-200 ${mobileNichesOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileNichesOpen && (
            <div className="mb-2 ml-2 space-y-1 border-l border-border pl-3">
              {nicheLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <link.icon size={16} className="text-primary" />
                  {link.label}
                </a>
              ))}
              <a
                href="/who-we-serve"
                className="block py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                View All Industries
              </a>
            </div>
          )}

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="/book" onClick={() => setMobileOpen(false)}>
            <Button variant="hero" size="sm" className="mt-2 w-full">Request My Demo</Button>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
