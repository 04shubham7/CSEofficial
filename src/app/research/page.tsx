"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FlaskConical,
  Microscope,
  Search,
} from "lucide-react";
import departmentData from "../../data/department.json";
import portalData from "../../data/portal.json";
import facultyData from "../../data/faculty.json";
import guestFacultyData from "../../data/guest-faculty.json";
import { PageHero, SiteFooter, SiteHeader } from "../../components/SiteChrome";

const TRACK_KEYWORDS: Record<string, string[]> = {
  "Artificial Intelligence & Data Science": [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Data Science",
    "Soft Computing",
    "Explainable AI",
    "LLM",
  ],
  "Networks, IoT & 6G": ["Networks", "IoT", "5G", "Complex Network", "Blockchain"],
  "VLSI Testing & Computer Architecture": ["VLSI Testing", "Fault Tolerance", "Quantum Computing"],
  "Information & Visual Computing": [
    "Security",
    "Cryptography",
    "Image",
    "Computer Vision",
    "Multimedia",
  ],
};

export default function ResearchPage() {
  const [selectedTrack, setSelectedTrack] = useState<string>(portalData.researchTracks[0]?.title ?? "");
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [pubSearch, setPubSearch] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string>("");

  const allFaculty = useMemo(() => [...facultyData, ...guestFacultyData], []);

  const activeTrack = useMemo(
    () => portalData.researchTracks.find((t) => t.title === selectedTrack) ?? portalData.researchTracks[0],
    [selectedTrack]
  );

  const matchingResearchers = useMemo(() => {
    const keywords = TRACK_KEYWORDS[selectedTrack] ?? [];
    return allFaculty.filter((person) =>
      person.researchAreas.some((area) =>
        keywords.some((kw) => area.toLowerCase().includes(kw.toLowerCase()))
      )
    );
  }, [allFaculty, selectedTrack]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return portalData.projects;
    return portalData.projects.filter((project) => project.status === projectFilter);
  }, [projectFilter]);

  const filteredPublications = useMemo(() => {
    const q = pubSearch.trim().toLowerCase();
    if (!q) return departmentData.publications;
    return departmentData.publications.filter(
      (pub) =>
        pub.title.toLowerCase().includes(q) ||
        pub.author.toLowerCase().includes(q) ||
        pub.type.toLowerCase().includes(q)
    );
  }, [pubSearch]);

  const copyCitation = async (id: string, author: string, year: number, title: string) => {
    const citation = `${author} (${year}). "${title}". Department of CSE, IIIT Bhagalpur.`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 2000);
    } catch {
      setCopiedId("");
    }
  };

  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />

      <main id="main-content">
        <PageHero
          eyebrow="Research & scholarship"
          title="Questions worth"
          accent="pursuing."
          lead="Research at CSE spans intelligent systems, data science, next-generation connectivity, security, and reliable computing—with students learning by contributing."
          rightVisual={
            <div className="research-orbit" aria-hidden="true">
              <span>
                <Microscope size={24} />
              </span>
              <i />
              <i />
              <i />
            </div>
          }
        />

        <section className="research-ribbon">
          <div>
            <strong>0{portalData.researchTracks.length}</strong>
            <span>active research tracks</span>
          </div>
          <div>
            <strong>0{departmentData.publications.length}</strong>
            <span>selected publications</span>
          </div>
          <div>
            <strong>0{portalData.projects.length}</strong>
            <span>research projects</span>
          </div>
          <div>
            <strong>0{departmentData.labs.length}</strong>
            <span>department labs</span>
          </div>
        </section>

        <section className="portal-section">
          <div className="section-label">Research tracks · click a track to see active faculty</div>
          <div className="research-track-grid">
            {portalData.researchTracks.map((track, index) => {
              const isSelected = selectedTrack === track.title;
              return (
                <button
                  type="button"
                  key={track.title}
                  className={`track-card ${isSelected ? "is-selected" : ""}`}
                  onClick={() => setSelectedTrack(track.title)}
                >
                  <div className="track-top">
                    <span>0{index + 1}</span>
                    <FlaskConical size={22} />
                  </div>
                  <span className="track-status">{track.status}</span>
                  <h3>{track.title}</h3>
                  <p>{track.summary}</p>
                  <span className="track-footer">
                    {isSelected ? "Showing faculty" : "Inspect track"} <ArrowUpRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>

          {activeTrack && (
            <div className="track-spotlight">
              <div className="section-label" style={{ marginBottom: "8px" }}>
                Researchers in {activeTrack.title}
              </div>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "14px" }}>
                Faculty members mentoring undergraduate, postgraduate, and doctoral work in this track:
              </p>
              <div className="track-faculty-chips">
                {matchingResearchers.map((person) => (
                  <Link
                    href={`/faculty?q=${encodeURIComponent(person.name)}`}
                    key={person.id}
                    className="track-faculty-chip"
                  >
                    <span>{person.name}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="portal-band-warm">
          <div className="portal-section">
            <div className="control-bar">
              <div>
                <div className="section-label" style={{ marginBottom: "10px" }}>
                  Funded &amp; departmental projects
                </div>
                <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
                  Active <em>investigations.</em>
                </h2>
              </div>
              <div className="filter-pills">
                {["All", "Ongoing", "Completed"].map((status) => (
                  <button
                    type="button"
                    key={status}
                    className={`filter-pill ${projectFilter === status ? "is-active" : ""}`}
                    onClick={() => setProjectFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="project-grid">
              {filteredProjects.map((project) => (
                <article key={project.title}>
                  <div>
                    <span className="project-status">{project.status}</span>
                    <small>{project.year}</small>
                  </div>
                  <h3>{project.title}</h3>
                  <p>Faculty lead: {project.lead}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portal-section split-section">
          <div>
            <div className="control-bar">
              <div className="section-label" style={{ marginBottom: 0 }}>
                Selected publications
              </div>
              <label className="search-field">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Filter by title or author..."
                  value={pubSearch}
                  onChange={(e) => setPubSearch(e.target.value)}
                />
              </label>
            </div>

            {filteredPublications.length > 0 ? (
              filteredPublications.map((publication) => (
                <article className="publication-row" key={publication.id}>
                  <div className="publication-head">
                    <span>{publication.year}</span>
                    <div>
                      <h3>{publication.title}</h3>
                      <p>
                        {publication.author} · {publication.type}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() =>
                        copyCitation(publication.id, publication.author, publication.year, publication.title)
                      }
                    >
                      {copiedId === publication.id ? <Check size={13} /> : <Copy size={13} />}
                      {copiedId === publication.id ? "Copied" : "Cite"}
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                No publications match your search.{" "}
                <button
                  type="button"
                  className="text-link"
                  style={{ background: "transparent", border: 0, cursor: "pointer", marginTop: 0 }}
                  onClick={() => setPubSearch("")}
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          <div className="research-note">
            <BookOpen size={26} className="note-icon" />
            <p className="eyebrow">Research culture</p>
            <h2>
              From the lab
              <br />
              <em>to society.</em>
            </h2>
            <p>
              Students work closely with faculty mentors through laboratory courses, capstone projects,
              seminars, and independent research across our seven specialised CSE laboratories.
            </p>
            <Link className="text-link" href="/events">
              See department activities <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
