// All portfolio content lives here — edit this file to update the site.
import uptroopLogo from "@/assets/logos/uptroop.jpg";
import atribsLogo from "@/assets/logos/atribs.jpg";
import crimeTracerShot from "@/assets/projects/crime-tracer.jpg";
import gubernatorShot from "@/assets/projects/gubernator.jpg";
import aiVideoShot from "@/assets/projects/ai-video-generator.jpg";
import awsSaaBadge from "@/assets/badges/aws-solutions-architect.png";
import awsAiBadge from "@/assets/badges/aws-ai-practitioner.png";
import awsCloudBadge from "@/assets/badges/aws-cloud-practitioner.png";
import oracleBadge from "@/assets/badges/oracle-oci.png";
import clubLogo from "@/assets/logos/acm-sigapp.jpg";

export const profile = {
  firstName: "Giridharan",
  lastName: "R",
  role: "AI Engineer · Cloud Developer · Full Stack Dev",
  location: "Chennai, India",
  coords: "LAT 13.0827° N",
  email: "giriraju005@gmail.com",
  phone: "+91 94885 07584",
  phoneHref: "tel:+919488507584",
  resume: "/Giridharan_R_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/giridharan-r-971137256",
  github: "https://github.com/Girirraju",
  leetcode: "https://leetcode.com/u/girirraju",
  status: "Open to roles · 2027 grad",
  manifesto:
    "I build AI systems that leave the notebook — legal intelligence, maritime routing, video generation — and run them on real cloud.",
};

export const stats = [
  { value: "2", label: "AI Internships" },
  { value: "4", label: "Hackathon Podiums" },
  { value: "4", label: "Cloud Certs" },
];

export const focusAreas = [
  {
    tag: "AI / ML",
    title: "Applied Intelligence",
    body: "Legal-BERT classifiers, conservative RL routing, multi-agent orchestration with LangGraph and Hugging Face models.",
  },
  {
    tag: "CLOUD",
    title: "Cloud & Data",
    body: "AWS pipelines across EC2, S3, Redshift, API Gateway and SageMaker — migrating, cleaning and serving data at scale.",
  },
  {
    tag: "PRODUCT",
    title: "Full-Stack Shipping",
    body: "FastAPI and Flask backends, Next.js and React frontends, plus the testing discipline to keep them reliable.",
  },
];

export const experience = [
  {
    company: "UpTroop.IO",
    logo: uptroopLogo,
    role: "AI Engineering Intern",
    period: "Jun 2026 — Nov 2026",
    points: [
      "Developed an AI-powered video generation platform integrating LangGraph-based script planning, multilingual text-to-speech, AI avatar integration, and automated video rendering using Python, FastAPI, Next.js, FFmpeg, and AI services.",
      "Conducted functional, regression, and end-to-end product testing across AI video generation and role-play workflows, validating multilingual speech recognition (English, Tamil, and Telugu), identifying defects, documenting test cases, and verifying bug fixes to improve product reliability.",
    ],
    stack: ["LangGraph", "FastAPI", "Next.js", "FFmpeg", "TTS"],
  },
  {
    company: "Atribs Software Solutions",
    logo: atribsLogo,
    role: "Data Analyst Intern",
    period: "Jun 2025 — Aug 2025",
    points: [
      "Migrated and transformed historical company and project data from MySQL to a cloud-based data environment, performing data cleaning, deduplication, file optimization, and dataset structuring; generated year-wise reports and analytics-ready datasets to improve data accessibility and reporting.",
      "Developed an LLM-powered data retrieval chatbot to enable natural-language querying of cloud-hosted datasets for visualization and reporting, while assisting with data workflows and technical documentation for a confidential correctional management project.",
    ],
    stack: ["MySQL", "Cloud Data", "LLM Chatbot", "Reporting"],
  },
];

export type Project = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  points: string[];
  stack: string[];
  badge?: string;
  image?: string;
  imageCaption?: string;
  github: string;
};

