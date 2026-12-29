import { useEffect, useRef, useState, type FormEvent } from "react";
import { ProjectDeck, type Project } from "@/components/ui/scroll-stacking-cards";
import portrait from "../assets/akash-portrait.jpg";
import portraitBack from "../assets/akash-portrait-back.png";
import { FlipCard } from "./components/ui/fancy-flip-card";
import { TextShimmer } from "@/components/ui/text-shimmer";
import agentMemory from "../assets/agent-memory.png";
import bcaStudentCard from "../assets/bca-student-card.png";
import cafeFinder from "../assets/cafe-finder.png";
import careerAutopilot from "../assets/career-autopilot.webp";
import certificate1 from "../assets/certificate-1.jpg";
import certificate2 from "../assets/certificate-2.jpg";
import certificate3 from "../assets/certificate-3.jpg";
import certificate4 from "../assets/certificate-4.png";
import certificate5 from "../assets/certificate-5.jpg";
import certificate6 from "../assets/certificate-6.png";
import certificate7 from "../assets/certificate-7.png";
import certificate8 from "../assets/certificate-8.png";
import certificate9 from "../assets/certificate-9.png";
import creativeThinkerCard from "../assets/creative-thinker-card.png";
import fresherCard from "../assets/fresher-card.png";
import quoteFlow from "../assets/quoteflow.webp";
import techEnthusiast from "../assets/tech-enthusiast.png";
import localSkillspringLanding from "../assets/local-skillspring-landing.png";
import localFormcraftValidation from "../assets/local-formcraft-validation.png";
import deployedCampusflowDashboard from "../assets/deployed-campusflow-dashboard.png";
import deployedOpenshelfSearchResults from "../assets/deployed-openshelf-search-results.png";
import safelineWafDashboard from "../assets/safeline-waf-dashboard.png";
import sentinelforgeDashboard from "../assets/sentinelforge-dashboard.png";
import mitLecture from "../assets/mit-lecture.png";
import mitGallery1 from "../assets/mit-gallery-1.png";
import mitGallery2 from "../assets/mit-gallery-2.png";
import mitGallery3 from "../assets/mit-gallery-3.png";
import mitGallery4 from "../assets/mit-gallery-4.png";

type LightboxImage = {
  src: string;
  alt: string;
};

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akash-bhagat10/" },
  { label: "GitHub", href: "https://github.com/aksbhgt" },
];

const certificates = [
  {
    image: certificate6,
    alt: "OPSWAT Cybersecurity Fundamentals Associate certificate",
    title: "Cybersecurity Fundamentals Associate (OCFA)",
    issuer: "OPSWAT Academy · 2026",
    note: "Completed the OPSWAT Academy Cybersecurity Fundamentals Associate (OCFA) program, building a foundation in core cybersecurity concepts and earning 1.25 CPE credits.",
  },
  {
    image: certificate9,
    alt: "Cisco Networking Academy Ethical Hacker certificate of course completion",
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy · 2026",
    note: "Earned the Cisco Networking Academy student-level credential for Ethical Hacker, covering penetration testing methodology, vulnerability scanning, exploitation across networks, applications and cloud/IoT, and reporting.",
  },
  {
    image: certificate8,
    alt: "Cisco Networking Academy Networking Basics certificate of course completion",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy · 2026",
    note: "Earned the Cisco Networking Academy student-level credential for Networking Basics, covering network communication, Ethernet, IPv4/IPv6 addressing, routers, and connectivity troubleshooting.",
  },
  {
    image: certificate7,
    alt: "OPSWAT Academy Introduction to Critical Infrastructure Protection (ICIP) certificate",
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy · 2026",
    note: "Completed the OPSWAT Academy Introduction to Critical Infrastructure Protection (ICIP) program, earning 0.50 CPE credits with certification valid through December 2027.",
  },
  {
    image: certificate4,
    alt: "APJ-RAISE Research Foundations completion certificate",
    title: "Research Foundations",
    issuer: "APJ-RAISE · 2026",
    note: "Completed the APJ-RAISE self-paced Research Foundations course, including a hands-on research proposal reviewed and approved, finishing with a final test score of 90%.",
  },
  {
    image: certificate2,
    alt: "freeCodeCamp Python certification",
    title: "Python Certification",
    issuer: "freeCodeCamp · 2026",
    note: "Completed the freeCodeCamp Python course, developing a foundation in Python programming, problem-solving, and core programming concepts through hands-on practice.",
  },
  {
    image: certificate3,
    alt: "GitKraken Foundations of AI for Software Development certificate",
    title: "Foundations of AI for Software Development",
    issuer: "GitKraken · 2026",
    note: "Completed the GitKraken Learn AI for Software Development course, gaining practical insights into AI-assisted software development workflows and modern development practices.",
  },
  {
    image: certificate5,
    alt: "be10x AI Tools Workshop completion certificate",
    title: "AI Tools & Claude Workshop",
    issuer: "be10x · 2026",
    note: "Completed the be10x AI Tools & Claude Workshop, learning to create presentations with AI in under 5 minutes, analyze data in under 30 minutes, and code and debug using AI in under 10 minutes.",
  },
  {
    image: certificate1,
    alt: "Design-o-thon certificate",
    title: "Design-o-thon",
    issuer: "Inspiria Knowledge Campus · 2026",
    note: "Completed a 1-Day Designathon, designing a user-focused shopping website UI/UX while applying design thinking, visual hierarchy, and rapid prototyping under time constraints.",
  },
];

