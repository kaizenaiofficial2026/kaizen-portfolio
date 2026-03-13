"use client";

import { useEffect, useRef } from "react";
import anime from "animejs/lib/anime.es.js";
import { ButtonLink, Container } from "@/components/site-shell";
import {
  differentiators,
  featuredUseCases,
  heroStats,
  problems,
  services,
  solutionPillars,
  steps
} from "@/lib/site-content";

const heroSignals = [
  "AI call agents",
  "Workflow automation",
  "Knowledge assistants",
  "CRM and ops integrations"
];

const heroFlow = [
  {
    label: "Inbound intelligence",
    value: "Caller intent classified and routed in seconds"
  },
  {
    label: "Workflow execution",
    value: "CRM, calendar, messaging, and records updated automatically"
  },
  {
    label: "Human escalation",
    value: "The right teammate receives context only when needed"
  }
];

const heroOutcomes = [
  { label: "Qualified", value: "94%" },
  { label: "Synced", value: "12 systems" },
  { label: "Latency", value: "<2 min" }
];

const serviceBenefits = [
  ["24/7 coverage", "faster qualification", "clean handoff"],
  ["less admin work", "repeatable execution", "better throughput"],
  ["instant answers", "consistent guidance", "faster enablement"],
  ["live data sync", "fewer manual updates", "stronger visibility"]
];

const useCaseMetrics = ["Lead capture", "Support speed", "Ops continuity", "Internal velocity"];

const useCaseBenefits = [
  ["24/7 call coverage", "Zero missed leads"],
  ["Faster pipeline velocity", "Less manual screening"],
  ["Instant resolution", "Smarter escalation"],
  ["Fewer bottlenecks", "Consistent execution"]
];

const architectureNodes = [
  { title: "Voice", text: "Answer, qualify, route" },
  { title: "Automation", text: "Trigger and complete workflows" },
  { title: "Knowledge", text: "Grounded answers for teams and customers" },
  { title: "Integrations", text: "CRM, messaging, calendars, databases" }
];

/* -------------------------------------------------- */
/*  Sub-components                                     */
/* -------------------------------------------------- */

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="system-label text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">{description}</p>
    </div>
  );
}

function ProblemCard({ item }) {
  return (
    <article
      data-stagger
      className="premium-panel group rounded-panel p-6 transition duration-300 hover:-translate-y-0.5 sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="system-label text-gold">Operational drag</p>
        <span className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
    </article>
  );
}

function SolutionCard({ item }) {
  return (
    <article
      data-stagger
      className="premium-dark-panel rounded-panel p-6 transition duration-300 hover:-translate-y-0.5 hover:border-gold/20 sm:p-7"
    >
      <p className="system-label text-gold">System layer</p>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
    </article>
  );
}

function ServiceCard({ item, index }) {
  return (
    <article
      data-stagger
      className="premium-panel group rounded-panel p-7 transition duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-widget border border-gold/20 bg-gold/8 font-mono text-xs font-medium text-gold">
          0{index + 1}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {serviceBenefits[index].map((benefit) => (
          <span
            key={benefit}
            className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
          >
            {benefit}
          </span>
        ))}
      </div>
    </article>
  );
}

function StepCard({ step, index }) {
  return (
    <article
      data-stagger
      className="premium-dark-panel relative rounded-panel p-7 transition duration-300 hover:-translate-y-0.5 hover:border-gold/20"
    >
      <span className="absolute left-7 top-0 h-10 w-px -translate-y-1/2 bg-gradient-to-b from-gold via-gold/40 to-transparent lg:left-1/2 lg:-translate-x-1/2" />
      <p className="system-label text-gold">Step 0{index + 1}</p>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate">{step.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
    </article>
  );
}

