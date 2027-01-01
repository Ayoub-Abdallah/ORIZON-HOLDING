"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Menu, Search, X } from "lucide-react";
import { menu } from "@/lib/content";
import { Logo } from "@/components/logo";
import { Arrow, Chevron } from "@/components/design/icons";
import { openChat, openCommand } from "./reveal";
import s from "./chrome.module.css";

const LANGUAGE = "language";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawer(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setDrawer(false));
    const onPointer = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setOpen(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // Dropdowns follow the pointer on hover devices and toggle on click, tap or Enter everywhere.
  const dropdown = (name: string) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(name),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(null),
  });
  const trigger = (name: string) => ({
    type: "button" as const,
    "aria-expanded": open === name,
    onClick: (e: React.MouseEvent) => setOpen(open === name && e.detail === 0 ? null : name),
  });
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header ref={header} className={s.header} data-solid={scrolled || drawer || undefined}>
      <div className={s.bar}>
        <Link href="/" aria-label="ORIZON home" className={s.logo}>
          <Logo />
        </Link>

        <nav aria-label="Main" className={s.nav}>
          <ul>
            {menu.map((m) =>
              m.items ? (
                <li key={m.label} {...dropdown(m.label)}>
                  <button {...trigger(m.label)} data-active={isActive(m.href) || undefined}>
                    {m.label} <Chevron />
                  </button>
                  {open === m.label && (
                    <ul className={s.panel} data-wide={m.items.length > 5 || undefined}>
                      {m.items.map((i) => (
                        <li key={i.label}>
                          <Link href={i.href} onClick={() => setOpen(null)}>
                            {i.label}
                            <span>{i.hint}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={m.label}>
                  <Link href={m.href} data-active={isActive(m.href) || undefined}>
                    {m.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={s.tools}>
          <button type="button" className={s.search} onClick={openCommand} aria-label="Search (Ctrl K)" title="Search (Ctrl K)">
            <Search strokeWidth={2.2} />
          </button>
          <div className={s.language} {...dropdown(LANGUAGE)}>
            <button {...trigger(LANGUAGE)} aria-label="Language: English">
              EN <Chevron />
            </button>
            {open === LANGUAGE && (
              <ul className={s.panel}>
                <li>
                  <span aria-current="true">
                    English <Check />
                  </span>
                </li>
                {[
                  ["fr", "Français", "Discuter avec l’assistant"],
                  ["ar", "العربية", "تحدث مع المساعد"],
                ].map(([lang, name, hint]) => (
                  <li key={lang}>
                    <button type="button" lang={lang} onClick={() => (setOpen(null), openChat())}>
                      {name}
                      <span>{hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link href="/enterprise#brief" className={s.cta}>
            Start a project <Arrow />
          </Link>
          <button
            type="button"
            className={s.burger}
            onClick={() => setDrawer((v) => !v)}
            aria-expanded={drawer}
            aria-label={drawer ? "Close menu" : "Open menu"}
          >
            {drawer ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {drawer && (
        <nav aria-label="Mobile" className={s.drawer}>
          <ul>
            {[...menu, { label: "Contact", href: "/contact" }].map((m, i) => (
              <li key={m.label} className="fade-up" style={{ ["--delay" as string]: `${i * 40}ms` }}>
                <Link href={m.href} onClick={() => setDrawer(false)}>
                  {m.label} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/enterprise#brief" className={s.drawerCta} onClick={() => setDrawer(false)}>
            Start a project <Arrow />
          </Link>
        </nav>
      )}
    </header>
  );
}
