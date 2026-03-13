import { company, contactChannels } from "@/lib/site-content";
import { ButtonLink, Container, PageHero, SectionIntro } from "@/components/site-shell";

export const metadata = {
  title: "Contact | Kaizen AI",
  description: "Contact Kaizen AI to explore AI automation, consultations, and tailored demos."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Start the conversation about AI automation."
        description="Whether you want to automate calls, streamline workflows, or deploy an AI assistant, Kaizen AI can help you map the right next step."
        primaryCta={{ href: `mailto:${company.email}`, label: "Email Kaizen AI" }}
        secondaryCta={{ href: "/solutions", label: "Review Solutions" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionIntro
                eyebrow="Let's Explore It"
                title="Tell us where operations feel slow, manual, or disconnected."
                description="Share your current process, the systems you use, and the outcomes you want. We will help identify where AI can remove friction and create measurable value."
              />
              <div className="mt-10 space-y-4">
                {contactChannels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    className="surface-card flex items-center justify-between rounded-[24px] px-6 py-5 transition hover:-translate-y-0.5"
                  >
                    <span className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                      {channel.label}
                    </span>
                    <span className="text-sm font-medium text-obsidian">{channel.value}</span>
                  </a>
                ))}
              </div>
              <div className="mt-10 rounded-[28px] bg-obsidian p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                  Closing Note
                </p>
                <p className="mt-4 text-base leading-7 text-white/72">
                  Kaizen AI exists to help businesses improve through thoughtful automation,
                  intelligent systems, and continuous operational progress.
                </p>
              </div>
            </div>

            <div className="surface-card rounded-[32px] p-8 sm:p-10" id="contact-form">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Contact Form
              </p>
              <h2 className="mt-4 text-3xl font-semibold">Request a consultation or demo.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-charcoal/78">
                Use the form below to share your needs. For immediate outreach, you can also email{" "}
                <a className="font-semibold text-obsidian underline decoration-gold/70" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                .
              </p>

              <form action={`mailto:${company.email}`} method="post" className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-charcoal">Name</span>
                    <input
                      type="text"
                      name="name"
                      className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-charcoal">Company</span>
                    <input
                      type="text"
                      name="company"
                      className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold"
                      placeholder="Company name"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-charcoal">Email</span>
                    <input
                      type="email"
                      name="email"
                      className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold"
                      placeholder="you@company.com"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-charcoal">Interest</span>
                    <input
                      type="text"
                      name="interest"
                      className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold"
                      placeholder="Call agents, automation, assistants"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-charcoal">How can we help?</span>
                  <textarea
                    name="message"
                    rows="6"
                    className="w-full rounded-[24px] border border-obsidian/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold"
                    placeholder="Describe your workflow, pain points, or what you want to automate."
                  />
                </label>

                <div className="flex flex-wrap gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white transition hover:bg-charcoal"
                  >
                    Send Inquiry
                  </button>
                  <ButtonLink href={`mailto:${company.email}`} variant="dark">
                    Book a Demo by Email
                  </ButtonLink>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
