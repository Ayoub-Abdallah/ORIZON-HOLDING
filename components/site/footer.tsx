import Link from "next/link";
import { footerLinks, social } from "@/lib/content";
import { Logo } from "@/components/logo";
import { SocialIcon, type SocialName } from "@/components/design/icons";
import { Subscribe } from "@/components/forms/subscribe";
import s from "./chrome.module.css";

const networks: [SocialName, string][] = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["youtube", "YouTube"],
  ["x", "X"],
];

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footerTop}>
        <div className={s.brand}>
          <Link href="/" aria-label="ORIZON home">
            <Logo />
          </Link>
          <p>Intelligence Engineered</p>
        </div>

        <nav aria-label="Footer" className={s.columns}>
          {footerLinks.map((c) => (
            <div key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div id="newsletter" className={s.loop}>
          <h2>Stay in the loop</h2>
          <p>Get the latest updates from ORIZON.</p>
          <Subscribe />
          <ul className={s.social}>
            {networks.map(([name, label]) => (
              <li key={name}>
                {social[name] ? (
                  <a href={social[name]} target="_blank" rel="noreferrer" aria-label={`ORIZON on ${label}`}>
                    <SocialIcon name={name} />
                  </a>
                ) : (
                  <SocialIcon name={name} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.legal}>
        <p>© {new Date().getFullYear()} ORIZON. All rights reserved.</p>
        <p>
          Algeria <i aria-hidden>•</i> Global
        </p>
      </div>
    </footer>
  );
}
