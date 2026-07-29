import { FormEvent, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDot,
  Clock3,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Network,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import {
  exploration,
  gallery,
  profile,
  projects,
  roadmap,
  skills,
  type Project,
} from "./data";

const icons = [BrainCircuit, Database, Zap, Network, ShieldCheck];

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Button({
  children,
  href,
  onClick,
  kind = "primary",
  icon: Icon,
  download,
  target,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  kind?: "primary" | "secondary" | "ghost";
  icon?: typeof ArrowUpRight;
  download?: boolean;
  target?: string;
}) {
  const content = (
    <>
      {children}
      {Icon && <Icon size={16} />}
    </>
  );
  return href ? (
    <a
      className={`button ${kind}`}
      href={href}
      onClick={onClick}
      download={download}
      target={target}
    >
      {content}
    </a>
  ) : (
    <button className={`button ${kind}`} onClick={onClick}>
      {content}
    </button>
  );
}

function Flow({ items }: { items: string[] }) {
  return (
    <div className="flow">
      {items.map((item, i) => (
        <div className="flow-item" key={item}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <strong>{item}</strong>
          {i < items.length - 1 && <i>→</i>}
        </div>
      ))}
    </div>
  );
}

function ArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  const nodes = compact
    ? ["Request", "Agent", "RAG + memory", "Tools", "Action"]
    : [
        "User request",
        "AI agent",
        "Memory + RAG",
        "Tool selection",
        "n8n workflow",
        "External app",
        "Final response",
      ];
  return (
    <div className={`architecture-diagram ${compact ? "compact" : ""}`}>
      <div className="diagram-orbit orbit-one" />
      <div className="diagram-orbit orbit-two" />
      <div className="diagram-label">
        <span className="pulse" /> Agent loop / live map
      </div>
      <div className="diagram-nodes">
        {nodes.map((node, i) => (
          <div className="diagram-node" key={node}>
            <span className="node-index">{String(i + 1).padStart(2, "0")}</span>
            <span>{node}</span>
            {i < nodes.length - 1 && (
              <ArrowUpRight className="node-arrow" size={15} />
            )}
          </div>
        ))}
      </div>
      <div className="diagram-footer">
        <span>input</span>
        <span>reasoning</span>
        <span>retrieval</span>
        <span>execution</span>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="status">
          <span />
          {project.status}
        </span>
      </div>
      <div className="project-title-row">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
        </div>
        <button
          className="round-button"
          aria-label={`View ${project.title}`}
          onClick={() => onOpen(project)}
        >
          <ArrowUpRight size={19} />
        </button>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <Flow items={project.flow} />
      <div className="card-detail">
        <strong>What I learned</strong>
        <p>{project.learning}</p>
      </div>
      <div className="card-footer">
        <button className="text-link" onClick={() => onOpen(project)}>
          Open case study <ArrowUpRight size={15} />
        </button>
        {project.github ? (
          <a
            className="text-link"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ExternalLink size={14} />
          </a>
        ) : (
          <span className="muted-label">Private / in design</span>
        )}
      </div>
    </article>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "sent">("idle");
  const [formError, setFormError] = useState("");
  const filters = [
    "All",
    "AI Agent",
    "RAG",
    "Email",
    "Calendar",
    "Automation",
    "In Development",
  ];
  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category.includes(activeFilter) ||
            project.tags.some((tag) =>
              tag.toLowerCase().includes(activeFilter.toLowerCase()),
            ),
        );
  const layers: [string, string, string[]][] = [
    [
      "Input layer",
      "Where a request enters the system.",
      [
        "Chat",
        "Voice",
        "Webhook",
        "Form submission",
        "Scheduled trigger",
        "Email trigger",
      ],
    ],
    [
      "Intelligence layer",
      "Where the agent interprets, plans and validates.",
      [
        "System prompt",
        "Intent recognition",
        "Context understanding",
        "Planning",
        "Tool selection",
        "Structured output",
      ],
    ],
    [
      "Knowledge layer",
      "Where relevant context is found and remembered.",
      [
        "Documents",
        "Embeddings",
        "Vector database",
        "Metadata",
        "Retrieval",
        "Conversation memory",
      ],
    ],
    [
      "Action layer",
      "Where decisions become useful external actions.",
      [
        "Gmail",
        "Google Calendar",
        "Airtable",
        "APIs",
        "Databases",
        "MCP servers",
      ],
    ],
    [
      "Reliability layer",
      "Where safety and operational confidence are added.",
      [
        "Human approval",
        "Error handling",
        "Retry logic",
        "Duplicate prevention",
        "Logging",
        "Fallback responses",
      ],
    ],
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    if (!name || !email || !message) {
      setFormError("Please fill in your name, email and message.");
      return;
    }
    setFormState("sent");
    event.currentTarget.reset();
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#top" className="brand" aria-label="Anish Kumar home">
            <span>AK</span>
            <div>
              <strong>
                anish<span>.</span>kumar
              </strong>
              <small>agentic systems / portfolio</small>
            </div>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            {[
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Architecture", "#architecture"],
              ["Skills", "#skills"],
              ["Roadmap", "#roadmap"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a href={href} key={label} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
            <Button href="#projects" kind="secondary" icon={ArrowUpRight}>
              View projects
            </Button>
            <a className="nav-resume" href={profile.resume} download>
              Resume <Download size={14} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Available for internships & collaborations
            </div>
            <p className="hero-kicker">
              Agentic AI Developer <span>×</span> RAG Developer
            </p>
            <h1>
              Building <em>intelligent systems</em> for real-world work.
            </h1>
            <p className="hero-text">
              I design AI agents that retrieve knowledge, use tools, automate
              workflows and complete tasks reliably — with n8n, RAG, vector
              databases and modern web technologies.
            </p>
            <div className="hero-actions">
              <Button href="#projects" icon={ArrowUpRight}>
                Explore my AI agents
              </Button>
              <Button href={profile.github} kind="secondary" icon={Github}>
                View GitHub
              </Button>
              <a className="download-link" href={profile.resume} download>
                <Download size={16} /> Download resume
              </a>
            </div>
            <div className="hero-chips">
              {[
                "n8n",
                "RAG",
                "Pinecone",
                "Gemini",
                "OpenRouter",
                "MCP",
                "React",
                "Node.js",
              ].map((chip, i) => (
                <span key={chip}>
                  <i className={`chip-dot dot-${i % 4}`} />
                  {chip}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <ArchitectureDiagram />
            <div className="hero-visual-caption">
              <span>01</span>
              <div>
                <strong>Agent architecture,</strong>
                <br />
                designed for action.
              </div>
              <ArrowDown size={16} />
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner">
            <span>Focused on</span>
            <strong>AI agents</strong>
            <i>·</i>
            <strong>RAG applications</strong>
            <i>·</i>
            <strong>workflow automation</strong>
            <i>·</i>
            <strong>full-stack AI</strong>
            <span className="scroll-note">
              <CircleDot size={12} /> practical projects, honest scope
            </span>
          </div>
        </section>

        <section id="about" className="section container about-section">
          <div className="about-grid">
            <div>
              <SectionHeading
                eyebrow="01 / About"
                title={
                  <>
                    A builder’s mindset,
                    <br />
                    <em>grounded in practice.</em>
                  </>
                }
              />
            </div>
            <div className="about-copy">
              <p className="lead">
                I am a B.Tech Computer Science and Engineering student focused
                on Agentic AI, RAG systems and workflow automation.
              </p>
              <p>
                I have practical experience building n8n agents that work with
                Gmail, Google Calendar, Airtable, Pinecone, LLM APIs, webhooks
                and structured output parsers. I enjoy turning repetitive manual
                processes into intelligent workflows that are easier to inspect,
                improve and trust.
              </p>
              <p>
                Right now, I’m deepening my understanding of MCP servers,
                retrieval quality, multi-agent coordination, memory systems and
                production-ready AI architecture.
              </p>
              <div className="about-links">
                <a className="text-link" href="#contact">
                  Let’s work together <ArrowUpRight size={15} />
                </a>
                <span>Based in {profile.location}</span>
              </div>
            </div>
          </div>
          <div className="info-grid">
            {[
              ["Role", "Agentic AI + RAG Developer"],
              ["Experience", "3–4 months practical n8n development"],
              ["Education", "B.Tech, Computer Science & Technology"],
              ["Focus", "AI agents, RAG, MCP + automation"],
              ["Availability", "Internships + collaborations"],
              ["CGPA", "8.41 / 10"],
            ].map(([label, value]) => (
              <div className="info-cell" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <SectionHeading
                  eyebrow="02 / Selected work"
                  title={
                    <>
                      Systems built to
                      <br />
                      <em>move things forward.</em>
                    </>
                  }
                  copy="A selection of practical AI workflows and experiments. Each one is scoped honestly, documented clearly and built to teach something useful."
                />
              </div>
              <a
                className="text-link heading-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                See all on GitHub <ExternalLink size={15} />
              </a>
            </div>
            <div
              className="filter-row"
              role="tablist"
              aria-label="Filter projects"
            >
              {filters.map((filter) => (
                <button
                  className={
                    activeFilter === filter ? "filter active" : "filter"
                  }
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="architecture" className="section architecture-section">
          <div className="container">
            <SectionHeading
              eyebrow="03 / Architecture"
              title={
                <>
                  How I design
                  <br />
                  <em>AI agents.</em>
                </>
              }
              copy="A practical mental model for moving from an incoming request to a grounded, observable action."
            />
            <div className="architecture-layout">
              <div className="layer-tabs">
                {layers.map(([name], i) => {
                  const Icon = icons[i];
                  return (
                    <button
                      key={name}
                      className={
                        activeLayer === i ? "layer-tab active" : "layer-tab"
                      }
                      onClick={() => setActiveLayer(i)}
                    >
                      <span className="layer-icon">
                        <Icon size={17} />
                      </span>
                      <span>
                        <small>0{i + 1}</small>
                        <strong>{name}</strong>
                      </span>
                      <ArrowUpRight size={16} />
                    </button>
                  );
                })}
              </div>
              <div className="layer-detail">
                <div className="detail-top">
                  <span className="detail-number">0{activeLayer + 1}</span>
                  <div>
                    <span className="project-category">System layer</span>
                    <h3>{layers[activeLayer][0]}</h3>
                  </div>
                </div>
                <p>{layers[activeLayer][1]}</p>
                <div className="detail-pills">
                  {(layers[activeLayer][2] as string[]).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="detail-quote">
                  <Sparkles size={16} />
                  <span>Reliability is a feature, not a final step.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="container">
            <SectionHeading
              eyebrow="04 / Capability map"
              title={
                <>
                  Tools are useful.
                  <br />
                  <em>Systems thinking is the edge.</em>
                </>
              }
              copy="The technologies I use today, plus the areas I’m actively strengthening through practical builds."
            />
            <div className="skills-grid">
              {skills.map(([title, items], i) => (
                <div className="skill-card" key={title as string}>
                  <div className="skill-card-head">
                    <span className="skill-index">0{i + 1}</span>
                    <h3>{title as string}</h3>
                    <span className="skill-mark">↗</span>
                  </div>
                  <div className="skill-list">
                    {(items as string[]).map((item) => (
                      <span key={item}>
                        {item}
                        {[
                          "Node.js",
                          "Express.js",
                          "MCP concepts",
                          "Retrieval evaluation",
                        ].includes(item) && <small>learning</small>}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section exploration-section">
          <div className="container exploration-wrap">
            <div>
              <SectionHeading
                eyebrow="05 / Learning in public"
                title={
                  <>
                    What I’m
                    <br />
                    <em>exploring now.</em>
                  </>
                }
                copy="No inflated percentages — just the next technical questions I’m working through."
              />
              <Button href="#contact" kind="secondary" icon={ArrowUpRight}>
                Start a conversation
              </Button>
            </div>
            <div className="exploration-list">
              {exploration.map((item, i) => (
                <div className="exploration-item" key={item}>
                  <span>0{(i % 9) + 1}</span>
                  <strong>{item}</strong>
                  <Clock3 size={14} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="roadmap" className="section roadmap-section">
          <div className="container">
            <div className="split-heading">
              <SectionHeading
                eyebrow="06 / Development roadmap"
                title={
                  <>
                    From prototype
                    <br />
                    <em>to production.</em>
                  </>
                }
              />
              <span className="roadmap-note">
                <span className="pulse" /> updated as I build
              </span>
            </div>
            <div className="roadmap-grid">
              {roadmap.map(([num, title, status, items], i) => (
                <div
                  className={`roadmap-card roadmap-${i}`}
                  key={title as string}
                >
                  <div className="roadmap-top">
                    <span>{num}</span>
                    <span>{status}</span>
                  </div>
                  <h3>{title}</h3>
                  <ul>
                    {(items as string[]).map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section gallery-section">
          <div className="container">
            <div className="split-heading">
              <SectionHeading
                eyebrow="07 / Workflow gallery"
                title={
                  <>
                    A closer look at
                    <br />
                    <em>the working parts.</em>
                  </>
                }
                copy="A safe visual index for n8n workflow maps, retrieval pipelines, prompt schemas and architecture sketches."
              />
              <span className="muted-label">
                <ShieldCheck size={14} /> credentials never included
              </span>
            </div>
            <div className="gallery-grid">
              {gallery.map(([type, title, tag], i) => (
                <button
                  className="gallery-item"
                  key={title}
                  onClick={() =>
                    setSelectedProject(projects[i % projects.length])
                  }
                >
                  <div className={`gallery-art art-${i}`}>
                    <div className="art-window">
                      <div />
                      <div />
                      <div />
                    </div>
                    {i === 0 && (
                      <div className="art-flow">
                        <span>trigger</span>
                        <i /> <span>agent</span>
                        <i />
                        <span>action</span>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="art-vector">
                        <Database size={26} />
                        <span>
                          semantic
                          <br />
                          retrieval
                        </span>
                      </div>
                    )}
                    {i === 2 && (
                      <div className="art-code">
                        {`{ "intent": "create_event",`}
                        <br />
                        {`  "start": "2026-07-29" }`}
                      </div>
                    )}
                    {i === 3 && (
                      <div className="art-orbit">
                        <Bot size={24} />
                      </div>
                    )}
                    {i === 4 && (
                      <div className="art-code prompt">
                        system_prompt
                        <br />
                        <span>→ validate tool args</span>
                      </div>
                    )}
                    {i === 5 && (
                      <div className="art-stack">
                        <Layers3 size={22} />
                        <Layers3 size={22} />
                        <Layers3 size={22} />
                      </div>
                    )}
                  </div>
                  <div className="gallery-meta">
                    <span>{tag}</span>
                    <strong>{title}</strong>
                    <ArrowUpRight size={16} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section recruiter-section">
          <div className="container recruiter-card">
            <div className="recruiter-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                Recruiter view
              </div>
              <h2>
                Ten seconds to understand
                <br />
                <em>what I can build.</em>
              </h2>
              <p>
                A concise snapshot of my focus, strongest projects and current
                learning — made for a quick first pass.
              </p>
              <button
                className="button primary"
                onClick={() => setRecruiterOpen(true)}
              >
                Open recruiter view <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="recruiter-preview">
              <div className="preview-line large" />
              <div className="preview-line" />
              <div className="preview-grid">
                <div>
                  <span>CORE SKILLS</span>
                  <strong>Agents · RAG · n8n</strong>
                </div>
                <div>
                  <span>STATUS</span>
                  <strong>Building in public</strong>
                </div>
              </div>
              <div className="preview-line short" />
              <div className="preview-line" />
            </div>
          </div>
        </section>

        <section id="resume" className="section resume-section">
          <div className="container resume-wrap">
            <div className="resume-card">
              <div className="resume-paper">
                <div className="resume-paper-head">
                  <span>AK</span>
                  <div>
                    <strong>ANISH KUMAR</strong>
                    <small>Agentic AI & Automation Builder</small>
                  </div>
                  <FileText size={18} />
                </div>
                <div className="paper-rule" />
                <div className="paper-cols">
                  <div>
                    <span>FOCUS</span>
                    <strong>
                      AI Agents
                      <br />
                      RAG Systems
                      <br />
                      n8n Automation
                    </strong>
                  </div>
                  <div>
                    <span>EDUCATION</span>
                    <strong>
                      B.Tech CSE
                      <br />
                      Sage University
                      <br />
                      CGPA 8.41 / 10
                    </strong>
                  </div>
                </div>
                <div className="paper-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <div className="resume-copy">
              <SectionHeading
                eyebrow="08 / Resume"
                title={
                  <>
                    A clear snapshot
                    <br />
                    <em>of the work.</em>
                  </>
                }
                copy="Education, technical skills, AI projects and the experience behind this portfolio — in one printable page."
              />
              <div className="resume-actions">
                <Button href={profile.resume} download icon={Download}>
                  Download resume
                </Button>
                <Button
                  href={profile.resume}
                  target="_blank"
                  kind="secondary"
                  icon={ExternalLink}
                >
                  View resume
                </Button>
              </div>
              <span className="muted-label">
                <Check size={14} /> Single-file replacement in{" "}
                <code>public/</code>
              </span>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-intro">
              <SectionHeading
                eyebrow="09 / Contact"
                title={
                  <>
                    Let’s build
                    <br />
                    <em>intelligent systems.</em>
                  </>
                }
                copy="I’m open to Agentic AI internships, AI automation roles, RAG development opportunities, n8n projects and early-career software engineering collaborations."
              />
              <div className="contact-links">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} />
                  {profile.email}
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  github.com/anishkumar-1212
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} />
                  LinkedIn profile
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {formState === "sent" ? (
                <div className="form-success">
                  <div className="success-icon">
                    <Check />
                  </div>
                  <h3>Message ready to send.</h3>
                  <p>
                    Your email client can take it from here. I’ll get back to
                    you as soon as I can.
                  </p>
                  <a className="text-link" href={`mailto:${profile.email}`}>
                    Open email <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="text-link reset-button"
                    onClick={() => setFormState("idle")}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-row">
                    <label>
                      Name
                      <input name="name" placeholder="Your name" />
                    </label>
                    <label>
                      Email
                      <input
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>
                  <label>
                    Project type
                    <select name="project">
                      <option>Internship opportunity</option>
                      <option>AI agent development</option>
                      <option>RAG development</option>
                      <option>n8n automation</option>
                      <option>MCP integration</option>
                      <option>Collaboration</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label>
                    Message
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me a little about what you’re building..."
                    />
                  </label>
                  {formError && <p className="form-error">{formError}</p>}
                  <button type="submit" className="button primary form-submit">
                    Send enquiry <Send size={16} />
                  </button>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href="#top" className="brand">
            <span>AK</span>
            <div>
              <strong>
                anish<span>.</span>kumar
              </strong>
              <small>agentic systems / portfolio</small>
            </div>
          </a>
          <p>Practical AI systems, documented honestly.</p>
          <div className="footer-right">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} />
            </a>
            <span>© 2026</span>
          </div>
        </div>
      </footer>

      <a className="sticky-cta" href="#contact">
        <MessageSquare size={15} /> Let’s connect
      </a>
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              <X size={18} />
            </button>
            <div className="project-card-top">
              <span className="project-number">{selectedProject.number}</span>
              <span className="status">
                <span />
                {selectedProject.status}
              </span>
            </div>
            <span className="project-category">{selectedProject.category}</span>
            <h2>{selectedProject.title}</h2>
            <p className="modal-lead">{selectedProject.description}</p>
            <div className="modal-section">
              <span className="modal-label">The problem</span>
              <p>{selectedProject.problem}</p>
            </div>
            <div className="modal-section">
              <span className="modal-label">Workflow</span>
              <Flow items={selectedProject.flow} />
            </div>
            <div className="modal-columns">
              <div>
                <span className="modal-label">Key features</span>
                <ul>
                  {selectedProject.features.map((item) => (
                    <li key={item}>
                      <Check size={14} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="modal-label">Next improvement</span>
                <p>{selectedProject.next}</p>
              </div>
            </div>
            {selectedProject.github && (
              <a
                className="button secondary"
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
              >
                Open GitHub <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      )}
      {recruiterOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setRecruiterOpen(false)}
        >
          <div className="recruiter-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setRecruiterOpen(false)}
              aria-label="Close recruiter view"
            >
              <X size={18} />
            </button>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Recruiter view / quick read
            </div>
            <h2>Anish Kumar</h2>
            <p className="modal-lead">
              Early-career Agentic AI and RAG Developer building practical n8n
              workflows, grounded knowledge assistants and tool-using systems.
            </p>
            <div className="quick-grid">
              <div>
                <span className="modal-label">Core skills</span>
                <strong>AI agents · RAG · n8n · React · APIs</strong>
              </div>
              <div>
                <span className="modal-label">Best projects</span>
                <strong>Smart Email · Personal RAG · Calendar Agent</strong>
              </div>
              <div>
                <span className="modal-label">Exploring now</span>
                <strong>MCP servers · retrieval quality · memory</strong>
              </div>
              <div>
                <span className="modal-label">Contact</span>
                <strong>{profile.email}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <Button href={profile.resume} download icon={Download}>
                Download resume
              </Button>
              <Button
                href={`mailto:${profile.email}`}
                kind="secondary"
                icon={Mail}
              >
                Contact me
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
