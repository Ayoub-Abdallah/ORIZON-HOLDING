import Image from "next/image";
import Link from "next/link";
import { clients, stats } from "@/lib/content";
import ai from "@/public/images/landing/ai.webp";
import building from "@/public/images/landing/building.webp";
import cloud from "@/public/images/landing/cloud.webp";
import data from "@/public/images/landing/data.webp";
import erp from "@/public/images/landing/erp.webp";
import security from "@/public/images/landing/security.webp";
import servers from "@/public/images/landing/servers.webp";
import software from "@/public/images/landing/software.webp";
import vision from "@/public/images/landing/vision.webp";
import { Building2, Ellipsis, HeartPulse, Landmark, RadioTower, Zap } from "lucide-react";
import { CallToAction } from "@/components/design/blocks";
import { ButtonLink } from "@/components/design/primitives";
import { FilmButton } from "./film";
import { Arrow } from "@/components/design/icons";
import { Voices } from "./voices";
import s from "./landing.module.css";

export function About() {
  return (
    <section id="about" className={s.about}>
      <div className={s.aboutFilm} data-reveal>
        <Image src={building} alt="Curved atrium of a modern headquarters at dusk" sizes="(min-width: 1180px) 37vw, 100vw" quality={85} />
        <FilmButton className={s.playGlass} />
      </div>

      <div className={s.aboutCopy} data-reveal>
        <p className={s.eyebrow}>
          About ORIZON
          <i />
        </p>
        <hr />
        <h2 className={s.title}>A Complete Intelligence Stack</h2>
        <p className={s.lead}>
          <span>Modular, scalable and ready for your business. </span>
          <span>From AI platforms to enterprise solutions, ORIZON </span>
          <span>turns complexity into clarity.</span>
        </p>
        <Link href="/solutions" className={`${s.button} ${s.outline}`}>
          Discover our solutions <Arrow />
        </Link>
      </div>

      <dl className={s.stats} data-reveal>
        {stats.map((x) => (
          <div key={x.label}>
            <dt>{x.label}</dt>
            <dd>{x.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const solutions = [
  { name: "Enterprise AI Platform", href: "/solutions/intelligence", image: ai },
  { name: "Software Engineering", href: "/solutions/software-engineering", image: software },
  { name: "Data & Platforms", href: "/solutions/data-platforms", image: data },
  { name: "Cloud & Infrastructure", href: "/solutions/cloud-infrastructure", image: cloud },
  { name: "Cybersecurity & Trust", href: "/solutions/cybersecurity", image: security },
  { name: "Business ERP Suite", href: "/solutions/enterprise-systems", image: erp },
];

export function Solutions() {
  return (
    <section id="solutions" className={s.solutions}>
      <div className={s.solutionsCopy} data-reveal>
        <p className={s.eyebrow}>
          <i />
          Our solutions
        </p>
        <h2 className={s.title}>Built for what’s next.</h2>
        <p className={s.lead}>Powerful solutions across domains, designed to help you innovate, operate and grow.</p>
        <Link href="/solutions" className={s.textLink}>
          Explore all solutions <Arrow />
        </Link>
      </div>

      <ul className={s.cards}>
        {solutions.map((x, i) => (
          <li key={x.name} data-reveal style={{ ["--delay" as string]: `${(i % 3) * 70}ms` }}>
            <Link href={x.href}>
              <Image src={x.image} alt="" sizes="(min-width: 1180px) 20vw, (min-width: 640px) 50vw, 100vw" quality={85} />
              <span className={s.cardArrow}>
                <Arrow />
              </span>
              <span className={s.cardName}>
                {x.name} <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const sectors = [
  { name: "Finance", icon: Landmark },
  { name: "Health", icon: HeartPulse },
  { name: "Telecom", icon: RadioTower },
  { name: "Energy", icon: Zap },
  { name: "Public", icon: Building2 },
];

export function Impact() {
  return (
    <section id="impact" className={s.impact}>
      <div className={s.impactFilm} data-reveal>
        <Image src={servers} alt="Monolithic server hall with illuminated panels" sizes="(min-width: 1180px) 34vw, 100vw" quality={85} />
        <Link href="/ai" className={s.ringArrow} aria-label="Explore our AI solutions">
          <Arrow />
        </Link>
        <FilmButton className={s.playSolid} />
      </div>

      <div className={s.impactCopy} data-reveal>
        <p className={s.overline}>Real impact</p>
        <h2 className={s.subtitle}>Trusted by forward-thinking organizations.</h2>
        <p className={s.small}>From enterprises to institutions, ORIZON helps them turn data into decisions.</p>
        <Link href="/ai#catalog" className={s.textLink}>
          Explore use cases <Arrow />
        </Link>
      </div>

      <ul className={s.marks} data-reveal>
        {clients.length > 0
          ? clients.map((c) => (
              <li key={c.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt={c.name} loading="lazy" />
              </li>
            ))
          : sectors.map(({ name, icon: Icon }) => (
              <li key={name}>
                <Icon strokeWidth={1.75} aria-hidden />
                {name}
              </li>
            ))}
        <li>
          <Link href="/enterprise" aria-label="All the sectors we serve">
            <Ellipsis aria-hidden />
          </Link>
        </li>
      </ul>
    </section>
  );
}

export function Vision() {
  return (
    <section id="vision" className={s.vision}>
      <div className={s.visionInner}>
        <Image src={vision} alt="" sizes="(min-width: 1180px) 60vw, 100vw" quality={85} />
        <Voices />
      </div>
    </section>
  );
}

export function StartProject() {
  return (
    <CallToAction id="start" title={["Ready to turn ideas", "into intelligent solutions?"]} lead="Partner with ORIZON — AI engineering for what’s next.">
      <ButtonLink href="/enterprise#brief" variant="solid" arrow>
        Start a project
      </ButtonLink>
    </CallToAction>
  );
}
