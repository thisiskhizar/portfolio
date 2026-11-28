import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import {
  LangGraph,
  LangChain,
  PydanticAI,
  PyTorch,
  TensorFlow,
  HuggingFace,
  OpenCV,
  ScikitLearn,
} from "@/components/ui/svgs/ai";
import { JavaScript } from "@/components/ui/svgs/languages";
import { FastAPI, Django, ExpressJS } from "@/components/ui/svgs/backend";
import { MongoDB, MySQL, Firebase, Pinecone } from "@/components/ui/svgs/databases";
import { Aws } from "@/components/ui/svgs/cloud";

export const DATA = {
  name: "Muhammad Khizar",
  firstName: "Khizar",
  initials: "MK",
  url: "https://khizar.site",
  location: "Karachi, Pakistan",
  locationLink: "",
  description:
    "AI Engineer building Agentic Systems, RAG & Voice AI over scalable Cloud architectures.",
  summary:
    "I'm an AI Engineer who enjoys turning complex LLM ideas into reliable production systems. At [3Knots Digital](/#work), I build real-time conversational voice agents and automated B2B sales pipelines. Previously, I engineered agentic workflows and hybrid RAG platforms at [Engage Consulting](/#work), after shipping full-stack web, mobile, and async data pipelines at [Making Big Inc.](/#work)—pairing applied AI with solid backend and cloud foundations.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "LangGraph", icon: LangGraph },
    { name: "LangChain", icon: LangChain },
    { name: "PydanticAI", icon: PydanticAI },
    { name: "PyTorch", icon: PyTorch },
    { name: "TensorFlow", icon: TensorFlow },
    { name: "Hugging Face", icon: HuggingFace },
    { name: "OpenCV", icon: OpenCV },
    { name: "Scikit-Learn", icon: ScikitLearn },
    { name: "Python", icon: Python },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: JavaScript },
    { name: "Go", icon: Golang },
    { name: "FastAPI", icon: FastAPI },
    { name: "Django", icon: Django },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: ExpressJS },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React Native", icon: ReactLight },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB", icon: MongoDB },
    { name: "MySQL", icon: MySQL },
    { name: "Firebase", icon: Firebase },
    { name: "Pinecone", icon: Pinecone },
    { name: "AWS", icon: Aws },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "khizar.ofc@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/thisiskhizar",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/thisiskhizar",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:khizar.ofc@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "3Knots Digital",
      href: "",
      badges: [],
      location: "Karachi, Pakistan",
      title: "AI Engineer",
      logoUrl: "/3knots.jpg",
      start: "Oct 2026",
      end: "Present",
      description:
        "Architected a LiveKit and Telnyx SIP conversational voice agent (Deepgram Nova-3, Gemini 3.5 Flash with Flash-Lite fallback, ElevenLabs, S3 Egress, FastAPI/Postgres/Redis/Inngest, HMAC webhook_outbox sync), cutting voice costs by ~80%. Built an AI B2B lead generation and outreach platform (Next.js, TypeScript, Drizzle, Go/Playwright + Apify, phone verification, Gemini scoring/hooks), reducing research time 90% and lifting conversation rates 3x.",
    },
    {
      company: "Engage Consulting",
      href: "",
      badges: [],
      location: "",
      title: "Software Engineer – AI Backend",
      logoUrl: "/engage.jpg",
      start: "Aug 2025",
      end: "Sep 2026",
      description:
        "Led AI integration for CompCore HRMS, shipping Total Offer AI (plan-and-execute advisor with deterministic tool validation, 95% tool-selection accuracy), hybrid BM25 + vector RAG with RRF and cross-encoder reranking (0.95+ Recall@10, p95 <800ms), and automated job-taxonomy mapping. Scaled multi-tenant Django/DRF and PostgreSQL backends with 70+ RBAC permission classes, JWT auth, Celery + Redis, and AWS S3.",
    },
    {
      company: "Making Big Inc.",
      href: "",
      badges: [],
      location: "Canada",
      title: "Software Engineer – Full Stack",
      logoUrl: "/makingbig.png",
      start: "Feb 2025",
      end: "Aug 2025",
      description:
        "Shipped sReceipt's React Native (Expo) app to the App Store and Google Play with VisionKit/ML Kit scanning, maintaining 99% crash-free sessions across 10 releases. Built a self-hosted Postfix/Dovecot, Sieve, and Redis email ingestion pipeline alongside a 60+ endpoint Node.js/Express, Prisma/MySQL backend and React dashboard deployed on a Linux VPS with Nginx/TLS, PM2, and GitHub Actions CI.",
    },
    {
      company: "Net2Apps",
      href: "",
      badges: [],
      location: "",
      title: "Python Automation Engineer",
      logoUrl: "/net2apps.png",
      start: "May 2023",
      end: "Jun 2023",
      description:
        "Built Python and Selenium Page Object Model test automation and validation suites for SAP SuccessFactors HCM, expanding test coverage by 90%+ across 22 enterprise workflows with automated Pandas and Google Sheets API defect reporting.",
    },
    {
      company: "Bits Pro",
      href: "",
      badges: [],
      location: "",
      title: "Python Backend Engineer",
      logoUrl: "/bitspro.png",
      start: "Jun 2022",
      end: "Aug 2022",
      description:
        "Developed FastAPI, PostgreSQL, Pydantic, and SQLAlchemy REST APIs for Vendor View360, paired with Celery Beat and Redis scheduled workers for automated compliance reminders.",
    },
  ],
  education: [
    {
      school: "NED University of Engineering & Technology",
      href: "https://www.neduet.edu.pk/",
      degree: "Master of Science in Artificial Intelligence",
      logoUrl: "/ned.jpg",
      start: "",
      end: "2026",
    },
    {
      school: "Mehran University of Engineering and Technology",
      href: "https://www.muet.edu.pk/",
      degree: "Bachelor of Engineering in Computer Engineering",
      logoUrl: "/muet.jpg",
      start: "",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Autonomous AI Conversational Voice Agent",
      href: "https://github.com/thisiskhizar",
      dates: "Oct 2026 – Present",
      active: true,
      description:
        "Built a real-time conversational voice agent on LiveKit and Telnyx SIP using Deepgram, Gemini 3.5 Flash, and ElevenLabs, cutting operating costs by ~80% while automating outbound sales, speed-to-lead, and CRM sync.",
      technologies: [
        "Python",
        "FastAPI",
        "LiveKit",
        "Deepgram",
        "ElevenLabs",
        "Gemini",
        "PostgreSQL",
        "Redis",
        "Inngest",
        "AWS S3",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/thisiskhizar",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
      video: "",
    },
    {
      title: "AI-Powered B2B Lead Generation & Outreach Engine",
      href: "https://github.com/thisiskhizar",
      dates: "Oct 2026 – Present",
      active: true,
      description:
        "Engineered an automated B2B prospecting and CRM outreach platform with Go/Playwright scraping, pre-LLM phone verification, and Gemini lead scoring—cutting manual research by 90% and lifting conversation rates 3x.",
      technologies: [
        "Next.js",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "PostgreSQL",
        "Drizzle ORM",
        "Go",
        "Playwright",
        "Inngest",
        "Gemini",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/thisiskhizar",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      video: "",
    },
    {
      title: "10-K Research Assistant (Grounded RAG)",
      href: "https://github.com/thisiskhizar",
      dates: "2024",
      active: false,
      description:
        "Built a grounded financial RAG assistant over SEC 10-K/10-Q filings using hybrid pgvector + lexical RRF search and structure-aware chunking, delivering page-level citations at p95 <900ms.",
      technologies: [
        "Python",
        "FastAPI",
        "PydanticAI",
        "PostgreSQL",
        "pgvector",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/thisiskhizar",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
      video: "",
    },
    {
      title: "AI-Powered Multimodal Mock Interview Agent",
      href: "https://github.com/thisiskhizar",
      dates: "2024",
      active: false,
      description:
        "Architected a full-stack multimodal mock interview platform combining OpenCV/MediaPipe facial analysis, TensorFlow emotion recognition, Sentence-BERT semantic scoring, and VAPI voice interaction.",
      technologies: [
        "Python",
        "FastAPI",
        "Next.js",
        "TensorFlow",
        "OpenCV",
        "MediaPipe",
        "PyTorch",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/thisiskhizar",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
      video: "",
    },
  ],
  certifications: [
    {
      title: "Large Language Model Operations (LLMOps)",
      issuer: "Duke University · Coursera",
      href: "https://www.coursera.org/specializations/large-language-model-operations",
      logoUrl: "/coursera.png",
    },
    {
      title: "Machine Learning Engineering for Production (MLOps)",
      issuer: "DeepLearning.AI · Coursera",
      href: "https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops",
      logoUrl: "/deeplearn.png",
    },
    {
      title: "AWS Cloud Solutions Architect Professional Certificate",
      issuer: "Amazon Web Services · Coursera",
      href: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect",
      logoUrl: "/aws.png",
    },
    {
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI · Coursera",
      href: "https://www.coursera.org/specializations/deep-learning",
      logoUrl: "/deeplearn.png",
    },
    {
      title: "IBM Machine Learning Professional Certificate",
      issuer: "IBM · Coursera",
      href: "https://www.coursera.org/professional-certificates/ibm-machine-learning",
      logoUrl: "/ibm.png",
    },
  ],
} as const;
