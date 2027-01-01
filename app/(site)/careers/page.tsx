import type { Metadata } from "next";
import { roles, values } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Page, PageHero } from "@/components/design/blocks";
import { Arrow } from "@/components/design/icons";
import { ButtonLink, Heading, Section } from "@/components/design/primitives";
import { ApplicationForm } from "@/components/forms/application-form";
import d from "@/components/design/design.module.css";
import arc from "@/public/images/pages/arc.webp";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join ORIZON — build AI and software that matters, with a small team held to an uncompromising standard.",
};

export default function CareersPage() {
  return (
    <Page
      hero={
        <PageHero
          art={arc}
          eyebrow="Careers"
          title="Build the systems"
          soft="that move the world."
          lead="Small teams, clear owners, short cycles. We hire people who compound — and give them the hardest, most meaningful problems we can find."
        >
          <ButtonLink href="#roles" variant="solid" arrow>
            See open roles
          </ButtonLink>
        </PageHero>
      }
    >
      <Section id="roles">
        <Heading eyebrow="Open roles" title="Where you" soft="could fit." />
        <ul className={cn(d.rows, d.headingBody)}>
          {roles.map((r) => (
            <li key={r.title} data-reveal>
              <a href="#apply" className={cn(d.row, "grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-[calc(var(--u)*11)] desk:grid-cols-[1.4fr_1fr_1fr_auto]")}>
                <h3 className="!text-[calc(var(--u)*14)] !font-normal">{r.title}</h3>
                <p className="col-start-1 desk:col-start-auto">{r.team}</p>
                <p className="col-start-1 desk:col-start-auto">{r.type}</p>
                <span className={cn(d.ring, "col-start-2 row-span-3 row-start-1 desk:col-start-auto desk:row-auto")}>
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section className={cn(d.split, "gap-10 pb-[calc(var(--u)*60)] desk:grid-cols-[1fr_1.35fr] desk:gap-[calc(var(--u)*36)]")}>
        <div>
          <Heading
            eyebrow="Apply"
            title="Show us what"
            soft="you’ve built."
            lead="No cover-letter theatre. A link to your work and a few honest lines go a long way."
          />
          <ul className="mt-[calc(var(--u)*20)]" data-reveal>
            {values.map((v) => (
              <li key={v.name} className="border-t border-line py-[calc(var(--u)*7)] text-[calc(var(--u)*8.9)] leading-normal text-muted last:border-b">
                <strong className="font-semibold text-fg">{v.name}.</strong> {v.line}
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(d.glassCard, "p-6 md:p-10")} data-reveal>
          <ApplicationForm />
        </div>
      </Section>
    </Page>
  );
}
