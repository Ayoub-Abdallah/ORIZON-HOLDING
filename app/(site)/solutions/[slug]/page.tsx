import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { divisions } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Delivery, Page, PageHero } from "@/components/design/blocks";
import { divisionArt } from "@/components/design/divisions";
import { Arrow } from "@/components/design/icons";
import { ButtonLink, Eyebrow, Heading, Section, TextLink } from "@/components/design/primitives";
import d from "@/components/design/design.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const x = divisions.find((v) => v.slug === slug);
  return x ? { title: x.name, description: x.summary } : {};
}

export default async function DivisionPage({ params }: Props) {
  const { slug } = await params;
  const index = divisions.findIndex((v) => v.slug === slug);
  if (index === -1) notFound();
  const x = divisions[index];
  const next = divisions[(index + 1) % divisions.length];
  const topic = x.slug === "intelligence" ? "AI solution" : "Custom software";

  return (
    <Page
      hero={
        <PageHero art={divisionArt[x.slug].hero} eyebrow={`Division ${x.index}`} title={x.name} lead={x.summary}>
          <ButtonLink href={`/contact?topic=${encodeURIComponent(topic)}`} variant="solid" arrow>
            Talk to this team
          </ButtonLink>
          <ButtonLink href="/enterprise#brief" variant="glass">
            Scope a project
          </ButtonLink>
        </PageHero>
      }
    >
      <Section className={cn(d.split, "gap-10 desk:grid-cols-[1fr_1.18fr] desk:gap-[calc(var(--u)*30)]")}>
        <div data-reveal>
          <Heading eyebrow="What we deliver" title={x.kicker} />
          <ul className={cn(d.checks, "mt-[calc(var(--u)*20)]")}>
            {x.deliver.map((t) => (
              <li key={t} className="border-t border-line py-[calc(var(--u)*8)] last:border-b">
                <Check strokeWidth={2.2} /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className={cn(d.panel, d.night, "flex flex-col justify-between gap-12")} data-pad data-reveal>
          <Image src={divisionArt[x.slug].hero} alt="" className={cn(d.panelArt, "scale-110 opacity-50 blur-[2px]")} style={{ objectPosition: "100% 20%" }} sizes="(min-width: 1180px) 50vw, 100vw" />
          <div>
            <Eyebrow>The client outcome</Eyebrow>
            <ol className="mt-[calc(var(--u)*18)] grid gap-[calc(var(--u)*13)]">
              {x.outcomes.map((t, i) => (
                <li key={t} className="flex items-baseline gap-5">
                  <span className={d.index}>0{i + 1}</span>
                  <span className="text-[calc(var(--u)*17)] leading-[1.15] tracking-[-0.045em]">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className={d.tags}>
            {x.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="How we deliver" title="One method," soft="every division." />
        <Delivery />
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <Eyebrow>Next division</Eyebrow>
          <TextLink href="/solutions">All solutions</TextLink>
        </div>
        <Link href={`/solutions/${next.slug}`} data-reveal className={cn(d.panel, d.night, "mt-5 flex min-h-[calc(var(--u)*104)] items-center justify-between gap-6")} data-pad>
          <Image src={divisionArt[next.slug].hero} alt="" className={cn(d.panelArt, "opacity-90")} style={{ objectPosition: "100% 24%" }} sizes="(min-width: 1180px) 92vw, 160vw" quality={85} />
          <span>
            <span className={d.index}>{next.index}</span>
            <span className={cn(d.title, "mt-1 block")}>{next.name}</span>
            <span className={cn(d.small, "mt-1 block !text-white/75")}>{next.kicker}</span>
          </span>
          <span className={d.ring}>
            <Arrow />
          </span>
        </Link>
      </Section>

      <CallToAction title={["Let’s build", "what’s next."]} />
    </Page>
  );
}