const CERTIFICATES_PER_PAGE = 3;

type GalleryShot = {
  src: string;
  alt: string;
  label: string;
};

type OthersCardData = {
  id: string;
  eyebrow: string;
  title: string;
  organization: string;
  meta: string;
  metaIcon: "calendar" | "book";
  description: string;
  listLabel: string;
  items: string[];
  link: {
    label: string;
    href: string;
    ariaLabel: string;
    icon: "github" | "external";
  };
  mediaLabel: string;
  media: { src: string; alt: string } | null;
  mediaPlaceholderLabel: string;
  galleryLabel: string;
  gallery: GalleryShot[] | null;
};

const GALLERY_PLACEHOLDER_COUNT = 4;

const othersCards: OthersCardData[] = [
  {
    id: "codveda-internship",
    eyebrow: "INTERNSHIP",
    title: "Front-End Development Intern",
    organization: "Codveda Technologies",
    meta: "27 December 2026 – 27 January 2027",
    metaIcon: "calendar",
    description:
      "Completed six practical frontend development tasks across three levels as a Front-End Development Intern at Codveda Technologies.",
    listLabel: "Skills learned",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "REST API integration",
      "responsive design",
      "Framer Motion",
      "performance optimization",
      "accessibility",
      "Git and GitHub",
    ],
    link: {
      label: "GitHub Repository",
      href: "https://github.com/aksbhgt/codveda-frontend-internship",
      ariaLabel:
        "View Codveda frontend internship repository on GitHub (opens in a new tab)",
      icon: "github",
    },
    mediaLabel: "Certification",
    media: null,
    mediaPlaceholderLabel: "Certification image placeholder",
    galleryLabel: "Project screenshots",
    gallery: [
      {
        src: localSkillspringLanding,
        alt: "SkillSpring landing page screenshot",
        label: "SkillSpring",
      },
      {
        src: localFormcraftValidation,
        alt: "FormCraft form validation screenshot",
        label: "FormCraft",
      },
      {
        src: deployedCampusflowDashboard,
        alt: "CampusFlow dashboard screenshot",
        label: "CampusFlow",
      },
      {
        src: deployedOpenshelfSearchResults,
        alt: "OpenShelf search results screenshot",
        label: "OpenShelf",
      },
    ],
  },
  {
    id: "mit-computer-systems-security",
    eyebrow: "COURSE",
    title: "Computer Systems Security",
    organization: "Massachusetts Institute of Technology (MIT)",
    meta: "MIT OpenCourseWare — 6.858 Computer Systems Security, Fall 2014",
    metaIcon: "book",
    description:
      "Independently studied MIT's Computer Systems Security course, completing all 11 lectures and manually working through the accompanying lecture notes, practice questions, examination papers, and laboratory assignments. This self-directed learning strengthened my understanding of computer systems security and practical security concepts.",
    listLabel: "Learning completed",
    items: [
      "All 11 lectures watched",
      "Lecture notes studied",
      "Practice questions completed",
      "Examination papers worked through",
      "Laboratory assignments completed manually",
      "Independent, self-paced learning",
    ],
    link: {
      label: "View MIT OpenCourseWare Course",
      href: "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/download/",
      ariaLabel:
        "View MIT OpenCourseWare 6.858 Computer Systems Security course (opens in a new tab)",
      icon: "external",
    },
    mediaLabel: "Lecture",
    media: {
      src: mitLecture,
      alt: "MIT 6.858 Computer Systems Security lecture slide screenshot",
    },
    mediaPlaceholderLabel: "Lecture image",
    galleryLabel: "Glimpse",
    gallery: [
      {
        src: mitGallery1,
        alt: "MIT 6.858 course feedback and exam survey screenshot",
        label: "Course feedback",
      },
      {
        src: mitGallery2,
        alt: "MIT 6.858 Computer Systems Security lecture slide screenshot",
        label: "Lecture slide",
      },
      {
        src: mitGallery3,
        alt: "MIT 6.858 web security lecture slide on content sanitization and templates",
        label: "Web security",
      },
      {
        src: mitGallery4,
        alt: "MIT 6.858 lecture slide on sandboxing and privilege misuse",
        label: "Sandboxing",
      },
    ],
  },
];