export const projects: Project[] = [
  {
    id: "01",
    name: "Gubernator",
    kicker: "Maritime Intelligence",
    summary:
      "Advisory maritime decision-support platform: plans a land-safe voyage, runs it past a swarm of intelligence agents, and scores it for weather, risk and carbon compliance.",
    points: [
      "Route core — Dijkstra over a NetworkX maritime graph, land-masked with Natural Earth polygons and Shapely, with chokepoint avoidance and a coastal fallback when ocean cells are disconnected. Returns ranked best / fast / green / safest alternatives.",
      "Conservative offline RL engine — behaviour cloning from historical voyages plus a conservative Q-learner that penalises actions the data doesn't support, wrapped in a hard constraint layer (COLREG, depth, hazards). The ship is never used as an experiment.",
      "Agent orchestrator — weather, risk, traffic, environmental, fuel, carbon and compliance agents analyse the same voyage in parallel, and a CoRL validator agent synthesises their outputs into one advisory directive with reasoning.",
      "Live data fusion from Open-Meteo, Xweather waves and currents, NOAA tides, USGS earthquakes, GDELT news and AIS traffic, with a fingerprint-based dedup engine and Redis + RQ background workers polling each feed.",
      "Carbon & compliance — IMO CII A–E rating via the MEPC.337(76) reference formula and EU ETS cost projection per voyage, plus a digital-twin simulator for what-if fuel, engine-load and ETA scenarios.",
      "Captain's dashboard in React + Leaflet with risk heatmaps, a voice-command interface, and role-based access (admin / fleet manager / captain) over JWT auth on FastAPI + PostgreSQL.",
    ],
    stack: ["FastAPI", "NetworkX", "Offline RL", "GeoPandas", "Redis + RQ", "React", "Leaflet"],
    badge: "Provisional patent filed",
    image: gubernatorShot,
    imageCaption: "Weather · Risk · Traffic · Environment agents",
    github: "https://github.com/Girirraju/hackstrom-26",
  },
  {
    id: "02",
    name: "Crime Tracer",
    kicker: "Legal AI",
    summary:
      "End-to-end complaint platform for citizens and police, with a RAG + graph-attention model that maps complaint narratives to Bharatiya Nyaya Sanhita (BNS) sections.",
    points: [
      "RAG-HGAT classifier — Legal-BERT complaint embeddings fused with FAISS retrieval over a 57-section BNS knowledge base, then hierarchical graph attention over a section co-occurrence graph. Dual heads predict multi-label BNS sections and one of 13 crime types (≈98.6% micro-F1 in the repo's evaluation).",
      "Three React front ends on one FastAPI core: a victim portal (step-by-step filing wizard, evidence capture, live tracking), a police command centre (Kanban case board, station maps, workload analytics), and a standalone BNS generator.",
      "Complaint lifecycle enforced by an explicit state machine (NotAssigned → Investigating → Resolved / Closed / Rejected), with full status history and a 24-hour victim confirmation window.",
      "Evidence integrity — SHA-256 hashing on upload, S3 storage with local fallback, and a hash-chained audit trail so any tampering with the evidence history is detectable.",
      "Hardened auth — JWT with refresh-token rotation, OTP verification, account lockout after 5 failed attempts, Fernet-encrypted private notes, Redis rate limiting, and circuit breakers with backoff around external services.",
      "Investigation tooling — cross-case pattern matching to surface related complaints, forensic analysis hooks (object detection, OCR), and automatic case timelines. Deployed with Docker, Nginx and Alembic migrations.",
    ],
    stack: ["Legal-BERT", "PyTorch", "FAISS", "Graph Attention", "FastAPI", "React", "Docker"],
    image: crimeTracerShot,
    imageCaption: "Legal-BERT · BNS section prediction",
    github: "https://github.com/Girirraju/Crime-Tracer",
  },
  {
    id: "03",
    name: "AI Video Generator",
    kicker: "Generative Video",
    summary:
      "Self-hosted platform that turns a one-line prompt or a slide deck into a narrated, presenter-led MP4 — planned by LangGraph, voiced in 15 languages, rendered with Skia and FFmpeg.",
    points: [
      "Built a LangGraph planning service that turns a single-sentence prompt into a full video plan — aspect ratio, language, one or two presenters, line-by-line casting, avatars and backgrounds — and opens it as a pre-filled editor.",
      "Designed an in-editor AI Script and AI Assistant that generate or revise scenes on request, matching rewrites back to scenes by id and showing every change as a reviewable diff before it is applied.",
      "Implemented multilingual narration with Piper (English) and AI4Bharat Indic-TTS (14 Indic languages), cached on disk by content hash so re-renders only re-speak the slides that changed.",
      "Engineered a Skia + FFmpeg render pipeline with alpha compositing, audio mixing, A/V sync and optional HeyGen AI-presenter clips, queued on BullMQ/Redis so renders survive a closed browser and scale horizontally.",
      "Shipped a Next.js 16 editor with drag-to-reorder timeline, accounts, brand kits and an admin dashboard on PostgreSQL + Prisma, deployed via Docker Compose behind Caddy with automatic HTTPS.",
    ],
    stack: ["LangGraph", "Next.js", "FastAPI", "FFmpeg", "Skia", "BullMQ", "PostgreSQL", "Docker"],
    image: aiVideoShot,
    imageCaption: "Prompt → narrated MP4",
    github: "https://github.com/Girirraju/ai-video-gen",
  },
  {
    id: "04",
    name: "Lex Intellect",
    kicker: "Legal Assistant",
    summary:
      "Legal AI workspace for case-strength prediction, contract review, dispute resolution and drafting — a Next.js app over a Flask NLP service.",
    points: [
      "Contract analysis — upload a PDF or DOCX, extract text with pdfplumber / python-docx, summarise it in chunks with BART (facebook/bart-large-cnn), and flag vague or risky clauses such as 'may', 'at the discretion of' and 'subject to'.",
      "Dispute resolution — claimant and respondent arguments are each matched to legal references using hybrid retrieval: Legal-BERT sentence embeddings in FAISS plus BM25 keyword scoring, merged and de-duplicated, then turned into a suggested resolution path.",
      "Indian Kanoon API integration to pull supporting case law into the analysis.",
      "Next.js 15 / React 19 dashboard with NextAuth sign-in, a Gemini-backed chat assistant, case-strength prediction, document workspace and a community discussion space.",
      "Built as a three-person team project.",
    ],
    stack: ["Flask", "Legal-BERT", "BART", "FAISS + BM25", "Next.js", "NextAuth"],
    github: "https://github.com/Girirraju/LexIntellect",
  },
];

