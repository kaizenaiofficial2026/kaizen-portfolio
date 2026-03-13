import { aboutSections } from "@/lib/site-content";
import { ButtonLink, Container, PageHero, SectionIntro } from "@/components/site-shell";

export const metadata = {
  title: "About | Kaizen AI",
  description: "Learn about Kaizen AI, its mission, philosophy, and vision for AI-powered businesses."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kaizen AI"
        title="Built on the idea that better systems create better businesses."
        description="Kaizen AI creates intelligent agents and workflow automation systems that help companies operate with more speed, consistency, and confidence."
        primaryCta={{ href: "/contact", label: "Talk to Us" }}
        secondaryCta={{ href: "/solutions", label: "See Solutions" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionIntro
            eyebrow="Who We Are"
            title="An AI automation company focused on practical outcomes."
            description="We help businesses apply AI where it matters most: customer communication, internal execution, and the workflows that connect teams, tools, and decisions."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {aboutSections.map((section) => (
              <article key={section.title} className="surface-card rounded-[28px] p-8">
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="mt-4 text-base leading-7 text-charcoal/82">{section.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-obsidian py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Continuous Improvement
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Kaizen is more than a name. It is the operating principle.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
                We believe the strongest AI systems are not shipped once and forgotten. They are
                measured, refined, expanded, and improved as the business evolves.
              </p>
            </div>
            <div className="dark-card rounded-[30px] p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-gold">What that means</p>
              <ul className="mt-6 space-y-4 text-base leading-7 text-white/72">
                <li>Systems should reduce friction from day one.</li>
                <li>AI should support teams, not replace judgment where it matters.</li>
                <li>Every deployment should keep getting better through feedback and iteration.</li>
              </ul>
            </div>
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact">Start a Conversation</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
