import { Hero } from "@/components/landing/hero";
import { About, Impact, Solutions, StartProject, Vision } from "@/components/landing/sections";
import s from "@/components/landing/landing.module.css";

// The previous landing page is kept, unrouted, in ./_classic.
export default function Home() {
  return (
    <div className={s.page}>
      <Hero />
      <div className={s.daylight}>
        <About />
        <Solutions />
        <Impact />
        <Vision />
        <StartProject />
      </div>
    </div>
  );
}
