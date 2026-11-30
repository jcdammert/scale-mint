import Image from "next/image";

const nicheLinks = [
  { label: "Automotive", href: "/who-we-serve/automotive" },
  { label: "Home Services", href: "/who-we-serve/home-services" },
  { label: "Med Spas", href: "/who-we-serve/med-spas" },
  { label: "Insurance", href: "/who-we-serve/insurance" },
];

const Footer = () => {
  return (
    <footer className="footer-gradient border-t border-transparent py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0">
            <Image src="/logo.png" alt="ScaleMint" width={1525} height={481} className="h-12 w-auto" />
          </a>

          {/* Who We Serve links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground/60">
              Who We Serve
            </p>
            <ul className="space-y-2">
              {nicheLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + contact */}
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <a href="#" className="transition-colors hover:text-foreground">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-foreground">Terms</a>
            <a
              href="mailto:scalemintsolutions@gmail.com"
              className="break-all transition-colors hover:text-foreground"
            >
              scalemintsolutions@gmail.com
            </a>
            <p className="text-xs text-muted-foreground/60 mt-2">
              &copy; {new Date().getFullYear()} Scale Mint. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
