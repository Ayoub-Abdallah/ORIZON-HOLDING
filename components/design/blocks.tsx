import Image, { type StaticImageData } from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Building2, Factory, HeartPulse, Landmark, RadioTower, ShoppingBag, Truck, Zap } from "lucide-react";
import { deliverySteps, industries, offers } from "@/lib/content";
import { cn } from "@/lib/utils";
import horizon from "@/public/images/landing/horizon.webp";
import arc from "@/public/images/pages/arc.webp";
import { ChatButton } from "./chat-button";
import { ButtonLink, Eyebrow, delay } from "./primitives";
import d from "./design.module.css";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Wrapper every inner page sits in: dark hero on top, daylight below. */
export function Page({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <div className={d.page}>
      {hero}
      <div className={d.daylight}>{children}</div>
    </div>
  );
}

export function PageHero({
  art,
  eyebrow,
  title,
  soft,
  lead,
  pillars,
  children,
}: {
  art: StaticImageData;
  eyebrow: string;
  title: string;
  soft?: string;
  lead: string;
  pillars?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={cn(d.hero, d.night)}>
      <div className={d.sky} aria-hidden>
        <Image src={art} alt="" priority quality={85} sizes="(min-width: 1180px) 100vw, 165vw" />
        <span className={d.dawn} />
      </div>
      <div className={d.heroInner} data-pillars={pillars ? true : undefined}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={d.heroTitle} data-long={title.length + (soft?.length ?? 0) > 46 || undefined}>
          {title} {soft && <span>{soft}</span>}
        </h1>
        <p className={d.heroLead}>{lead}</p>
        {children && <div className={d.actions}>{children}</div>}
      </div>
      {pillars && <div className={d.heroPillars}>{pillars}</div>}
    </section>
  );
}

/** Four glass cards at the night-to-day line. */
export function Pillars({ items }: { items: { icon: Icon; title: string; text: ReactNode; href?: string }[] }) {
  return (
    <ul className={d.pillars}>
      {items.map(({ icon: Icon, title, text, href }) => (
        <li key={title}>
          <span className={d.badge}>
            <Icon />
          </span>
          <h2>{title}</h2>
          <p>
            {href ? (
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="after:absolute after:inset-0">
                {text}
              </a>
            ) : (
              text
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Panel({
  art,
  artClassName,
  className,
  children,
}: {
  art?: StaticImageData;
  artClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(d.panel, d.night, className)} data-pad data-reveal>
      {art && <Image src={art} alt="" className={cn(d.panelArt, artClassName)} sizes="(min-width: 1180px) 92vw, 160vw" quality={85} />}
      {children}
    </div>
  );
}

export function Steps({ items, className }: { items: { label: string; name: string; text: string }[]; className?: string }) {
  return (
    <ol className={cn(d.steps, d.headingBody, className)}>
      {items.map((s, i) => (
        <li key={s.label} className={d.step} data-reveal style={delay(i, 5)}>
          <i aria-hidden />
          <span className={d.index}>{s.label}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Delivery() {
  return <Steps className="desk:grid-cols-5" items={deliverySteps.map((s) => ({ label: s.step, name: s.name, text: s.text }))} />;
}

const industryIcons: Icon[] = [Landmark, HeartPulse, Zap, RadioTower, ShoppingBag, Truck, Building2, Factory];

export function Industries() {
  return (
    <ul className={cn(d.cells, d.headingBody, "grid-cols-2 desk:grid-cols-4")}>
      {industries.map((x, i) => {
        const Icon = industryIcons[i];
        return (
          <li key={x.name} className={d.cell} data-reveal style={delay(i)}>
            <span className={d.icon}>
              <Icon strokeWidth={1.6} />
            </span>
            <h3>{x.name}</h3>
            <p>{x.focus}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function Offers() {
  return (
    <ul className={cn(d.tiles, d.headingBody, "sm:grid-cols-2 desk:grid-cols-3")}>
      {offers.map((o, i) => (
        <li key={o.name} data-reveal style={delay(i, 3)}>
          <div className={cn(d.tile, o.highlight ? cn(d.panel, d.night) : d.glassCard)}>
            {o.highlight && <Image src={arc} alt="" className={cn(d.panelArt, "object-[100%_0] opacity-60 [mask-image:linear-gradient(100deg,transparent_45%,#000)]")} sizes="(min-width: 1180px) 33vw, 100vw" />}
            <div className="flex items-center justify-between gap-3">
              <h3>{o.name}</h3>
              {o.highlight && (
                <ul className={d.tags}>
                  <li>{o.highlight}</li>
                </ul>
              )}
            </div>
            <p className="mt-2 flex-1">{o.what}</p>
            <p className={cn(d.index, "mt-[calc(var(--u)*16)]")}>{o.engagement}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CallToAction({
  id,
  overline = "Let’s build together",
  title,
  lead = "Tell us where you want to go. We’ll come back with a plan, a team and a fixed outcome.",
  children,
}: {
  id?: string;
  overline?: string;
  /** One entry per line on wide screens. */
  title: string[];
  lead?: string;
  /** Replaces the default "Book a call" and concierge buttons. */
  children?: ReactNode;
}) {
  return (
    <section id={id} className={d.cta}>
      <div data-reveal>
        <Image src={horizon} alt="" sizes="100vw" quality={85} />
        <p className={d.overline}>{overline}</p>
        <h2 className={d.title}>
          {title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p className={d.ctaLead}>{lead}</p>
        <div className={d.ctaActions}>
          {children ?? (
            <>
              <ButtonLink href="/contact#book" variant="solid" arrow>
                Book a call
              </ButtonLink>
              <ChatButton />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
