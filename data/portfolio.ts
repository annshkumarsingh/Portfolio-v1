import type {
  EducationItem,
  ExperienceItem,
  Metric,
  ProjectCaseStudy,
  SkillGroup,
} from "@/types/portfolio";

export const profile = {
  name: "Annsh Kumar Singh",
  shortName: "Annsh",
  monogram: "AKS",
  role: "Backend-Focused Software Engineer",
  headline: "Backend-Focused Software Engineer",
  summary:
    "I build backend systems, data pipelines, and transactional workflows. Mostly Node.js, TypeScript, PostgreSQL, Redis, and GraphQL, plus Next.js on the frontend when a feature needs to ship end to end.",
  extendedSummary:
    "Full Stack Software Engineer (Backend-Focused) building high-throughput data ingestion pipelines, transactional workflows, and performance-optimized web applications using Node.js, Express.js, TypeScript, PostgreSQL, Redis, GraphQL, React.js, and Next.js.",
  location: "Faridabad, India",
  email: "annshkumarsingh@gmail.com",
  phone: "+91-8168786440",
  website: "https://annshkumarsingh.vercel.app",
  status: "Software Developer @ Acolyte Technologies",
  socials: {
    github: "https://github.com/annshkumarsingh",
    linkedin: "https://linkedin.com/in/annshkumarsingh",
    leetcode: "https://leetcode.com/u/annshkumarsingh",
  },
  interests: ["Gym", "Motorcycles", "Traveling", "Anime", "Gaming"],
};

export const heroSystems = [
  {
    id: "bulk-upsert",
    tab: "Bulk Upsert Engine",
    context: "Acolyte Technologies · Production",
    metric: "5,956",
    metricLabel: "updates across 4,932 properties (~48% of live catalog)",
    nodes: [
      { label: "37-Col CSV", meta: "Ingestion" },
      { label: "Constraint Guards", meta: "URL & Status" },
      { label: "Tx Workers", meta: "Concurrent" },
      { label: "PostgreSQL", meta: "Atomic Upsert" },
    ],
  },
  {
    id: "ip-enrichment",
    tab: "IP Enrichment",
    context: "Acolyte Technologies · Pipeline",
    metric: "500K+",
    metricLabel: "IP records queued and enriched per day",
    nodes: [
      { label: "Web Traffic", meta: "Incoming IPs" },
      { label: "Ingestion Queue", meta: "Buffered" },
      { label: "Cron Batcher", meta: "Scheduled" },
      { label: "IP-API Store", meta: "Enriched Data" },
    ],
  },
  {
    id: "insights-cache",
    tab: "Live Insights Cache",
    context: "NextHumans · Performance",
    metric: "77%",
    metricLabel: "lower API latency (3.78s → 868ms)",
    nodes: [
      { label: "REST Request", meta: "Client" },
      { label: "Redis Cache", meta: "Hot Lookups" },
      { label: "Template Engine", meta: "DB-Stored" },
      { label: "User Payload", meta: "868ms p-avg" },
    ],
  },
];

