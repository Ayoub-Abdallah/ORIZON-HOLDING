import type { Metadata } from "next";
import { Check, FileText, Headset, MessagesSquare, PenLine, Quote, ScanEye, ServerCog, TrendingUp, Workflow, Fingerprint, Zap, ShieldCheck } from "lucide-react";
import { aiSolutions } from "@/lib/content";
import { cn } from "@/lib/utils";
import { CallToAction, Page, PageHero, Panel, Pillars, Steps } from "@/components/design/blocks";
import { ChatButton } from "@/components/design/chat-button";
import { ButtonLink, Heading, Section, delay } from "@/components/design/primitives";
import d from "@/components/design/design.module.css";
import broad from "@/public/images/pages/broad.webp";
import network from "@/public/images/pages/network.webp";

export const metadata: Metadata = {
  title: "AI Solutions",
  description: "Private knowledge assistants, autonomous agents, document intelligence, vision and sovereign LLMs — deployed securely inside your organization.",
};

const icons = [MessagesSquare, Workflow, FileText, Headset, ScanEye, TrendingUp, ShieldCheck, PenLine];

const stack = [
  { name: "Your data", items: ["Documents & wikis", "Databases & ERP", "Email & tickets", "Images & video"] },
  { name: "ORIZON intelligence layer", items: ["Retrieval & RAG", "Fine-tuned models", "Agents & tool use", "Guardrails & evals"] },
  { name: "Where it runs", items: ["Your data center", "National / sovereign cloud", "Public cloud", "Edge devices"] },
];

const guarantees = [
  "Your data is never used to train third-party models.",
  "Every answer is traceable to its source.",
  "Role-based access mirrors your existing permissions.",
  "Continuous evaluation against your own test set.",
  "Full audit logs for compliance and review.",
  "Human-in-the-loop on every consequential action.",
];

const sprint = [
  { label: "Week 1", name: "Use-case & data audit", text: "We pick the highest-value use case and check your data is ready." },
  { label: "Week 2", name: "Prototype", text: "A working assistant or agent on a slice of your real data." },
  { label: "Week 3", name: "Evaluate", text: "Measured against your own test questions and success criteria." },
  { label: "Week 4", name: "Decide", text: "A clear go/no-go, ROI case and a production roadmap." },
];

export default function AiPage() {
  return (
    <Page
      hero={
        <PageHero
          art={network}
          eyebrow="AI solutions"
          title="Models that speak your domain,"
          soft="privately."
          lead="We design, fine-tune and deploy AI systems — from copilots and agents to bespoke domain models running securely inside your walls."
          pillars={
            <Pillars
              items={[
                { icon: ServerCog, title: "On-prem & sovereign", text: "Runs where your data must stay." },
                { icon: Quote, title: "Cited answers", text: "Every answer links to its source." },
                { icon: Fingerprint, title: "Permission-aware", text: "Answers respect who is asking." },
                { icon: Zap, title: "Weeks, not years", text: "A working pilot in 2–4 weeks." },
              ]}
            />
          }
        >
          <ButtonLink href="/contact?topic=AI%20solution#book" variant="solid" arrow>
            Plan an AI Sprint
          </ButtonLink>
          <ChatButton label="Talk to our AI" />
        </PageHero>
      }
    >
      <Section id="catalog">
        <Heading
          eyebrow="Solution catalog"
          title="Proven patterns,"
          soft="tailored to you."
          lead="Each solution starts from a battle-tested blueprint and is adapted to your data, workflows and constraints."
        />
        <ul className={cn(d.tiles, d.headingBody, "sm:grid-cols-2 desk:grid-cols-4")}>
          {aiSolutions.map((x, i) => {
            const Icon = icons[i];
            return (
              <li key={x.name} data-reveal style={delay(i)}>
                <article className={cn(d.tile, d.glassCard)}>
                  <span className={d.icon}>
                    <Icon strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-[calc(var(--u)*13)]">{x.name}</h3>
                  <p className="flex-1">{x.summary}</p>
                  <ul className={cn(d.tags, "mt-[calc(var(--u)*11)]")}>
                    {x.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section>
        <Panel art={broad} artClassName="object-[50%_60%] opacity-90">
          <Heading center eyebrow="Architecture" title="Intelligence, layered on" soft="what you already have." />
          <div className={cn(d.tiles, d.headingBody, "desk:grid-cols-3")}>
            {stack.map((col, i) => (
              <div
                key={col.name}
                className={cn(
                  "rounded-[calc(var(--u)*7)] border p-[calc(var(--u)*13)] backdrop-blur-lg",
                  i === 1 ? "border-white/45 bg-[#232b40]/60" : "border-white/15 bg-[#0a0d15]/60",
                )}
              >
                <p className={d.index}>0{i + 1}</p>
                <h3 className="mt-1.5 text-[calc(var(--u)*11.4)] font-semibold tracking-[-0.042em]">{col.name}</h3>
                <ul className="mt-[calc(var(--u)*10)]">
                  {col.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 border-t border-white/15 py-[calc(var(--u)*6)] text-[calc(var(--u)*8.9)] text-white/85">
                      <span className={cn("size-1.5 rounded-full", i === 1 ? "bg-[#ffb27a]" : "bg-white/50")} /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>
      </Section>

      <Section className={cn(d.split, "gap-10 desk:grid-cols-[0.8fr_1fr] desk:gap-[calc(var(--u)*40)]")}>
        <Heading
          eyebrow="Trust, by design"
          title="Security and integrity"
          soft="are preconditions."
          lead="AI earns its place only when people can rely on it. Every system we ship comes with these guarantees."
        />
        <ul className={cn(d.checks, "gap-x-8 sm:grid-cols-2")} data-reveal>
          {guarantees.map((g) => (
            <li key={g} className="border-t border-line py-[calc(var(--u)*10)]">
              <Check strokeWidth={2.2} /> {g}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading eyebrow="The AI Sprint" title="From idea to working pilot" soft="in weeks." />
        <Steps items={sprint} className="desk:grid-cols-4" />
      </Section>

      <CallToAction title={["Put intelligence", "to work."]} lead="Bring one use case. Leave with a plan to ship it." />
    </Page>
  );
}
