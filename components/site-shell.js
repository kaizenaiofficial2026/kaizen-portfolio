"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, navLinks } from "@/lib/site-content";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className = "", children }) {
  return (
    <div className={cx("mx-auto w-full max-w-7xl px-6 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function ButtonLink({ href, children, variant = "primary", className = "" }) {
  const styles = {
    primary:
      "bg-gold text-obsidian hover:bg-goldDeep hover:shadow-glowStrong active:scale-[0.97] focus-visible:outline-gold shadow-glow",
    secondary:
      "border border-white/12 bg-white/[0.04] text-slate hover:border-gold/30 hover:bg-white/[0.08] hover:text-gold active:scale-[0.97] focus-visible:outline-white"
  };

  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        styles[variant] || styles.secondary,
        className
      )}
    >
      {children}
    </Link>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  className = ""
}) {
  const centered = align === "center";

  return (
    <div className={cx(centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      {eyebrow ? (
        <p className="system-label mb-4 text-gold">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-slate sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  stats
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian pb-20 pt-24 sm:pb-24 sm:pt-28 border-b border-white/10">
      <div className="absolute inset-0 bg-soft-grid bg-[length:48px_48px] opacity-[0.05]" />
      <Container className="relative">
        <div className="max-w-4xl">
          <p className="system-label mb-5 text-gold">{eyebrow}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {primaryCta ? <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink> : null}
            {secondaryCta ? (
              <ButtonLink href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>

        {stats?.length ? (
          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-panel border border-white/6 bg-white/[0.03] p-5 backdrop-blur"
              >
                <div className="text-2xl font-bold text-slate">{stat.value}</div>
                <div className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-dim">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-obsidian/90 backdrop-blur-xl">
      <Container className="flex h-[64px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-slate">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gold/30 bg-gold/8 font-mono text-xs font-medium text-gold transition duration-300 hover:bg-gold/15 hover:shadow-glowStrong">
            KZ
          </span>
          <span>{company.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cx(
                "relative text-[13px] font-medium transition duration-200 hover:text-gold",
                pathname === link.href
                  ? "text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-gold/60"
                  : "text-muted"
              )}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href="/contact">Book a Demo</ButtonLink>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/[0.04] transition hover:bg-white/[0.08] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <div className="flex w-4 flex-col items-center gap-[4px]">
            <span className={cx("h-[1.5px] w-full rounded-full bg-slate transition-all duration-300", mobileOpen && "translate-y-[5.5px] rotate-45")} />
            <span className={cx("h-[1.5px] w-full rounded-full bg-slate transition-all duration-300", mobileOpen && "opacity-0")} />
            <span className={cx("h-[1.5px] w-full rounded-full bg-slate transition-all duration-300", mobileOpen && "-translate-y-[5.5px] -rotate-45")} />
          </div>
        </button>
      </Container>

      <div
        className={cx(
          "fixed inset-0 top-[64px] z-40 bg-obsidian/98 backdrop-blur-xl transition-all duration-500 md:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <Container className="flex h-full flex-col justify-center pb-24">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cx(
                  "rounded-widget px-5 py-4 text-2xl font-semibold tracking-tight transition duration-300 hover:bg-white/[0.04] hover:text-gold",
                  pathname === link.href ? "text-gold" : "text-slate/80"
                )}
                style={{ transitionDelay: mobileOpen ? `${i * 60}ms` : "0ms" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10 px-5">
            <ButtonLink href="/contact" className="w-full justify-center py-4 text-base">
              Book a Demo
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/6 bg-obsidian py-14 sm:py-18">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-slate">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/30 bg-gold/8 font-mono text-xs font-medium text-gold">
                KZ
              </span>
              <span>{company.name}</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted/70">
              AI agents and workflow systems that help businesses answer faster, automate more,
              and scale operations with less manual effort.
            </p>
          </div>

          <div>
            <p className="system-label text-dim">Navigation</p>
            <nav className="mt-5 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted/70 transition duration-200 hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="system-label text-dim">Get in touch</p>
            <div className="mt-5 space-y-2.5">
              <a href={`mailto:${company.email}`} className="block text-sm text-muted/70 transition duration-200 hover:text-gold">
                {company.email}
              </a>
              <a href={`mailto:${company.partnerships}`} className="block text-sm text-muted/70 transition duration-200 hover:text-gold">
                {company.partnerships}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/6 pt-7 sm:flex-row">
          <p className="text-xs text-dim/60">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="text-xs text-dim/60">
            Continuous improvement, built into operations.
          </p>
        </div>
      </Container>
    </footer>
  );
}
