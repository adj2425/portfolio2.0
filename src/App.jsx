import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import "./App.css";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const CONTACT = {
  email: "abidavidjames739@gmail.com",
  phone: "+91 90036 98158",
  phoneHref: "tel:+919003698158",
  linkedin: "https://www.linkedin.com/in/abi-david-james-8b154a373",
  github: "https://github.com/adj2425",
  resume: "/Abi_David_James_Resume.pdf",
};

const EXPERIENCE = [
  {
    id: "kreupai",
    role: "Full Stack Developer Intern",
    company: "KreupAI Technologies LLC",
    dates: "Oct 2026 — Nov 2026",
    location: "Remote, India",
    badge: "Internship",
    summary:
      "Contributed to two production apps — Daftar (UAE accounting SaaS) and ManithPro (AI recruitment platform) — across React, Python, Node.js, REST APIs, and Socket.IO.",
    bullets: [
      "Retested ~97 Daftar modules, logged structured bug reports, and fixed translations, UI actions, and reporting workflows.",
      "Resolved Stripe.js failures and missing receipt images; improved CORS, rate limiting, and live job Save/Apply flows.",
      "Added role-based API authorization in ManithPro and shipped a Socket.IO WebSocket server for live mobile clients.",
    ],
    tags: ["React.js", "Python", "Node.js", "REST APIs", "Socket.IO", "CI/CD"],
  },
  {
    id: "billzzyy",
    role: "Founder & Full Stack Developer",
    company: "Billzzyy",
    companyUrl: "https://billzzyy.com",
    dates: "Jan 2025 — Dec 2026",
    location: "Remote",
    badge: "Live Product",
    summary:
      "AI-powered billing and business management platform for product management, invoicing, inventory, sales tracking, and analytics.",
    bullets: [
      "Built subscription billing with Razorpay, Supabase Auth, and Row Level Security for protected multi-tenant data.",
      "Shipped inventory alerts, barcode scanning, sales reports, and offline-first encrypted local workflows.",
      "Designed responsive React + Tailwind interfaces and deployed to production with secure env management.",
    ],
    tags: ["React.js", "Supabase", "PostgreSQL", "Razorpay", "Firebase", "Vercel"],
  },
  {
    id: "rolecraft",
    role: "Founder & Full Stack Developer",
    company: "RoleCraft",
    companyUrl: "https://rolecraft.in",
    dates: "Jan 2025 — Dec 2026",
    location: "Remote",
    badge: "Live Product",
    summary:
      "AI-powered job application and career assistant for JD analysis, resume optimization, interview prep, and application tracking.",
    bullets: [
      "Built ATS scoring, job matching, AI resume rewriting, cover letters, mock interviews, and skill-gap roadmaps.",
      "Designed a controlled backend/AI architecture so model credentials never expose in the browser.",
      "Implemented auth, user-specific data, and secure services with Supabase and production-ready LLM features.",
    ],
    tags: ["React.js", "AI/LLM", "Supabase", "PostgreSQL", "REST APIs", "Vercel"],
  },
];

