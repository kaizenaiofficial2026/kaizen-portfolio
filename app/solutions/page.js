import { solutions } from "@/lib/site-content";
import { ButtonLink, Container, PageHero, SectionIntro } from "@/components/site-shell";

export const metadata = {
  title: "Solutions | Kaizen AI",
  description: "Explore Kaizen AI solutions for call automation, workflow systems, AI assistants, and integrations."
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="AI systems designed to save time, reduce cost, and scale execution."
        description="Kaizen AI delivers connected solutions for customer communication, repetitive workflows, internal knowledge access, and business tool integration."
        primaryCta={{ href: "/contact", label: "Book a Consultation" }}
        secondaryCta={{ href: "/use-cases", label: "View Use Cases" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionIntro
            eyebrow="Core Offerings"
            title="Four solution areas, one operational goal."
            description="Every Kaizen AI system is built to remove manual work, improve response speed, and help your business operate with more consistency."
          />
          <div className="mt-12 space-y-6">
            {solutions.map((solution, index) => (
              <article
                key={solution.title}
                className={`overflow-hidden rounded-[32px] ${
                  index % 2 === 0 ? "bg-obsidian text-white" : "surface-card text-obsidian"
                }`}
              >
                <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.24em] ${
                        index % 2 === 0 ? "text-gold" : "text-charcoal/60"
                      }`}
                    >
                      Solution {index + 1}
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold">{solution.title}</h2>
                    <p
                      className={`mt-5 text-base leading-7 ${
                        index % 2 === 0 ? "text-white/72" : "text-charcoal/82"
                      }`}
                    >
                      {solution.description}
                    </p>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
                    <div
                      className={`rounded-[24px] p-6 ${
                        index % 2 === 0 ? "dark-card" : "border border-obsidian/10 bg-white"
                      }`}
                    >
                      <h3 className="text-lg font-semibold">Key benefits</h3>
                      <ul
                        className={`mt-4 space-y-3 text-sm leading-7 ${
                          index % 2 === 0 ? "text-white/72" : "text-charcoal/80"
                        }`}
                      >
                        {solution.benefits.map((benefit) => (
                          <li key={benefit}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                    <div
                      className={`rounded-[24px] p-6 ${
                        index % 2 === 0 ? "dark-card" : "border border-obsidian/10 bg-white"
                      }`}
                    >
                      <h3 className="text-lg font-semibold">Example scenarios</h3>
                      <ul
                        className={`mt-4 space-y-3 text-sm leading-7 ${
                          index % 2 === 0 ? "text-white/72" : "text-charcoal/80"
                        }`}
                      >
                        {solution.scenarios.map((scenario) => (
                          <li key={scenario}>{scenario}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-obsidian py-20 text-white sm:py-24">
        <Container>
          <SectionIntro
            eyebrow="What Is Included"
            title="Every solution is built around business execution."
            description="Kaizen AI systems are designed with workflow logic, escalation rules, integrations, and continuous optimization in mind so they can support real operations, not just isolated tasks."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              "Business-specific workflow design",
              "Integration with your existing tools",
              "Ongoing refinement after launch"
            ].map((item) => (
              <div key={item} className="dark-card rounded-[28px] p-8 text-lg font-medium">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact">Discuss Your Workflow</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
