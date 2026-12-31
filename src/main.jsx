import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Terminal, Cpu, Braces, Database, Layers3, ExternalLink } from "lucide-react";
import "./style.css";

const skills = {
  "Languages": ["Python", "C++", "Java", "JavaScript", "SQL", "HTML", "CSS"],
  "Frameworks": ["Django", "Django REST Framework", "React.js", "Flask", "REST APIs", "Bootstrap"],
  "Databases": ["MySQL", "PostgreSQL", "SQLite", "MongoDB"],
  "AI / ML & Tools": ["Machine Learning", "NLP", "LLMs", "AI Chatbots", "Hugging Face", "scikit-learn", "Git", "GitHub", "VS Code", "Jupyter Notebook", "Postman"]
};

const projects = [
  {
    number: "01",
    name: "Capstone Tracker",
    type: "AI-POWERED FULL-STACK PLATFORM",
    description: "An AI-powered college portal for student project tracking and evaluation. Integrated AI chatbots and full-stack workflows to support students, faculty and evaluators.",
    tags: ["Python", "React.js", "Django / Flask", "SQL", "AI Chatbots"]
  },
  {
    number: "02",
    name: "SentinelAI",
    type: "AI SECURITY · MODEL ASSESSMENT",
    description: "An automated tool for assessing AI model vulnerabilities, CVEs, prompt-injection risks and bias. Designed a unified risk-scoring framework for interpretable model security assessment.",
    tags: ["Python", "AI / ML", "Hugging Face", "AI Security"]
  },
  {
    number: "03",
    name: "Telemetry Aggregation System",
    type: "COMPUTER NETWORKS",
    description: "A system for collecting, aggregating and processing network telemetry from multiple sources.",
    tags: ["Python", "Computer Networks", "Telemetry"]
  },
  {
    number: "04",
    name: "TrustML",
    type: "AI / ML · TRUST ASSESSMENT",
    description: "An AI/ML trust assessment workflow evaluating model reliability, performance, transparency and risks.",
    tags: ["Python", "Machine Learning", "Model Assessment"]
  },
  {
    number: "05",
    name: "Dynamic Host Blocking System",
    type: "NETWORKING · DEFENSIVE SECURITY",
    description: "A defensive network security system for detecting suspicious hosts and dynamically blocking them.",
    tags: ["Python", "Networking", "Security"]
  }
];

function SectionTitle({ index, eyebrow, title }) {
  return <div className="section-title"><span className="mono index">{index} /</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>;
}

