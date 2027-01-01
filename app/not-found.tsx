import Image from "next/image";
import { ButtonLink, Eyebrow } from "@/components/design/primitives";
import { cn } from "@/lib/utils";
import d from "@/components/design/design.module.css";
import broad from "@/public/images/pages/broad.webp";

export default function NotFound() {
  return (
    <main className={cn(d.page, d.night, "flex min-h-dvh flex-col items-center px-6 pt-[22vh] text-center")} style={{ background: "#020305" }}>
      <Image src={broad} alt="" aria-hidden priority sizes="100vw" quality={85} className="absolute inset-x-0 bottom-0 h-[78%] w-full object-cover object-[70%_0]" />
      <div className="relative grid justify-items-center">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-5 text-[clamp(2.75rem,9vw,calc(var(--u)*52))] leading-none tracking-[-0.035em]">Beyond the horizon.</h1>
        <p className={cn(d.lead, "mt-5 text-muted")}>This page doesn&apos;t exist — yet.</p>
        <ButtonLink href="/" variant="solid" arrow className="mt-8">
          Back home
        </ButtonLink>
      </div>
    </main>
  );
}
