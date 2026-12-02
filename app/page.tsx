"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Facebook, Mail, Menu, Moon, Phone, Send, Sun, X } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Snack Poster Series",
    type: "Campaign design",
    description: "Product-led snack promotions with bold color, Khmer headlines, and seasonal campaign layouts.",
    artClass: "poster-snack",
    artLabel: "CAMPAIGN 01",
    artTitle: "SNACK\nPOSTER",
    artNote: "PRODUCT · PROMOTION",
  },
  {
    number: "02",
    name: "Coffee & Drink Posters",
    type: "Social media design",
    description: "Bright cafe and beverage advertisements designed for product launches and social campaigns.",
    artClass: "poster-coffee",
    artLabel: "CAMPAIGN 02",
    artTitle: "COFFEE\nPOSTER",
    artNote: "CAFE · BEVERAGE",
  },
  {
    number: "03",
    name: "Product Advertisements",
    type: "Graphic design",
    description: "Promotional artwork for beauty, food, and consumer products, composed for clear product storytelling.",
    artClass: "poster-product",
    artLabel: "CAMPAIGN 03",
    artTitle: "PRODUCT\nSTORIES",
    artNote: "BRAND · PROMOTION",
  },
  {
    number: "04",
    name: "Delivery Campaigns",
    type: "Digital campaign",
    description: "Social graphics and promotional layouts for delivery services, app features, and customer offers.",
    artClass: "poster-delivery",
    artLabel: "CAMPAIGN 04",
    artTitle: "ON THE\nWAY",
    artNote: "DELIVERY · DIGITAL",
  },
  {
    number: "05",
    name: "Khmer Holiday Posters",
    type: "Cultural design",
    description: "Commemorative Khmer public holiday posters blending local identity with expressive campaign artwork.",
    artClass: "poster-holiday",
    artLabel: "CAMPAIGN 05",
    artTitle: "KHMER\nHOLIDAYS",
    artNote: "CULTURE · CELEBRATION",
  },
  {
    number: "06",
    name: "3D Product Studies",
    type: "3D visualization",
    description: "Product-focused 3D experiments exploring materials, lighting, composition, and advertising concepts.",
    artClass: "poster-3d",
    artLabel: "STUDY 06",
    artTitle: "3D\nMODELING",
    artNote: "PRODUCT · RENDER",
  },
  {
    number: "07",
    name: "Restaurant Promotions",
    type: "Hospitality design",
    description: "Food photography, restaurant promotions, and menu-led social content for hospitality brands.",
    artClass: "poster-restaurant",
    artLabel: "CAMPAIGN 07",
    artTitle: "FOOD\n& STORY",
    artNote: "RESTAURANT · SOCIAL",
  },
];

const projectPreviewImages = [
  "/img/p01_snack-lays_01.png",
  "/img/p02_coffee_01.png",
  "/img/p04_product_01.png",
  "/img/p06_delivery_01.png",
  "/img/p07_holiday_01.png",
  "/img/p09_3d-modeling_01.png",
  "/img/p10_western-restaurant_01.png",
];

const skills = [
  { index: "01", name: "Graphic Design & Visual Storytelling", description: "Creating campaign artwork, product promotions, layouts, and visual content that communicate clearly.", tools: "Photoshop · Illustrator · Canva · Typography" },
  { index: "02", name: "Software Development", description: "Building practical web and mobile experiences while growing across frontend and backend engineering.", tools: "Java · Spring Boot · Flutter · JavaScript · Next.js · MySQL" },
  { index: "03", name: "AI & Creative Technology", description: "Exploring AI-assisted workflows, automation, and emerging tools that connect creativity with technology.", tools: "AI tools · APIs · Git · Vercel · After Effects" },
];

const education = [
  { years: "2024 — PRESENT", name: "Norton University", detail: "Information Technology · Year 3" },
  { years: "2024 — 2025", name: "SNS Inspire Architecture School", detail: "Architecture studies" },
  { years: "2019 — 2022", name: "Preah Suramarit Buddhism High School", detail: "High school" },
  { years: "2017 — 2019", name: "Svay Chrom Secondary School", detail: "Secondary school" },
  { years: "2015 — 2017", name: "Chrach Primary School", detail: "Primary school" },
];

const ticker = ["DESIGN", "DEVELOPMENT", "AI EXPLORATION", "VIDEO", "PHOTOGRAPHY", "MOTION", "DESIGN", "DEVELOPMENT", "AI EXPLORATION", "VIDEO"];

