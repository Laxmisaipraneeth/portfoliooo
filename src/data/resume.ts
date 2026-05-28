/**
 * Structured mirror of the downloadable resume PDF. Rendered as formatted
 * text in the resume module; the Download action serves the original PDF.
 */

export interface ResumeContact {
  phone: string;
  email: string;
  location: string;
}

export interface ResumeExperience {
  role: string;
  org: string;
  domain: string;
  period: string;
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  stack: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  label: string;
  value: string;
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  detail: string;
  bullets: string[];
}

export interface Resume {
  name: string;
  title: string;
  contact: ResumeContact;
  summary: string;
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: ResumeSkillGroup[];
  education: ResumeEducation[];
}

export const resume: Resume = {
  name: "Bairi Laxmi Sai Praneeth",
  title: "Software Developer | Java | Spring Boot | Computer Vision",
  contact: {
    phone: "+91 8247078360",
    email: "bairilaxmisaipraneeth@gmail.com",
    location: "Hyderabad, India",
  },
  summary:
    "Software developer with ~10 months of internship experience building NestJS microservices in TypeScript — designing gRPC services, optimizing MongoDB at scale, and integrating AWS Lambda/S3 for a multi-tenant SaaS platform. Built a Java/Spring Boot trading backend with Redis, and trained CNN-based computer vision models for medical image captioning and tyre classification.",
  experience: [
    {
      role: "Software Developer Intern",
      org: "Inncircles Technologies Pvt. Ltd.",
      domain: "Construction Management",
      period: "Jul 2025 – Present",
      bullets: [
        "Contributed backend services to a multi-tenant SaaS platform (Arena Pro) on NestJS microservices serving 50+ enterprise tenants — implemented per-tenant scoping and data isolation checks across assigned APIs.",
        "Built gRPC service handlers and Protobuf contracts across 6+ microservices as part of a REST → gRPC migration that reduced inter-service p99 latency by ~30%.",
        "Optimized MongoDB aggregation pipelines and upsert strategies on collections exceeding 2M documents — reduced average query time by 40% under concurrent tenant load.",
        "Implemented Nested Set Model for hierarchical org-tree data (10,000+ nodes), replacing recursive CTEs that timed out at scale and cutting query time from 4s → <50ms.",
        "Integrated AWS Lambda and S3 for event-driven serverless document processing, decoupling 3 compute-heavy pipelines and reducing backend server load by ~25%.",
        "Built CRM backend (Express.js, TypeScript) with Digio e-signature integration for paperless booking workflows; raised test coverage from 60% to 90% with Mocha/Chai, cutting production bugs.",
        "Contributed to Nx monorepo with 10+ shared libraries, enabling incremental builds that cut CI build times by 35% across 8 feature teams.",
      ],
    },
  ],
  projects: [
    {
      name: "Tokenized Asset Trading Platform",
      stack: "Java · Spring Boot · PostgreSQL · Redis",
      bullets: [
        "Built a low-latency order book using Redis Sorted Sets — O(log N) order matching at ~5ms p99 latency under 500 concurrent trades/sec; supports market and limit orders with partial fills.",
        "Implemented Redis Redlock distributed locking to prevent double-spend race conditions across parallel trade executions; zero correctness violations in integration tests.",
        "Reduced portfolio query latency by 45% with Redis hot-wallet caching, cutting PostgreSQL read load by 60% during peak windows.",
      ],
    },
    {
      name: "Medical Image Captioning",
      stack: "InceptionV3 · LSTM · TensorFlow · Flask · React",
      bullets: [
        "Built a CNN encoder + LSTM decoder captioning architecture; fine-tuned the InceptionV3 encoder on a chest X-ray dataset to learn domain-specific radiographic features before training the caption decoder.",
        "Designed the end-to-end training pipeline — image preprocessing, transfer learning, teacher-forcing decoder training, and beam-search caption generation — across 8,000+ annotated images, reducing radiologist annotation effort by an estimated 60% per batch.",
        "Deployed as a full-stack application (TensorFlow → Flask REST API → React); achieved <500ms inference per image on an RTX 3060 in a deployed environment.",
      ],
    },
    {
      name: "TyreGuard — Tyre Condition Analyzer",
      stack: "CNN · TensorFlow · Keras · TensorFlow.js · Express.js · MongoDB",
      bullets: [
        "Built and trained a CNN classifier from scratch using TensorFlow and Keras on 5,000+ tyre images — designed the convolutional architecture, applied data augmentation, and tuned hyperparameters to reach 93%+ accuracy across 4 condition classes.",
        "Exported the trained Keras model and served it via TensorFlow.js inside an Express.js backend, enabling Node-native inference without a separate Python serving layer.",
        "Integrated the inference service with a MongoDB-backed REST API that returned per-image condition reports through a JSON response.",
      ],
    },
  ],
  skills: [
    { label: "Programming Languages", value: "Java, Python, TypeScript, JavaScript, SQL" },
    { label: "Backend", value: "Express.js, NestJS, Spring Boot, Node.js, FastAPI, REST, gRPC" },
    {
      label: "Distributed Systems",
      value:
        "Redis (Sorted Sets, Redlock, Pub/Sub, Caching), AWS Lambda/S3, Microservices, Event-driven Architecture",
    },
    {
      label: "Databases",
      value:
        "MongoDB (aggregation pipelines), PostgreSQL, MySQL, Redis — query optimization, indexing, ACID transactions",
    },
    {
      label: "ML / AI",
      value:
        "TensorFlow, PyTorch, Keras, scikit-learn, CNNs, LSTMs, LangChain, OpenAI API, Gemini",
    },
    {
      label: "Frontend & Tools",
      value: "Angular 19 (Signals, NgRx), React, Nx Monorepo, Git, Linux, Docker, Protobuf",
    },
  ],
  education: [
    {
      degree: "B.Tech, Computer Science Engineering (AI/ML)",
      institution: "Keshav Memorial Institute of Technology, Hyderabad",
      detail: "GPA 8.53/10 · 2022–2026",
      bullets: [
        "Won MGIT HACKSAVVY Hackathon — built a CNN-based brain tumor detection model under 24-hour constraints, optimizing architecture for accuracy under limited compute.",
        "Scored 10/10 GPA in State Board and 93% in Intermediate (MPC) — strong mathematical foundation underpinning algorithmic and systems-design work.",
      ],
    },
  ],
};
