import React from "react";
import { Code2, MoveUpRight, Copy, Github } from "lucide-react";

const groups = [
  { title: "Backend development", icon: Code2, color: "lime", items: ["C# / .NET", "Java / Spring Boot", "Node.js / Express", "RESTful APIs"] },
  { title: "Frontend development", icon: MoveUpRight, color: "purple", items: ["React.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Responsive design"] },
  { title: "Data & architecture", icon: Copy, color: "orange", items: ["MySQL / SQL Server", "Redis", "Microservices", "Repository pattern"] },
  { title: "Tools & workflow", icon: Github, color: "blue", items: ["Git & GitHub", "Docker", "Postman", "Swagger / OpenAPI"] },
];

export default function Skills({ t }) {
  return (
    <section className="skills-showcase section-wrap" id="skills">
      <div className="skills-showcase-heading">
        <div className="section-title">
          <span className="eyebrow">02 / TOOLS OF THE TRADE</span>
          <h2>{t.skillsTitle}<br /><span>{t.skillsTitleAccent}</span></h2>
        </div>
        <p>{t.skillsLead}</p>
      </div>
      <div className="skills-showcase-grid">
        {groups.map(({ title, icon: Icon, color, items }, index) => (
          <article className={`skill-showcase-card accent-${color}`} key={title}>
            <div className="skill-showcase-top">
              <span className="skill-showcase-icon"><Icon size={19} strokeWidth={1.8} /></span>
              <span className="skill-showcase-number">/{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{title}</h3>
            <p>{t.skillDescriptions[index]}</p>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
