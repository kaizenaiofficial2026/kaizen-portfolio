import { useCases } from "@/lib/site-content";
import { ButtonLink, Container, PageHero, SectionIntro } from "@/components/site-shell";

export const metadata = {
  title: "Use Cases | Kaizen AI",
  description: "See how Kaizen AI applies automation to customer calls, sales, support, and internal operations."
};

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Practical AI applications for business operations."
        description="Kaizen AI helps companies apply automation where repetitive work slows growth, service quality, and team efficiency."
        primaryCta={{ href: "/contact", label: "Explore Your Use Case" }}
        secondaryCta={{ href: "/solutions", label: "See Solution Areas" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionIntro
            eyebrow="Applied Automation"
            title="How different businesses can use AI today."
            description="Each use case starts with a real operational problem, then applies AI in a way that improves response time, consistency, and business output."
          />
          <div className="mt-12 grid gap-6">
            {useCases.map((item, index) => (
              <article
                key={item.title}
                className={`grid gap-6 rounded-[32px] p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10 ${
                  index % 2 === 0 ? "surface-card" : "bg-obsidian text-white"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.24em] ${
                      index % 2 === 0 ? "text-gold" : "text-gold"
                    }`}
                  >
                    Use Case {index + 1}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold">{item.title}</h2>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                  <div
                    className={`rounded-[24px] p-6 ${
                      index % 2 === 0 ? "border border-obsidian/10 bg-white" : "dark-card"
                    }`}
                  >
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">Problem</h3>
                    <p
                      className={`mt-4 text-sm leading-7 ${
                        index % 2 === 0 ? "text-charcoal/80" : "text-white/72"
                      }`}
                    >
                      {item.problem}
                    </p>
                  </div>
                  <div
                    className={`rounded-[24px] p-6 ${
                      index % 2 === 0 ? "border border-obsidian/10 bg-white" : "dark-card"
                    }`}
                  >
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                      AI Solution
                    </h3>
                    <p
                      className={`mt-4 text-sm leading-7 ${
                        index % 2 === 0 ? "text-charcoal/80" : "text-white/72"
                      }`}
                    >
                      {item.solution}
                    </p>
                  </div>
                  <div
                    className={`rounded-[24px] p-6 ${
                      index % 2 === 0 ? "border border-obsidian/10 bg-white" : "dark-card"
                    }`}
                  >
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                      Business Benefit
                    </h3>
                    <p
                      className={`mt-4 text-sm leading-7 ${
                        index % 2 === 0 ? "text-charcoal/80" : "text-white/72"
                      }`}
                    >
                      {item.benefit}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-obsidian py-20 text-white sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Where It Fits
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                AI can support revenue, service, and internal execution at the same time.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
                The strongest automation strategy is not isolated to one department. It connects
                customer-facing work with the systems behind it so the entire business moves faster.
              </p>
            </div>
            <div className="dark-card rounded-[30px] p-8">
              <ul className="space-y-4 text-base leading-7 text-white/72">
                <li>Sales and lead intake</li>
                <li>Customer support operations</li>
                <li>Internal approvals and coordination</li>
                <li>Employee enablement and knowledge access</li>
              </ul>
            </div>
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact">Book a Demo</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
