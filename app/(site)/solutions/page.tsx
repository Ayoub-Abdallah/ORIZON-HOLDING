import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { divisions } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Industries, Offers, Page, PageHero } from "@/components/design/blocks";
import { divisionArt } from "@/components/design/divisions";
import { Arrow } from "@/components/design/icons";
import { ButtonLink, Heading, Section } from "@/components/design/primitives";
import d from "@/components/design/design.module.css";
import colonnade from "@/public/images/pages/colonnade.webp";
import network from "@/public/images/pages/network.webp";
import products from "@/public/images/pages/products.webp";
import servers from "@/public/images/pages/servers.webp";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Seven integrated divisions — AI & LLMs, software engineering, digital products, data, cloud, cybersecurity and enterprise systems.",
};

const layers = [
  { layer: "Surface", name: "Digital products & enterprise systems", tags: ["Apps", "Web", "Platforms"], art: products, position: "100% 22%" },
  { layer: "Core", name: "Intelligence, data & software engineering", tags: ["AI", "LLM", "Data", "Code"], art: network, position: "60% 34%" },
  { layer: "Foundation", name: "Cloud, infrastructure & security", tags: ["Cloud", "Trust"], art: servers, position: "100% 30%" },
];

export default function SolutionsPage() {
  return (
    <Page
      hero={
        <PageHero
          art={colonnade}
          eyebrow="Solutions"
          title="Seven divisions."
          soft="One standard."
          lead="A dashboard needs data; data invites intelligence; intelligence demands security. One relationship with ORIZON covers the whole stack."
        >
          <ButtonLink href="/enterprise#brief" variant="solid" arrow>
            Scope a project
          </ButtonLink>
          <ButtonLink href="#divisions" variant="glass">
            Browse divisions
          </ButtonLink>
        </PageHero>
      }
    >
      <Section className={cn(d.split, "items-center gap-10 desk:grid-cols-[0.82fr_1fr]")}>
        <Heading
          eyebrow="The capability architecture"
          title="We own"
          soft="the whole stack."
          lead="Each layer opens the door to the next — so every engagement can grow without changing partners."
        />
        <ul className={d.tiles}>
          {layers.map((l, i) => (
            <li key={l.layer} data-reveal style={{ ["--delay" as string]: `${i * 90}ms` }}>
              <div className={cn(d.panel, d.night, "flex min-h-[calc(var(--u)*72)] flex-wrap items-end justify-between gap-x-6 gap-y-3 p-[calc(var(--u)*14)]")}>
                <Image src={l.art} alt="" className={cn(d.panelArt, "opacity-80 [mask-image:linear-gradient(90deg,transparent_30%,#000_75%)]")} style={{ objectPosition: l.position }} sizes="(min-width: 1180px) 50vw, 100vw" />
                <div>
                  <p className={d.index}>{l.layer}</p>
                  <h3 className="mt-2 text-[calc(var(--u)*11.4)] font-semibold leading-tight tracking-[-0.042em]">{l.name}</h3>
                </div>
                <ul className={d.tags}>
                  {l.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="divisions">
        <Heading eyebrow="Divisions" title="Available now." lead="Every division is staffed, productized and ready to start." />
        <ul className={cn(d.rows, d.headingBody)}>
          {divisions.map((x) => (
            <li key={x.slug} data-reveal>
              <Link
                href={`/solutions/${x.slug}`}
                className={cn(d.row, "gap-x-6 gap-y-5 py-[calc(var(--u)*11)] sm:grid-cols-[calc(var(--u)*120)_1fr] desk:grid-cols-[calc(var(--u)*128)_1fr_1.7fr_auto] desk:gap-x-[calc(var(--u)*20)]")}
              >
                <span className={cn(d.thumb, "aspect-[16/9]")}>
                  <Image src={divisionArt[x.slug].thumb} alt="" sizes="(min-width: 640px) 320px, 100vw" quality={85} />
                </span>
                <span>
                  <span className={d.index}>{x.index}</span>
                  <h3 className="mt-1 !text-[calc(var(--u)*15)] !font-normal">{x.name}</h3>
                  <p className="mt-1">{x.kicker}</p>
                </span>
                <ul className="grid gap-x-6 gap-y-1.5 text-[calc(var(--u)*8.7)] leading-snug text-muted sm:col-span-2 sm:grid-cols-2 desk:col-span-1">
                  {x.deliver.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <span className={cn(d.ring, "max-desk:!hidden")}>
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading
          eyebrow="Engagement models"
          title="Productized offers."
          soft="Clear outcomes."
          lead="Land with a Sprint or a Build, then expand into a platform, a subscription or a full program."
        />
        <Offers />
      </Section>

      <Section>
        <Heading eyebrow="Industries" title="Built for" soft="high-stakes sectors." />
        <Industries />
      </Section>

      <CallToAction title={["Find the right", "starting point."]} lead="Twenty minutes with an engineer is usually enough to know." />
    </Page>
  );
}