const JOURNEY = [
  {
    year: "2023",
    title: "Full Stack Developer",
    why: "Wanted full ownership — not half an app depending on someone else.",
    what: "Mastered React, Node.js, and REST APIs — connecting every layer from UI to database.",
  },
  {
    year: "2023",
    title: "AI Integration & Prompting",
    why: "AI stopped being the future and became the present toolkit.",
    what: "Integrated ChatGPT API, Gemini, and Copilot — making products intelligent by design.",
  },
  {
    year: "2025",
    title: "Python & Foundations",
    why: "Wanted to understand how computers think — not just use frameworks.",
    what: "Learned Python deeply, built real logic, and fell in love with clean purposeful code.",
  },
  {
    year: "2025",
    title: "AWS & DevOps",
    why: "Code that can't survive production is just a hobby.",
    what: "AWS, Docker, CI/CD — turning apps into reliable systems that stay online.",
  },
  {
    year: "2025",
    title: "Billzzyy",
    role: "Founder",
    why: "Small businesses need fast billing without enterprise complexity.",
    what: "Shipped invoicing, UPI payments, Razorpay subscriptions, Android app, and Supabase backend. Live at billzzyy.com.",
    status: "working",
    link: "https://billzzyy.com",
  },
  {
    year: "2025",
    title: "RoleCraft",
    role: "Founder",
    why: "Job seekers deserve one place to prepare, apply, and track with confidence.",
    what: "Shipped AI resume analysis, ATS scoring, mock interviews, and application tracking. Live at rolecraft.in.",
    status: "working",
    link: "https://rolecraft.in",
  },
  {
    year: "2026",
    title: "KreupAI Technologies",
    role: "Full Stack Intern",
    why: "Wanted production experience on real SaaS teams and shipping standards.",
    what: "Contributed to Daftar and ManithPro — bug fixes, auth, Socket.IO, and CI/CD workflows.",
  },
  {
    year: "2026",
    title: "Machine Learning",
    why: "Don't just call models — understand how they learn.",
    what: "Diving into models, training, inference, and evaluation for production AI systems.",
  },
  {
    year: "2026",
    title: "Deep Learning & Generative AI",
    why: "Want systems that create, reason, and deliver useful experiences.",
    what: "Neural nets, transformers, RAG, multimodal flows, and generative product patterns.",
  },
  {
    year: "2026",
    title: "Agentic AI & LLMs",
    why: "Build AI that can plan, use tools, and finish real tasks.",
    what: "Agent architectures, tool calling, memory, workflows, and LLM application design.",
  },
  {
    year: "Now",
    title: "Rust",
    why: "Want safer systems thinking and high-performance foundations.",
    what: "Currently learning Rust — ownership, memory safety, and systems-level confidence.",
    status: "learning",
  },
  {
    year: "Now",
    title: "LangChain",
    why: "Want reliable agent and LLM pipelines beyond one-off prompts.",
    what: "Currently learning LangChain — chains, tools, retrieval, and production agent workflows.",
    status: "learning",
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "Billzzyy",
    category: "Full Stack · SaaS",
    year: "2025",
    purpose: "Fast billing for shops and freelancers.",
    desc: "Subscription billing with invoices, inventory, UPI QR, Razorpay, analytics, and offline-first workflows — live in production.",
    tags: ["React", "Supabase", "Razorpay", "PostgreSQL"],
    link: "https://billzzyy.com",
  },
  {
    id: "02",
    title: "Billzzyy Mobile App",
    category: "Android · Mobile",
    year: "2025",
    purpose: "Take billing on the go from your phone.",
    desc: "Native Android app for product sync, on-the-spot invoicing, and UPI or cash payments — built for real shop-floor speed.",
    tags: ["Kotlin", "Jetpack Compose", "Android", "Supabase"],
    link: "https://play.google.com/store/apps/details?id=com.billzzyy.app&pcampaignid=web_share&pli=1",
  },
  {
    id: "03",
    title: "RoleCraft",
    category: "AI · Career",
    year: "2025",
    purpose: "Sharper applications with less friction.",
    desc: "AI career platform for JD analysis, ATS scoring, tailored resumes, mock interviews, and application tracking.",
    tags: ["React", "TypeScript", "Supabase", "LLM"],
    link: "https://rolecraft.in",
  },
  {
    id: "04",
    title: "Portfolio",
    category: "Frontend",
    year: "2025",
    purpose: "A clean home for the work.",
    desc: "Personal site built with React and Vite — clear sections, smooth motion, and recruiter-friendly UX.",
    tags: ["React", "Vite", "CSS"],
    link: "https://abidavidjames.online",
  },
];

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C++", "Linux"],
  },
  {
    label: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Responsive Web Development"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "REST APIs", "Authentication", "Backend Services", "Socket.IO"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Firebase"],
  },
  {
    label: "AI & LLM",
    items: [
      "AI/LLM Integration",
      "ChatGPT API",
      "Gemini",
      "Prompt Engineering",
      "GitHub Copilot",
      "Claude",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "Agentic AI",
      "Generative AI",
      "FastAPI",
      "LangChain",
    ],
  },
  {
    label: "Data Science",
    items: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Vercel", "Environment Configuration", "System Design"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Visual Studio Code"],
  },
];