const skillGroups = [
  {
    heading: "Frontend & Web",
    skills: [
      "HTML5 & Semantic Markup",
      "CSS3, Grid & Responsive UI",
      "JavaScript (ES6+) & DOM",
      "Git & GitHub Workflow",
      "UI Polish & Layout Craft",
    ],
  },
  {
    heading: "App & Backend",
    skills: [
      "Python Fundamentals",
      "React Native & Expo Basics",
      "API & Data Concepts",
      "Structured Problem Solving",
    ],
  },
  {
    heading: "Design & AI Workflow",
    skills: [
      "UI/UX Wireframing & Hierarchy",
      "AI-Assisted Coding & Prototyping",
      "Visual Assets & Media Prep",
    ],
  },
];

const services = [
  {
    title: "Responsive Web & Landing Pages",
    description:
      "Clean, mobile-friendly portfolios, product showcases, and static sites built with HTML, CSS, and JavaScript.",
  },
  {
    title: "UI / UX & Visual Polish",
    description:
      "Layout refinement, spacing and typography hierarchy, component styling, and interactive previews.",
  },
  {
    title: "App & Prototype Collaboration",
    description:
      "Early-stage UI screens, interactive flows, and collaborative builds for student and small-business tools.",
  },
  {
    title: "Creative & Digital Assets",
    description:
      "Clean card previews, social graphics, posters, and lightweight visual assets for launches.",
  },
  {
    title: "Coding & Logic Support",
    description:
      "Practical help with Python, web fundamentals, debugging, and academic or mini-project logic.",
  },
];

const projects = [
  {
    title: "SentinelForge",
    category: "SOC & SIEM HOME LAB",
    description:
      "Local-first SIEM lab for Windows logs, threat alerts and incident response.\nPython backend and React dashboard.",
    links: [
      { label: "GitHub", href: "https://github.com/aksbhgt/sentinelforge-soc-siem.git" },
      {
        label: "Technical Research & Analysis",
        href: "https://vigorous-ginger-867.notion.site/SentinelForge-Detection-Engineering-and-Incident-Analysis-11db899161ce83159b5481739b86a10e?source=copy_link",
      },
    ],
    image: sentinelforgeDashboard,
    alt: "SentinelForge dashboard overview showing Windows event monitoring and security alerts",
  },
  {
    title: "SafeLine WAF",
    category: "WEB APPLICATION FIREWALL",
    description:
      "A custom lightweight Web Application Firewall that detects and blocks common web attacks while providing real-time security event monitoring through an interactive dashboard.",
    href: "https://github.com/aksbhgt/safeline-waf",
    image: safelineWafDashboard,
    alt: "SafeLine WAF dashboard overview showing real-time security events",
  },
  {
    title: "Agent Memory",
    category: "SHARED AI MEMORY",
    description:
      "A local-first shared memory system for AI agents, built with Python, SQLite and MCP, features persistent memory and 14 MCP tools",
    links: [
      { label: "GitHub", href: "https://github.com/aksbhgt/agent-memory" },
      {
        label: "Latest Release",
        href: "https://github.com/aksbhgt/agent-memory/releases/tag/v0.2.0",
      },
    ],
    image: agentMemory,
    alt: "Agent Memory project preview",
  },
  {
    title: "CareerPilot AI",
    category: "CAREER PREPARATION",
    description:
      "AI-powered resume analyzer, resume improver and interview preparation platform for Indian students and freshers.",
    href: "https://github.com/aksbhgt/careerpilot-ai",
    website: "https://www.careerpilot-ai.tech",
    image: careerAutopilot,
    alt: "CareerPilot AI resume and interview preparation preview",
  },
  {
    title: "QuoteFlow",
    category: "QUOTATION MANAGEMENT",
    description:
      "Professional quotation and invoice management app for Indian freelancers and businesses.",
    href: "https://github.com/aksbhgt/quoteflow",
    website: "https://www.quotefloww.tech",
    image: quoteFlow,
    alt: "QuoteFlow quotation and invoice management preview",
  },
  {
    title: "Cafe Finder",
    category: "CAFE DISCOVERY",
    description:
      "Discover cafés by location and vibe — from cozy quiet corners and plant-filled spots to work-friendly tables.",
    href: "https://github.com/aksbhgt/cafe-finder.git",
    website: "https://cafe-finder.pages.dev/",
    image: cafeFinder,
    alt: "Cafe Finder homepage with café search and vibe tags preview",
  },
];

