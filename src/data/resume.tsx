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
    "I love taking ambitious AI ideas from rough prototypes to dependable products that genuinely help people work faster. Over the past few years, I’ve grown from building full-stack web, React Native mobile apps, and Node.js/PostgreSQL backends at Making Big Inc. to engineering agentic workflows and hybrid RAG systems at Engage Consulting, and now building real-time voice agents and automated B2B outreach at 3Knots Digital. Along the way, I’ve picked up habits around clean APIs, background queues, and thoughtful evaluation so the software feels natural on the surface and rock-solid underneath.",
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
        "At 3Knots Digital, I build real-time conversational voice agents and automated B2B lead outreach tools so sales teams can spend more time on real conversations instead of manual research. Working across LiveKit, Telnyx, Gemini, Deepgram, ElevenLabs, FastAPI, PostgreSQL, and Next.js, I’ve enjoyed shaping low-latency voice flows and reliable background pipelines that respond quickly and keep teams moving.",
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
        "At Engage Consulting, I helped bring agentic workflows, hybrid search, and AI-assisted features into enterprise HR products. My favorite part was turning slow, manual workflows—like policy lookup and job mapping—into faster, more consistent experiences backed by Python, Django, PostgreSQL, and asynchronous job queues.",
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
        "At Making Big Inc., I helped ship a digital receipt platform across mobile, web, and backend services so everyday expense tracking felt effortless. From building React Native screens and on-device scanning to wiring up email ingestion and Node.js/MySQL APIs on Linux servers, I enjoyed owning features end to end and seeing them reach real users.",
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
        "At Net2Apps, I built Python and Selenium test automation and data-validation tools that spared teammates from repetitive manual checks. Seeing a routine QA process become faster and easier to trust was an early highlight of how thoughtful automation lightens a team’s day-to-day load.",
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
        "At Bits Pro, I spent my time building FastAPI and PostgreSQL services along with scheduled background reminders that kept compliance tasks from slipping through the cracks. It gave me a lasting appreciation for clean data models, quiet reliability, and software that works faithfully in the background.",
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
