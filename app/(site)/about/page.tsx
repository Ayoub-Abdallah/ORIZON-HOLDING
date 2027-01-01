import type { Metadata } from "next";
import Image from "next/image";
import { founder, principles, site, values } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Page, PageHero, Panel } from "@/components/design/blocks";
import { ButtonLink, Eyebrow, Heading, Section, delay } from "@/components/design/primitives";
import { Logo } from "@/components/logo";
import d from "@/components/design/design.module.css";
import broad from "@/public/images/pages/broad.webp";
import colonnade from "@/public/images/pages/colonnade.webp";
import network from "@/public/images/pages/network.webp";
import sunrise from "@/public/images/pages/sunrise.webp";

export const metadata: Metadata = {
  title: "Company",
  description: "ORIZON is a technology group engineering software and intelligence for the organizations that run the world.",
};

const missions = [
  ["Solve whole problems", "End-to-end ownership — from strategy and design to build, deployment and lifelong operation."],
  ["Embed intelligence", "Every system is made to learn and improve, turning data into compounding advantage."],
  ["Earn absolute trust", "Security, reliability and integrity are preconditions for everything we ship."],
];

const manifesto = [
  "We believe the horizon is not a limit — it is an invitation.",
  "We believe intelligence, well engineered, is the most powerful lever humanity has ever held.",
  "We believe in building over talking, in trust over hype, in impact over noise.",
  "We are ORIZON. We engineer beyond the horizon.",
];

const statement = "mt-[calc(var(--u)*16)] text-[calc(var(--u)*20)] leading-[1.14] tracking-[-0.045em] text-balance";

export default function AboutPage() {
  return (
    <Page
      hero={
        <PageHero
          art={sunrise}
          eyebrow={`Est. ${site.founded} · ${site.address.city}`}
          title="We are the engineers of"
          soft="the intelligent future."
          lead="ORIZON designs, builds and operates the software and systems modern organizations run on — and layers intelligence into every one, so they don’t just work: they learn, adapt and accelerate."
        />
      }
    >
      <Section>
        <div className={cn(d.tiles, "desk:grid-cols-2")}>
          <div className={cn(d.glassCard, "min-h-[calc(var(--u)*150)] p-[calc(var(--u)*24)]")} data-reveal>
            <Eyebrow>Our vision</Eyebrow>
            <p className={statement}>A world where the most important systems run on intelligence you can trust.</p>
          </div>
          <div className={cn(d.panel, d.night, "min-h-[calc(var(--u)*150)] !rounded-[calc(var(--u)*6)] p-[calc(var(--u)*24)]")} data-reveal style={{ ["--delay" as string]: "100ms" }}>
            <Image src={network} alt="" className={cn(d.panelArt, "opacity-70 [mask-image:linear-gradient(100deg,transparent_25%,#000)]")} style={{ objectPosition: "40% 20%" }} sizes="(min-width: 1180px) 50vw, 100vw" />
            <Eyebrow>Our mission</Eyebrow>
            <p className={statement}>Engineer software and intelligence that make organizations measurably more capable.</p>
            <p className="mt-4 max-w-md text-[calc(var(--u)*8.9)] leading-normal text-muted">
              Delivered with a standard of craft and trust that becomes the industry&apos;s benchmark.
            </p>
          </div>
        </div>
        <ul className={cn(d.cells, d.headingBody, "sm:grid-cols-3")}>
          {missions.map(([t, x], i) => (
            <li key={t} className={d.cell} data-reveal style={delay(i)}>
              <p className={d.index}>0{i + 1}</p>
              <h3>{t}</h3>
              <p>{x}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading
          eyebrow="Brand essence & values"
          title="Five principles."
          soft="One standard."
          lead="Values are only real when they decide behaviour under pressure. These are the filters every hire, product and program must pass."
        />
        <ul className={cn(d.rows, d.headingBody)}>
          {values.map((v, i) => (
            <li key={v.name} data-reveal className={cn(d.row, "gap-x-8 gap-y-3 py-[calc(var(--u)*14)] desk:grid-cols-[calc(var(--u)*40)_1fr_1.35fr] desk:items-baseline")}>
              <span className={d.index}>0{i + 1}</span>
              <h3 className="!text-[calc(var(--u)*20)] !font-normal">{v.name}</h3>
              <div>
                <p className="!text-[calc(var(--u)*10)] font-semibold !text-fg">{v.line}</p>
                <p className="mt-1.5">{v.depth}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className={cn(d.split, "gap-10 desk:grid-cols-[calc(var(--u)*232)_1fr] desk:gap-[calc(var(--u)*34)]")}>
        <div className={cn(d.panel, d.night, "flex min-h-[calc(var(--u)*250)] flex-col justify-between")} data-pad data-reveal>
          <Image src={colonnade} alt="" className={d.panelArt} style={{ objectPosition: "88% 10%" }} sizes="(min-width: 1180px) 33vw, 100vw" />
          <div>
            <Logo className="h-auto w-[calc(var(--u)*72)] opacity-80" />
          </div>
          <div>
            <p className="text-[calc(var(--u)*14)] leading-tight tracking-[-0.045em]">{founder.name}</p>
            <p className="mt-1.5 text-[calc(var(--u)*8.9)] text-muted">{founder.role}</p>
            <p className="mt-4 text-[calc(var(--u)*8)] leading-normal text-faint">{founder.credentials}</p>
          </div>
        </div>
        <div data-reveal style={{ ["--delay" as string]: "100ms" }}>
          <Eyebrow>A word from the founder</Eyebrow>
          <blockquote className={cn(d.title, "mt-[calc(var(--u)*13)] max-desk:text-[2.1rem]")}>“{founder.quote}”</blockquote>
          <div className={cn(d.lead, "mt-[calc(var(--u)*15)] grid max-w-[calc(var(--u)*400)] gap-4 text-muted")}>
            {founder.letter.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-[calc(var(--u)*9.4)] font-semibold">— Ayoub A. Ben Chahla</p>
        </div>
      </Section>

      <Section>
        <Panel art={broad} artClassName="!top-[29%] desk:!top-[22%] [mask-image:linear-gradient(transparent,#000_22%)]">
          <Eyebrow>The ORIZON manifesto</Eyebrow>
          <div className="mt-[calc(var(--u)*20)] grid max-w-[calc(var(--u)*440)] gap-[calc(var(--u)*13)] pb-[calc(var(--u)*110)]">
            {manifesto.map((line, i) => (
              <p
                key={line}
                data-reveal
                style={{ ["--delay" as string]: `${i * 90}ms` }}
                className={cn("text-[calc(var(--u)*20)] leading-[1.14] tracking-[-0.045em] text-balance", i < manifesto.length - 1 && "text-white/70")}
              >
                {line}
              </p>
            ))}
          </div>
        </Panel>
      </Section>

      <Section>
        <Heading eyebrow="Operating principles" title="The rules that" soft="decide everything." />
        <ul className={cn(d.cells, d.headingBody, "sm:grid-cols-2 desk:grid-cols-3")}>
          {principles.map((p, i) => (
            <li key={p.name} className={d.cell} data-reveal style={delay(i, 3)}>
              <p className={d.index}>0{i + 1}</p>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-[calc(var(--u)*26)] flex flex-wrap gap-3">
          <ButtonLink href="/careers" arrow>
            Join the team
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Section>

      <CallToAction title={["Let’s build", "what’s next."]} />
    </Page>
  );
}
