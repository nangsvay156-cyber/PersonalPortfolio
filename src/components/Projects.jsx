import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  { name: "SmartStock", type: "BACKEND", category: "Backend", art: "stock", desc: "Inventory and warehouse management project.", tech: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Redis", "Flyway", "Keycloak"], number: "01" },
  { name: "ERP Practice Project", type: "BACKEND", category: "Backend", art: "erp", desc: "ERP practice project using .NET, Entity Framework, and SQL Server.", tech: ["C#", ".NET", "Entity Framework", "SQL Server", "REST APIs", "Redis"], number: "02" },
  { name: "Point of Sale", type: "FULL STACK", category: "Full stack", art: "pos", desc: "Point of sale management system.", tech: ["Node.js", "Express.js", "MySQL"], number: "03" },
  { name: "School Management", type: "BACKEND", category: "Backend", art: "school", desc: "School management application for students, classes, and records.", tech: ["Node.js", "Express.js", "MySQL"], number: "04" }
];

function ProjectArtwork({ project }) {
  if (project.art === "erp") {
    return <div className="project-art project-art-erp" role="img" aria-label="Concept preview of connected ERP modules">
      <div className="erp-module"><span>▢</span>Purchasing</div>
      <div className="erp-module erp-module-main"><span>&lt;/&gt;</span>ERP</div>
      <div className="erp-module"><span>▢</span>Inventory</div>
      <small>PROJECT CONCEPT / ERP</small>
    </div>;
  }
  if (project.art === "school") {
    return <div className="project-art project-art-school" role="img" aria-label="Concept preview of school management modules">
      <div className="school-modules"><span><i />Students</span><span><i />Classes</span><span><i />Records</span></div>
      <small>PROJECT CONCEPT / SCHOOL</small>
    </div>;
  }
  if (project.art === "pos") {
    return <div className="project-art project-art-pos" role="img" aria-label="Concept preview of a point of sale interface">
      <div className="pos-preview"><b>◼ POS</b><span className="pos-receipt">▤</span><strong>Sale.<br />Simplified.</strong><i /><i /></div>
      <small>PROJECT CONCEPT / POS</small>
    </div>;
  }
  return <div className="project-art project-art-stock" role="img" aria-label="Concept preview of an inventory dashboard">
    <div className="stock-preview">
      <div className="stock-heading"><b><i />SmartStock</b><span>Overview</span></div>
      <div className="stock-body"><div className="stock-ring"><b>&lt;/&gt;</b></div><strong>Everything.<br />In its right place.</strong><i /><i /></div>
    </div>
    <small>PROJECT CONCEPT / INVENTORY</small>
  </div>;
}

export default function Projects({ t }) {
  const [filter, setFilter] = useState("All projects");
  const [openProject, setOpenProject] = useState(null);
  const filters = ["All projects", "Full stack", "Backend"];
  const visibleProjects = useMemo(() => filter === "All projects" ? projects : projects.filter((project) => project.category === filter), [filter]);
  const counts = { "All projects": projects.length, "Full stack": projects.filter((p) => p.category === "Full stack").length, Backend: projects.filter((p) => p.category === "Backend").length };

  return (
    <section className="section-wrap content-section projects-section" id="projects">
      <div className="projects-heading-row">
        <div className="section-title"><span className="eyebrow">03 / SELECTED WORK</span><h2>{t.projectsTitle}</h2><p>{t.projectsLead}</p></div>
        <a className="projects-github" href="https://github.com/nangsvay156-cyber" target="_blank" rel="noreferrer">{t.projectGithub}<ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>

      <div className="project-filters" role="group" aria-label={t.filterProjects}>
        {filters.map((item, index) => <button type="button" key={item} className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => { setFilter(item); setOpenProject(null); }}>
          {t.projectFilters[index]}<span>{String(counts[item]).padStart(2, "0")}</span>
        </button>)}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => {
          const isOpen = openProject === project.number;
          const detailsId = `project-details-${project.number}`;
          return <article className={`project-card project-card-${project.art}${isOpen ? " details-open" : ""}`} key={project.name}>
            <div className="project-art-wrap"><span className="project-art-number">{project.number} <i>—</i> {project.type}</span><span className="project-open-icon" aria-hidden="true"><ArrowUpRight size={22} /></span><ProjectArtwork project={project} /></div>
            <div className="project-info"><div><h3>{project.name}</h3><p className="project-desc">{project.desc}</p></div><button className="project-info-arrow" type="button" aria-label={t.projectDetails} aria-expanded={isOpen} aria-controls={detailsId} onClick={() => setOpenProject(isOpen ? null : project.number)}><ArrowUpRight size={19} /></button></div>
            <div className="project-tech-list">{project.tech.slice(0, 3).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
            <div className="project-details" id={detailsId} hidden={!isOpen}><span className="project-details-label">TECH STACK</span><div className="tag-list">{project.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></div>
          </article>;
        })}
      </div>
    </section>
  );
}
