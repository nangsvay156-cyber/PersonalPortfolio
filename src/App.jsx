
import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";

export const content = {
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Experience", "Contact"],
    role: "Junior Full Stack Developer",
    heroKicker: "HEY, I'M SVAY SOMNANG",
    heroLineOne: "Thoughtful",
    heroLineTwo: "code.",
    heroLineThree: "Real impact.",
    heroDescription: "I turn complex problems into reliable software. From the API to the interface, I build with purpose — and a little obsession for the details.",
    personalKicker: "01 / A LITTLE MORE PERSONAL",
    personalTitle: "Human first.",
    personalTitleAccent: "Developer always.",
    personalCopy: "I'm Somnang, a software development student and hands-on builder based in Phnom Penh. I enjoy untangling complex backend problems, connecting the dots, and learning with every project.",
    connectTelegram: "Let's connect on Telegram",
    locationText: "BASED IN PHNOM PENH, CAMBODIA",
    githubText: "Find me on GitHub",
    scrollText: "SCROLL TO EXPLORE",
    skillsTicker: "TOOLS OF THE TRADE",
    portraitEyebrow: "THE HUMAN BEHIND THE CODE",
    downloadCv: "Download CV",
    cvFormat: "PDF · 1 page",
    cvDownloadLabel: "Download CV as a one-page PDF",
    pausePortrait: "Pause portrait motion",
    playPortrait: "Play portrait motion",
    intro: "I build practical web applications, ERP modules, and RESTful APIs.",
    sub: "Software Development student with hands-on experience in ERP development, backend services, databases, and system integration.",
    available: "Open to junior developer opportunities",
    projectsBtn: "Discover my work",
    contactBtn: "Contact me",
    aboutTitle: "About me",
    aboutLead: "Turning business needs into useful software.",
    about: "I am a Software Development student and Junior Full Stack Developer with practical experience developing ERP applications. I have worked with C#/.NET, Node.js, Java Spring Boot, SQL Server, MySQL, and Redis. I enjoy solving problems, learning new technologies, and building reliable software with a team.",
    skillsTitle: "Full stack.",
    skillsTitleAccent: "Always expanding.",
    skillsLead: "The right technology for the problem. Not the other way around.",
    skillDescriptions: [
      "Reliable logic. Well-designed APIs.",
      "Clean interfaces that work everywhere.",
      "A solid foundation for every application.",
      "The right tools. A better process."
    ],
    projectsTitle: "More building.",
    projectsLead: "Real problems. Practical solutions. A few things I've built.",
    projectGithub: "Explore GitHub",
    projectFilters: ["All projects", "Full stack", "Backend"],
    filterProjects: "Filter projects",
    projectDetails: "Project details",
    hideProjectDetails: "Hide details",
    experienceTitle: "Experience",
    experienceLead: "Practical experience in an ERP development environment.",
    journeyTitle: "Every step.",
    journeyTitleAccent: "A little further.",
    journeyLead: "From classroom curiosity to real business challenges. Always learning, always making the next thing better.",
    fullStory: "The full story",
    experienceRole: "ERP Developer",
    experienceCompany: "Borey Golden Park",
    experienceSummary: "Developing purchasing, inventory, and warehouse modules. Building RESTful APIs, integrating JWT authentication and Redis caching, tracking Scrum sprint tasks and production schedules, and improving backend reliability.",
    educationDegree: "Bachelor's in Software Development",
    educationUniversity: "Norton University",
    educationTechnical: "Hardware & Software Technical Program",
    educationInstitute: "NTTI Institute",
    internshipDates: "Internship: 03 Jan 2026 - 02 Mar 2026",
    workDates: "Work period: 02 Mar 2026 - 03 Oct 2026",
    apiStat: "API endpoints tested",
    issuesStat: "Technical issues resolved",
    erpUsersStat: "ERP users",
    smartStockUsersStat: "SmartStock users",
    job: "ERP System — Borey Golden Park",
    internship: "Internship: 03 Jan 2026 – 02 Mar 2026",
    workPeriod: "Work period: 02 Mar 2026 – 03 Oct 2026",
    contactTitle: "Let's work together",
    contactLead: "Have a junior developer opportunity or a project to discuss? I'd be happy to connect.",
    emailBtn: "Email me",
    footer: "Designed and built by Svay Somnang.",
    bullets: [
      "Developed ERP modules for Purchasing, Inventory, Warehouse Management, and Procurement using C#/.NET, Node.js, and JavaScript.",
      "Designed and developed RESTful APIs and managed SQL Server databases.",
      "Implemented JWT authentication and Redis caching to improve application security and performance.",
      "Integrated backend services and APIs to support communication between ERP modules.",
      "Developed a Telegram Bot integrated with Redis for internal team operations.",
      "Optimized backend logic and database queries to improve application performance and reliability.",
      "Tested and debugged 15+ API endpoints using Postman and resolved 8+ technical issues.",
      "Prepared Scrum sprint tasks, maintained team work to-do lists, and tracked project timelines and production schedules.",
      "Collaborated with team members to analyze requirements, troubleshoot issues, and deliver software solutions."
    ]
  },

  km: {
    nav: ["ទំព័រដើម", "អំពីខ្ញុំ", "ជំនាញ", "គម្រោង", "បទពិសោធន៍", "ទំនាក់ទំនង"],
    role: "Junior Full Stack Developer",
    heroKicker: "សួស្តី ខ្ញុំឈ្មោះ ស្វាយ សំណាង",
    heroLineOne: "សរសេរកូដដោយគិតគូរ",
    heroLineTwo: "កូដ។",
    heroLineThree: "លទ្ធផលពិតប្រាកដ។",
    heroDescription: "ខ្ញុំបម្លែងបញ្ហាស្មុគស្មាញទៅជាកម្មវិធីដែលអាចទុកចិត្តបាន។ ពី API ដល់ចំណុចប្រទាក់ ខ្ញុំបង្កើតដោយមានគោលបំណង និងយកចិត្តទុកដាក់លើព័ត៌មានលម្អិត។",
    personalKicker: "០១ / ស្វែងយល់អំពីខ្ញុំ",
    personalTitle: "មនុស្សជាមុនសិន។",
    personalTitleAccent: "អ្នកអភិវឌ្ឍន៍ជានិច្ច។",
    personalCopy: "ខ្ញុំឈ្មោះ សំណាង ជានិស្សិតអភិវឌ្ឍកម្មវិធី និងអ្នកបង្កើតកម្មវិធីនៅភ្នំពេញ។ ខ្ញុំចូលចិត្តដោះស្រាយបញ្ហា Backend ស្មុគស្មាញ ភ្ជាប់គំនិត និងរៀនសូត្រពីគ្រប់គម្រោង។",
    connectTelegram: "តោះភ្ជាប់ទំនាក់ទំនងតាម Telegram",
    locationText: "មានទីតាំងនៅភ្នំពេញ ប្រទេសកម្ពុជា",
    githubText: "ស្វែងរកខ្ញុំនៅ GitHub",
    scrollText: "រំកិលចុះក្រោមដើម្បីមើល",
    skillsTicker: "ឧបករណ៍ និងបច្ចេកវិទ្យា",
    portraitEyebrow: "មនុស្សនៅពីក្រោយកូដ",
    downloadCv: "ទាញយក CV",
    cvFormat: "PDF · ១ ទំព័រ",
    cvDownloadLabel: "ទាញយក CV ជា PDF មួយទំព័រ",
    pausePortrait: "ផ្អាកចលនារូបភាព",
    playPortrait: "ចាក់ចលនារូបភាព",
    intro: "ខ្ញុំបង្កើតកម្មវិធី Web, ម៉ូឌុល ERP និង RESTful API។",
    sub: "និស្សិតផ្នែកអភិវឌ្ឍន៍កម្មវិធី ដែលមានបទពិសោធន៍អនុវត្តក្នុងការអភិវឌ្ឍ ERP, Backend, Database និងការតភ្ជាប់ប្រព័ន្ធ។",
    available: "បើកចំហឱកាសការងារផ្នែកអភិវឌ្ឍន៍កម្មវិធី",
    projectsBtn: "មើលស្នាដៃរបស់ខ្ញុំ",
    contactBtn: "ទាក់ទងខ្ញុំ",
    aboutTitle: "អំពីខ្ញុំ",
    aboutLead: "បម្លែងតម្រូវការអាជីវកម្មទៅជាកម្មវិធីដែលមានប្រយោជន៍។",
    about: "ខ្ញុំជានិស្សិតផ្នែកអភិវឌ្ឍន៍កម្មវិធី និងជា Junior Full Stack Developer ដែលមានបទពិសោធន៍អនុវត្តក្នុងការអភិវឌ្ឍកម្មវិធី ERP។ ខ្ញុំធ្លាប់ប្រើ C#/.NET, Node.js, Java Spring Boot, SQL Server, MySQL និង Redis។ ខ្ញុំចូលចិត្តដោះស្រាយបញ្ហា រៀនបច្ចេកវិទ្យាថ្មីៗ និងបង្កើតកម្មវិធីដែលមានភាពជឿទុកចិត្តបានជាមួយក្រុមការងារ។",
    skillsTitle: "Full stack។",
    skillsTitleAccent: "បន្តពង្រីកជានិច្ច។",
    skillsLead: "ជ្រើសរើសបច្ចេកវិទ្យាដែលសមនឹងបញ្ហា។",
    skillDescriptions: [
      "Logic ដែលអាចទុកចិត្តបាន និង API ដែលរៀបចំបានល្អ។",
      "ចំណុចប្រទាក់ស្អាត ដែលដំណើរការបានគ្រប់ទីកន្លែង។",
      "មូលដ្ឋានរឹងមាំសម្រាប់គ្រប់កម្មវិធី។",
      "ឧបករណ៍ត្រឹមត្រូវ និងដំណើរការល្អជាងមុន។"
    ],
    projectsTitle: "បន្តបង្កើត។",
    projectsLead: "បញ្ហាពិត។ ដំណោះស្រាយជាក់ស្តែង។ គម្រោងមួយចំនួនដែលខ្ញុំបានបង្កើត។",
    projectGithub: "មើល GitHub",
    projectFilters: ["គម្រោងទាំងអស់", "Full stack", "Backend"],
    filterProjects: "ត្រងគម្រោង",
    projectDetails: "ព័ត៌មានគម្រោង",
    hideProjectDetails: "លាក់ព័ត៌មាន",
    experienceTitle: "បទពិសោធន៍ការងារ",
    experienceLead: "បទពិសោធន៍អនុវត្តក្នុងបរិយាកាសអភិវឌ្ឍន៍ ERP។",
    journeyTitle: "គ្រប់ជំហាន។",
    journeyTitleAccent: "ទៅមុខបន្តិចទៀត។",
    journeyLead: "ពីការចង់ដឹងក្នុងថ្នាក់រៀន ទៅការដោះស្រាយបញ្ហាអាជីវកម្មពិត។ រៀនជានិច្ច និងធ្វើឲ្យអ្វីដែលបន្ទាប់កាន់តែប្រសើរ។",
    fullStory: "មើលប្រវត្តិរូបពេញ",
    experienceRole: "អ្នកអភិវឌ្ឍន៍ ERP",
    experienceCompany: "Borey Golden Park",
    experienceSummary: "អភិវឌ្ឍម៉ូឌុល Purchasing, Inventory និង Warehouse។ បង្កើត RESTful API ភ្ជាប់ JWT Authentication និង Redis Caching តាមដានកិច្ចការ Scrum Sprint និងកាលវិភាគផលិតកម្មវិធី ព្រមទាំងកែលម្អភាពជឿទុកចិត្តបានរបស់ Backend។",
    educationDegree: "បរិញ្ញាបត្រអភិវឌ្ឍន៍កម្មវិធី",
    educationUniversity: "សាកលវិទ្យាល័យ Norton",
    educationTechnical: "កម្មវិធីបច្ចេកទេស Hardware និង Software",
    educationInstitute: "វិទ្យាស្ថាន NTTI",
    internshipDates: "កម្មសិក្សា៖ ០៣ មករា ២០២៦ - ០២ មីនា ២០២៦",
    workDates: "រយៈពេលការងារ៖ ០២ មីនា ២០២៦ - ០៣ តុលា ២០២៦",
    apiStat: "API ដែលបានសាកល្បង",
    issuesStat: "បញ្ហាបច្ចេកទេសដែលបានដោះស្រាយ",
    erpUsersStat: "អ្នកប្រើ ERP",
    smartStockUsersStat: "អ្នកប្រើ SmartStock",
    job: "ប្រព័ន្ធ ERP — Borey Golden Park",
    internship: "កម្មសិក្សា៖ ០៣ មករា ២០២៦ – ០២ មីនា ២០២៦",
    workPeriod: "រយៈពេលការងារ៖ ០២ មីនា ២០២៦ – ០៣ តុលា ២០២៦",
    contactTitle: "សហការការងារជាមួយគ្នា",
    contactLead: "ប្រសិនបើមានឱកាសការងារ Junior Developer ឬគម្រោងចង់ពិភាក្សា សូមទាក់ទងមកខ្ញុំ។",
    emailBtn: "ផ្ញើអ៊ីមែល",
    footer: "រចនា និងបង្កើតដោយ Svay Somnang។",
    bullets: [
      "អភិវឌ្ឍម៉ូឌុល ERP សម្រាប់ Purchasing, Inventory, Warehouse Management និង Procurement ដោយប្រើ C#/.NET, Node.js និង JavaScript។",
      "រចនា និងអភិវឌ្ឍ RESTful API ព្រមទាំងគ្រប់គ្រង Database SQL Server។",
      "អនុវត្ត JWT Authentication និង Redis Caching ដើម្បីបង្កើនសុវត្ថិភាព និងប្រសិទ្ធភាពកម្មវិធី។",
      "ភ្ជាប់ Backend Services និង APIs ដើម្បីឱ្យម៉ូឌុល ERP ទំនាក់ទំនងគ្នាបាន។",
      "បង្កើត Telegram Bot ដែលភ្ជាប់ជាមួយ Redis សម្រាប់ប្រតិបត្តិការក្រុមការងារផ្ទៃក្នុង។",
      "កែលម្អ Backend Logic និង Database Queries ដើម្បីបង្កើនល្បឿន និងភាពជឿទុកចិត្តបាន។",
      "សាកល្បង និងកែកំហុស API ចំនួន ១៥+ ដោយប្រើ Postman និងដោះស្រាយបញ្ហាបច្ចេកទេស ៨+។",
      "រៀបចំកិច្ចការសម្រាប់ Scrum Sprint រក្សាបញ្ជីការងារក្រុម និងតាមដានកាលវិភាគគម្រោង និងការផលិតកម្មវិធី។",
      "សហការជាមួយក្រុមការងារដើម្បីវិភាគតម្រូវការ ដោះស្រាយបញ្ហា និងបង្កើតដំណោះស្រាយកម្មវិធី។"
    ]
  }
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const t = content[lang];

  useEffect(() => {
    const sections = document.querySelectorAll("main > section");
    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateButton = () => setShowBackToTop(window.scrollY > 500);
    updateButton();
    window.addEventListener("scroll", updateButton, { passive: true });
    return () => window.removeEventListener("scroll", updateButton);
  }, []);

  return (
    <div className="app">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main>
        <Hero t={t} />
        <About t={t} />
        <Skills t={t} />
        <Projects t={t} />
        <Experience t={t} />
        <Contact t={t} />
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">S</span>
          <span>Somnang<span className="brand-accent">.</span></span>
        </a>

        <p>
          © {new Date().getFullYear()} Svay Somnang. {t.footer}
        </p>

        <a
          href="https://github.com/nangsvay156-cyber"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </footer>

      <a
        className={`back-to-top${showBackToTop ? " is-visible" : ""}`}
        href="#home"
        aria-label="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </a>
    </div>
  );
}
