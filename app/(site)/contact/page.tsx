import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Page, PageHero, Panel, Pillars } from "@/components/design/blocks";
import { ChatButton } from "@/components/design/chat-button";
import { ButtonLink, Heading, Section } from "@/components/design/primitives";
import { BookingWidget } from "@/components/forms/booking";
import { ContactForm } from "@/components/forms/contact-form";
import d from "@/components/design/design.module.css";
import broad from "@/public/images/pages/broad.webp";
import colonnade from "@/public/images/pages/colonnade.webp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ORIZON — ${site.email} · ${site.phone} · ${site.address.line1}, ${site.address.city}.`,
};

const [mailbox, domain] = site.email.split("@");

const channels = [
  {
    icon: Mail,
    title: "Email",
    // Breaks before the @ on narrow phones.
    text: (
      <>
        {mailbox}
        <wbr />@{domain}
      </>
    ),
    href: `mailto:${site.email}`,
  },
  { icon: Phone, title: "Phone", text: site.phone, href: `tel:${site.phoneHref}` },
  { icon: MessageCircle, title: "WhatsApp", text: site.phone, href: site.whatsapp },
  { icon: MapPin, title: "Office", text: `${site.address.line1}, ${site.address.city}`, href: site.address.mapUrl },
];

export default function ContactPage() {
  return (
    <Page
      hero={
        <PageHero
          art={broad}
          eyebrow="Contact"
          title="Let’s talk about"
          soft="what you’re building."
          lead="Write to us, book a call, or chat right now. An engineer — not a salesperson — will answer."
          pillars={<Pillars items={channels} />}
        >
          <ChatButton label="Chat now" variant="solid" />
          <ButtonLink href="#book" variant="glass">
            Book a call
          </ButtonLink>
        </PageHero>
      }
    >
      <Section className={cn(d.split, "gap-10 desk:grid-cols-[1fr_1.35fr] desk:gap-[calc(var(--u)*36)]")}>
        <div>
          <Heading eyebrow="Write to us" title="Tell us" soft="where you want to go." lead="We reply within one business day." />
          <p className="mt-5 flex items-center gap-2.5 text-[calc(var(--u)*8.9)] text-muted">
            <Clock className="size-4" strokeWidth={1.75} /> {site.hours}
          </p>
          <div className={cn(d.glassCard, "mt-[calc(var(--u)*18)] overflow-hidden p-1.5")} data-reveal>
            <iframe
              title="ORIZON office location — Bab Ezzouar, Algiers"
              src="https://www.google.com/maps?q=Bab+Ezzouar,+Algiers&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[calc(var(--u)*150)] w-full rounded-[calc(var(--u)*5)] contrast-[1.05] grayscale"
            />
          </div>
        </div>
        <div className={cn(d.glassCard, "p-6 md:p-10")} data-reveal>
          <Suspense>
            <ContactForm />
          </Suspense>
        </div>
      </Section>

      <Section id="book" className="pb-[calc(var(--u)*60)]">
        <Panel art={colonnade} artClassName="object-[100%_0] max-desk:opacity-35" className={cn(d.split, "gap-10 desk:grid-cols-[1fr_1.35fr]")}>
          <Heading
            eyebrow="Book a call"
            title="30 minutes"
            soft="with an engineer."
            lead="Pick a slot that works for you. We’ll send a meeting link and come prepared with questions, not slides."
          />
          <div className="rounded-[calc(var(--u)*7)] border border-white/15 bg-[#080a10]/75 p-5 backdrop-blur-xl md:p-8">
            <BookingWidget />
          </div>
        </Panel>
      </Section>
    </Page>
  );
}
