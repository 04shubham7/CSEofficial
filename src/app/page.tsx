"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Play, Quote, Search } from "lucide-react";
import departmentData from "../data/department.json";
import portalData from "../data/portal.json";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

const PROGRAM_URLS: Record<string, string> = {
  btech: "https://iiitbh.ac.in/cse-syllabus",
  mtech: "https://iiitbh.ac.in/pg-syllabus",
  phd: "https://iiitbh.ac.in/cse-pg-phd",
};

const assets = {
  hero: "/images/hero.jpg",
  hacktopia: "/images/hacktopia.jpg",
  session: "/images/session.jpg",
  tnp: "https://tnp.iiitbh.ac.in",
  institute: "https://www.iiitbh.ac.in",
};

const PORTAL_CARDS = [
  {
    href: "/research",
    kicker: "01 · Scholarship",
    title: "Research",
    summary: "Four active research tracks, sponsored projects, and faculty publications.",
  },
  {
    href: "/faculty",
    kicker: "02 · Mentors",
    title: "Faculty",
    summary: "Regular and guest faculty members with research profiles and CVs.",
  },
  {
    href: "/events",
    kicker: "03 · Calendar",
    title: "Events",
    summary: "Workshops, FDPs, capstone showcases, and expert guest lectures.",
  },
  {
    href: "/notices",
    kicker: "04 · Updates",
    title: "Notices",
    summary: "Academic schedules, placement drives, and department circulars.",
  },
  {
    href: "/achievements",
    kicker: "05 · Milestones",
    title: "Achievements",
    summary: "Department milestones, faculty publications, and alumni placements.",
  },
];