function App() {
  return (
    <>
      <div className="scanline" />
      <header className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">P<span>.</span></span><span>PRARTHANA<br/><small>PORTFOLIO / AI & ML</small></span></a>
        <nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#experience">Experience</a><a className="nav-contact" href="#contact">Let's connect <ArrowUpRight size={14}/></a></nav>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="status"><span className="pulse"/> AVAILABLE FOR COLLABORATION</div>
            <p className="mono hero-kicker">HELLO, WORLD. I'M</p>
            <h1>Prarthana<br/><span>D Acharya.</span></h1>
            <p className="hero-sub">AI/ML · Full-Stack Development · AI Security</p>
            <p className="hero-text">I build AI-integrated applications that bring together intelligent systems, frontend and backend development, APIs and databases. I’m especially interested in scalable, secure and trustworthy AI systems.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
              <a className="button secondary" href="https://github.com/prarthanaa11" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>
            </div>
            <div className="hero-meta"><span><i>01</i> CURIOUS BY DEFAULT</span><span><i>02</i> BUILT TO LEARN</span><span><i>03</i> IMPACT-DRIVEN</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract terminal-inspired graphic">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="terminal-card">
              <div className="terminal-top"><span/><span/><span/><b>~/prarthana</b></div>
              <div className="terminal-body">
                <p><span className="muted">01</span> <span className="pink">const</span> <span className="cyan">developer</span> = {'{'}</p>
                <p className="indent"><span className="cyan">focus</span>: <span className="orange">"AI + ML"</span>,</p>
                <p className="indent"><span className="cyan">mindset</span>: <span className="orange">"always learning"</span>,</p>
                <p className="indent"><span className="cyan">mission</span>: <span className="orange">"build with purpose"</span></p>
                <p>{'}'};</p>
                <br/>
                <p><span className="pink">function</span> <span className="green">createImpact</span>() {'{'}</p>
                <p className="indent">return <span className="orange">"ideas → reality"</span>;</p>
                <p>{'}'}</p>
                <br/>
                <p className="prompt"><span className="green">➜</span> <span className="cursor"/></p>
              </div>
            </div>
            <div className="floating-chip chip-a"><Cpu size={15}/> AI / ML</div>
            <div className="floating-chip chip-b"><Braces size={15}/> BUILD / ITERATE</div>
            <div className="hero-art-caption mono">FIG. 001 — THINK / BUILD / REPEAT</div>
          </div>
          <a className="scroll-cue mono" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section wrap" id="about">
          <SectionTitle index="01" eyebrow="A LITTLE ABOUT ME" title="Curiosity is my starting point."/>
          <div className="about-grid">
            <p className="about-lead">I’m an aspiring AI & Machine Learning engineer who loves learning how technology works — and finding ways to make it useful.</p>
            <div className="about-detail"><p>I’m pursuing a B.Tech in Artificial Intelligence & Machine Learning at PES University, with an expected graduation year of 2028. My hands-on work spans AI/ML research, full-stack development, AI security and computer networks.</p><p>I enjoy working across the development lifecycle — from system design and application workflows to backend services, integration, testing and deployment. I’m motivated by building technology that is useful, secure and trustworthy.</p><div className="location mono"><span className="green">●</span> BENGALURU, INDIA</div></div>
          </div>
          <div className="principles">
            <div><span className="mono">[ 01 ]</span><Terminal/><h3>Think deeply</h3><p>Understand the problem before reaching for a solution.</p></div>
            <div><span className="mono">[ 02 ]</span><Layers3/><h3>Build practically</h3><p>Turn concepts into systems people can actually use.</p></div>
            <div><span className="mono">[ 03 ]</span><Cpu/><h3>Keep exploring</h3><p>Stay curious, experiment and keep improving.</p></div>
          </div>
        </section>

        <section className="section skills-section" id="skills"><div className="wrap">
          <SectionTitle index="02" eyebrow="MY TOOLKIT" title="Tools I work with."/>
          <div className="skills-grid">{Object.entries(skills).map(([group, items], i) => <div className="skill-card" key={group}><div className="skill-card-head"><span className="mono">0{i+1}</span><h3>{group}</h3></div><div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>)}</div>
        </div></section>

        <section className="section wrap" id="work">
          <SectionTitle index="03" eyebrow="SELECTED WORK" title="A few things I've been building."/>
          <div className="projects">{projects.map(p => <article className="project" key={p.number}><div className="project-num mono">{p.number}</div><div className="project-main"><p className="eyebrow">{p.type}</p><h3>{p.name}</h3><p className="project-desc">{p.description}</p><div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div></div><div className="project-arrow"><ArrowUpRight/></div></article>)}</div>
          <p className="project-note mono">MORE EXPERIMENTS & CODE ON <a href="https://github.com/prarthanaa11" target="_blank" rel="noreferrer">GITHUB <ExternalLink size={12}/></a></p>
        </section>

        <section className="section experience-section" id="experience"><div className="wrap">
          <SectionTitle index="04" eyebrow="WHERE I'VE LEARNED" title="Experience & involvement."/>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-date mono">2026</div><div><h3>AI Research Intern</h3><p className="timeline-org">PES University Research Foundation</p><p>Developing an AI-based Capstone Evaluator using AI-powered chatbots to support evaluation of university capstone projects. Built a full-stack college portal integrating frontend, backend APIs, databases and AI functionality; designed workflows and backend services for automated project management and evaluation, and worked across system design, development, integration, testing and deployment.</p></div><span className="timeline-dot"/></div>
            <div className="timeline-item"><div className="timeline-date mono">CAMPUS</div><div><h3>Leadership & Community</h3><p className="timeline-org">Equinox · Maaya · Kannada Koota · Mangobites</p><p>Domain Head at Equinox; member of Maaya; contributed to event management with Kannada Koota and worked as a scriptwriter for Mangobites.</p></div><span className="timeline-dot"/></div>
            <div className="timeline-item"><div className="timeline-date mono">TOP 10</div><div><h3>Parallax Hackathon</h3><p className="timeline-org">Achievement</p><p>Secured a Top 10 position at the Parallax Hackathon and participated in multiple technical events and hackathons.</p></div><span className="timeline-dot"/></div>
          </div>
        </div></section>

        <section className="contact-section wrap" id="contact">
          <p className="eyebrow mono">05 / OPEN CHANNEL</p>
          <h2>Have an idea?<br/><span>Let's build it.</span></h2>
          <p className="contact-copy">I'm always happy to connect, collaborate and learn from people building interesting things.</p>
          <div className="contact-links">
            <a href="https://github.com/prarthanaa11" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a>
            <a href="https://www.linkedin.com/in/prarthana-d-acharya/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a>
            <a href="mailto:prarthanaa11@gmail.com"><Mail/> Email <ArrowUpRight/></a>
          </div>
        </section>
      </main>
      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">P<span>.</span></span></a><span className="mono">DESIGNED & BUILT WITH CURIOSITY · © 2026</span><a className="back-top mono" href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);