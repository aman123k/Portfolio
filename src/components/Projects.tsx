"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Code2, Lock } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Kind = "website" | "cms" | "saas" | "personal";

interface Project {
  title: string;
  org: string;
  kind: Kind;
  desc: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const KIND_LABEL: Record<Kind, string> = {
  website: "Website",
  cms: "CMS / Admin",
  saas: "SaaS",
  personal: "Personal",
};

// "All" view order: websites first, CMS / admin portals last
const KIND_ORDER: Record<Kind, number> = {
  website: 0,
  saas: 1,
  personal: 2,
  cms: 3,
};

const TGT = "The Gold Technologies";
const TGT_GH = "https://github.com/the-gold-technologies";

const PROJECTS: Project[] = [
  // ---- Client websites ----
  {
    title: "Counsel India",
    org: TGT,
    kind: "website",
    desc: "Rebuilt a psychology-education platform serving 200,000+ learners: 40+ pages covering courses, counsellor network, blogs, podcasts, and interactive personality & mental-health tests. All content and SEO come from a custom admin API.",
    tech: ["Next.js", "TypeScript", "REST APIs", "Dynamic SEO"],
    github: `${TGT_GH}/counselIndia`,
    demo: "https://www.counselindia.com/",
    image: "/counselindia.webp",
  },
  {
    title: "ICCI",
    org: TGT,
    kind: "website",
    desc: "Official website of the Indian Chamber of Construction Industry with a hero slider, leadership rosters, events, news, membership applications, and downloadable brochures. Every section is editable from its companion CMS, and it deploys through GitHub Actions.",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    github: `${TGT_GH}/icci`,
    demo: "https://icci.co.in/",
    image: "/icci.webp",
  },

  // ---- CMS / Admin ----
  {
    title: "Counsel India Admin",
    org: TGT,
    kind: "cms",
    desc: "Admin & CMS portal with staff RBAC, course/batch catalog, admissions, counsellor directory, lead pipelines, blog & page-SEO management, and a configurable personality-test engine.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary", "jsPDF"],
    github: `${TGT_GH}/admin-counselIndia`,
    demo: "https://admin.counselindia.com/",
    image: "/counselindia-admin.webp",
  },
  {
    title: "ICCI CMS",
    org: TGT,
    kind: "cms",
    desc: "Headless CMS with section-level page editors, leaders/news/events management, membership & contact submissions, per-page SEO and sitemap control, plus client- and server-side PDF compression.",
    tech: ["Next.js 16", "Prisma", "PostgreSQL", "NextAuth", "pdf-lib"],
    github: `${TGT_GH}/cms-icci`,
    demo: "https://cms.icci.co.in/",
    image: "/icci-cms.webp",
  },
  {
    title: "TGT CMS",
    org: TGT,
    kind: "cms",
    desc: "The Gold Technologies' own content platform: static & custom page builders, e-commerce products/categories/banners, enquiry & audit inboxes, SEO tooling, and CI/CD with database migrations.",
    tech: ["Next.js", "Prisma", "NextAuth", "Recharts", "Cloudinary"],
    github: `${TGT_GH}/tgt-cms`,
    demo: "https://cms.thegoldtechnologies.com/",
    image: "/tgt-cms.webp",
  },
  {
    title: "Encotec CMS",
    org: TGT,
    kind: "cms",
    desc: "Content dashboard for an energy company covering services, gallery, insights and careers pages, enquiry tracking by source page, job applications, and compressed media uploads.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Nodemailer"],
    github: `${TGT_GH}/cms-encotec`,
    demo: "https://cms.encotecenergy.com/",
    image: "/encotec-cms.webp",
  },
  {
    title: "Kumar Power CMS",
    org: TGT,
    kind: "cms",
    desc: "Content management dashboard with role-based authentication, product catalog administration, lead processing, and Cloudinary media management.",
    tech: ["Next.js", "TypeScript", "Prisma", "Cloudinary"],
    github: `${TGT_GH}/cms-kumarpower`,
    demo: "https://cms.kumarpower.com/login",
    image: "/kumarpower-cms.webp",
  },
  {
    title: "Kokalachi CMS",
    org: TGT,
    kind: "cms",
    desc: "Booking administration portal for tour curators to manage travel packages, itineraries, blogs, and guest reservations in real time.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    github: `${TGT_GH}/cms-kokalachi`,
    demo: "https://cms.kokalachi.com/",
    image: "/kokalachi-cms.webp",
  },
  {
    title: "The Seven Stars CMS",
    org: TGT,
    kind: "cms",
    desc: "CMS-driven business website with Cloudinary image management, SEO optimization, and live social integration via the Meta API.",
    tech: ["Next.js", "Zustand", "Cloudinary", "Meta API"],
    github: `${TGT_GH}/cms-seven-star`,
    demo: "https://cms.sevenstarsatmarshbaldon.co.uk/",
    image: "/sevenstar.webp",
  },
  {
    title: "Lubricon Specialities CMS",
    org: TGT,
    kind: "cms",
    desc: "Admin CMS for the Lubricon website. Manages product ranges, page content, SEO, and technical-audit and enquiry submissions from one dashboard.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Cloudinary"],
    demo: "https://cms.lubriconindia.com/login",
    image: "/lubricon-cms.webp",
  },
  {
    title: "HP Lubricants CFA CMS",
    org: TGT,
    kind: "cms",
    desc: "Content dashboard for Mahalaxmi Enterprises (HP Lubricants CFA) to manage product catalogs, distributor information, page SEO, and bulk-order enquiries.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Cloudinary"],
    demo: "https://cms.hplubricantscfa.com/login",
    image: "/hplubricants-cms.webp",
  },
  {
    title: "Jai Deva Oil Co. CMS",
    org: TGT,
    kind: "cms",
    desc: "Admin portal for the Jai Deva Oil Co. site, covering multi-brand products, page content and SEO, partner onboarding, and customer enquiries.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Cloudinary"],
    demo: "https://cms.jaidevaoilco.com/login",
    image: "/jaideva-cms.webp",
  },
  {
    title: "SK Jewellers Portal",
    org: TGT,
    kind: "saas",
    desc: "Full-stack stock catalog portal handling inventory, branch retail allocations, and super-admin operation logs.",
    tech: ["React", "Zustand", "Tailwind CSS", "Directus"],
    github: `${TGT_GH}/jewellers-inventory`,
    demo: "https://skjewellers.tgtpartner.com/",
    image: "/skjewellers-portal.webp",
  },
  {
    title: "KhamBee",
    org: "Lean Platform Technologies",
    kind: "saas",
    desc: "Website builder and course-management SaaS that lets educators launch online academies, manage batches, and sell courses without code.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Crisp API"],
    demo: "https://khambee.com/",
    image: "/khambee.webp",
  },

  // ---- Client websites ----
  {
    title: "Kumar Power",
    org: TGT,
    kind: "website",
    desc: "Industrial power-solutions platform for Kirloskar-certified generators and turnkey power infrastructure, with product catalogs and enquiry pipelines.",
    tech: ["React", "TypeScript", "GSAP", "Framer Motion"],
    github: `${TGT_GH}/kumarpower`,
    demo: "https://www.kumarpower.com/",
    image: "/kumarpower.webp",
  },
  {
    title: "Kokalachi",
    org: TGT,
    kind: "website",
    desc: "Travel & tourism booking site with destination carousels, customizable tour packages, search filters, and a reservation workflow.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: `${TGT_GH}/kokalachi`,
    demo: "https://kokalachi.com/",
    image: "/kokalachi.webp",
  },
  {
    title: "Jvaharat",
    org: TGT,
    kind: "website",
    desc: "Fine-jewellery showcase for rose-gold and 22K collections with GSAP Flip transitions, multi-image product galleries, and code-based WhatsApp enquiries.",
    tech: ["Next.js 16", "Tailwind v4", "GSAP", "Lenis"],
    github: `${TGT_GH}/Javaharat`,
    demo: "https://javaharat.vercel.app/",
    image: "/jvaharat.webp",
  },
  {
    title: "Aacharya Saanvi Gupta",
    org: TGT,
    kind: "website",
    desc: "Luxury, editorial-style site for an astrologer & Vastu consultant: services, Vastu coaching, media and video gallery, achievements, and blog.",
    tech: ["Next.js 16", "React 19", "Tailwind v4", "Framer Motion"],
    github: `${TGT_GH}/thesaanvigupta`,
    demo: "https://thesaanvigupta.vercel.app/",
    image: "/saanvigupta.webp",
  },
  {
    title: "Prerna",
    org: TGT,
    kind: "website",
    desc: "Spiritual-guidance platform with chapterized birth-chart readings, an interactive life-map report, festival calendar, quizzes, and a realistic WebGL-shader 3D moon.",
    tech: ["Next.js", "WebGL", "GSAP", "Lenis"],
    github: `${TGT_GH}/prerna`,
    demo: "https://prerna-nine.vercel.app/",
    image: "/prerna.webp",
  },
  {
    title: "The Seven Stars",
    org: TGT,
    kind: "website",
    desc: "Pub & events site with rich GSAP ScrollTrigger sequences, Lenis smooth scrolling, and global state management.",
    tech: ["Next.js 15", "GSAP", "Lenis", "Zustand"],
    github: `${TGT_GH}/seven-star-landing-page`,
    demo: "https://sevenstarsatmarshbaldon.co.uk/",
    image: "/pubclub.webp",
  },
  {
    title: "SK Jewellers",
    org: TGT,
    kind: "website",
    desc: "Jewellery showcase with bridal collections, live gold-rate integration, BIS-hallmarked catalog galleries, and consultation booking.",
    tech: ["Next.js", "React", "Framer Motion", "Tailwind CSS"],
    github: `${TGT_GH}/sk-jewellers`,
    demo: "https://sk-jewellers-eta.vercel.app/",
    image: "/skjewellers.webp",
  },
  {
    title: "Lubricon Specialities",
    org: TGT,
    kind: "website",
    desc: "Industrial & automotive lubricants platform with product ranges, bilingual support, and technical-audit request flows.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: `${TGT_GH}/Lubricon`,
    demo: "https://www.lubriconindia.com/",
    image: "/lubricon.webp",
  },
  {
    title: "HP Lubricants CFA",
    org: TGT,
    kind: "website",
    desc: "Authorized distribution portal showcasing engine oils and industrial grease, distributor networks, and bulk-enquiry pipelines.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: `${TGT_GH}/mahalaxmi-enterprises`,
    demo: "https://hplubricantscfa.com/",
    image: "/hplubricants.webp",
  },
  {
    title: "Jai Deva Oil Co.",
    org: TGT,
    kind: "website",
    desc: "Multi-brand lubricant distributor site with certified products, a lubrication selector tool, and partner onboarding.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: `${TGT_GH}/jaideva`,
    demo: "https://www.jaidevaoilco.com/",
    image: "/jaideva.webp",
  },
  {
    title: "Arcos Capacitors",
    org: TGT,
    kind: "website",
    desc: "Corporate catalog for an industrial manufacturer of capacitors, cable clips, and nylon cable ties with dynamic product listings.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: `${TGT_GH}/arcos-capacitors`,
    demo: "https://arcosarcos.com/",
    image: "/arcos.webp",
  },
  {
    title: "Encotec Energy",
    org: TGT,
    kind: "website",
    desc: "Engineering corporate site presenting services, product datasheets, project galleries, and contact pipelines.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: `${TGT_GH}/encotech`,
    demo: "https://encotecenergy.com/",
    image: "/encotech.webp",
  },
  {
    title: "TGT Partner Page",
    org: TGT,
    kind: "website",
    desc: "Partner landing page and onboarding portal designed to convert leads into tech partnerships with animated CTA sections.",
    tech: ["Next.js", "TypeScript", "Zustand", "Framer Motion"],
    github: "https://github.com/Ayushkush1/TGT-LandingPage",
    demo: "https://tgt-landing-page-jade.vercel.app/",
    image: "/tgt.webp",
  },

  // ---- Personal ----
  {
    title: "Lingo AI Tutor",
    org: "Personal Project",
    kind: "personal",
    desc: "AI conversational tutor offering roleplays, debates, and character discussions with personalized learning plans.",
    tech: ["Next.js", "TypeScript", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/aman123k/Lingo",
    demo: "https://lingo-six-roan.vercel.app/",
    image: "/lingo.webp",
  },
  {
    title: "Pet Cares Portal",
    org: "Personal Project",
    kind: "personal",
    desc: "Pet-adoption platform connecting pets with adopters, with filters and live chat support.",
    tech: ["React", "Tawk.to", "CSS Modules"],
    github: "https://github.com/aman123k/petCares",
    demo: "https://pet-cares.vercel.app/",
    image: "/petcares.webp",
  },
  {
    title: "Bills Splitter",
    org: "Personal Project",
    kind: "personal",
    desc: "Utility app to divide bills and track group expenses with real-time balance calculations.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/aman123k",
    demo: "https://bills-splitter-frontend.vercel.app/",
    image: "/billssplitter.webp",
  },
  {
    title: "Recipe App",
    org: "Personal Project",
    kind: "personal",
    desc: "Explore, search, add, and save favourite recipes in a dynamic grid UI.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/aman123k/recipe",
    demo: "https://recipe-cyan.vercel.app/",
    image: "/recipe.webp",
  },
];

