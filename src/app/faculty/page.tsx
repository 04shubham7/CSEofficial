"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Quote,
  Search,
  Users,
  X,
} from "lucide-react";
import facultyData from "../../data/faculty.json";
import guestFacultyData from "../../data/guest-faculty.json";
import { PageHero, SiteFooter, SiteHeader } from "../../components/SiteChrome";

interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  researchAreas: string[];
  profileImage: string;
  profileUrl: string;
  cvUrl: string;
  group: "Regular" | "Guest";
}

const TOPIC_CHIPS = [
  "All Topics",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Cryptography",
  "Quantum Computing",
  "IoT",
];

function getInitials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function FacultyPortrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span>{getInitials(name)}</span>;
  }

  return <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} />;
}

export default function FacultyDirectory() {
  const [groupFilter, setGroupFilter] = useState<"All" | "Regular" | "Guest">("All");
  const [topicFilter, setTopicFilter] = useState<string>("All Topics");
  const [query, setQuery] = useState<string>("");
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    if (qParam) setQuery(qParam);
  }, []);

  useEffect(() => {
    if (!selectedFaculty) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFaculty(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedFaculty]);

  const allMembers = useMemo<FacultyMember[]>(() => {
    const regular: FacultyMember[] = facultyData.map((f) => ({ ...f, group: "Regular" }));
    const guest: FacultyMember[] = guestFacultyData.map((f) => ({
      ...f,
      department: "Department of Computer Science & Engineering",
      profileUrl: "",
      group: "Guest",
    }));
    return [...regular, ...guest];
  }, []);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allMembers.filter((member) => {
      const matchesGroup = groupFilter === "All" || member.group === groupFilter;
      const matchesTopic =
        topicFilter === "All Topics" ||
        member.researchAreas.some((area) => area.toLowerCase().includes(topicFilter.toLowerCase()));
      const matchesQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q) ||
        member.researchAreas.some((area) => area.toLowerCase().includes(q));
      return matchesGroup && matchesTopic && matchesQuery;
    });
  }, [allMembers, groupFilter, topicFilter, query]);

  const regularFiltered = filteredMembers.filter((m) => m.group === "Regular");
  const guestFiltered = filteredMembers.filter((m) => m.group === "Guest");

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(""), 2000);
    } catch {
      setCopiedEmail("");
    }
  };

  const renderCard = (faculty: FacultyMember) => (
    <article className="faculty-profile" key={faculty.id}>
      <div className="faculty-image">
        <FacultyPortrait src={faculty.profileImage} name={faculty.name} />
      </div>
      <div className="faculty-info">
        <p className="faculty-role">{faculty.designation}</p>
        <h2>{faculty.name}</h2>
        <div className="faculty-contact-row">
          <Mail size={14} />
          <a href={`mailto:${faculty.email}`}>{faculty.email}</a>
        </div>
        {faculty.phone && (
          <div className="faculty-contact-row">
            <Phone size={14} />
            <span>{faculty.phone}</span>
          </div>
        )}
        <ul>
          {faculty.researchAreas.slice(0, 5).map((area) => (
            <li key={area}>{area}</li>
          ))}
          {faculty.researchAreas.length > 5 && <li>+{faculty.researchAreas.length - 5} more</li>}
        </ul>
        <div className="faculty-links">
          <button type="button" onClick={() => setSelectedFaculty(faculty)}>
            View details <ExternalLink size={13} />
          </button>
          {faculty.profileUrl && (
            <a href={faculty.profileUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={13} /> Institute profile
            </a>
          )}
          <a href={faculty.cvUrl} target="_blank" rel="noreferrer">
            <FileText size={13} /> Detailed CV
          </a>
        </div>
      </div>
    </article>
  );

  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />

      <main id="main-content">
        <PageHero
          eyebrow="People of CSE"
          title="Faculty &"
          accent="mentors."
          lead="Meet the researchers and teachers shaping the department's classrooms, laboratories, and research culture."
          rightVisual={
            <div className="hero-emblem-circle">
              <Users size={28} />
              <span>{allMembers.length} Members</span>
              <strong>Mentors</strong>
            </div>
          }
        />

        <section className="portal-section" style={{ paddingBottom: "48px" }}>
          <div className="control-bar">
            <div className="filter-pills">
              {(["All", "Regular", "Guest"] as const).map((group) => (
                <button
                  type="button"
                  key={group}
                  className={`filter-pill ${groupFilter === group ? "is-active" : ""}`}
                  onClick={() => setGroupFilter(group)}
                >
                  {group === "All"
                    ? `All Faculty (${allMembers.length})`
                    : group === "Regular"
                    ? `Regular Faculty (${facultyData.length})`
                    : `Guest Faculty (${guestFacultyData.length})`}
                </button>
              ))}
            </div>

            <label className="search-field">
              <Search size={15} />
              <input
                type="search"
                placeholder="Search name or research area..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="filter-pills" style={{ marginBottom: "40px" }}>
            {TOPIC_CHIPS.map((topic) => (
              <button
                type="button"
                key={topic}
                className={`filter-pill ${topicFilter === topic ? "is-active" : ""}`}
                onClick={() => setTopicFilter(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          {regularFiltered.length > 0 && (
            <>
              <div className="section-label">Regular faculty · official institute listing</div>
              <div className="faculty-grid">{regularFiltered.map(renderCard)}</div>
            </>
          )}

          {filteredMembers.length === 0 && (
            <div className="empty-state">
              No faculty members match your filter.{" "}
              <button
                type="button"
                className="text-link"
                style={{ background: "transparent", border: 0, cursor: "pointer" }}
                onClick={() => {
                  setGroupFilter("All");
                  setTopicFilter("All Topics");
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {guestFiltered.length > 0 && (
          <section className="portal-band-warm">
            <div className="portal-section">
              <div className="section-label">Guest faculty · official institute listing</div>
              <p style={{ maxWidth: "660px", color: "var(--muted)", margin: "0 0 36px", lineHeight: 1.7 }}>
                Researchers and teachers who extend the department&apos;s academic conversations through
                specialised courses, mentoring, and research collaboration.
              </p>
              <div className="faculty-grid">{guestFiltered.map(renderCard)}</div>
            </div>
          </section>
        )}

        <section className="faculty-quote">
          <Quote size={34} />
          <p>“A department is built by the questions its people are willing to pursue together.”</p>
        </section>
      </main>

      {selectedFaculty && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedFaculty.name}
          onClick={() => setSelectedFaculty(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedFaculty(null)}
            >
              <X size={18} />
            </button>

            <div className="modal-header">
              <div className="modal-avatar">
                <FacultyPortrait src={selectedFaculty.profileImage} name={selectedFaculty.name} />
              </div>
              <div>
                <p className="faculty-role">{selectedFaculty.designation}</p>
                <h2 style={{ fontSize: "2rem", margin: "4px 0" }}>{selectedFaculty.name}</h2>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>
                  {selectedFaculty.department}
                </span>
              </div>
            </div>

            <div style={{ display: "grid", gap: "10px", marginBottom: "22px" }}>
              <div className="faculty-contact-row" style={{ fontSize: "14px", color: "var(--ink)" }}>
                <Mail size={15} />
                <a href={`mailto:${selectedFaculty.email}`}>{selectedFaculty.email}</a>
                <button
                  type="button"
                  className="copy-btn"
                  style={{ marginLeft: "8px" }}
                  onClick={() => copyEmail(selectedFaculty.email)}
                >
                  {copiedEmail === selectedFaculty.email ? <Check size={12} /> : <Copy size={12} />}
                  {copiedEmail === selectedFaculty.email ? "Copied" : "Copy"}
                </button>
              </div>
              {selectedFaculty.phone && (
                <div className="faculty-contact-row" style={{ fontSize: "14px", color: "var(--ink)" }}>
                  <Phone size={15} />
                  <span>{selectedFaculty.phone}</span>
                </div>
              )}
            </div>

            <div className="section-label" style={{ marginBottom: "10px" }}>
              Research interests
            </div>
            <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px", listStyle: "none", padding: 0, margin: "0 0 26px" }}>
              {selectedFaculty.researchAreas.map((area) => (
                <li
                  key={area}
                  style={{
                    border: "1px solid var(--border)",
                    background: "white",
                    padding: "6px 12px",
                    fontSize: "12px",
                  }}
                >
                  {area}
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a href={selectedFaculty.cvUrl} target="_blank" rel="noreferrer" className="gold-button">
                <FileText size={16} /> Open Detailed CV
              </a>
              {selectedFaculty.profileUrl && (
                <a
                  href={selectedFaculty.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button"
                  style={{ color: "var(--ink)", borderColor: "var(--ink)" }}
                >
                  <ExternalLink size={16} /> Institute Profile
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
