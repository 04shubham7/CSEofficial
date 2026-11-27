import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteFooter, SiteHeader } from "../components/SiteChrome";

export default function NotFound() {
  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />
      <main id="main-content">
        <PageHero
          eyebrow="Page not found · 404"
          title="Nothing at"
          accent="this address."
          lead="The page you requested may have moved or does not exist on the CSE department portal."
        />
        <section className="portal-section">
          <div className="section-label">Continue exploring</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <Link href="/" className="gold-button">
              Return to department home <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/faculty"
              className="outline-button"
              style={{ color: "var(--ink)", borderColor: "var(--ink)" }}
            >
              Faculty directory <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/research"
              className="outline-button"
              style={{ color: "var(--ink)", borderColor: "var(--ink)" }}
            >
              Research &amp; scholarship <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