function UseCaseCard({ item, index }) {
  const featured = index === 0;

  return (
    <article
      data-stagger
      className={`group overflow-hidden rounded-panel p-7 transition duration-300 hover:-translate-y-0.5 ${
        featured
          ? "premium-dark-panel lg:col-span-2 lg:min-h-[280px]"
          : "premium-panel min-h-[240px]"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="system-label text-gold">
          Use case 0{index + 1}
        </p>
        <span
          className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
        >
          {useCaseMetrics[index]}
        </span>
      </div>
      <h3 className={`mt-5 text-2xl font-semibold tracking-tight ${featured ? "text-slate" : "text-slate"}`}>
        {item.title}
      </h3>
      <p className={`mt-3 max-w-2xl text-sm leading-7 ${featured ? "text-muted" : "text-muted"}`}>
        {item.description}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {useCaseBenefits[index]?.map((note) => (
          <div
            key={note}
            className="rounded-widget border border-white/6 bg-white/[0.03] p-4 text-sm font-medium text-muted"
          >
            {note}
          </div>
        ))}
      </div>
    </article>
  );
}

function DifferentiatorCard({ item }) {
  return (
    <article
      data-stagger
      className="premium-dark-panel rounded-panel p-6 transition duration-300 hover:-translate-y-0.5 hover:border-gold/20"
    >
      <h3 className="text-lg font-semibold tracking-tight text-slate">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
    </article>
  );
}

/* -------------------------------------------------- */
/*  Main landing page                                  */
/* -------------------------------------------------- */

export default function LandingPage() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const heroTextTargets = root.querySelectorAll("[data-hero-text]");
    const heroPanelTargets = root.querySelectorAll("[data-hero-panel]");
    const floatTargets = root.querySelectorAll("[data-float]");
    const ringTargets = root.querySelectorAll("[data-pulse-ring]");
    const orbitTargets = root.querySelectorAll("[data-orbit]");
    const signalTargets = root.querySelectorAll("[data-signal-bar]");

    anime.set(heroTextTargets, {
      opacity: 0,
      translateY: 34
    });

    anime.set(heroPanelTargets, {
      opacity: 0,
      translateY: 24,
      scale: 0.985
    });

    anime.set(signalTargets, {
      scaleY: (_, index) => 0.35 + index * 0.07
    });

    const heroTimeline = anime.timeline({
      easing: "easeOutExpo"
    });

    heroTimeline
      .add({
        targets: heroTextTargets,
        opacity: [0, 1],
        translateY: [34, 0],
        duration: 1100,
        delay: anime.stagger(110)
      })
      .add(
        {
          targets: heroPanelTargets,
          opacity: [0, 1],
          translateY: [24, 0],
          scale: [0.985, 1],
          duration: 1200,
          delay: anime.stagger(120)
        },
        "-=780"
      );

    const loops = [
      anime({
        targets: floatTargets,
        translateY: [
          { value: -14, duration: 2400 },
          { value: 0, duration: 2400 }
        ],
        translateX: [
          { value: 4, duration: 2400 },
          { value: 0, duration: 2400 }
        ],
        easing: "easeInOutSine",
        delay: anime.stagger(240),
        direction: "alternate",
        loop: true
      }),
      anime({
        targets: ringTargets,
        scale: [0.94, 1.05],
        opacity: [0.2, 0.5],
        easing: "easeInOutSine",
        delay: anime.stagger(180),
        duration: 3000,
        direction: "alternate",
        loop: true
      }),
      anime({
        targets: orbitTargets,
        rotate: "1turn",
        easing: "linear",
        duration: 26000,
        loop: true
      }),
      anime({
        targets: signalTargets,
        scaleY: (_, index) => 0.96 - index * 0.05,
        easing: "easeInOutSine",
        delay: anime.stagger(90),
        duration: 1400,
        direction: "alternate",
        loop: true
      })
    ];

    const revealTargets = Array.from(root.querySelectorAll("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          observer.unobserve(entry.target);

          const staggerTargets = entry.target.querySelectorAll("[data-stagger]");

          anime({
            targets: staggerTargets.length ? staggerTargets : entry.target,
            opacity: [0, 1],
            translateY: [26, 0],
            scale: [0.985, 1],
            duration: 900,
            delay: staggerTargets.length ? anime.stagger(100, { start: 120 }) : 0,
            easing: "easeOutExpo"
          });
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealTargets.forEach((section) => {
      const staggerTargets = section.querySelectorAll("[data-stagger]");

      if (staggerTargets.length) {
        anime.set(staggerTargets, {
          opacity: 0,
          translateY: 26,
          scale: 0.985
        });
      } else {
        anime.set(section, {
          opacity: 0,
          translateY: 26
        });
      }

      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      heroTimeline.pause();
      loops.forEach((animation) => animation.pause());
      anime.remove(root.querySelectorAll("[data-hero-text], [data-hero-panel], [data-float], [data-pulse-ring], [data-orbit], [data-signal-bar], [data-stagger], [data-reveal]"));
    };
  }, []);

  return (
    <div ref={rootRef} className="overflow-hidden">

      {/* =============== HERO =============== */}
      <section className="hero-mesh relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-soft-grid bg-[length:48px_48px] opacity-[0.06]" />

        <Container className="relative pb-8 pt-20 sm:py-24 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="max-w-3xl lg:max-w-none">
              <div
                data-hero-text
                className="inline-flex items-center gap-3 rounded-full border border-white/8 bg-white/[0.04] px-4 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(216,164,26,0.7)]" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                  Kaizen AI // Autonomous operations
                </span>
              </div>

              <h1
                data-hero-text
                className="mt-8 font-display text-4xl font-bold tracking-[-0.03em] text-slate sm:text-5xl lg:text-6xl"
              >
                AI systems that answer, decide, and move work forward.
              </h1>

              <p
                data-hero-text
                className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
              >
                Kaizen AI designs call agents, workflow automations, and company-trained
                assistants that remove operational drag without compromising control, context, or
                customer experience.
              </p>

              <div data-hero-text className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href="/contact">Book a Demo</ButtonLink>
                <ButtonLink href="/solutions" variant="secondary">
                  Explore Solutions
                </ButtonLink>
              </div>

              <div data-hero-text className="mt-8 flex flex-wrap gap-2">
                {heroSignals.map((signal) => (
                  <span
                    key={signal}
                    className="rounded-full border border-white/6 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
                  >
                    {signal}
                  </span>
                ))}
              </div>

              <div data-hero-text className="mt-10 grid gap-3 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="premium-dark-panel rounded-panel p-5">
                    <div className="text-2xl font-bold text-slate">{stat.value}</div>
                    <div className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-dim">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right-side orchestration dashboard (desktop only) */}
            <div className="relative hidden min-h-[560px] lg:block lg:min-h-[620px]">
              <div
                data-orbit
                className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/6"
              />
              <div
                data-pulse-ring
                className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
              />
              <div
                data-pulse-ring
                className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
              />

              <div
                data-float
                data-hero-panel
                className="premium-dark-panel absolute left-0 top-10 rounded-panel px-5 py-4 shadow-glow"
              >
                <p className="system-label text-gold">Voice status</p>
                <p className="mt-2 text-sm font-medium text-slate">Live call coverage active</p>
              </div>

              <div
                data-float
                data-hero-panel
                className="premium-dark-panel absolute bottom-14 right-0 rounded-panel px-5 py-4 shadow-glow"
              >
                <p className="system-label text-gold">Workflow signal</p>
                <p className="mt-2 text-sm font-medium text-slate">CRM synced, owner notified</p>
              </div>

              <div
                data-hero-panel
                className="gold-outline premium-dark-panel relative mx-auto mt-14 w-full max-w-[560px] rounded-[20px] p-6 shadow-glow lg:mt-4 lg:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="system-label text-gold">
                      Kaizen orchestration layer
                    </p>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-slate">
                      One operating surface for calls, tasks, and systems
                    </p>
                  </div>
                  <div className="hidden rounded-full border border-gold/20 bg-gold/8 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-gold sm:inline-flex">
                    Live
                  </div>
                </div>

                <div className="mt-7 grid gap-3 md:grid-cols-[1.12fr_0.88fr]">
                  <div className="rounded-card border border-white/6 bg-white/[0.03] p-5">
                    <p className="system-label text-dim">System activity</p>
                    <div className="mt-5 space-y-3">
                      {heroFlow.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-widget border border-white/6 bg-obsidian/40 p-3.5"
                        >
                          <p className="system-label text-gold">{item.label}</p>
                          <p className="mt-1.5 text-xs leading-5 text-muted">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-card border border-white/6 bg-white/[0.02] p-5">
                    <p className="system-label text-dim">Automation throughput</p>
                    <div className="signal-track mt-6 flex h-32 items-end gap-2.5 rounded-widget border border-white/4 bg-obsidian/40 px-3.5 pb-3.5 pt-5">
                      {["1", "2", "3", "4", "5", "6"].map((bar) => (
                        <span key={bar} data-signal-bar className="signal-bar flex-1 rounded-sm bg-gradient-to-t from-gold to-gold/25" />
                      ))}
                    </div>
                    <div className="mt-5 space-y-2.5 text-xs text-muted">
                      <div className="flex items-center justify-between">
                        <span>Call answered</span>
                        <span className="font-mono font-medium text-slate">00:04</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Lead record updated</span>
                        <span className="font-mono font-medium text-slate">00:26</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Owner notified</span>
                        <span className="font-mono font-medium text-slate">00:31</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {heroOutcomes.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-card border border-white/6 bg-white/[0.03] p-4"
                    >
                      <p className="system-label text-dim">{item.label}</p>
                      <p className="mt-2 text-xl font-bold text-slate">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>

        <div data-hero-text className="flex justify-center pb-10 pt-4 sm:pb-6">
          <div className="scroll-indicator flex flex-col items-center gap-2 text-muted/40">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
            <span className="h-8 w-px bg-gradient-to-b from-white/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* =============== PROBLEM =============== */}
      <section className="relative py-20 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <Container>
          <div data-reveal className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="lg:sticky lg:top-28 lg:h-fit" data-stagger>
              <SectionHeader
                eyebrow="The Problem"
                title="Manual operations create invisible drag across the business."
                description="Missed calls, fragmented tools, and repetitive tasks slow customer response and dilute team capacity. The friction compounds long before it appears on a dashboard."
              />
            </div>

            <div className="grid gap-4">
              {problems.map((item) => (
                <ProblemCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =============== SOLUTION =============== */}
      <section className="relative overflow-hidden py-20 sm:py-24 border-b border-white/10">
        <Container className="relative">
          <div data-reveal className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div data-stagger>
              <SectionHeader
                eyebrow="The Solution"
                title="A modern automation layer for customer conversations and internal execution."
                description="Kaizen AI combines agent behavior, workflow logic, and system integrations so the business can respond faster and operate with more consistency."
              />
            </div>

            <div
              data-stagger
              className="premium-dark-panel relative min-h-[380px] overflow-hidden rounded-[20px] p-7 lg:p-9"
            >
              <div className="absolute inset-5 rounded-panel border border-white/4" />
              <div className="absolute left-1/2 top-1/2 hidden h-[58%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-gold/30 to-transparent sm:block" />
              <div className="absolute left-1/2 top-1/2 hidden h-px w-[58%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-gold/25 to-transparent sm:block" />

              <div className="relative mx-auto mb-5 mt-5 w-full max-w-[220px] rounded-panel border border-gold/20 bg-gold/8 p-5 text-center shadow-glow sm:absolute sm:left-1/2 sm:top-1/2 sm:mb-0 sm:mt-0 sm:-translate-x-1/2 sm:-translate-y-1/2">
                <p className="system-label text-gold">Kaizen AI core</p>
                <p className="mt-2.5 text-lg font-semibold tracking-tight text-slate">
                  Orchestrates action across every operational touchpoint
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {architectureNodes.map((node) => (
                  <div
                    key={node.title}
                    className="relative rounded-card border border-white/6 bg-white/[0.03] p-4"
                  >
                    <p className="system-label text-gold">{node.title}</p>
                    <p className="mt-2.5 text-xs leading-5 text-muted">{node.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div data-reveal className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {solutionPillars.map((item) => (
              <SolutionCard key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* =============== SERVICES =============== */}
      <section className="relative py-20 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <Container>
          <div data-reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div data-stagger>
              <SectionHeader
                eyebrow="Services"
                title="Systems designed for real production workflows."
                description="Kaizen AI builds automation that connects customer interactions, internal processes, and business tools into one coherent operating model."
              />
            </div>

            <div
              data-stagger
              className="premium-panel max-w-xl rounded-panel p-5 text-sm leading-7 text-muted"
            >
              The work is not just prompt design. It is workflow architecture, escalation logic,
              integration reliability, and continuous improvement after launch.
            </div>
          </div>

          <div data-reveal className="mt-12 grid gap-4 lg:grid-cols-2">
            {services.map((item, index) => (
              <ServiceCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* =============== HOW IT WORKS =============== */}
      <section className="relative overflow-hidden bg-surface py-20 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
        <Container className="relative">
          <div data-reveal className="max-w-3xl">
            <div data-stagger>
              <SectionHeader
                eyebrow="How It Works"
                title="A disciplined path from manual process to intelligent execution."
                description="We start with the business workflow, then design the agent behavior, system logic, and integrations required to make automation dependable."
              />
            </div>
          </div>

          <div data-reveal className="relative mt-14 grid gap-4 lg:grid-cols-4">
            <div className="absolute left-7 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/25 to-transparent lg:left-1/2 lg:block" />
            {steps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* =============== USE CASES =============== */}
      <section className="relative py-20 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <Container>
          <div data-reveal className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div data-stagger>
              <SectionHeader
                eyebrow="Use Cases"
                title="Designed for the front office, the back office, and the handoff between them."
                description="The best automation strategy compounds across sales, support, and operations. Kaizen AI is built to connect those layers rather than treating them as isolated tools."
              />
            </div>
            <div
              data-stagger
              className="premium-panel rounded-panel p-5 text-sm leading-7 text-muted"
            >
              AI is most valuable where teams repeat the same communication, routing, and data
              coordination patterns every day. That is where speed and consistency convert directly
              into business leverage.
            </div>
          </div>

          <div data-reveal className="mt-12 grid gap-4 lg:grid-cols-3">
            {featuredUseCases.map((item, index) => (
              <UseCaseCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <div data-reveal className="mt-6" data-stagger>
            <ButtonLink href="/use-cases" variant="secondary">
              Explore More Use Cases
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* =============== WHY KAIZEN =============== */}
      <section className="relative overflow-hidden bg-surface py-20 sm:py-24 border-b border-white/10">
        <Container className="relative">
          <div data-reveal className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div
              data-stagger
              className="premium-dark-panel rounded-[20px] p-7 sm:p-9"
            >
              <p className="system-label text-gold">Why Kaizen AI</p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate sm:text-4xl">
                A systems partner for companies that expect AI to operate, not just impress.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted">
                Kaizen AI blends modern AI capability with rigorous workflow design so automation
                feels elegant on the surface and dependable underneath.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {["Operational clarity", "Measured rollout", "Continuous refinement"].map((item) => (
                  <div
                    key={item}
                    className="rounded-widget border border-white/6 bg-white/[0.03] p-3.5 text-xs font-medium text-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {differentiators.map((item) => (
                <DifferentiatorCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =============== FINAL CTA =============== */}
      <section className="py-20 sm:py-24">
        <Container>
          <div
            data-reveal
            className="cta-shell relative overflow-hidden rounded-[20px] px-7 py-12 border border-white/10 sm:px-10 sm:py-14"
          >
            <div className="cta-sheen absolute inset-y-0 left-[-24%] w-[40%] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-0 bg-soft-grid bg-[length:40px_40px] opacity-[0.04]" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p
                  data-stagger
                  className="system-label text-gold"
                >
                  Start Building
                </p>
                <h2
                  data-stagger
                  className="mt-4 max-w-4xl font-display text-3xl font-semibold tracking-tight text-slate sm:text-4xl lg:text-5xl"
                >
                  Build the operating layer your business has been missing.
                </h2>
                <p
                  data-stagger
                  className="mt-4 max-w-2xl text-base leading-7 text-muted"
                >
                  If calls, repetitive tasks, and disconnected systems are slowing growth, Kaizen
                  AI can turn them into a coordinated automation system built for real business use.
                </p>
              </div>

              <div data-stagger className="flex flex-wrap gap-3">
                <ButtonLink href="/contact">Contact Kaizen AI</ButtonLink>
                <ButtonLink href="/about" variant="secondary">
                  Learn About Us
                </ButtonLink>
              </div>
            </div>

            <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
              {[
                "Map the highest-friction workflow",
                "Design the AI operating model",
                "Launch with measurable business impact"
              ].map((item) => (
                <div
                  key={item}
                  data-stagger
                  className="rounded-card border border-white/6 bg-white/[0.03] p-4 text-sm leading-6 text-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