type Filter = "all" | Kind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "website", label: "Websites" },
  { id: "saas", label: "SaaS" },
  { id: "personal", label: "Personal" },
  { id: "cms", label: "CMS & Admin" },
];

const INITIAL_VISIBLE = 9;
const MAX_TECH = 3;

const hostOf = (url: string) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const extraTech = project.tech.length - MAX_TECH;

  return (
    <article className="pj-card">
      {/* Preview: inset, rounded screenshot frame */}
      <div className="pj-shot">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            width={800}
            height={500}
          />
        ) : (
          <div className="pj-placeholder" aria-hidden="true">
            <span className="pj-placeholder-initials">
              {project.title
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </span>
            <span className="pj-placeholder-note">
              <Lock size={12} /> Client-private build
            </span>
          </div>
        )}

        {project.demo && (
          <a
            className="pj-overlay"
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site`}
          >
            <span className="pj-overlay-btn">
              Visit site <ArrowUpRight size={15} />
            </span>
          </a>
        )}
      </div>

      {/* Body */}
      <div className="pj-body">
        <div className="pj-meta">
          <span className={`pj-kind pj-kind-${project.kind}`}>
            <span className="pj-kind-dot" />
            {KIND_LABEL[project.kind]}
          </span>
          <span className="pj-org">{project.org}</span>
        </div>

        <h3 className="pj-title">{project.title}</h3>
        <p className="pj-desc">{project.desc}</p>

        <ul className="pj-tech">
          {project.tech.slice(0, MAX_TECH).map((t) => (
            <li key={t}>{t}</li>
          ))}
          {extraTech > 0 && <li className="pj-tech-more">+{extraTech}</li>}
        </ul>

        <div className="pj-footer-row">
          <span className="pj-host">
            {project.demo ? hostOf(project.demo) : "Private deployment"}
          </span>
          <div className="pj-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pj-icon-link"
                aria-label={`${project.title} source code`}
                title="Source code"
              >
                <Code2 size={16} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="pj-icon-link pj-icon-link-primary"
                aria-label={`Open ${project.title} live site`}
                title="Live site"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: PROJECTS.length,
      website: 0,
      cms: 0,
      saas: 0,
      personal: 0,
    };
    PROJECTS.forEach((p) => c[p.kind]++);
    return c;
  }, []);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? [...PROJECTS].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind])
        : PROJECTS.filter((p) => p.kind === filter),
    [filter],
  );

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hiddenCount = filtered.length - visible.length;

  const selectFilter = (id: Filter) => {
    setFilter(id);
    setExpanded(false);
  };

  // Stagger cards in whenever the visible set changes
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pj-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
        },
      );
    }, grid);
    return () => ctx.revert();
  }, [filter, expanded]);

  // Section heading reveal on scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pj-head > *",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="section"
      style={{ paddingTop: "80px", paddingBottom: "80px" }}
    >
      {/* Heading + filters */}
      <div className="pj-head">
        <span className="pj-eyebrow">
          Selected work · {PROJECTS.length} projects
        </span>
        <h2 className="pj-heading">
          My <span className="text-gradient">Projects</span>
        </h2>
        <p className="pj-sub">
          Production SaaS, headless CMS platforms, and client websites shipped
          end-to-end, plus a few personal builds.
        </p>

        <div className="pj-filters" role="tablist" aria-label="Project type">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`pj-filter${filter === f.id ? " is-active" : ""}`}
              onClick={() => selectFilter(f.id)}
            >
              {f.label}
              <span className="pj-filter-count">{counts[f.id]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="pj-grid">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {/* Footer actions */}
      <div className="pj-footer">
        {hiddenCount > 0 && (
          <button
            type="button"
            className="pj-more"
            onClick={() => setExpanded(true)}
          >
            Show {hiddenCount} more
          </button>
        )}
        {expanded && filtered.length > INITIAL_VISIBLE && (
          <button
            type="button"
            className="pj-more"
            onClick={() => {
              setExpanded(false);
              containerRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Show less
          </button>
        )}
        <a
          href="https://github.com/aman123k"
          target="_blank"
          rel="noopener noreferrer"
          className="pj-github"
        >
          <Code2 size={16} /> More on GitHub
        </a>
      </div>

      <style>{`
        .pj-head {
          text-align: center;
          margin-bottom: 44px;
        }
        .pj-eyebrow {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--accent-primary);
          background: var(--accent-light);
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 16px;
        }
        .pj-heading {
          font-size: clamp(32px, 4.5vw, 42px);
          font-weight: 900;
          font-family: var(--font-heading);
          letter-spacing: -1px;
          margin-bottom: 14px;
        }
        .pj-sub {
          color: var(--text-main);
          max-width: 560px;
          margin: 0 auto 30px;
          font-size: 16px;
          line-height: 1.6;
          opacity: 0.85;
        }

        /* Segmented filter control */
        .pj-filters {
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 4px;
          padding: 5px;
          border-radius: 100px;
          background: var(--bg-tertiary);
          border: 1.5px solid var(--border-color);
        }
        .pj-filter {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border: none;
          border-radius: 100px;
          background: transparent;
          color: var(--text-main);
          font-weight: 700;
          font-size: 13.5px;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
        }
        .pj-filter:hover { color: var(--text-highlight); }
        .pj-filter.is-active {
          background: var(--accent-gradient);
          color: #fff;
          box-shadow: var(--shadow-accent);
        }
        .pj-filter-count {
          font-family: var(--font-mono);
          font-size: 11px;
          min-width: 22px;
          padding: 1px 6px;
          border-radius: 100px;
          background: var(--bg-secondary);
          color: var(--text-muted);
        }
        .pj-filter.is-active .pj-filter-count {
          background: rgba(255, 255, 255, 0.25);
          color: #fff;
        }

        /* Bento grid */
        .pj-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          grid-auto-flow: dense;
        }

        .pj-card {
          display: flex;
          flex-direction: column;
          padding: 12px;
          border-radius: 20px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-soft);
          transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1),
            border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .pj-card:hover {
          transform: translateY(-4px);
          border-color: var(--border-hover);
          box-shadow: var(--shadow-medium);
        }

        .pj-shot {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          border-radius: 12px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
        }
        .pj-shot img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .pj-card:hover .pj-shot img { transform: scale(1.04); }

        .pj-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background:
            radial-gradient(circle at 30% 20%, var(--accent-light), transparent 60%),
            linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
        }
        .pj-placeholder-initials {
          font-family: var(--font-heading);
          font-size: 52px;
          font-weight: 900;
          letter-spacing: -2px;
          color: var(--text-highlight);
          opacity: 0.85;
        }
        .pj-placeholder-note {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }

        .pj-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(2px);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .pj-card:hover .pj-overlay,
        .pj-overlay:focus-visible { opacity: 1; }
        .pj-overlay-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 100px;
          background: #fff;
          color: #0f172a;
          font-weight: 700;
          font-size: 13.5px;
          transform: translateY(6px);
          transition: transform 0.3s ease;
        }
        .pj-card:hover .pj-overlay-btn { transform: translateY(0); }

        .pj-body {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          padding: 16px 8px 4px;
          text-align: left;
        }

        .pj-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          min-width: 0;
        }
        .pj-kind {
          --kind: #64748b;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          padding: 3px 10px 3px 8px;
          border-radius: 100px;
          font-size: 11.5px;
          font-weight: 600;
          color: var(--text-highlight);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
        }
        .pj-kind-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--kind);
        }
        .pj-kind-website { --kind: #3b82f6; }
        .pj-kind-cms { --kind: #8b5cf6; }
        .pj-kind-saas { --kind: #14b8a6; }
        .pj-kind-personal { --kind: #22c55e; }

        .pj-org {
          font-size: 12px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pj-title {
          font-size: 18px;
          font-weight: 800;
          line-height: 1.3;
          color: var(--text-highlight);
          margin-bottom: 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pj-desc {
          font-size: 13.5px;
          line-height: 1.6;
          color: var(--text-main);
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .pj-tech {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 0;
          margin: 0 0 16px;
        }
        .pj-tech li {
          font-size: 11.5px;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 6px;
          background: var(--bg-tertiary);
          color: var(--text-main);
          border: 1px solid var(--border-color);
        }
        .pj-tech .pj-tech-more { color: var(--text-muted); }

        .pj-footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }
        .pj-host {
          font-family: var(--font-mono);
          font-size: 11.5px;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }
        .pj-actions { display: flex; gap: 8px; flex-shrink: 0; }
        .pj-icon-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: var(--text-main);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          transition: all 0.25s ease;
        }
        .pj-icon-link:hover {
          color: var(--text-highlight);
          border-color: var(--text-muted);
        }
        .pj-icon-link-primary,
        .pj-icon-link-primary:hover {
          color: #ffffff;
          background: #0f172a;
          border-color: #0f172a;
        }
        [data-theme="dark"] .pj-icon-link-primary,
        [data-theme="dark"] .pj-icon-link-primary:hover {
          color: #0f172a;
          background: #ffffff;
          border-color: #ffffff;
        }
        .pj-icon-link-primary:hover { transform: rotate(45deg); }

        .pj-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 44px;
        }
        .pj-more,
        .pj-github {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          border-radius: 100px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .pj-more {
          background: var(--accent-gradient);
          color: #fff;
          border: none;
          box-shadow: var(--shadow-accent);
        }
        .pj-more:hover { transform: translateY(-2px); }
        .pj-github {
          background: var(--bg-secondary);
          color: var(--text-highlight);
          border: 1.5px solid var(--border-color);
        }
        .pj-github:hover { border-color: var(--accent-primary); color: var(--accent-primary); }

        @media (max-width: 1100px) {
          .pj-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 760px) {
          .pj-grid { grid-template-columns: 1fr; gap: 22px; }
          .pj-filters {
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            scrollbar-width: none;
            max-width: 100%;
          }
          .pj-filters::-webkit-scrollbar { display: none; }
          .pj-filter { flex: 0 0 auto; padding: 8px 12px; font-size: 13px; }
        }
      `}</style>
    </section>
  );
};
