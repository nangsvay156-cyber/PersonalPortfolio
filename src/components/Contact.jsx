import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";

export default function Contact({ t }) {
  return (
    <section className="section-wrap contact-section" id="contact">
      <div className="contact-panel">
        <span className="eyebrow">05 / GET IN TOUCH</span>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactLead}</p>
        <div className="contact-links">
          <a href="mailto:nangsvay156@gmail.com"><Mail size={18} /> nangsvay156@gmail.com</a>
          <a href="tel:+855717749047"><Phone size={18} /> +855 71 774 9047</a>
          <a href="https://t.me/svaysomnang" target="_blank" rel="noreferrer"><Send size={18} /> @svaysomnang</a>
          <span><MapPin size={18} /> Phnom Penh, Cambodia</span>
        </div>
        <a className="btn btn-primary" href="mailto:nangsvay156@gmail.com">{t.emailBtn}<ArrowUpRight size={18} /></a>
      </div>
    </section>
  );
}
