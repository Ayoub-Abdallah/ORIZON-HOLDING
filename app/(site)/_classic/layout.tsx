// The original ORIZON site, kept intact but inactive: Next.js never routes folders that start with "_".
// See "The original site" in README.md to restore it.

import { Header } from "./header";
import { Footer } from "./footer";

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