const MARQUEE = [
  "Python", "·", "React.js", "·", "Node.js", "·", "AWS", "·", "Docker", "·",
  "Supabase", "·", "FastAPI", "·", "TensorFlow", "·", "PyTorch", "·", "Hugging Face", "·", "LangChain", "·", "Rust", "·",
  "Billzzyy", "·", "RoleCraft", "·", "KreupAI", "·",
];

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["journey", "Journey"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const TYPE_TITLES = [
  "Full Stack and AI Engineer",
  "AI Integration Specialist",
  "Founder · Billzzyy",
  "Founder · RoleCraft",
  "React · Python · AWS",
];

/* ─────────────────────────────────────────
   HOOKS
───────────────────────────────────────── */
function useWindowSize() {
  const [w, setW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1200));
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

function useCounter(target, active, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return val;
}

/* ─────────────────────────────────────────
   UI
───────────────────────────────────────── */
function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let v = 0;
    let doneTimer;
    const iv = setInterval(() => {
      v += Math.random() * 18 + 6;
      if (v >= 100) {
        v = 100;
        clearInterval(iv);
        doneTimer = setTimeout(onDone, 260);
      }
      setPct(Math.floor(v));
    }, 40);
    return () => {
      clearInterval(iv);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div className="loader">
      <div className="loader-inner">
        <div className="loader-brand" style={{ opacity: Math.max(pct / 100, 0.25) }}>
          ADJ<span>.</span>DEV
        </div>
        <div className="loader-bar">
          <div className="loader-fill" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="loader-pct">{String(pct).padStart(3, "0")}%</div>
      </div>
    </div>
  );
}

function Reveal({ children, delay = 0 }) {
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        obs.disconnect();
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal${on ? " on" : ""}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

function StatCounter({ num, label }) {
  const [active, setActive] = useState(false);
  const ref = useRef(null);
  const digits = parseInt(num, 10);
  const suffix = num.replace(/[0-9]/g, "");
  const val = useCounter(digits, active);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setActive(true);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref}>
      <div className="stat-num">{active ? val : 0}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className={item === "·" ? "sep" : undefined}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, goto }) {
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-backdrop${open ? " open" : ""}`} onClick={onClose} />
      <div className={`drawer${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="drawer-label">Menu</div>
        {[["home", "Home"], ...NAV].map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              goto(id);
              onClose();
            }}
          >
            {label}
          </button>
        ))}
        <div className="drawer-links">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CONTACT.resume} download="Abi_David_James_Resume.pdf">Resume</a>
        </div>
      </div>
    </>
  );
}

