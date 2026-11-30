import React, { useState } from "react";
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, MapPin, Pause, Play } from "lucide-react";

export default function Hero({ t }) {
  const [portraitPaused, setPortraitPaused] = useState(false);

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <p className="hero-kicker">{t.heroKicker}</p>
        <h1>
          <span className="hero-line hero-line-one">{t.heroLineOne}</span>
          <span className="hero-line hero-code hero-line-two">{t.heroLineTwo}</span>
          <span className="hero-line hero-impact hero-line-three">{t.heroLineThree}</span>
        </h1>
        <h2>{t.role}<ArrowUpRight size={17} aria-hidden="true" /></h2>
        <p className="hero-intro">{t.heroDescription}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">{t.projectsBtn}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <a className="btn btn-outline btn-cv" href="/SvaySomnangCV.pdf" download="SvaySomnangCV.pdf" aria-label={t.cvDownloadLabel}>
            <span className="cv-download-label">{t.downloadCv}<small>{t.cvFormat}</small></span>
            <ArrowDownToLine size={19} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className={`hero-portrait${portraitPaused ? " is-paused" : ""}`}>
          <img src="/profile.jpg" alt="Svay Somnang" />
          <div className="hero-portrait-shade" />
          <span className="hero-code-tag">hello, world.</span>
          <div className="hero-portrait-caption">
            <span className="eyebrow">{t.portraitEyebrow}</span>
            <strong>Svay Somnang<span>.</span></strong>
          </div>
          <button
            className="portrait-motion-toggle"
            type="button"
            onClick={() => setPortraitPaused((paused) => !paused)}
            aria-label={portraitPaused ? t.playPortrait : t.pausePortrait}
            aria-pressed={portraitPaused}
          >
            {portraitPaused ? <Play size={17} fill="currentColor" /> : <Pause size={17} />}
          </button>
        </div>
      </div>

      <div className="hero-meta">
        <span><MapPin size={16} aria-hidden="true" />{t.locationText}</span>
        <a href="https://github.com/nangsvay156-cyber" target="_blank" rel="noreferrer"><Github size={19} aria-hidden="true" />{t.githubText}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="hero-scroll-link" href="#about">{t.scrollText}<ArrowDown size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