export const highlights: Metric[] = [
  {
    value: "500K+",
    label: "IP records / day",
    detail: "Queued incoming website IPs processed via scheduled cron batches and IP-API.",
    beforeAfter: "Batch enrichment pipeline",
  },
  {
    value: "77%",
    label: "Latency reduction",
    detail: "Template-driven live insights pipeline accelerated with Redis caching.",
    beforeAfter: "3.78s → 868ms",
  },
  {
    value: "92%",
    label: "Faster page creation",
    detail: "Migrated ~110 university pages to a dynamic, panel-driven architecture.",
    beforeAfter: "~2 hrs → 10 min",
  },
  {
    value: "12,500",
    label: "Images optimized",
    detail: "Automated compression pipeline shrinking oversized assets below 500 KB.",
    beforeAfter: "Mobile Lighthouse ~30 → 45–50",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "acolyte",
    company: "Acolyte Technologies",
    overallPeriod: "May 2026 – Present",
    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize",
      "GraphQL",
      "Next.js",
      "React.js",
    ],
    roles: [
      {
        title: "Software Developer",
        type: "Full Time",
        period: "Nov 2026 – Present",
        summary:
          "Owning bulk data operations, transactional catalog workflows, media pipelines, and GraphQL query performance across a 19,000+ listing platform.",
        highlights: [
          {
            lead: "37-column CSV bulk inventory upsert engine",
            detail:
              "Built concurrent transactional workers with URL/status constraint guards alongside multi-property description and policy uploaders.",
            metric: "5,956 updates · 4,932 properties (~48% live)",
          },
          {
            lead: "Offers & commissions workflow overhaul",
            detail:
              "Implemented a 48-hour expiry buffer with automated daily cron jobs, 4-tier priority ranking, multi-channel booking-type rules, and shared CDN proof-doc factories.",
            metric: "55 commissions · 25 active proof docs",
          },
          {
            lead: "Bulk media uploader & GraphQL DataLoader batching",
            detail:
              "Shipped drag-and-drop property and room-type uploads with slug-based multi-room folder matching, reference-checked CDN cleanup, and bedroom-first SSR hero prioritization.",
          },
          {
            lead: "Property lifecycle isolation & geo-integrity guards",
            detail:
              "Implemented tri-state lifecycle isolation, a 450+ glyph Amenity Icon Manager, and a 150 km Haversine + DB trigger guard eliminating out-of-region university mismatches.",
            metric: "19,259 listings · 348 updates · 14 restorations",
          },
        ],
      },
      {
        title: "Software Development Intern",
        type: "Full Stack",
        period: "May 2026 – Oct 2026",
        summary:
          "Focused on high-volume batch enrichment, dynamic content architecture, and automated media performance pipelines.",
        highlights: [
          {
            lead: "Queued IP enrichment pipeline",
            detail:
              "Engineered batch scheduling for incoming website IPs processed via IP-API using recurring cron jobs.",
            metric: "500K+ IP records / day",
          },
          {
            lead: "Dynamic university page architecture",
            detail:
              "Migrated static pages to a panel-driven system enabling non-engineering teams to publish pages reliably.",
            metric: "~110 pages · ~2 hrs → 10 min (92% faster)",
          },
          {
            lead: "Automated image compression pipeline",
            detail:
              "Compressed oversized production assets to under 500 KB, lifting mobile Lighthouse performance scores.",
            metric: "12,500 images · Lighthouse ~30 → 45–50",
          },
        ],
      },
    ],
  },
  {
    id: "nexthumans",
    company: "NextHumans Innovation Pvt. Ltd.",
    overallPeriod: "Jan 2026 – Apr 2026",
    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "ArangoDB",
      "Redis",
      "TypeORM",
      "WebSockets",
      "React.js",
    ],
    roles: [
      {
        title: "Software Development Intern",
        type: "Full Stack",
        period: "Jan 2026 – Apr 2026",
        summary:
          "Built low-latency caching pipelines, asynchronous cross-database write paths, and atomic onboarding authentication.",
        highlights: [
          {
            lead: "Template-driven live insights pipeline",
            detail:
              "Resolved DB-stored templates with user-specific data backed by Redis caching to eliminate redundant computation.",
            metric: "3.78s → 868ms (~77% faster)",
          },
          {
            lead: "Async cross-database user management",
            detail:
              "Decoupled heavy cross-database writes across PostgreSQL and ArangoDB into asynchronous background workers.",
            metric: "~15s → 3–4s API latency",
          },
          {
            lead: "Transactional OTP authentication",
            detail:
              "Implemented step-gated onboarding with email and WhatsApp OTP verification wrapped in PostgreSQL transactions for atomicity.",
          },
        ],
      },
    ],
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: "acolyte-living",
    title: "Acolyte Living",
    subtitle: "Student Accommodation Platform & Inventory Operations",
    category: "Production Platform",
    featured: true,
    domainLabel: "acolyteliving.com",
    liveUrl: "https://acolyteliving.com",
    description:
      "Public student housing platform backed by internal inventory, offers, media, and data pipelines I built across 19,259 listings at Acolyte Technologies.",
    longDescription:
      "At Acolyte Technologies I work on both the public Acolyte Living web experience and the internal inventory panels behind it. My work covers bulk CSV ingestion with concurrent transactional workers, scheduled IP enrichment, offers and commissions automation, bulk media uploads with GraphQL DataLoader batching, and dynamic university landing pages. The internal admin domain is kept private, so the live link points to the public site.",
    techStack: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Sequelize",
      "GraphQL",
    ],
    previewModules: [
      { label: "37-Column CSV Bulk Upsert", meta: "5,956 updates" },
      { label: "IP Enrichment Cron Pipeline", meta: "500K+ / day" },
      { label: "Dynamic University Pages", meta: "~110 pages" },
      { label: "Image Compression Pipeline", meta: "12,500 assets" },
      { label: "Offers, Commissions & Media Ops", meta: "DataLoader + CDN" },
    ],
    highlights: [
      "Architected a 37-column CSV bulk inventory upsert engine executing 5,956 updates across 4,932 properties (~48% of live catalog).",
      "Built an IP enrichment batch pipeline processing 500K+ records per day via scheduled cron jobs and IP-API.",
      "Migrated ~110 university pages to a dynamic panel-driven architecture, cutting creation time from ~2 hours to 10 minutes (92% faster).",
      "Optimized 12,500 images below 500 KB, lifting mobile Lighthouse performance from ~30 to 45–50.",
    ],
    metrics: [
      { value: "19,259", label: "Listings managed" },
      { value: "500K+", label: "IP records / day" },
      { value: "92%", label: "Faster page creation" },
    ],
    problem:
      "Operating thousands of student accommodation listings manually does not scale. Bulk edits risked partial writes, static university pages took roughly two hours each to ship, and oversized media dragged down mobile performance.",
    architecture: {
      overview:
        "A Next.js and React frontend paired with Node.js, Express, GraphQL, and PostgreSQL (Sequelize). Internal operations panels feed clean, validated catalog updates, media assets, and dynamic university pages directly into the public site.",
      steps: [
        {
          id: "ingest",
          label: "Internal Ops Panels",
          sublabel: "CSV, Offers & Media",
          note: "Validation, URL guards & slug matching",
        },
        {
          id: "workers",
          label: "Batch & Cron Workers",
          sublabel: "Concurrent Transactions",
          note: "Bulk upserts, expiry jobs & IP enrichment",
        },
        {
          id: "db",
          label: "PostgreSQL + Guards",
          sublabel: "Sequelize · Triggers",
          note: "Tri-state lifecycle & 150 km Haversine check",
        },
        {
          id: "web",
          label: "acolyteliving.com",
          sublabel: "Next.js · GraphQL",
          note: "DataLoader batching & compressed CDN media",
        },
      ],
      decisions: [
        {
          title: "Transactional bulk ingestion with guards",
          description:
            "Built a 37-column CSV upsert engine using concurrent transactional workers plus URL and status constraint guards, completing 5,956 updates across 4,932 properties without corrupting live listings.",
        },
        {
          title: "Geo and lifecycle data integrity at the DB layer",
          description:
            "Combined tri-state property lifecycle isolation across 19,259 listings with a 150 km Haversine distance check and database trigger to stop out-of-region university mismatches.",
        },
        {
          title: "Dynamic publishing and automated media cleanup",
          description:
            "Replaced hand-built university pages with a panel-driven system (cutting build time from ~2 hours to 10 minutes), added reference-checked CDN cleanup, and compressed 12,500 images under 500 KB.",
        },
      ],
    },
    outcomes: [
      "Executed 5,956 catalog updates across 4,932 properties (~48% of live catalog) via concurrent transactional workers.",
      "Enriched 500K+ IP records per day through a queued cron batch pipeline.",
      "Reduced university page creation time by 92% across ~110 migrated pages.",
      "Optimized 12,500 images under 500 KB, moving mobile Lighthouse scores from ~30 to 45–50.",
      "Implemented tri-state lifecycle isolation across 19,259 listings with 348 bulk status updates and 14 safe restorations.",
    ],
  },
  {
    slug: "facetrack",
    title: "FaceTrack",
    subtitle: "AI Face Recognition Attendance System",
    category: "AI Pipeline & Backend",
    featured: true,
    description:
      "An automated face-recognition attendance system built around hierarchical storage retrieval and interval-based frame sampling for fast, practical inference.",
    longDescription:
      "Continuous real-time facial recognition quickly hits compute and lookup bottlenecks as class sizes and attendance records grow. FaceTrack handles both problems structurally: organizing attendance data hierarchically to shrink face-matching search space by 8x to 10x, and replacing continuous video frame processing with 1 frame / 2s interval sampling to cut inference latency by ~42%.",
    techStack: ["React.js", "FastAPI", "Python", "DeepFace", "PostgreSQL", "Supabase"],
    githubUrl: "https://github.com/annshkumarsingh/facetrack",
    liveUrl: "https://facetrack-ai.vercel.app",
    image: "/projects/facetrack.png",
    highlights: [
      "Hierarchical attendance storage and retrieval architecture.",
      "Reduced face-matching search space by 8x–10x.",
      "Interval-based frame sampling (1 frame / 2s) cut inference latency from 1.2s to 0.7s.",
    ],
    metrics: [
      { value: "8x–10x", label: "Smaller search space" },
      { value: "42%", label: "Faster inference (1.2s → 0.7s)" },
      { value: "1 / 2s", label: "Frame sampling interval" },
    ],
    problem:
      "Naive attendance recognition systems scan every registered face embedding against continuous video frames, causing redundant inference work, high CPU/GPU latency, and degraded responsiveness as user groups grow.",
    architecture: {
      overview:
        "A React admin portal backed by a FastAPI + Python recognition service using DeepFace embeddings, connected to PostgreSQL via Supabase with hierarchical data partitioning for scoped face matching.",
      steps: [
        {
          id: "capture",
          label: "Interval Sampler",
          sublabel: "1 frame / 2 seconds",
          note: "Replaces continuous frame flood",
        },
        {
          id: "fastapi",
          label: "FastAPI Service",
          sublabel: "Python · DeepFace",
          note: "Scoped inference pipeline",
        },
        {
          id: "hierarchy",
          label: "Hierarchical Lookup",
          sublabel: "8x–10x Search Reduction",
          note: "Narrows candidate face embeddings",
        },
        {
          id: "storage",
          label: "PostgreSQL / Supabase",
          sublabel: "Attendance Records",
          note: "Structured storage & portal sync",
        },
      ],
      decisions: [
        {
          title: "Hierarchical storage & retrieval",
          description:
            "Instead of performing flat comparisons across all stored embeddings, records are scoped hierarchically so each recognition cycle checks only relevant subsets, shrinking search space by 8x–10x.",
        },
        {
          title: "Interval-based frame sampling",
          description:
            "Replaced continuous frame-by-frame processing with a controlled 1 frame / 2s cadence, avoiding saturated queues and cutting inference latency from 1.2s to 0.7s (~42% faster).",
        },
        {
          title: "Decoupled FastAPI inference service",
          description:
            "Isolated Python/DeepFace processing inside a FastAPI backend while serving schedule, leave approval, student management, and announcement workflows via React and Supabase/PostgreSQL.",
        },
      ],
    },
    outcomes: [
      "Reduced face-matching search space by 8x–10x through hierarchical storage and retrieval design.",
      "Cut inference latency from 1.2s down to 0.7s (42% faster) via 1 frame / 2s interval sampling.",
      "Paired recognition backend with a multi-module admin portal for schedules, students, leaves, and announcements.",
    ],
  },
  {
    slug: "opencause",
    title: "OpenCause",
    subtitle: "Full-Stack Crowdfunding Platform",
    category: "Payments & Full-Stack",
    featured: false,
    description:
      "A crowdfunding platform connecting donors with verified charities through fast campaign discovery, authenticated flows, and end-to-end Razorpay payments.",
    longDescription:
      "OpenCause makes finding and donating to verified charitable causes simpler. On the backend and data layer, it combines Next.js route handling, MongoDB indexing with paginated category filtering, NextAuth session flows, and end-to-end Razorpay checkout integration.",
    techStack: ["Next.js", "React.js", "MongoDB", "Razorpay", "NextAuth", "Tailwind CSS"],
    githubUrl: "https://github.com/annshkumarsingh/opencause",
    liveUrl: "https://opencause.vercel.app",
    image: "/projects/opencause.png",
    highlights: [
      "Integrated Razorpay checkout for end-to-end donation payment workflows.",
      "Implemented full-stack search, category filtering, and pagination.",
      "Secured user authentication and campaign interactions with NextAuth.",
    ],
    metrics: [
      { value: "60%", label: "Faster content discovery" },
      { value: "E2E", label: "Razorpay payment workflow" },
    ],
    problem:
      "Donors navigating charity platforms often face slow, unindexed campaign lists and fragmented payment redirects that drop trust before checkout completes.",
    architecture: {
      overview:
        "A unified Next.js + MongoDB application combining server-backed query filtering, paginated campaign retrieval, authenticated user sessions via NextAuth, and integrated Razorpay checkout.",
      steps: [
        {
          id: "client",
          label: "Campaign Explorer",
          sublabel: "Next.js · React",
          note: "Search, category & pagination controls",
        },
        {
          id: "api",
          label: "Query & Auth Layer",
          sublabel: "NextAuth · API Routes",
          note: "Scoped filtering & session validation",
        },
        {
          id: "db",
          label: "MongoDB Store",
          sublabel: "Campaigns & Records",
          note: "Paginated reads with category filters",
        },
        {
          id: "pay",
          label: "Razorpay Checkout",
          sublabel: "Payment Gateway",
          note: "Order creation & end-to-end settlement",
        },
      ],
      decisions: [
        {
          title: "Server-driven filtering & pagination",
          description:
            "Moved search, category filtering, and page slicing to backend MongoDB queries so clients fetch only the active campaign window, cutting discovery time by 60%.",
        },
        {
          title: "Integrated checkout flow",
          description:
            "Embedded Razorpay checkout directly inside the platform workflow so donations complete cleanly without bouncing users to disconnected external pages.",
        },
        {
          title: "Consistent session handling",
          description:
            "Adopted NextAuth for clean authentication boundaries across public campaign discovery and protected donor/platform actions.",
        },
      ],
    },
    outcomes: [
      "Improved campaign content discovery speed by 60% through full-stack search, category filtering, and pagination.",
      "Delivered complete end-to-end donation payment flows with Razorpay checkout.",
      "Deployed publicly at opencause.vercel.app with responsive UI across desktop and mobile.",
    ],
  },
  {
    slug: "passfgt",
    title: "PassFGT",
    subtitle: "Password Manager",
    category: "Web Application",
    featured: false,
    description:
      "A password vault application featuring full CRUD credential management, instant search, and masked secret handling.",
    longDescription:
      "PassFGT provides a streamlined interface for storing, searching, and managing account credentials with masked display controls and MongoDB-backed persistence.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/annshkumarsingh/passfgt",
    liveUrl: "https://passfgt.vercel.app",
    image: "/projects/passfgt.png",
    highlights: [
      "Full CRUD credential workflows with login and signup views.",
      "Search and masked password visibility controls.",
    ],
    metrics: [{ value: "CRUD", label: "Full vault lifecycle" }],
    problem:
      "Managing credentials across multiple accounts requires a focused, searchable vault with masked visibility by default.",
    architecture: {
      overview:
        "A React frontend communicating with a Node.js API backed by MongoDB for structured credential storage.",
      steps: [
        { id: "ui", label: "Vault UI", sublabel: "React · Tailwind" },
        { id: "api", label: "REST API", sublabel: "Node.js" },
        { id: "db", label: "MongoDB", sublabel: "Stored Entries" },
      ],
      decisions: [
        {
          title: "Masked-by-default presentation",
          description:
            "Hidden credential fields prevent accidental shoulder-surfing while keeping search and edits fast.",
        },
      ],
    },
    outcomes: [
      "Shipped complete credential creation, update, deletion, and search flows.",
    ],
  },
  {
    slug: "realtyiq",
    title: "RealtyIQ",
    subtitle: "Real Estate Dataset Analysis Chatbot",
    category: "Data & AI Tooling",
    featured: false,
    description:
      "An AI-assisted real estate analysis tool that ingests Excel property datasets and generates comparative summaries and trend visualizations.",
    longDescription:
      "RealtyIQ pairs a Next.js query interface with a Python/LLM analysis backend so users can upload Excel datasets and ask locality-specific questions to receive structured summaries and multi-year trend charts.",
    techStack: ["Next.js", "Python", "LLM", "Tailwind CSS"],
    githubUrl: "https://github.com/annshkumarsingh/realtyiq",
    liveUrl: "https://realty-iq.vercel.app",
    image: "/projects/realtyiq.png",
    highlights: [
      "Excel dataset upload with locality-level Q&A.",
      "Automated comparative summaries and multi-year supply trend charts.",
    ],
    metrics: [{ value: "XLSX", label: "Structured dataset ingestion" }],
    problem:
      "Analyzing multi-locality real estate spreadsheets manually takes repetitive filtering and chart building before trends become clear.",
    architecture: {
      overview:
        "Excel datasets are uploaded from the Next.js interface to a Python analysis layer using an LLM to produce grounded summaries and trend visualizations.",
      steps: [
        { id: "upload", label: "Excel Upload", sublabel: "Next.js Client" },
        { id: "parse", label: "Dataset Parser", sublabel: "Python" },
        { id: "llm", label: "LLM Synthesis", sublabel: "Summary & Trends" },
      ],
      decisions: [
        {
          title: "Structured summary + chart pairing",
          description:
            "Combining concise written takeaways with visual year-over-year lines makes comparisons immediately scannable.",
        },
      ],
    },
    outcomes: [
      "Enabled natural-language querying across uploaded real estate Excel datasets.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const additionalProjects = projects.filter((p) => !p.featured);

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    index: "02",
    category: "Frontend",
    items: ["Next.js", "React.js", "Tailwind CSS"],
  },
  {
    index: "03",
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "GraphQL",
      "REST APIs",
      "WebSockets",
      "NextAuth",
      "JWT",
      "bcrypt",
    ],
  },
  {
    index: "04",
    category: "Databases & ORMs",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "ArangoDB",
      "Supabase",
      "Sequelize",
      "TypeORM",
      "Mongoose",
    ],
  },
  {
    index: "05",
    category: "Tools & Concepts",
    items: [
      "Git",
      "Postman",
      "Vercel",
      "Data Structures & Algorithms",
      "System Design",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "J.C. Bose University of Science and Technology, YMCA, Faridabad",
    degree: "B.Tech in Electronics and Communication",
    period: "2022 – 2026",
    details: ["CBSE Class XII: 94.2% (2022)", "CBSE Class X: 93.6% (2020)"],
  },
];