function JourneySection() {
  const [active, setActive] = useState(null);
  return (
    <section id="journey" className="section bordered">
      <Reveal>
        <div className="section-head">
          <span className="section-index">03</span>
          <h2 className="section-title">Journey</h2>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="journey-intro">
          <h3>
            Learning with intent — every skill had a <em>why</em>.
          </h3>
          <p>
            The goal was never to collect tools. It was to become a developer who can own the full stack,
            ship products, and keep leveling with purpose.
          </p>
        </div>
      </Reveal>

      <div className="journey-list">
        {JOURNEY.map((step, i) => (
          <Reveal key={`${step.year}-${step.title}`} delay={Math.min(i * 0.03, 0.24)}>
            <div
              className={`journey-row${active === i ? " active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="journey-year">{step.year}</div>
              <div className="journey-rail">
                <div className="line" />
                <div className="node" />
                <div className="line" />
              </div>
              <div className="journey-body">
                {step.status === "working" && (
                  <div className="journey-status"><span className="dot" />Currently working</div>
                )}
                {step.status === "learning" && (
                  <div className="journey-status"><span className="dot" />Currently learning</div>
                )}
                <h3 className="journey-title">
                  {step.link ? (
                    <a href={step.link} target="_blank" rel="noopener noreferrer">{step.title}</a>
                  ) : (
                    step.title
                  )}
                </h3>
                {step.role && <p className="journey-role">{step.role}</p>}
                <p className="journey-why">Why → {step.why}</p>
                <p className="journey-what">{step.what}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.08}>
        <div className="journey-vision">
          A developer who doesn&apos;t just write code — but <strong>owns the system</strong>, from frontend to cloud to AI.
          Currently leveling up with <strong>Rust</strong> and <strong>LangChain</strong>.
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────────────────────────────────────
   MAIN
───────────────────────────────────────── */
export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSec, setActiveSec] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typeText, setTypeText] = useState("");
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("adj-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const winW = useWindowSize();
  const isMobile = winW < 1100;
  const tR = useRef(0);
  const cR = useRef(0);
  const dR = useRef(false);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("adj-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const finishLoad = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    if (!loaded) return undefined;
    let cancelled = false;
    let timeout;
    const tick = () => {
      if (cancelled) return;
      const cur = TYPE_TITLES[tR.current];
      if (!dR.current) {
        setTypeText(cur.slice(0, cR.current + 1));
        cR.current += 1;
        if (cR.current === cur.length) {
          dR.current = true;
          timeout = setTimeout(tick, 2000);
          return;
        }
      } else {
        setTypeText(cur.slice(0, cR.current - 1));
        cR.current -= 1;
        if (cR.current === 0) {
          dR.current = false;
          tR.current = (tR.current + 1) % TYPE_TITLES.length;
        }
      }
      timeout = setTimeout(tick, dR.current ? 28 : 56);
    };
    timeout = setTimeout(tick, 450);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [loaded]);

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 36);
      let cur = "home";
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) cur = id;
      }
      setActiveSec(cur);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const goto = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  if (!loaded) return <Loader onDone={finishLoad} />;

  return (
    <div className="site" data-theme={theme}>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-brand">
          <button className="nav-logo" onClick={() => goto("home")} aria-label="Go to home">
            ADJ<span>.</span>DEV
          </button>
          <div className="pill"><span className="dot" />Available</div>
        </div>

        <div className="nav-links">
          {NAV.map(([id, label]) => (
            <button
              key={id}
              className={activeSec === id ? "active" : ""}
              onClick={() => goto(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 14.3A8.5 8.5 0 1 1 9.7 3 7 7 0 0 0 21 14.3Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <a className="btn btn-small" href={CONTACT.resume} download="Abi_David_James_Resume.pdf">
            Resume
          </a>
          <a className="btn btn-ghost nav-hire" href={`mailto:${CONTACT.email}`}>
            Hire me
          </a>
          {isMobile && (
            <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          )}
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={closeMenu} goto={goto} />

      <section id="home" className="hero">
        <div className="hero-grid">
          <div className="fade-up">
            <div className="hero-kicker">Full Stack and AI Engineer · Chennai</div>
            <h1 className="hero-name">
              Abi David <em>James</em>
            </h1>
            <p className="hero-lead">
              Building production web apps and AI-powered products — clean systems,
              solid UX, and end-to-end ownership.
            </p>
            <div className="hero-type">
              <span className="arrow">→</span>
              <span>{typeText}</span>
              <span className="caret" />
            </div>
            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={() => goto("projects")}>View work</button>
              <button className="btn btn-ghost" onClick={() => goto("experience")}>Experience</button>
              <a className="btn btn-small" href={CONTACT.resume} download="Abi_David_James_Resume.pdf">
                Resume
              </a>
            </div>
            <div className="hero-stats">
              <StatCounter num="4" label="Shipped products" />
              <StatCounter num="5+" label="Stacks" />
              <StatCounter num="2" label="Founded apps" />
            </div>
          </div>

          <div className="hero-photo fade-up delay-2">
            <div className="hero-photo-glow" />
            <div className="hero-photo-frame">
              <img
                src="https://i.ibb.co/qFrhG7qp/IMG-3859.jpg"
                alt="Abi David James"
                width={760}
                height={950}
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="photo-badge">
              <div className="label"><span className="dot" />Available</div>
              <div className="value">Open to work</div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section id="about" className="section">
        <Reveal>
          <div className="section-head">
            <span className="section-index">01</span>
            <h2 className="section-title">About</h2>
          </div>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={0.05}>
            <div className="about-copy">
              <p>
                Full Stack and AI Engineer, and independent product builder with hands-on experience
                shipping production web apps and <strong>AI-powered SaaS</strong>.
              </p>
              <p>
                Strong with <strong>React.js, JavaScript, Python, Node.js, Supabase, PostgreSQL</strong>,
                REST APIs, auth, payments, AI/LLM features, and cloud deployment.
              </p>
              <p>
                Founder of <strong>Billzzyy</strong> and <strong>RoleCraft</strong>, with recent production
                work at <strong>KreupAI Technologies</strong>. Currently learning <strong>Rust</strong> and{" "}
                <strong>LangChain</strong>.
              </p>
              <div className="about-links">
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub →</a>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn →</a>
                <a href={`mailto:${CONTACT.email}`}>Email →</a>
                <a href={CONTACT.resume} download="Abi_David_James_Resume.pdf">Resume ↓</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="soft-panel">
              <div className="soft-label">Soft skills</div>
              <ul className="soft-list">
                {["Communication & teamwork", "Problem solving", "Time management", "Adaptability", "Self-learning"].map((s) => (
                  <li key={s}><i />{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="section bordered">
        <Reveal>
          <div className="section-head">
            <span className="section-index">02</span>
            <h2 className="section-title">Experience</h2>
          </div>
        </Reveal>
        <Reveal delay={0.04}>
          <p className="section-sub">
            Professional work across KreupAI, Billzzyy, and RoleCraft — kept separate from the learning journey.
          </p>
        </Reveal>
        <div className="exp-list">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.id} delay={0.05 * i}>
              <article className="exp-card">
                <div className="exp-badge"><span className="dot" />{job.badge}</div>
                <div className="exp-top">
                  <div>
                    <h3 className="exp-role">{job.role}</h3>
                    <div className="exp-company">
                      {job.companyUrl ? (
                        <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">{job.company} →</a>
                      ) : (
                        job.company
                      )}
                    </div>
                  </div>
                  <div className="exp-meta">
                    <div className="exp-dates">{job.dates}</div>
                    <div className="exp-loc">{job.location}</div>
                  </div>
                </div>
                <p className="exp-summary">{job.summary}</p>
                <ul className="exp-bullets">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <JourneySection />

      <section id="skills" className="section bordered">
        <Reveal>
          <div className="section-head">
            <span className="section-index">04</span>
            <h2 className="section-title">Skills</h2>
          </div>
        </Reveal>
        <Reveal delay={0.04}>
          <p className="section-sub">
            Full skillset from the resume — organized the same way recruiters scan it.
          </p>
        </Reveal>
        <div className="skills-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.label} delay={Math.min(i * 0.04, 0.28)}>
              <div className="skill-card">
                <div className="skill-label">{g.label}</div>
                <div className="skill-items">
                  {g.items.map((item) => (
                    <span key={item} className="skill-chip">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="section bordered">
        <Reveal>
          <div className="section-head">
            <span className="section-index">05</span>
            <h2 className="section-title">Projects</h2>
          </div>
        </Reveal>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={0.04 * i}>
              <a
                className="project-card"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="project-top">
                  <span className="project-id">{p.id}</span>
                  <div className="project-meta">
                    <div>{p.category}</div>
                    <div className="year">{p.year}</div>
                  </div>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-purpose">{p.purpose}</p>
                <p className="project-desc">{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                <div className="project-cta">
                  {p.category.includes("Mobile") ? "View on Play Store →" : "View live →"}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="section bordered" style={{ paddingBottom: 28 }}>
        <Reveal>
          <div className="section-head">
            <span className="section-index">06</span>
            <h2 className="section-title">Contact</h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="contact-shell">
            <h3 className="contact-title">
              Let&apos;s build <em>something solid.</em>
            </h3>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>Send a message</a>
              <a className="btn btn-ghost" href={CONTACT.phoneHref}>Call me</a>
              <a className="btn btn-small" href={CONTACT.resume} download="Abi_David_James_Resume.pdf">
                Resume
              </a>
            </div>

            <div className="contact-grid">
              {[
                { label: "Email", hint: "Message me", href: `mailto:${CONTACT.email}` },
                { label: "Phone", hint: "Call me", href: CONTACT.phoneHref },
                { label: "GitHub", hint: "View profile", href: CONTACT.github },
                { label: "LinkedIn", hint: "Connect", href: CONTACT.linkedin },
              ].map((c) => (
                <a
                  key={c.label}
                  className="contact-card"
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <div className="label">{c.label}</div>
                  <div className="value">{c.hint}</div>
                  <div className="arrow">→</div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <footer className="footer">
          <div className="footer-brand">ADJ<span>.</span>DEV</div>
          <div className="footer-status"><span className="dot" />Open to work</div>
          <div className="footer-copy">© Abi David James</div>
        </footer>
      </section>
    </div>
  );
}