export const education = [
  {
    period: "2023 — 2027",
    title: "B.Tech CSE — Cloud Computing",
    place: "SRM Institute of Science and Technology",
  },
  {
    period: "2021 — 2023",
    title: "Higher Secondary (CBSE)",
    place: "Bharani Vidhyalaya Sr Sec School",
  },
];

export const leadership = {
  period: "Jun 2025 — Now",
  title: "Chair — ACM SIGAPP SRM",
  body: "Lead 7 domains with 150+ student members; organized events including an AI Escape Room (100+ participants), mentored 4+ live projects, and was recognized as the Best Technical Team on campus.",
};

export const club = {
  name: "SRM ACM SIGAPP",
  fullName: "SRM Student Chapter of ACM SIGAPP",
  logo: clubLogo,
  linkedin: "https://www.linkedin.com/company/srm-acm-sigapp/",
  instagram: "https://www.instagram.com/srmacmsigapp/",
  motto: "Code. Connect. Conquer.",
  about:
    "A student-led chapter of ACM's Special Interest Group on Applied Computing at SRM IST, under the Department of Networking and Communications. Members explore AI, data science, app development, the metaverse and sustainable tech through workshops, hackathons, research and industry-collaborated projects.",
  highlights: [
    "Won the Best Technical Club Chapter of 2026 award at SRM.",
    "Revived a dormant chapter: rebuilt the team, earned recognition from the Dean and secured a dedicated club room.",
    "Debut event AI Escape Room (Nov 2025): a 2030 AI-lockdown storyline across ciphers, signal reconstruction, OS logs and a DSA-driven final override.",
    "Metaverse domain shipped Spy-Fiction, a stealth game built from scratch in Unity.",
    "Brought in sponsors and set up systems that outlast a single event.",
  ],
};

export const achievements = [
  {
    place: "Winner",
    event: "ClubWars'26 Hackathon",
    body: "NoSpillAI — an AI-powered oil spill detection and prevention system for real-time environmental monitoring.",
    date: "2026",
  },
  {
    place: "2nd Place",
    event: "Hackstorm'26",
    body: "Global supply chain risk analytics platform using RL (Conservative Q-Learning), Docker, and Redis to analyze ship routes and voyage data.",
    date: "Apr 2026",
  },
  {
    place: "Runner-up",
    event: "Best Project Award",
    body: "Gubernator Maritime Intelligence Platform recognized at SRM University.",
    date: "Apr 2026",
  },
  {
    place: "Runner-up",
    event: "NWC Expo",
    body: "PetPlatter — an IoT smart pet feeder with Python control logic, weight sensors, and real-time feeding alerts.",
    date: "Apr 2025",
  },
];

// `core` items are highlighted as core strengths in the Skills section.
export const skillGroups: { label: string; items: string[]; core: string[] }[] = [
  { label: "Languages", items: ["Python", "JavaScript", "HTML", "CSS"], core: ["Python"] },
  {
    label: "Frameworks",
    items: ["React", "FastAPI", "Scikit-learn", "Hugging Face", "NumPy", "Pandas", "Matplotlib"],
    core: ["FastAPI", "Hugging Face", "React"],
  },
  { label: "Database", items: ["MySQL", "SQLite"], core: ["MySQL"] },
  {
    label: "ML & AI",
    items: [
      "Supervised / Unsupervised",
      "Model Deployment",
      "Feature Engineering",
      "Claude Code",
      "OpenAI Codex",
      "Cursor",
      "Ollama",
    ],
    core: ["Model Deployment", "Feature Engineering", "Claude Code"],
  },
  {
    label: "Dev Tools",
    items: ["Git", "Docker", "VS Code", "Jupyter", "Jira"],
    core: ["Git", "Docker"],
  },
  {
    label: "AWS",
    items: ["EC2", "S3", "Redshift", "API Gateway", "SageMaker", "CloudWatch"],
    core: ["EC2", "S3", "SageMaker"],
  },
];

export const stickerSkills = ["Python", "FastAPI", "AWS", "Hugging Face", "React", "SQL"];

export const certifications: {
  name: string;
  issuer: string;
  level: string;
  code?: string;
  badge: string;
}[] = [
  {
    name: "AWS Certified Solutions Architect — Associate",
    issuer: "AWS",
    level: "Associate",
    code: "SAA-C03",
    badge: awsSaaBadge,
  },
  {
    name: "AWS Certified AI Practitioner",
    issuer: "AWS",
    level: "Foundational",
    badge: awsAiBadge,
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    level: "Foundational",
    badge: awsCloudBadge,
  },
  {
    name: "OCI Generative AI Professional",
    issuer: "Oracle",
    level: "2024",
    badge: oracleBadge,
  },
];
