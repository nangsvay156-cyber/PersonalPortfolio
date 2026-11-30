import React from "react";
import { ArrowDownToLine, BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";

export default function Experience({ t }) {
  return (
    <section className="journey-section section-wrap" id="experience">
      <div className="journey-intro">
        <span className="eyebrow">04 / EXPERIENCE & EDUCATION</span>
        <h2>{t.journeyTitle}<br /><span>{t.journeyTitleAccent}</span></h2>
        <p>{t.journeyLead}</p>
        <a className="journey-cv-button" href="/SvaySomnangCV.pdf" download="Svay-Somnang-CV.pdf" aria-label={t.cvDownloadLabel}>
          {t.fullStory}<ArrowDownToLine size={18} />
        </a>
        <div className="journey-stats">
          <div><strong>15+</strong><span>{t.apiStat}</span></div>
          <div><strong>8+</strong><span>{t.issuesStat}</span></div>
          <div><strong>40</strong><span>{t.erpUsersStat}</span></div>
          <div><strong>4</strong><span>{t.smartStockUsersStat}</span></div>
        </div>
      </div>

      <div className="journey-timeline">
        <article className="journey-entry journey-entry-featured">
          <span className="journey-point"><BriefcaseBusiness size={15} /></span>
          <div className="journey-card">
            <div className="journey-card-kicker"><span>PROFESSIONAL EXPERIENCE</span><Code2 size={19} /></div>
            <h3>{t.experienceRole}</h3>
            <p className="journey-company">{t.experienceCompany}</p>
            <p className="journey-summary">{t.experienceSummary}</p>
            <div className="journey-tags"><span>C# / .NET</span><span>Node.js</span><span>SQL Server</span></div>
            <p className="journey-dates">{t.internshipDates}<br />{t.workDates}</p>
          </div>
        </article>

        <article className="journey-entry">
          <span className="journey-point"><GraduationCap size={16} /></span>
          <div className="journey-education">
            <span className="journey-date-label">2023 — PRESENT</span>
            <h3>{t.educationDegree}</h3>
            <p>{t.educationUniversity}</p>
          </div>
        </article>

        <article className="journey-entry">
          <span className="journey-point"><GraduationCap size={16} /></span>
          <div className="journey-education">
            <span className="journey-date-label">2023 — 2024</span>
            <h3>{t.educationTechnical}</h3>
            <p>{t.educationInstitute}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
