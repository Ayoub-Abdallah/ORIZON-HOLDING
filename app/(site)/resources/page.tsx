import type { Metadata } from "next";
import { resources } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Page, PageHero } from "@/components/design/blocks";
import { ButtonLink, Section } from "@/components/design/primitives";
import d from "@/components/design/design.module.css";
import servers from "@/public/images/pages/servers.webp";

export const metadata: Metadata = {
  title: "Resources",
  description: "Documentation, the Horizon Brief, research, newsroom and support from ORIZON.",
};

export default function ResourcesPage() {
  return (
    <Page
      hero={
        <PageHero
          art={servers}
          eyebrow="Resources"
          title="Everything you need."
          soft="In one place."
          lead="Documentation, notes, research and a direct line to the team."
        />
      }
    >
      <Section>
        <ul className={d.rows}>
          {resources.map((r, i) => (
            <li key={r.id} id={r.id} data-reveal className={cn(d.row, "scroll-mt-28 gap-x-8 gap-y-4 py-[calc(var(--u)*20)] desk:grid-cols-[calc(var(--u)*40)_1fr_1.35fr_calc(var(--u)*120)] desk:items-baseline")}>
              <span className={d.index}>0{i + 1}</span>
              <h2 className={d.title}>{r.name}</h2>
              <p className="max-w-[calc(var(--u)*270)] !text-[calc(var(--u)*10)]">{r.text}</p>
              <ButtonLink href={r.href} variant="secondary" arrow className="justify-self-start desk:justify-self-end">
                {r.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction title={["Can’t find it?", "Ask us."]} lead="The concierge answers in English, French or Arabic, and hands you to a person whenever you ask." />
    </Page>
  );
}