function isSuccessfulSubmission(value: unknown): value is { success: true } {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    value.success === true
  );
}

function App() {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [certPage, setCertPage] = useState(0);
  const certPageCount = Math.ceil(certificates.length / CERTIFICATES_PER_PAGE);
  const visibleCertificates = certificates.slice(
    certPage * CERTIFICATES_PER_PAGE,
    certPage * CERTIFICATES_PER_PAGE + CERTIFICATES_PER_PAGE,
  );
  const [projectView, setProjectView] = useState<"default" | "next">("default");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects =
    projectView === "default" ? projects.slice(0, 3) : projects.slice(3);

  const openGalleryImage = (shot: GalleryShot) =>
    setActiveImage({ src: shot.src, alt: shot.alt });

  const othersDeckProjects: Project[] = othersCards.map((card) => ({
    name: card.title,
    summary: `${card.organization} — ${card.description}`,
    url: card.link.href,
    display:
      card.id === "codveda-internship"
        ? "Codveda Technologies"
        : "MIT OCW 6.858",
    image: card.media?.src ?? card.gallery?.[0]?.src ?? "",
    accent: card.id === "mit-computer-systems-security" ? "#A31F34" : "#1c1d24",
    content: (
      <div className="deck-card-content">
        <OthersCard data={card} onOpenImage={openGalleryImage} />
      </div>
    ),
  }));

  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    const pendingTimers = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          const delay = Number.parseInt(element.dataset.delay ?? "0", 10) || 0;
          const timer = window.setTimeout(() => {
            element.classList.add("in");
            pendingTimers.delete(timer);
          }, delay);
          pendingTimers.add(timer);
          observer.unobserve(element);
        });
      },
      { rootMargin: "-60px" },
    );

    reveals.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      pendingTimers.forEach(window.clearTimeout);
    };
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const progress = timeline.querySelector<HTMLElement>(".timeline-progress");
    const head = timeline.querySelector<HTMLElement>(".timeline-head");
    const items = [...timeline.querySelectorAll<HTMLElement>(".timeline-item")];
    if (!progress || !head) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.style.transform = "scaleY(1)";
      head.style.opacity = "0";
      items.forEach((item) => item.classList.add("reached"));
      return;
    }

    let raf = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      const rect = timeline.getBoundingClientRect();
      const startY = rect.height + 24;
      const endY = 8;
      const fullLength = startY - endY;
      const dotDistances = items.map((item) => {
        const dot = item.querySelector<HTMLElement>(".dot-marker");
        if (!dot) return Infinity;
        const dotRect = dot.getBoundingClientRect();
        return startY - (dotRect.top - rect.top + dotRect.height / 2);
      });
      const duration = 2400;
      const t0 = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
        const traveled = fullLength * eased;
        progress.style.transform = `scaleY(${eased})`;
        head.style.top = `${startY - traveled}px`;
        items.forEach((item, index) => {
          if (traveled >= dotDistances[index]) item.classList.add("reached");
        });
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          head.style.opacity = "0";
        }
      };
      raf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    observer.observe(timeline);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!activeImage) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeImage]);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setFormError(false);
    if (!name) {
      setFormMessage("Name required");
      setFormError(true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage("Invalid email");
      setFormError(true);
      return;
    }
    if (!message) {
      setFormMessage("Message required");
      setFormError(true);
      return;
    }

    formData.set("name", name);
    formData.set("email", email);
    formData.set("message", message);
    setFormMessage("Sending message...");
    setIsSent(false);
    setIsSending(true);
    const startedAt = performance.now();
    let succeeded = false;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Contact form request failed");

      const result: unknown = await response.json();
      if (isSuccessfulSubmission(result)) {
        succeeded = true;
        form.reset();
      } else {
        setFormMessage("Could not send message. Please try again.");
        setFormError(true);
      }
    } catch {
      setFormMessage("Something went wrong. Please try again.");
      setFormError(true);
    } finally {
      // Let the right-to-left progress bar finish before showing the final tick.
      const remaining = Math.max(0, 1200 - (performance.now() - startedAt));
      window.setTimeout(() => {
        setIsSending(false);
        if (succeeded) {
          setFormMessage("Message sent successfully!");
          setIsSent(true);
        }
      }, remaining);
    }
  }

  return (
    <>
      <header id="navbar">
        <nav className="container-tight nav" aria-label="Main navigation">
          <ul
            className={`nav-links${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            <li><a href="#about">About</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#certifications">Certifications</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#others">Others</a></li>
          </ul>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <a href="#contact" className="btn btn-primary btn-pill">
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container-tight">
            <div className="hero-top">
              <div className="status">
                <span className="dot" aria-hidden="true">
                  <span className="ping" />
                  <span className="pulse" />
                </span>
                Available for opportunities
              </div>
              <div className="loc">Siliguri, India · BCA &apos;29</div>
            </div>

            <div className="hero-stage">
              <h1 className="hero-title reveal">
                <TextShimmer
                  as="span"
                  duration={2.2}
                  spread={10}
                  className="akash-shimmer [--base-color:transparent] [--base-gradient-color:#ffffff]"
                >
                  AKASH
                </TextShimmer>
                <span className="display-italic wave-word" aria-label="Bhagat">
                  {"Bhagat".split("").map((letter, index) => (
                    <span
                      aria-hidden="true"
                      className="wave-letter"
                      key={`${letter}-${index}`}
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </h1>
              <div className="portrait-wrap reveal" data-delay="200">
                <FlipCard
                  className="portrait-flip-card"
                  label="Flip portrait photo"
                  trigger="hover"
                  rotate="y"
                  duration={700}
                  glare={true}
                  back={
                    <div className="portrait-back-face">
                      <img
                        src={portraitBack}
                        alt="Portrait of Akash Bhagat, alternate view"
                        width="2048"
                        height="2048"
                      />
                    </div>
                  }
                >
                  <div className="portrait-front-face">
                    <img
                      src={portrait}
                      alt="Portrait of Akash Bhagat"
                      width="960"
                      height="1280"
                    />
                  </div>
                </FlipCard>
              </div>
            </div>

            <div className="hero-grid">
              <div className="reveal" data-delay="400">
                <p className="eyebrow">Aspiring</p>
                <h2 className="h2">
                  Developer <span className="display-italic">&amp;</span> Designer
                </h2>
                <p className="muted small mt-4 maxw-xs">
                  Second-year BCA student crafting clean, thoughtful digital
                  experiences with code and curiosity.
                </p>
                <div className="cta-row">
                  <a href="#about" className="btn btn-primary btn-pill">About me</a>
                  <a href="#contact" className="btn btn-ghost btn-pill">Contact</a>
                </div>
              </div>
              <div aria-hidden="true" />
              <div className="socials reveal" data-delay="500">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                    <span className="muted" aria-hidden="true">↗</span>
                    <span className="strong">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container-tight">
            <SectionLabel number="01" title="About" />
            <div className="about-grid mt-12">
              <div className="reveal">
                <h3 className="h3">
                  A Second-year <span className="display-italic">BCA student</span>{" "}
                  passionate about building <span className="display-italic">simple,</span>{" "}
                  useful things on the web.
                </h3>
                <div className="prose muted mt-8">
                  <p>
                    I&apos;m a second-year BCA student at Inspiria Knowledge
                    Campus, Siliguri, focused on turning ideas into working web
                    interfaces and practical software applications—including
                    mobile apps, quotation workflows, and AI-assisted tools.
                  </p>
                  <p>
                    I learn best by building end to end, writing clean frontend
                    code, experimenting with UI/UX details, and iterating
                    quickly with modern developer tools as I grow toward
                    full-stack and app development.
                  </p>
                </div>
              </div>
              <div className="stats reveal">
                <StatCard
                  title="BCA Student"
                  detail="Year 2 of 4"
                  image={bcaStudentCard}
                  alt="Student coding illustration with laptop"
                />
                <StatCard
                  title="Fresher"
                  detail="Open to internships"
                  image={fresherCard}
                  alt="Developer workspace illustration with laptop and code"
                />
                <StatCard
                  title="Tech Enthusiast"
                  detail="Always exploring"
                  image={techEnthusiast}
                  alt="Akash working on a development project"
                />
                <StatCard
                  title="Creative Thinker"
                  detail="Design + Code"
                  image={creativeThinkerCard}
                  alt="Developer with laptop and creative ideas illustration"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section bg-secondary">
          <div className="container-tight">
            <SectionLabel number="02" title="Education" />
            <h3 className="h3 mt-8 maxw-2xl">
              A foundation built <span className="display-italic">step by step.</span>
            </h3>
            <div className="timeline mt-14" ref={timelineRef}>
              <div className="timeline-line" />
              <div className="timeline-progress" aria-hidden="true" />
              <div className="timeline-head" aria-hidden="true" />
              <TimelineItem
                date="2025 — 2029"
                title="Inspiria Knowledge Campus"
                qualification="Bachelor of Computer Applications (BCA)"
                location="Siliguri"
                side="right"
              />
              <TimelineItem
                date="Class 12"
                title="D.A.V. School"
                qualification="Senior Secondary · CBSE"
                location="Siliguri"
                side="left"
              />
              <TimelineItem
                date="Class 10"
                title="St. Alphonsa School"
                qualification="Secondary · ICSE"
                side="right"
              />
            </div>
          </div>
        </section>

        <section id="certifications" className="section">
          <div className="container-tight">
            <SectionLabel number="03" title="Certifications" />
            <div className="section-heading reveal mt-8">
              <h2 className="h3 maxw-2xl">
                Learning beyond the <span className="display-italic">classroom.</span>
              </h2>
              <p className="muted small maxw-sm mt-4">
                A few certifications and learning milestones from my journey so far.
              </p>
            </div>
            <div className="cert-carousel fixed-arrow-carousel reveal mt-14">
              <div className="certifications-grid">
                {visibleCertificates.map((certificate) => (
                  <button
                    className="certificate-card"
                    key={certificate.title}
                    type="button"
                    onClick={() =>
                      setActiveImage({ src: certificate.image, alt: certificate.alt })
                    }
                    aria-label={`View ${certificate.title} certificate`}
                  >
                    <span className="certificate-image">
                      <img
                        src={certificate.image}
                        alt={certificate.alt}
                        className="certificate-img"
                      />
                    </span>
                    <span className="certificate-info">
                      <span className="strong">{certificate.title}</span>
                      <span className="muted xs mt-1">{certificate.issuer}</span>
                      <span className="certificate-note">{certificate.note}</span>
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="cert-nav cert-nav-next"
                onClick={() =>
                  setCertPage((page) =>
                    page === certPageCount - 1 ? 0 : page + 1,
                  )
                }
                aria-label={
                  certPage === certPageCount - 1
                    ? "Show previous certificates"
                    : "Show more certificates"
                }
              >
                <span aria-hidden="true">
                  {certPage === certPageCount - 1 ? "←" : "→"}
                </span>
              </button>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container-tight">
            <SectionLabel number="04" title="Skills" />
            <div className="row-between mt-8">
              <h3 className="h3 maxw-2xl">
                Tools <span className="display-italic">&amp;</span> abilities I&apos;m shaping.
              </h3>
              <p className="muted small maxw-sm">
                A growing toolkit. I&apos;m focused on the fundamentals first —
                clean code, clear thinking, careful design.
              </p>
            </div>
            <div className="skills-grid mt-14">
              {skillGroups.map((group, index) => (
                <article className="skill-card reveal" key={group.heading}>
                  <div className="skill-head">
                    <span className="eyebrow">{group.heading}</span>
                    <span className="muted xs">0{index + 1}</span>
                  </div>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        {skill} <span className="muted xs" aria-hidden="true">→</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section bg-secondary">
          <div className="container-tight">
            <SectionLabel number="05" title="Services" />
            <div className="row-between mt-8">
              <h3 className="h3 maxw-2xl">
                How I can <span className="display-italic">help.</span>
              </h3>
              <p className="muted small maxw-sm">
                Open to internships, collaborations and learning opportunities — small projects welcome.
              </p>
            </div>
            <div className="services-list mt-14">
              {services.map((service, index) => (
                <a className="service-row reveal" href="#contact" key={service.title}>
                  <span className="s-n">0{index + 1}</span>
                  <span className="s-t">{service.title}</span>
                  <span className="s-d muted small">{service.description}</span>
                  <span className="s-a" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container-tight">
            <SectionLabel number="06" title="Projects" />
            <div className="row-between mt-8">
              <h3 className="h3 maxw-2xl">
                Selected work <span className="display-italic">&amp;</span>{" "}
                <span className="display-italic">experiments.</span>
              </h3>
              <p className="muted small maxw-sm">
                A collection of projects, experiments and ideas I&apos;m building as I learn.
              </p>
            </div>
            <div className="cert-carousel fixed-arrow-carousel reveal mt-14">
              <div className="projects-grid">
                {visibleProjects.map((project) => (
                  <article className="project-card" key={project.title}>
                    {project.image ? (
                      <button
                        className="project-art project-image-button"
                        type="button"
                        onClick={() =>
                          setActiveImage({ src: project.image!, alt: project.alt })
                        }
                        aria-label={`Open ${project.title} preview`}
                      >
                        <img
                          className="project-img"
                          src={project.image}
                          alt={project.alt}
                          width="1280"
                          height="960"
                          loading="lazy"
                        />
                      </button>
                    ) : (
                      <div className="project-art project-placeholder" aria-hidden="true">
                        <span className="project-placeholder-mark">P</span>
                        <span>Prism Launcher</span>
                      </div>
                    )}
                    <div className="pc-inner">
                      <span className="eyebrow">{project.category}</span>
                      <h4 className="project-title">{project.title}</h4>
                      <p className="project-description">{project.description}</p>
                      <div className="project-links">
                        {project.links ? (
                          project.links.map((link) => (
                            <a
                              className="project-link"
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} ${link.label} (opens in a new tab)`}
                              key={link.href}
                            >
                              {link.label} <span aria-hidden="true">↗</span>
                            </a>
                          ))
                        ) : (
                          <>
                            <a
                              className="project-link"
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
                            >
                              GitHub <span aria-hidden="true">↗</span>
                            </a>
                            {project.website && (
                              <a
                                className="project-link"
                                href={project.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${project.title} website (opens in a new tab)`}
                              >
                                Website <span aria-hidden="true">↗</span>
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <button
                type="button"
                className="cert-nav cert-nav-next"
                onClick={() =>
                  setProjectView((view) => (view === "default" ? "next" : "default"))
                }
                aria-label={
                  projectView === "default"
                    ? "Show next projects"
                    : "Show previous projects"
                }
              >
                <span aria-hidden="true">{projectView === "default" ? "→" : "←"}</span>
              </button>
            </div>
            <p className="muted small text-center mt-10">
              Currently building projects and improving technical skills.
            </p>
          </div>
        </section>

        <section id="others" className="section others-section">
          <div className="container-tight">
            <SectionLabel number="07" title="Others" />
            <div className="others-heading-row mt-6">
              <h3 className="h2-lg">
                Internship &amp; <span className="display-italic">learning.</span>
              </h3>
            </div>
          </div>
          <ProjectDeck
            projects={othersDeckProjects}
            ground="#f7f5f1"
            showVisit={false}
            className="others-deck"
          />
        </section>

        <section id="contact" className="section bg-secondary">
          <div className="container-tight">
            <SectionLabel number="08" title="Contact" />
            <div className="contact-grid mt-10">
              <div className="reveal">
                <h3 className="h2-lg">
                  Let&apos;s build <span className="display-italic">something.</span>
                </h3>
                <p className="muted mt-6 maxw-md">
                  Have a project, internship or idea to share? I&apos;d love to hear about it.
                </p>
                <a href="mailto:aksbhgt@gmail.com" className="email-link">
                  aksbhgt@gmail.com
                </a>
                <div className="pills mt-10">
                  {socialLinks.map((link) => (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill"
                      key={link.label}
                    >
                      {link.label} · ↗
                    </a>
                  ))}
                </div>
              </div>
              <form className="contact-card reveal" noValidate onSubmit={handleContactSubmit}>
                <input
                  type="hidden"
                  name="access_key"
                  value="f52f34d3-bdbc-45f5-ab3d-26e20124e9d0"
                />
                <input
                  type="hidden"
                  name="subject"
                  value="New message from Akash Portfolio"
                />
                <input type="hidden" name="from_name" value="Akash Portfolio" />
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    maxLength={100}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    maxLength={255}
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1000}
                    placeholder="Tell me a little about it…"
                    required
                  />
                </div>
                <p
                  className={`form-msg${formError ? " err" : ""}`}
                  aria-live="polite"
                  role="status"
                >
                  {formMessage}
                </p>
                <button
                  type="submit"
                  className={`btn btn-primary btn-pill btn-block send-btn${isSending ? " is-sending" : ""}${isSent ? " is-sent" : ""}`}
                  disabled={isSending}
                >
                  <span className="send-progress" aria-hidden="true" />
                  <span className="send-label">
                    {isSending ? "Sending..." : isSent ? "Message sent" : "Send message ↗"}
                  </span>
                  {isSent && (
                    <span className="send-tick" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container-tight footer-inner">
          <div>© 2026 Akash Bhagat</div>
          <div className="display-italic">
            Designed with simplicity and passion for technology.
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </footer>

      <div
        className={`cert-lightbox${activeImage ? " open" : ""}`}
        aria-hidden={!activeImage}
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveImage(null);
        }}
      >
        {activeImage && (
          <>
            <button
              className="cert-close"
              type="button"
              aria-label="Close image preview"
              autoFocus
              onClick={() => setActiveImage(null)}
            >
              ×
            </button>
            <img src={activeImage.src} alt={activeImage.alt} />
          </>
        )}
      </div>
    </>
  );
}

function OthersCard({
  data,
  onOpenImage,
}: {
  data: OthersCardData;
  onOpenImage: (shot: GalleryShot) => void;
}) {
  return (
    <article className="internship-card">
      <div className="internship-main">
        <span className="eyebrow">{data.eyebrow}</span>
        <h4 className="internship-role">{data.title}</h4>
        <p className="internship-org">{data.organization}</p>
        <p className="internship-dates">
          {data.metaIcon === "calendar" ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          )}
          {data.meta}
        </p>
        <p className="internship-description">{data.description}</p>
        <p className="eyebrow internship-subhead">{data.listLabel}</p>
        <div className="pills">
          {data.items.map((item) => (
            <span className="pill" key={item}>
              {item}
            </span>
          ))}
        </div>
        <a
          className="internship-link"
          href={data.link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={data.link.ariaLabel}
          onClick={(event) => event.stopPropagation()}
        >
          {data.link.icon === "github" ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.19a11.06 11.06 0 0 1 5.79 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 4h6v6" />
              <path d="M20 4 10 14" />
              <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
          )}
          {data.link.label} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="internship-media">
        <div>
          <p className="eyebrow">{data.mediaLabel}</p>
          <div
            className={`certificate-placeholder${data.media ? " has-image" : ""}`}
            role={data.media ? undefined : "img"}
            aria-label={data.media ? undefined : data.mediaPlaceholderLabel}
          >
            {data.media && (
              <img src={data.media.src} alt={data.media.alt} loading="lazy" />
            )}
          </div>
        </div>
        <div>
          <p className="eyebrow">{data.galleryLabel}</p>
          <div className="internship-gallery">
            {data.gallery
              ? data.gallery.map((shot) => (
                  <button
                    type="button"
                    className="internship-shot"
                    key={shot.label}
                    onClick={() => onOpenImage(shot)}
                    aria-label={`Open ${shot.label} preview`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width="1366"
                      height="900"
                      loading="lazy"
                    />
                  </button>
                ))
              : Array.from({ length: GALLERY_PLACEHOLDER_COUNT }, (_, index) => (
                  <div
                    className="internship-shot internship-shot-placeholder"
                    key={index}
                    aria-hidden="true"
                  />
                ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="line" />
      <span>{title}</span>
    </div>
  );
}

function StatCard({
  title,
  detail,
  image,
  alt = "",
}: {
  title: string;
  detail: string;
  image?: string;
  alt?: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-image">
        {image && <img className="stat-img" src={image} alt={alt} />}
      </div>
      <div className="strong small">{title}</div>
      <div className="muted xs mt-1">{detail}</div>
    </div>
  );
}

function TimelineItem({
  date,
  title,
  qualification,
  location,
  side,
}: {
  date: string;
  title: string;
  qualification: string;
  location?: string;
  side: "left" | "right";
}) {
  return (
    <div className="timeline-item">
      <div className="dot-marker" aria-hidden="true" />
      <div className={`ti-content ti-${side}`}>
        <div className="eyebrow">{date}</div>
        <div className="ti-title-wrap">
          <div className="ti-title">{title}</div>
          <div className="ti-mirror" aria-hidden="true">{title}</div>
        </div>
        <div className="muted small">{qualification}</div>
        {location && <div className="muted xs mt-1">{location}</div>}
      </div>
    </div>
  );
}

export default App;
