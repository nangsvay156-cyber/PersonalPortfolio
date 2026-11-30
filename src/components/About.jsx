import React from "react";
import { ArrowUpRight, Send } from "lucide-react";

const codeRows = [
  <><span className="code-key">name</span>: <span className="code-string">'Svay Somnang'</span>,</>,
  <><span className="code-key">focus</span>: <span className="code-string">'Full stack development'</span>,</>,
  <><span className="code-key">approach</span>: [</>,
  <><span className="code-string">'Think deeply'</span>,</>,
  <><span className="code-string">'Build thoughtfully'</span>,</>,
  <><span className="code-string">'Keep getting better'</span></>,
  <>],</>,
  <><span className="code-key">openToWork</span>: <span className="code-boolean">true</span></>
];

export default function About({ t }) {
  return (
    <section className="section-wrap content-section personal-section" id="about">
      <div className="personal-copy">
        <span className="eyebrow personal-kicker"><i />{t.personalKicker}</span>
        <h2>{t.personalTitle}<br /><span>{t.personalTitleAccent}</span></h2>
        <p>{t.personalCopy}</p>
        <a className="personal-connect" href="https://t.me/svaysomnang" target="_blank" rel="noreferrer">
          <Send size={20} aria-hidden="true" />{t.connectTelegram}<ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="developer-window-wrap">
        <span className="always-building">always.building()</span>
        <div className="developer-window">
          <div className="developer-window-bar">
            <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
            <span>somnang — developer.ts</span>
            <span className="window-code-mark">&lt;/&gt;</span>
          </div>
          <div className="developer-code" aria-label="Developer profile code sample">
            <p className="code-comment">// A little about the human behind the code</p>
            <p><span className="code-keyword">const</span> developer = {'{'}</p>
            <div className="code-rows">
              {codeRows.map((row, index) => <p key={index}>{row}</p>)}
            </div>
            <p>{'};'}</p>
          </div>
          <div className="developer-terminal">
            <p><span>✓</span> Developer initialized. Curiosity running.</p>
            <p>Interactive terminal · type “help” to explore.</p>
            <strong>~/portfolio $ <i /></strong>
          </div>
        </div>
      </div>
    </section>
  );
}