const techStack = ["Photoshop", "Illustrator", "After Effects", "CapCut", "Figma", "Java", "Spring Boot", "Flutter", "MySQL", "Next.js", "Git", "AI tools"];
const achievements = [
  { index: "01", date: "2026", title: "Built the SV21 identity platform", detail: "A personal portfolio system bringing design, technology, and editorial storytelling into one place." },
  { index: "02", date: "2025", title: "Created campaign systems for U-Well Cambodia", detail: "Produced graphic design, video content, and social media work for an active company page." },
  { index: "03", date: "2024", title: "Expanded into 3D product studies", detail: "Explored product materials, lighting, composition, and advertising concepts through 3D work." },
];
const teamMembers = [
  { initials: "SV", name: "Sear Vantha", role: "Designer · IT student", note: "Curious by nature. Creative by practice." },
  { initials: "CM", name: "Creative mindset", role: "Research · Direction", note: "Ideas begin with attention." },
  { initials: "TG", name: "Technical growth", role: "Code · Systems", note: "Learning by building." },
];
const chapters = [
  { index: "01", title: "Foundation", detail: "Learning the language of images, layouts, and visual communication." },
  { index: "02", title: "Expansion", detail: "Moving from individual graphics into campaigns, video, and content systems." },
  { index: "03", title: "Collective", detail: "Working with people, brands, and real constraints to make ideas useful." },
  { index: "04", title: "Identity", detail: "Bringing design and technology together through a living personal platform." },
];
const faqs = [
  { question: "What kind of work do you take on?", answer: "Campaign graphics, product promotions, social content, photography, video, and creative web experiences." },
  { question: "Are you available for collaboration?", answer: "Yes. I am open to focused creative projects, content collaborations, and opportunities to grow through real work." },
  { question: "Where are you based?", answer: "Phnom Penh, Cambodia. Remote collaboration is possible for the right project." },
  { question: "How should I get in touch?", answer: "Email me at searvantha@gmail.com or reach out through Telegram for a quick conversation." },
];

