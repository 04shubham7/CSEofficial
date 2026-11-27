"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/events", label: "Events" },
  { href: "/notices", label: "Notices" },
  { href: "/faculty", label: "Faculty" },
];

const DRAWER_LINKS = [
  { href: "/", label: "Department home", meta: "Overview" },
  { href: "/#identity", label: "Our identity", meta: "Institute & leadership" },
  { href: "/#department", label: "Academic programmes", meta: "B.Tech · M.Tech · Ph.D." },
  { href: "/#stats", label: "Student outcomes", meta: "Placements & cohorts" },
  { href: "/#engagements", label: "Research & laboratories", meta: "7 specialised labs" },
  { href: "/research", label: "Research & publications", meta: "Tracks & projects" },
  { href: "/events", label: "Events & seminars", meta: "FDPs · workshops" },
  { href: "/notices", label: "Notices & circulars", meta: "Department feed" },
  { href: "/faculty", label: "Faculty directory", meta: "Regular & guest mentors" },
  { href: "/achievements", label: "Achievements", meta: "Milestones since 2017" },
];

export function SiteHeader({ variant = "dark" }: { variant?: "overlay" | "dark" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={`site-header ${variant === "dark" ? "site-header-solid" : ""}`}>
        <Link href="/" className="institute-brand">
          <img src="/images/logo.png" alt="IIIT Bhagalpur logo" width="66" height="66" />
          <span>
            <strong>Indian Institute of Information Technology Bhagalpur</strong>
            <small>DEPARTMENT OF COMPUTER SCIENCE &amp; ENGINEERING</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={isActive ? "is-active" : ""}>
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/achievements"
            className={`nav-cta ${pathname?.startsWith("/achievements") ? "is-active-cta" : ""}`}
          >
            Achievements
          </Link>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={30} strokeWidth={1.6} /> : <Menu size={30} strokeWidth={1.6} />}
        </button>
      </header>

      <nav className={`site-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen} aria-label="Full navigation">
        <div className="site-menu-inner">
          <p className="eyebrow">Department of Computer Science &amp; Engineering · IIIT Bhagalpur</p>
          <div className="site-menu-links">
            {DRAWER_LINKS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>
                  {item.label}
                  <small>{item.meta}</small>
                </span>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
          <div className="site-menu-external">
            <a href="https://www.iiitbh.ac.in" target="_blank" rel="noreferrer">
              Official Institute Website <ArrowUpRight size={16} />
            </a>
            <a href="https://tnp.iiitbh.ac.in" target="_blank" rel="noreferrer">
              Training &amp; Placement Cell <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  rightVisual,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  rightVisual?: ReactNode;
}) {
  return (
    <section className="subpage-hero">
      <div className="subpage-hero-bg" aria-hidden="true" />
      <div className="subpage-hero-inner">
        <div className="subpage-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>
            {title}
            <br />
            <em>{accent}</em>
          </h1>
          <p className="hero-lead">{lead}</p>
        </div>
        {rightVisual && <div className="subpage-hero-visual">{rightVisual}</div>}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <img src="/images/logo.png" alt="IIIT Bhagalpur seal" width="52" height="52" />
          <div>
            <p>Department of Computer Science &amp; Engineering</p>
            <span>Indian Institute of Information Technology Bhagalpur · Sabour, Bihar 813210</span>
          </div>
        </div>

        <div className="site-footer-links">
          <div>
            <small>Department</small>
            <Link href="/">Home</Link>
            <Link href="/research">Research</Link>
            <Link href="/faculty">Faculty</Link>
          </div>
          <div>
            <small>Campus life</small>
            <Link href="/events">Events &amp; Seminars</Link>
            <Link href="/notices">Notices</Link>
            <Link href="/achievements">Achievements</Link>
          </div>
          <div>
            <small>Institute portals</small>
            <a href="https://www.iiitbh.ac.in" target="_blank" rel="noreferrer">
              iiitbh.ac.in <ArrowUpRight size={13} />
            </a>
            <a href="https://tnp.iiitbh.ac.in" target="_blank" rel="noreferrer">
              T&amp;P Cell <ArrowUpRight size={13} />
            </a>
            <a href="mailto:hod.cse@iiitbh.ac.in">hod.cse@iiitbh.ac.in</a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <small>An Institute of National Importance under the IIIT Act · Established 2017</small>
        <small>Department of Computer Science &amp; Engineering, IIIT Bhagalpur</small>
      </div>
    </footer>
  );
}
