import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Arrow } from "./icons";
import d from "./design.module.css";

/** `primary` and `secondary` adapt to the surface; `solid` and `glass` are for artwork. */
type Variant = "primary" | "secondary" | "solid" | "glass";

export function ButtonLink({
  variant = "primary",
  arrow,
  className,
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link className={cn(d.button, d[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  arrow,
  className,
  children,
  ...rest
}: ComponentProps<"button"> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={cn(d.button, d[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

export function TextLink({ className, children, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link className={cn(d.textLink, className)} {...rest}>
      {children} <Arrow />
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className={d.eyebrow}>
      <i />
      {children}
    </p>
  );
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn(d.section, d.container, className)}>
      {children}
    </section>
  );
}

export function Heading({
  eyebrow,
  title,
  soft,
  lead,
  center,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  /** Second, quieter part of the headline. */
  soft?: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn(d.heading, center && d.center)} data-reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={d.title}>
        {title} {soft && <span className={d.soft}>{soft}</span>}
      </h2>
      {lead && <p className={d.lead}>{lead}</p>}
      {children}
    </div>
  );
}

/** Staggers a row of revealed items. */
export const delay = (i: number, perRow = 4) => ({ ["--delay" as string]: `${(i % perRow) * 70}ms` });
