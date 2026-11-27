"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Bell, ChevronDown, Megaphone, Pin, Search } from "lucide-react";
import portalData from "../../data/portal.json";
import recentNotices from "../../data/notices.json";
import { PageHero, SiteFooter, SiteHeader } from "../../components/SiteChrome";

interface UnifiedNotice {
  id: string;
  date: string;
  type: string;
  title: string;
  summary: string;
  pinned: boolean;
}

export default function NoticesPage() {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [importantOnly, setImportantOnly] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string>("");

  const allNotices = useMemo<UnifiedNotice[]>(() => {
    const fromNoticesJson: UnifiedNotice[] = recentNotices.map((item) => ({
      id: item.id,
      date: item.date,
      type: item.category,
      title: item.title,
      summary: item.description,
      pinned: Boolean(item.important),
    }));
    const fromPortalJson: UnifiedNotice[] = portalData.notices.map((item, idx) => ({
      id: item.id,
      date: item.date,
      type: item.type,
      title: item.title,
      summary: item.summary,
      pinned: idx === 0,
    }));
    return [...fromNoticesJson, ...fromPortalJson];
  }, []);

  const types = useMemo(
    () => ["All", ...Array.from(new Set(allNotices.map((n) => n.type)))],
    [allNotices]
  );

  const filteredNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allNotices.filter((notice) => {
      const matchesType = selectedType === "All" || notice.type === selectedType;
      const matchesPinned = !importantOnly || notice.pinned;
      const matchesQuery =
        !q ||
        notice.title.toLowerCase().includes(q) ||
        notice.summary.toLowerCase().includes(q) ||
        notice.type.toLowerCase().includes(q);
      return matchesType && matchesPinned && matchesQuery;
    });
  }, [allNotices, selectedType, importantOnly, query]);

  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />

      <main id="main-content">
        <PageHero
          eyebrow="Department updates"
          title="Notices &"
          accent="announcements."
          lead="A single, searchable feed for academic schedules, placement notifications, student forums, and official CSE department circulars."
          rightVisual={
            <div className="hero-emblem-square" aria-hidden="true">
              <Megaphone size={44} />
            </div>
          }
        />

        <section className="portal-section">
          <div className="control-bar">
            <div className="filter-pills">
              {types.map((type) => (
                <button
                  type="button"
                  key={type}
                  className={`filter-pill ${selectedType === type ? "is-active" : ""}`}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}
              <button
                type="button"
                className={`filter-pill ${importantOnly ? "is-active" : ""}`}
                onClick={() => setImportantOnly((prev) => !prev)}
              >
                Pinned / Important
              </button>
            </div>

            <label className="search-field">
              <Search size={15} />
              <input
                type="search"
                placeholder="Search notices..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="section-label" style={{ marginBottom: "16px" }}>
            Showing {filteredNotices.length} of {allNotices.length} notices
          </div>

          <div className="notice-list">
            {filteredNotices.map((notice, index) => {
              const isOpen = expandedId === notice.id;
              return (
                <article
                  key={notice.id}
                  className={`interactive-row ${notice.pinned ? "is-pinned" : ""}`}
                >
                  <button
                    type="button"
                    className="interactive-row-btn"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? "" : notice.id)}
                  >
                    <div className="notice-index">
                      {notice.pinned ? <Pin size={20} /> : String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <span className="row-kicker">
                        {notice.type} · {notice.date}
                        {notice.pinned ? " · Important" : ""}
                      </span>
                      <h3>{notice.title}</h3>
                      <p>{notice.summary}</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <Bell size={18} color="var(--muted)" />
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s",
                        }}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="row-expanded-panel">
                      Issued by the Department of Computer Science &amp; Engineering · Reference ID:{" "}
                      <code>{notice.id}</code>. For official institute-wide circulars, refer to{" "}
                      <a href="https://iiitbh.ac.in" target="_blank" rel="noreferrer" className="text-link">
                        iiitbh.ac.in <ArrowUpRight size={13} />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {filteredNotices.length === 0 && (
            <div className="empty-state">
              No notices match your selected filter or search.{" "}
              <button
                type="button"
                className="text-link"
                style={{ background: "transparent", border: 0, cursor: "pointer", marginTop: 0 }}
                onClick={() => {
                  setSelectedType("All");
                  setImportantOnly(false);
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="notice-source">
            <p>
              For institute-wide notices, admissions, examinations, and official circulars, visit the main
              institute portal.
            </p>
            <a href="https://iiitbh.ac.in" target="_blank" rel="noreferrer">
              Open iiitbh.ac.in <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
