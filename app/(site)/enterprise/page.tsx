import type { Metadata } from "next";
import { Building2, FileCheck2, Handshake, KeyRound, LifeBuoy, Users } from "lucide-react";
import { principles } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Delivery, Industries, Page, PageHero, Panel } from "@/components/design/blocks";
import { ButtonLink, Heading, Section } from "@/components/design/primitives";
import { BriefBuilder } from "@/components/forms/brief-builder";
import d from "@/components/design/design.module.css";
import arc from "@/public/images/pages/arc.webp";
import building from "@/public/images/pages/building.webp";

export const metadata: Metadata = {
  title: "Enterprise & custom solutions",
  description: "Custom software and AI systems for companies — fixed scope, fixed outcome, one accountable partner. Scope your project and get an instant plan.",
};

const commitments = [
  [Handshake, "One accountable partner", "Strategy, design, engineering and operations under one contract."],
  [FileCheck2, "Fixed scope, fixed outcome", "Priced on results, not billable hours. No surprise invoices."],
  [KeyRound, "You own everything", "Source code, models, data and documentation are yours."],
  [Users, "Dedicated pod", "A stable team that learns your business and stays with it."],
  [LifeBuoy, "SLA-backed support", "Monitoring, incident response and continuous improvement."],
  [Building2, "Sovereign-friendly", "Deploy on-prem, in national cloud or anywhere you need."],
] as const;

export default function EnterprisePage() {
  return (
    <Page
      hero={
        <PageHero
          art={building}
          eyebrow="Custom solutions for companies"
          title="Built for your business."
          soft="Owned by you."
          lead="When off-the-shelf software doesn’t fit, we engineer the system that does — and stay to make it better."
        >
          <ButtonLink href="#brief" variant="solid" arrow>
            Scope my project
          </ButtonLink>
          <ButtonLink href="/contact#book" variant="glass">
            Book a call
          </ButtonLink>
        </PageHero>
      }
    >
      <Section id="brief">
        <Heading
          center
          eyebrow="Project planner"
          title="Your plan"
          soft="in four steps."
          lead="Tell us what you’re building. You'll get an instant recommendation — engagement, team and timeline — and a full proposal within two business days."
        />
        <div className={cn(d.headingBody, "mx-auto max-w-[calc(var(--u)*560)]")} data-reveal>
          <BriefBuilder />
        </div>
      </Section>

      <Section>
        <Panel art={arc} artClassName="object-[100%_0] opacity-70 [mask-image:linear-gradient(205deg,#000_8%,transparent_46%)]">
          <Heading eyebrow="Our commitments" title="What every" soft="client gets." />
          <ul className={cn(d.cells, d.headingBody, "sm:grid-cols-2 desk:grid-cols-3")}>
            {commitments.map(([Icon, t, x]) => (
              <li key={t} className={d.cell}>
                <span className={d.icon}>
                  <Icon strokeWidth={1.6} />
                </span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <Section>
        <Heading eyebrow="Delivery" title="Short cycles." soft="Working software from week one." />
        <Delivery />
        <ul className={cn(d.cells, d.headingBody, "sm:grid-cols-2 desk:grid-cols-3 desk:!mt-[calc(var(--u)*44)]")} data-reveal>
          {principles.map((p) => (
            <li key={p.name} className={d.cell}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading eyebrow="Sectors" title="Where we" soft="go deep." />
        <Industries />
      </Section>

      <CallToAction title={["Let’s engineer it."]} />
    </Page>
  );
}
