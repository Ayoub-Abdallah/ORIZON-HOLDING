import Image from "next/image";
import Link from "next/link";
import planet from "@/public/images/landing/planet.webp";
import { AlgeriaIcon, Arrow, BarsIcon, ChipIcon, ShieldIcon } from "@/components/design/icons";
import { Pillars } from "@/components/design/blocks";
import d from "@/components/design/design.module.css";
import { RotatingWord } from "./rotating-word";
import s from "./landing.module.css";

const pillars = [
  {
    icon: ChipIcon,
    title: "Cutting-Edge AI",
    text: (
      <>
        <span>From research to </span>
        <span>real-world impact</span>
      </>
    ),
  },
  { icon: ShieldIcon, title: "Enterprise-Grade Security", text: "Your data. Our priority." },
  { icon: AlgeriaIcon, title: "Proudly Algerian", text: "Rooted locally. Built globally." },
  { icon: BarsIcon, title: "Real Business Impact", text: "From ideas to measurable results." },
];

const chapters = [
  { href: "#main", label: "Top" },
  { href: "#about", label: "About ORIZON" },
  { href: "#solutions", label: "Our solutions" },
  { href: "#impact", label: "Real impact" },
  { href: "#vision", label: "Our vision" },
  { href: "#start", label: "Start a project" },
];

export function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.sky} aria-hidden>
        <div className={s.planet}>
          <Image src={planet} alt="" priority sizes="(min-width: 1180px) 100vw, (min-width: 640px) 125vw, 190vw" quality={85} />
          <span className={s.sun} />
        </div>
        <span className={d.dawn} />
      </div>

      <div className={s.screen}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>
            <i />
            Intelligence engineered
          </p>
          <h1 className={s.headline}>
            <span>Engineering</span>
            <span>tomorrow,</span>
            <span className={s.headlineSoft}>
              together we <RotatingWord />
            </span>
          </h1>
          <p className={s.heroLead}>
            <span>ORIZON designs, builds and operates the AI and software </span>
            <span>modern organizations run on — so they don’t just work, they learn.</span>
          </p>
          <div className={s.actions}>
            <Link href="/enterprise#brief" className={`${s.button} ${s.solid}`}>
              Start a project <Arrow />
            </Link>
            <Link href="/solutions" className={`${s.button} ${s.glass}`}>
              Explore solutions
            </Link>
          </div>
        </div>

        <a href="#about" className={s.scroll}>
          <i aria-hidden />
          Scroll to explore
        </a>
      </div>

      <nav className={s.chapters} aria-label="Sections of this page">
        {chapters.map((c) => (
          <a key={c.href} href={c.href} aria-label={c.label} title={c.label} />
        ))}
      </nav>

      <div className={s.pillars}>
        <Pillars items={pillars} />
      </div>
    </section>
  );
}
