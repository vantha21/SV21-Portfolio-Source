"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown, Facebook, Mail, Menu, Moon, Phone, Send, Sun, X } from "lucide-react";
import { education, experience, facts, faqs, orbitRings, skills, ticker } from "./content";
import { PosterWall } from "./poster-wall";
import { useRiseOnScroll } from "./use-rise-on-scroll";

const nav = [["Work", "#work"], ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["FAQ", "#faq"], ["Contact", "#contact"]];

function orbitPosition(index: number, count: number, radius: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return { left: `${(50 + Math.cos(angle) * radius).toFixed(2)}%`, top: `${(50 + Math.sin(angle) * radius).toFixed(2)}%` };
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  useRiseOnScroll();

  return (
    <main id="main-content" className={darkMode ? "dark-mode" : undefined}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="SV21 home">SV21</a>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <button className="icon-button" type="button" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="hero" id="home">
        <picture className="hero-photo">
          <source media="(max-width: 640px)" srcSet="/img/banner-mobile.webp" />
          <img src="/img/banner.webp" alt="Sear Vantha holding a camera in front of Angkor Wat" fetchPriority="high" />
        </picture>
        <div className="hero-inner shell">
          <h1 data-rise>SEAR<br /><span>VANTHA</span><i>.</i></h1>
          <p className="hero-role" data-rise>Designer, developer and AI explorer from Cambodia.</p>
          <p className="hero-text" data-rise>I bring visual ideas and technology together through design, digital experiences, and continuous experimentation.</p>
          <div className="hero-actions" data-rise>
            <a className="button" href="#work">See my work <ArrowDown size={18} /></a>
            <a className="button button-quiet" href="#contact">Contact me</a>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div className="ticker-track">{[...ticker, ...ticker, ...ticker, ...ticker].map((item, index) => <span key={index}>{item}<i>✳</i></span>)}</div></div>

      <section className="work" id="work">
        <div className="wide">
          <div className="work-heading">
            <h2 data-rise>Campaigns <span>in focus.</span></h2>
            <p data-rise>Poster campaigns, product promotions, and social content created across food, beverage, retail, and cultural work.</p>
          </div>
          <PosterWall />
        </div>
      </section>

      <section className="about shell" id="about">
        <h2 data-rise>Visual ideas,<br />made <span>real.</span></h2>
        <div>
          <p className="lead" data-rise>I&apos;m a designer and IT student based in Cambodia, interested in the space between visual communication and software. I create campaign graphics, video, and digital experiences while building my skills in software development and AI.</p>
          <dl className="facts" data-rise>{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="skills-inner shell">
          <div>
            <h2 data-rise>Creative mind.<br /><span>Practical skills.</span></h2>
            <p className="lead" data-rise>Design, content creation, and technology come together in my day-to-day creative work.</p>
          </div>
          <div className="tech-orbit" data-rise aria-label="Technology and creative tools">
            {orbitRings.map((ring) => <div className={`orbit-ring ${ring.className}`} key={ring.className}>{ring.tools.map((tool, index) => <span className="tech-node" style={orbitPosition(index, ring.tools.length, ring.radius)} key={tool}>{tool}</span>)}</div>)}
            <img className="orbit-core" src="/img/portrait.webp" width={480} height={480} alt="Portrait of Sear Vantha" loading="lazy" />
          </div>
        </div>
        <div className="skill-stack">
          {skills.map((skill) => (
            <article className="skill" key={skill.name}>
              <div className="skill-inner shell">
                <header><h3>{skill.name}</h3>{skill.note && <p>{skill.note}</p>}</header>
                <div className="skill-about" data-rise><p>{skill.description}</p><span className="skill-glyph" aria-hidden="true">{skill.glyph}</span></div>
                <ul data-rise>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="path shell" id="experience">
        <h2 data-rise>Making ideas <span>visible.</span></h2>
        <div className="path-columns">
          <div>
            <h3 className="path-title" data-rise>Experience</h3>
            {experience.map((job) => <article className="job" data-rise key={job.company}><p className="years">{job.years}</p><h4>{job.company}</h4><p className="job-role">{job.role}</p><p>{job.detail}</p></article>)}
          </div>
          <div>
            <h3 className="path-title" data-rise>Education</h3>
            {education.map((school) => <article className="school" data-rise key={school.name}><p className="years">{school.years}</p><div><h4>{school.name}</h4><p>{school.detail}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="faq shell" id="faq">
        <h2 data-rise>Questions,<br /><span>answered.</span></h2>
        <div>
          {faqs.map((faq, index) => (
            <div className={openFaq === index ? "faq-item is-open" : "faq-item"} data-rise key={faq.question}>
              <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>{faq.question}<ChevronDown size={22} /></button>
              {openFaq === index && <p className="rise-now">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="shell">
          <h2 data-rise>Have a project?<br /><span>Let&apos;s talk.</span></h2>
          <a className="contact-mail" data-rise href="mailto:searvantha@gmail.com">searvantha@gmail.com <ArrowUpRight size={28} /></a>
          <div className="contact-methods" data-rise>
            <a href="mailto:searvantha@gmail.com"><Mail size={18} /> Email</a>
            <a href="tel:+85589912367"><Phone size={18} /> 089 912 367</a>
            <a href="https://t.me/Thetha67" target="_blank" rel="noreferrer"><Send size={18} /> Thetha67 on Telegram</a>
            <span><Facebook size={18} /> Sear Vantha</span>
          </div>
          <div className="footer-bottom"><a className="wordmark" href="#home">SV21</a><span>Sear Vantha, 2027</span></div>
        </div>
      </footer>
    </main>
  );
}
