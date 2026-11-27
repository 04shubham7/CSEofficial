"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award, CheckCircle2, Medal } from "lucide-react";
import portalData from "../../data/portal.json";
import departmentData from "../../data/department.json";
import { PageHero, SiteFooter, SiteHeader } from "../../components/SiteChrome";

export default function AchievementsPage() {
  const [groupFilter, setGroupFilter] = useState<string>("All");
  const [selectedTitle, setSelectedTitle] = useState<string>("");

  const combinedAchievements = useMemo(() => {
    const fromPortal = portalData.achievements.map((item) => ({
      id: `${item.group}-${item.year}-${item.title}`,
      group: item.group,
      year: item.year,
      title: item.title,
      description: item.description,
    }));
    const fromDepartment = departmentData.achievements.map((item) => ({
      id: `Timeline-${item.year}-${item.title}`,
      group: "Timeline",
      year: item.year,
      title: item.title,
      description: item.description,
    }));
    return [...fromPortal, ...fromDepartment];
  }, []);

  const groups = useMemo(
    () => ["All", ...Array.from(new Set(combinedAchievements.map((a) => a.group)))],
    [combinedAchievements]
  );

  const filtered = useMemo(() => {
    if (groupFilter === "All") return combinedAchievements;
    return combinedAchievements.filter((a) => a.group === groupFilter);
  }, [combinedAchievements, groupFilter]);

  return (
    <div className="portal-page">
      <SiteHeader variant="dark" />

      <main id="main-content">
        <PageHero
          eyebrow="A record of contribution"
          title="Milestones"
          accent="with meaning."
          lead="Research breakthroughs, student career outcomes, academic programmes, and the steady work of building a strong computing department."
          rightVisual={
            <div className="hero-emblem-circle">
              <Medal size={34} />
              <span>Since</span>
              <strong>2017</strong>
            </div>
          }
        />

        <section className="portal-section">
          <div className="achievement-summary">
            <div>
              <span>0{combinedAchievements.length}</span>
              <small>documented milestones</small>
            </div>
            <div>
              <span>0{departmentData.publications.length}</span>
              <small>faculty publications</small>
            </div>
            <div>
              <span>0{departmentData.labs.length}</span>
              <small>department labs</small>
            </div>
          </div>

          <div className="control-bar">
            <div className="section-label" style={{ marginBottom: 0 }}>
              Department achievements
            </div>
            <div className="filter-pills">
              {groups.map((group) => (
                <button
                  type="button"
                  key={group}
                  className={`filter-pill ${groupFilter === group ? "is-active" : ""}`}
                  onClick={() => setGroupFilter(group)}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="achievement-list">
            {filtered.map((achievement) => {
              const isSelected = selectedTitle === achievement.id;
              return (
                <article className="interactive-row" key={achievement.id}>
                  <button
                    type="button"
                    className="interactive-row-btn"
                    aria-expanded={isSelected}
                    onClick={() => setSelectedTitle(isSelected ? "" : achievement.id)}
                  >
                    <div className="achievement-icon">
                      <Award size={20} />
                    </div>
                    <div>
                      <span className="row-kicker">
                        {achievement.group} · {achievement.year}
                      </span>
                      <h3>{achievement.title}</h3>
                      <p>{achievement.description}</p>
                    </div>
                    <CheckCircle2 color="var(--gold-dark)" size={20} />
                  </button>
                  {isSelected && (
                    <div className="row-expanded-panel">
                      Category: <strong>{achievement.group}</strong> · Recorded year:{" "}
                      <strong>{achievement.year}</strong> · Department of Computer Science &amp; Engineering,
                      IIIT Bhagalpur.
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="portal-band-warm">
          <div className="portal-section">
            <div className="section-label">Research activity</div>
            <div className="project-grid" style={{ marginBottom: "28px" }}>
              {portalData.projects.map((project) => (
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
            <Link className="text-link" href="/research">
              Explore research at CSE <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
