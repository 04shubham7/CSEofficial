"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock3, MapPin, Search, Sparkles } from "lucide-react";
import departmentData from "../../data/department.json";
import { PageHero, SiteFooter, SiteHeader } from "../../components/SiteChrome";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [expandedEventId, setExpandedEventId] = useState<string>(departmentData.events[0]?.id ?? "");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(departmentData.events.map((e) => e.category)))],
    []
  );

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return departmentData.events.filter((event) => {
      const matchesCat = selectedCategory === "All" || event.category === selectedCategory;
      const matchesQuery =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.summary.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const featuredEvent = departmentData.events[0];

  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />

      <main id="main-content">
        <PageHero
          eyebrow="Seminars · workshops · FDPs"
          title="Ideas in"
          accent="motion."
          lead="Department life extends beyond the timetable: lectures, faculty development programmes, hands-on workshops, capstone showcases, and conversations with the wider computing community."
          rightVisual={
            <div className="hero-emblem-circle">
              <Sparkles size={28} />
              <span>2026</span>
              <strong>Calendar</strong>
            </div>
          }
        />

        <section className="portal-section">
          <div className="section-label">Featured programme</div>
          {featuredEvent && (
            <div className="event-feature">
              <div className="feature-mark">
                FEATURED
                <br />
                <strong>{featuredEvent.category.toUpperCase()}</strong>
              </div>
              <div>
                <p className="faculty-role" style={{ color: "var(--gold)" }}>
                  {featuredEvent.category}
                </p>
                <h2>{featuredEvent.title}</h2>
                <p>{featuredEvent.summary}</p>
                <div className="feature-meta">
                  <span>
                    <CalendarDays size={15} /> {featuredEvent.date}
                  </span>
                  <span>
                    <Clock3 size={15} /> {featuredEvent.tag}
                  </span>
                  <span>
                    <MapPin size={15} /> IIIT Bhagalpur Campus
                  </span>
                </div>
              </div>
              <a href="mailto:hod.cse@iiitbh.ac.in" className="gold-button">
                Inquire <ArrowUpRight size={16} />
              </a>
            </div>
          )}

          <div className="control-bar" style={{ marginTop: "48px" }}>
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`filter-pill ${selectedCategory === cat ? "is-active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <label className="search-field">
              <Search size={15} />
              <input
                type="search"
                placeholder="Search events, workshops..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="section-label" style={{ marginBottom: "16px" }}>
            Showing {filteredEvents.length} of {departmentData.events.length} events
          </div>

          <div className="event-list">
            {filteredEvents.map((event) => {
              const isOpen = expandedEventId === event.id;
              return (
                <article className="interactive-row" key={event.id}>
                  <button
                    type="button"
                    className="interactive-row-btn"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedEventId(isOpen ? "" : event.id)}
                  >
                    <div className="event-date">
                      <CalendarDays size={17} />
                      <span>{event.date}</span>
                    </div>
                    <div>
                      <span className="row-kicker">{event.category}</span>
                      <h3>{event.title}</h3>
                      <p>{event.summary}</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span className="event-tag">{event.tag}</span>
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
                      <strong>Venue:</strong> Department of CSE, IIIT Bhagalpur ·{" "}
                      <strong>Format:</strong> {event.category} ({event.tag}) ·{" "}
                      <a href="mailto:hod.cse@iiitbh.ac.in" className="text-link" style={{ marginTop: 0 }}>
                        Request session archive or schedule <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {filteredEvents.length === 0 && (
            <div className="empty-state">
              No department events match your filter.{" "}
              <button
                type="button"
                className="text-link"
                style={{ background: "transparent", border: 0, cursor: "pointer", marginTop: 0 }}
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        <section className="event-callout">
          <div>
            <p className="eyebrow">Participate</p>
            <h2>
              Bring a question
              <br />
              <em>with you.</em>
            </h2>
          </div>
          <a href="mailto:hod.cse@iiitbh.ac.in" className="gold-button">
            Contact the department <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