const imageCategories = {
  "Snack - Lay's": [
    "/img/p01_snack-lays_01.png",
    "/img/p01_snack-lays_02.png",
    "/img/p01_snack-lays_03.png",
    "/img/p01_snack-lays_04.png",
    "/img/p01_snack-lays_05.png",
    "/img/p01_snack-lays_06.png",
  ],
  "Snack - Cocomo": [
    "/img/p03_snack-cocomo_01.png",
    "/img/p03_snack-cocomo_02.png",
    "/img/p03_snack-cocomo_03.png",
    "/img/p03_snack-cocomo_04.png",
    "/img/p03_snack-cocomo_05.png",
    "/img/p03_snack-cocomo_06.png",
  ],
  "Coffee": [
    "/img/p02_coffee_01.png",
    "/img/p02_coffee_02.png",
    "/img/p02_coffee_03.png",
  ],
  "Product": [
    "/img/p04_product_01.png",
    "/img/p04_product_02.png",
    "/img/p04_product_03.png",
    "/img/p04_product_04.png",
    "/img/p04_product_05.png",
    "/img/p04_product_06.png",
    "/img/p04_product_07.png",
  ],
  "Ramen": [
    "/img/p05_ramen_01.png",
    "/img/p05_ramen_02.png",
    "/img/p05_ramen_03.png",
    "/img/p05_ramen_04.png",
    "/img/p05_ramen_05.png",
    "/img/p05_ramen_06.png",
  ],
  "Delivery": [
    "/img/p06_delivery_01.png",
    "/img/p06_delivery_02.png",
    "/img/p06_delivery_03.png",
    "/img/p06_delivery_04.png",
    "/img/p06_delivery_05.png",
    "/img/p06_delivery_06.png",
  ],
  "Holiday": [
    "/img/p07_holiday_01.png",
    "/img/p07_holiday_02.png",
    "/img/p07_holiday_03.png",
    "/img/p07_holiday_04.png",
    "/img/p07_holiday_05.png",
    "/img/p07_holiday_06.png",
  ],
  "Holiday Portrait": [
    "/img/p08_holiday-portrait_01.png",
    "/img/p08_holiday-portrait_02.png",
    "/img/p08_holiday-portrait_03.png",
  ],
  "3D Modeling": [
    "/img/p09_3d-modeling_01.png",
    "/img/p09_3d-modeling_02.png",
    "/img/p09_3d-modeling_03.png",
    "/img/p09_3d-modeling_04.png",
  ],
  "Western Restaurant": [
    "/img/p10_western-restaurant_01.png",
    "/img/p10_western-restaurant_02.png",
    "/img/p10_western-restaurant_03.png",
    "/img/p10_western-restaurant_04.png",
    "/img/p10_western-restaurant_05.png",
    "/img/p10_western-restaurant_06.png",
  ],
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeTeam, setActiveTeam] = useState(0);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#main-content section:not(.hero)"));
    sections.forEach((section) => section.classList.add("reveal-section"));

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main id="main-content" className={darkMode ? "dark-mode" : undefined}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="SV21 home">SV21</a>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#portfolio" onClick={closeMenu}>Gallery</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#achievements" onClick={closeMenu}>Achievements</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="availability" href="mailto:searvantha@gmail.com"><span /> Designer · Developer · AI Explorer <ArrowUpRight size={14} /></a>
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow">SEAR VANTHA <span>—</span> DESIGNER · DEVELOPER · AI EXPLORER</p>
          <h1>SEAR<br /><span>VANTHA</span><i>.</i></h1>
          <div className="hero-bottom">
            <p>I bring visual ideas and technology together through design, digital experiences, and continuous experimentation.</p>
            <a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDownRight size={22} /></a>
          </div>
        </div>

        <aside className="identity-panel" aria-label="Introduction">
          <div className="identity-top"><span>SV21 / CREATIVE TECHNOLOGIST</span><span>PORTFOLIO · 2026</span></div>
          <div className="identity-art"><div className="identity-ring ring-one" /><div className="identity-ring ring-two" /><div className="identity-orbit"><span>SV</span></div><span className="art-coordinate">CAMBODIA<br />DESIGN & TECHNOLOGY</span><span className="art-index">FIG. 01</span></div>
          <div className="identity-bottom"><span>THINK<br />MAKE<br />IMPACT.</span><span className="identity-mark">SV<span>21</span></span></div>
        </aside>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>SCROLL TO EXPLORE</span></div>
      </section>

                {/* New Portfolio Section */}
                <section className="portfolio page-shell" id="portfolio">
       <h2>My Portfolio</h2>
       <div className="image-gallery">
         {Object.entries(imageCategories).map(([category, images]) => (
           <div key={category} className="image-category">
             <h3>{category}</h3>
             <div className="category-images">
               {images.map((imagePath, index) => (
                 <img
                   key={index}
                   src={imagePath}
                   alt={`${category} image ${index + 1}`}
                   className="portfolio-image"
                   loading="lazy"
                   decoding="async"
                 />
               ))}
             </div>
           </div>
         ))}
       </div>
                </section>


      <section className="quick-facts page-shell" aria-label="At a glance">


        <div><span className="fact-index">01</span><span className="fact-label">BASED IN</span><strong>Phnom Penh, Cambodia</strong></div>
        <div><span className="fact-index">02</span><span className="fact-label">STUDYING</span><strong>Information Technology</strong></div>
        <div><span className="fact-index">03</span><span className="fact-label">LANGUAGES</span><strong>Khmer · English</strong></div>
        <a href="#work" className="fact-link">Explore projects <ArrowUpRight size={16} /></a>
      </section>

      <div className="ticker" aria-label="Areas of focus"><div className="ticker-track">{ticker.map((item, index) => <span key={`${item}-${index}`}>{item}<i>✳</i></span>)}</div></div>

      <section className="about-section page-shell" id="about">
        <div className="section-label"><span>00</span><span>ABOUT</span></div>
        <div className="about-copy">
          <h2>Visual ideas,<br />made <span>real.</span></h2>
          <div className="about-details"><p>I&apos;m a designer and IT student based in Cambodia, interested in the space between visual communication and software. I create campaign graphics, video, and digital experiences while building my skills in software development and AI.</p><blockquote>“Curious by nature. Creative by practice.”</blockquote><a className="underlined-link" href="#experience">My experience <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="spotlight" id="work">
        <div className="spotlight-inner page-shell">
          <div className="spotlight-copy"><p className="eyebrow">SELECTED WORK <span>·</span> GRAPHIC DESIGN</p><h2>Campaigns<br /><span>in focus.</span></h2><p className="spotlight-description">Poster campaigns, product promotions, and social content created across food, beverage, retail, and cultural work.</p><a className="light-link" href="#projects">Browse portfolio work <ArrowUpRight size={17} /></a><div className="stack-note"><span>CREATIVE PRACTICE</span><p>Design <i>·</i> Camera <i>·</i> Content</p></div></div>
          <div className={`spotlight-visual ${projects[0].artClass}`} aria-label="Snack poster portfolio artwork"><img src={projectPreviewImages[0]} alt="Snack poster series" /><div className="spotlight-poster-copy"><small>{projects[0].artLabel}</small><span>SNACK<br />POSTER</span><i>SV21 · SELECTED WORK</i></div><div className="visual-caption"><span>SV21 / 001</span><span>SNACK POSTER SERIES</span></div></div>
        </div>
      </section>

      <section className="projects-section page-shell" id="projects">
        <div className="section-heading"><div className="section-label"><span>03</span><span>WORK RAIL</span></div><p>Selected projects, made with care.</p></div>
        <div className="project-list">{projects.map((project) => <a className="project-row" href="#contact" key={project.number}>
          <span className="project-number">{project.number}</span><div className={`project-image ${project.artClass}`} aria-hidden="true"><img src={projectPreviewImages[Number(project.number) - 1]} alt="" loading="lazy" decoding="async" /><div className="poster-frame"><small>{project.artLabel}</small><strong>{project.artTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</strong><i>{project.artNote}</i></div></div><div className="project-info"><span className="project-meta">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div><ArrowUpRight className="project-arrow" size={22} />
        </a>)}</div>
      </section>

      <section className="manifesto"><div className="page-shell manifesto-inner"><div className="section-label"><span>04</span><span>CREATIVE PRACTICE</span></div><p>Make it clear.<br /><span>Make it memorable.</span></p><span className="manifesto-star">✳</span></div></section>

      <section className="capabilities page-shell" id="skills">
        <div className="capabilities-heading"><div><div className="section-label"><span>05</span><span>SKILLS</span></div><h2>Creative mind.<br /><span>Practical skills.</span></h2></div><p>Design, content creation, and technology come together in my day-to-day creative work.</p></div>
        <div className="skill-list">{skills.map((skill) => <article className="skill-row" key={skill.index}><span className="skill-index">{skill.index}</span><div><h3>{skill.name}</h3><p>{skill.description}</p></div><span className="skill-tools">{skill.tools}</span></article>)}</div>
      </section>

      <section className="experience page-shell" id="experience">
        <div className="section-label"><span>06</span><span>EXPERIENCE</span></div>
        <div className="experience-content"><p className="eyebrow">WORK HISTORY</p><h2>Making ideas<br /><span>visible.</span></h2><div className="experience-list">
          <article><span>2025 — 2026</span><div><h3>Graphic Designer · Cameraman</h3><p>U-Well Cambodia Company</p><p>Created graphic designs and video content, and managed the company page and TikTok.</p></div><span className="now-label">1 YEAR</span></article>
          <article><span>2023 — 2024</span><div><h3>Graphic Designer · Cameraman</h3><p>Cambo Decor App</p><p>Produced graphic design and camera content, and managed the page and TikTok.</p></div><span className="now-label">1 YEAR</span></article>
        </div></div>
      </section>

      <section className="education-section page-shell" id="education">
        <div className="section-label"><span>07</span><span>EDUCATION</span></div>
        <div className="education-content"><p className="eyebrow">LEARNING PATH</p><h2>Study in<br /><span>progress.</span></h2><div className="education-list">{education.map((item) => <article className="education-row" key={item.name}><span>{item.years}</span><div><h3>{item.name}</h3><p>{item.detail}</p></div></article>)}</div><div className="personal-notes"><p><span>LANGUAGES</span> Khmer · English</p><p><span>INTERESTS</span> Research · Pinterest · Football · Creative work · Movies</p></div></div>
      </section>

      <section className="immersion-section" id="immersion">
        <div className="page-shell immersion-inner">
          <div className="section-label"><span>08</span><span>IMMERSION</span></div>
          <div className="immersion-copy"><p className="eyebrow">DESIGN / TECHNOLOGY / PRACTICE</p><h2>Make the interface<br /><span>feel alive.</span></h2><a className="light-link" href="#contact">Enter the conversation <ArrowUpRight size={17} /></a></div>
          <div className="principles">{["Design systems that scale without losing soul.", "Ship useful work - not just beautiful frames.", "Treat typography, motion, and detail as craft."].map((item, index) => <div className="principle" key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div>
        </div>
      </section>

      <section className="stack-section page-shell" id="stack">
        <div className="stack-heading"><div className="section-label"><span>09</span><span>STACK ORBIT</span></div><h2>Tools in <span>motion.</span></h2><p>Scroll through the stack - a living view of the tools behind the work.</p></div>
        <div className="tech-orbit" aria-label="Technology and creative tools">{techStack.map((tool, index) => <span className={`tech-node node-${index + 1}`} key={tool}>{tool}</span>)}<div className="orbit-core">SV<span>21</span></div></div>
      </section>

      <section className="achievements-section page-shell" id="achievements">
        <div className="section-heading"><div className="section-label"><span>10</span><span>MILESTONES</span></div><p>Work that left the building.</p></div>
        <div className="achievement-list">{achievements.map((item) => <article className="achievement-row" key={item.index}><span className="achievement-index">{item.index}</span><span className="achievement-date">{item.date}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight className="project-arrow" size={20} /></article>)}</div>
      </section>

      <section className="team-section page-shell" id="team">
        <div className="section-label"><span>11</span><span>COLLECTIVE</span></div>
        <div className="team-layout"><div className="team-intro"><p className="eyebrow">ONE PERSON / MANY DIRECTIONS</p><h2>Creative work<br /><span>needs people.</span></h2><p>Design grows through observation, conversation, and the courage to keep learning.</p><div className="team-tabs">{teamMembers.map((member, index) => <button className={activeTeam === index ? "team-tab is-active" : "team-tab"} onClick={() => setActiveTeam(index)} key={member.initials}><span>0{index + 1}</span>{member.name}</button>)}</div></div><div className="team-card"><div className="team-avatar">{teamMembers[activeTeam].initials}</div><span className="team-card-index">0{activeTeam + 1} / 03</span><h3>{teamMembers[activeTeam].name}</h3><p>{teamMembers[activeTeam].role}</p><blockquote>-{teamMembers[activeTeam].note}-</blockquote></div></div>
      </section>

      <section className="chronology-section" id="chronology">
        <div className="page-shell chronology-inner"><div className="section-label"><span>12</span><span>CHRONOLOGY</span></div><div className="chronology-heading"><p className="eyebrow">SCROLL TO TURN THE PAGE</p><h2>A quiet arc<br /><span>of building.</span></h2></div><div className="chapter-list">{chapters.map((chapter) => <article className="chapter" key={chapter.index}><span>{chapter.index}</span><div><p>- {chapter.title}</p><h3>{chapter.detail}</h3></div><span className="chapter-mark">SV21</span></article>)}</div></div>
      </section>

      <section className="faq-section page-shell" id="faq">
        <div className="section-label"><span>13</span><span>F.A.Q</span></div><div className="faq-layout"><div><h2>Questions,<br /><span>answered.</span></h2><p>Common notes on availability, process, and how to begin a project together.</p></div><div className="faq-list">{faqs.map((faq, index) => <div className={openFaq === index ? "faq-item is-open" : "faq-item"} key={faq.question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>0{index + 1}</span><strong>{faq.question}</strong><ChevronDown size={18} /></button>{openFaq === index && <p>{faq.answer}</p>}</div>)}</div></div>
      </section>
      <footer className="contact-section" id="contact"><div className="page-shell contact-inner"><div className="section-label"><span>08</span><span>CONTACT</span></div><div className="contact-content"><p className="eyebrow">LET&apos;S CREATE SOMETHING GOOD</p><h2>Have a project?<br /><span>Let&apos;s talk.</span></h2><a className="contact-link" href="mailto:searvantha@gmail.com">searvantha@gmail.com <ArrowUpRight size={19} /></a><div className="contact-methods"><a href="tel:+85589912367"><Phone size={15} /> 089 912 367</a><a href="https://t.me/@Thetha67" target="_blank" rel="noreferrer"><Send size={15} /> Thetha67 on Telegram</a><span><Facebook size={15} /> Sear Vantha</span></div></div><div className="footer-bottom"><a className="wordmark" href="#home">SV21</a><span>SEAR VANTHA · GRAPHIC DESIGNER · 2026</span><a className="footer-email" href="mailto:searvantha@gmail.com"><Mail size={16} /> Email</a></div></div></footer>
    </main>
  );
}