export default function Home() {
  const [selectedCohortYear, setSelectedCohortYear] = useState<string>("2024–25");
  const [placementSearch, setPlacementSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [selectedLabName, setSelectedLabName] = useState<string>(departmentData.labs[0]?.name ?? "");

  const selectedCohort = useMemo(
    () => portalData.cohorts.find((c) => c.year === selectedCohortYear) ?? portalData.cohorts[0],
    [selectedCohortYear]
  );

  const companies = useMemo(
    () => ["All", ...Array.from(new Set(departmentData.csePlacementHighlights.map((s) => s.company)))],
    []
  );

  const filteredPlacements = useMemo(() => {
    const q = placementSearch.trim().toLowerCase();
    return departmentData.csePlacementHighlights.filter((student) => {
      const matchesCompany = selectedCompany === "All" || student.company === selectedCompany;
      const matchesQuery =
        !q || student.name.toLowerCase().includes(q) || student.company.toLowerCase().includes(q);
      return matchesCompany && matchesQuery;
    });
  }, [placementSearch, selectedCompany]);

  const activeLab = useMemo(
    () => departmentData.labs.find((lab) => lab.name === selectedLabName) ?? departmentData.labs[0],
    [selectedLabName]
  );

  return (
    <div className="tnp-site">
      <SiteHeader variant="overlay" />

      <main id="main-content">
        <section className="editorial-hero">
          <img
            src={assets.hero}
            alt="IIIT Bhagalpur campus aerial view"
            className="hero-image"
            fetchPriority="high"
            width="1920"
            height="1080"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">Department of Computer Science &amp; Engineering</p>
            <h1>
              Computer Science
              <br />
              <em>&amp; Engineering</em>
            </h1>
            <p className="hero-lead">
              Leading the digital revolution with rigorous fundamentals, cutting-edge research, and systems
              that solve real-world challenges.
            </p>
            <div className="hero-actions">
              <a href="#department" className="gold-button">
                Explore programmes <ArrowUpRight size={18} />
              </a>
              <Link href="/faculty" className="outline-button">
                Meet our faculty <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <a href="#identity" className="scroll-cue" aria-label="Scroll to explore">
            <ArrowDown size={22} />
          </a>
        </section>

        <section id="identity" className="identity-section section-wrap">
          <div className="section-label">Our identity</div>
          <div className="identity-copy">
            <h2>
              Engineers who
              <br />
              <em>think beyond.</em>
            </h2>
            <div>
              <p className="lead-copy">
                The Department of Computer Science &amp; Engineering at IIIT Bhagalpur is part of an
                Institute of National Importance established in 2017 under the IIIT Act.
              </p>
              <p>
                We bring together high-quality education, research, and professional ethics. Our students
                build strong fundamentals in computing while learning to frame and solve problems that
                matter.
              </p>
              <a href={assets.institute} target="_blank" rel="noreferrer" className="text-link">
                Explore IIIT Bhagalpur <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="leadership-section">
          <div className="section-wrap">
            <div className="section-label">Institute &amp; department</div>
            <div className="leadership-grid">
              <article className="leader-card">
                <div className="leader-photo director-photo" aria-label="Prof. Madhusudan Singh" />
                <div>
                  <p className="eyebrow">Director&apos;s message</p>
                  <h2>
                    Learning with
                    <br />
                    <em>purpose.</em>
                  </h2>
                  <p>
                    IIIT Bhagalpur nurtures engineers with strong fundamentals, professional ethics, and the
                    confidence to solve real-world challenges.
                  </p>
                  <strong>Prof. Madhusudan Singh · Director, IIIT Bhagalpur</strong>
                </div>
              </article>

              <article className="leader-card leader-dark">
                <div className="leader-initials">PB</div>
                <div>
                  <p className="eyebrow">HoD&apos;s message</p>
                  <h2>
                    Explore. Build.
                    <br />
                    <em>Contribute.</em>
                  </h2>
                  <p>
                    Our department encourages every student to engage deeply with computing, ask better
                    questions, and turn knowledge into meaningful work.
                  </p>
                  <strong>Dr. Pradeep Kumar Biswal · HoD, CSE</strong>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="department" className="dark-section programs-section">
          <div className="section-wrap">
            <div className="section-label gold">Academic programmes</div>
            <div className="program-intro">
              <h2>
                Choose your
                <br />
                <em>direction.</em>
              </h2>
              <div>
                <p>
                  From foundational undergraduate study to specialised postgraduate and doctoral research, CSE
                  is where disciplined thinking meets imagination. Select any programme to open the official
                  syllabus and details on iiitbh.ac.in.
                </p>
                <a
                  href="https://iiitbh.ac.in/course-curriculum"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link gold-text"
                >
                  Official course curriculum <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="program-list">
              {departmentData.programs.map((program, index) => (
                <a
                  key={program.id}
                  href={PROGRAM_URLS[program.id] ?? "https://iiitbh.ac.in/programs"}
                  target="_blank"
                  rel="noreferrer"
                  className="program-row"
                >
                  <span>0{index + 1}</span>
                  <h3>
                    {program.title}
                    <small>
                      {program.level} · {program.intake}
                    </small>
                  </h3>
                  <p>{program.description}</p>
                  <strong>{program.duration}</strong>
                  <ArrowUpRight className="program-arrow" size={24} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="image-break">
          <img
            src={assets.hacktopia}
            alt="Bit By Bit coding and innovation winners at IIIT Bhagalpur"
            loading="lazy"
            width="1600"
            height="1067"
          />
          <div>
            <p className="eyebrow">A culture of making</p>
            <h2>
              Ideas are better
              <br />
              <em>when shared.</em>
            </h2>
            <Link href="/events" className="outline-button">
              Explore department events <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        <section id="stats" className="stats-section section-wrap">
          <div className="section-label">Student outcomes</div>
          <div className="stats-heading">
            <h2>
              Ready for the
              <br />
              <em>real world.</em>
            </h2>
            <p>
              Our academic environment is connected to industry through the institute&apos;s Training &amp;
              Placement Cell.
            </p>
          </div>
          <div className="stat-grid">
            {Object.entries(departmentData.placementStats)
              .filter(([key]) => key !== "label")
              .map(([key, value]) => (
                <div className="big-stat" key={key}>
                  <strong>{value}</strong>
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                </div>
              ))}
          </div>
          <p className="source-note">Placement figures from the official T&amp;P Cell · Class of 2026</p>
        </section>

        <section className="cohort-section section-wrap">
          <div className="section-label">Academic record · select a batch</div>
          <div className="stats-heading" style={{ marginBottom: "36px" }}>
            <h2>
              From seats to
              <br />
              <em>graduates.</em>
            </h2>
            <p>
              Year-wise B.Tech cohort view. Click or hover any batch bar to inspect sanctioned seat pool
              and graduation outcomes.
            </p>
          </div>

          <div className="cohort-shell">
            <div>
              <div className="cohort-chart">
                {portalData.cohorts.map((cohort) => {
                  const isSelected = cohort.year === selectedCohortYear;
                  return (
                    <button
                      type="button"
                      className={`cohort-column ${isSelected ? "is-selected" : ""}`}
                      key={cohort.year}
                      onClick={() => setSelectedCohortYear(cohort.year)}
                      onMouseEnter={() => setSelectedCohortYear(cohort.year)}
                      aria-label={`Batch ${cohort.year}: ${cohort.graduated} graduated out of ${cohort.seats} seats`}
                    >
                      <div className="bars">
                        <span
                          className="seat-bar"
                          style={{ height: `${(cohort.seats / 70) * 100}%` }}
                          title={`${cohort.seats} seats`}
                        />
                        <span
                          className="graduate-bar"
                          style={{ height: `${(cohort.graduated / 70) * 100}%` }}
                          title={`${cohort.graduated} graduates`}
                        />
                      </div>
                      <strong>{cohort.year}</strong>
                      <small>{cohort.graduated || "—"}</small>
                    </button>
                  );
                })}
              </div>
              <div className="chart-key">
                <span>
                  <i className="seat-key" /> Seat pool
                </span>
                <span>
                  <i className="graduate-key" /> Graduated
                </span>
              </div>
            </div>

            {selectedCohort && (
              <div className="cohort-detail-card">
                <p className="eyebrow" style={{ marginBottom: "8px" }}>
                  Selected academic batch
                </p>
                <h3>{selectedCohort.year}</h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "14px", lineHeight: 1.6 }}>
                  {selectedCohort.graduated > 0
                    ? `Out of ${selectedCohort.seats} sanctioned B.Tech CSE seats, ${selectedCohort.graduated} students graduated.`
                    : `Currently enrolled cohort with ${selectedCohort.seats} sanctioned B.Tech CSE seats.`}
                </p>
                <div className="cohort-detail-stats">
                  <div>
                    <strong>{selectedCohort.seats}</strong>
                    <span>Seats</span>
                  </div>
                  <div>
                    <strong>{selectedCohort.graduated || "Active"}</strong>
                    <span>Graduated</span>
                  </div>
                  <div>
                    <strong>
                      {selectedCohort.graduated > 0
                        ? `${Math.round((selectedCohort.graduated / selectedCohort.seats) * 100)}%`
                        : "—"}
                    </strong>
                    <span>Completion</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="dark-section cse-outcomes">
          <div className="section-wrap">
            <div className="section-label gold">CSE in industry</div>
            <div className="outcomes-heading">
              <h2>
                Our students,
                <br />
                <em>out there.</em>
              </h2>
              <a href={assets.tnp} target="_blank" rel="noreferrer" className="text-link gold-text">
                Visit T&amp;P Cell <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="outcomes-controls">
              <div className="filter-pills">
                {companies.map((company) => (
                  <button
                    type="button"
                    key={company}
                    className={`filter-pill ${selectedCompany === company ? "is-active" : ""}`}
                    onClick={() => setSelectedCompany(company)}
                  >
                    {company}
                  </button>
                ))}
              </div>
              <label className="search-field">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Search student or company..."
                  value={placementSearch}
                  onChange={(e) => setPlacementSearch(e.target.value)}
                />
              </label>
            </div>

            <div className="student-grid">
              {filteredPlacements.map((student) => (
                <article key={student.name}>
                  <span>{student.company}</span>
                  <h3>{student.name}</h3>
                  <p>{student.role}</p>
                </article>
              ))}
            </div>
            {filteredPlacements.length === 0 && (
              <div style={{ marginTop: "24px", display: "flex", alignItems: "center", gap: "16px" }}>
                <p style={{ color: "#c1bdc6", margin: 0 }}>No matching placement records found.</p>
                <button
                  type="button"
                  className="filter-pill is-active"
                  onClick={() => {
                    setSelectedCompany("All");
                    setPlacementSearch("");
                  }}
                >
                  Reset filter
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="engagements" className="engagement-section section-wrap">
          <div className="section-label">Research &amp; engagement</div>
          <div className="engagement-grid">
            <div>
              <h2>
                Learn, question,
                <br />
                <em>contribute.</em>
              </h2>
              <p className="lead-copy">
                Our labs and activities create room for experimentation across artificial intelligence, data,
                systems, networks, and software.
              </p>
              <div className="quote">
                <Quote size={28} />
                <p>
                  “A culture of excellence where students are encouraged to explore, experiment, and solve
                  problems that matter.”
                </p>
                <strong>Dr. Pradeep Kumar Biswal · HoD, CSE</strong>
              </div>
            </div>
            <div className="engagement-image">
              <img
                src={assets.session}
                alt="Students and faculty at IIIT Bhagalpur Library"
                loading="lazy"
                width="1200"
                height="800"
              />
              <span>
                <Play size={15} fill="currentColor" /> Campus &amp; department life
              </span>
            </div>
          </div>

          <div className="lab-explorer">
            <div className="section-label" style={{ marginBottom: "14px" }}>
              Department laboratories · select a lab
            </div>
            <div className="lab-strip">
              {departmentData.labs.map((lab) => (
                <button
                  type="button"
                  key={lab.name}
                  className={`lab-pill ${selectedLabName === lab.name ? "is-active" : ""}`}
                  onClick={() => setSelectedLabName(lab.name)}
                >
                  {lab.name}
                </button>
              ))}
            </div>
            {activeLab && (
              <div className="lab-spotlight">
                <div>
                  <h3>{activeLab.name}</h3>
                  <p>{activeLab.description}</p>
                </div>
                <span className="lab-equipment-badge">{activeLab.equipment}</span>
              </div>
            )}
          </div>
        </section>

        <section className="portal-directory-band">
          <div className="section-wrap">
            <div className="section-label">Explore the department portal</div>
            <div className="portal-directory-grid">
              {PORTAL_CARDS.map((card) => (
                <Link href={card.href} key={card.href} className="portal-directory-card">
                  <div>
                    <small>{card.kicker}</small>
                    <h3>{card.title}</h3>
                    <p>{card.summary}</p>
                  </div>
                  <span>
                    Open section <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
