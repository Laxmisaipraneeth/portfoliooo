export type SkillCategory =
  | "Backend"
  | "Distributed Systems"
  | "Databases"
  | "AI/ML"
  | "Frontend & Tools";

export interface Skill {
  name: string;
  /** 0-100 proficiency signal for the capability meter. */
  level: number;
  experience: string;
  related: string[];
  /** project ids this skill is exercised in */
  projects: string[];
}

export interface SkillGroup {
  category: SkillCategory;
  glyph: string;
  summary: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    glyph: "</>",
    summary: "Service design, APIs, and runtime correctness",
    skills: [
      {
        name: "Java",
        level: 90,
        experience: "Primary backend language",
        related: ["Spring Boot", "JVM", "Concurrency"],
        projects: ["token-asset-trading-platform"],
      },
      {
        name: "Spring Boot",
        level: 88,
        experience: "Production service framework",
        related: ["REST", "JPA", "Dependency Injection"],
        projects: ["token-asset-trading-platform"],
      },
      {
        name: "NestJS",
        level: 84,
        experience: "Typed Node service framework",
        related: ["TypeScript", "gRPC", "Decorators"],
        projects: [],
      },
      {
        name: "Express.js",
        level: 82,
        experience: "Lightweight Node APIs",
        related: ["Node.js", "Middleware", "REST"],
        projects: ["tyresonhighway"],
      },
      {
        name: "Node.js",
        level: 85,
        experience: "Async runtime & tooling",
        related: ["Event Loop", "Streams"],
        projects: ["tyresonhighway"],
      },
      {
        name: "TypeScript",
        level: 88,
        experience: "Typed application code",
        related: ["NestJS", "React", "Angular"],
        projects: [],
      },
    ],
  },
  {
    category: "Distributed Systems",
    glyph: "::",
    summary: "Coordination, latency, and fault tolerance",
    skills: [
      {
        name: "gRPC",
        level: 82,
        experience: "Service-to-service migration",
        related: ["Protobuf", "Streaming", "NestJS"],
        projects: [],
      },
      {
        name: "Redis",
        level: 86,
        experience: "Caching & coordination primitive",
        related: ["Sorted Sets", "Redlock", "Pub/Sub"],
        projects: ["token-asset-trading-platform"],
      },
      {
        name: "AWS Lambda",
        level: 78,
        experience: "Event-driven compute",
        related: ["S3", "Serverless", "IAM"],
        projects: [],
      },
      {
        name: "AWS S3",
        level: 80,
        experience: "Object storage & artifacts",
        related: ["Lambda", "Presigned URLs"],
        projects: [],
      },
      {
        name: "Docker",
        level: 82,
        experience: "Containerized environments",
        related: ["Compose", "Images", "CI"],
        projects: ["token-asset-trading-platform"],
      },
    ],
  },
  {
    category: "Databases",
    glyph: "[#]",
    summary: "Modeling, indexing, and query tuning",
    skills: [
      {
        name: "PostgreSQL",
        level: 86,
        experience: "Relational modeling & tuning",
        related: ["Indexes", "Nested Set", "Transactions"],
        projects: ["token-asset-trading-platform"],
      },
      {
        name: "MongoDB",
        level: 85,
        experience: "Document store at scale",
        related: ["Aggregation", "Indexing", "Sharding"],
        projects: ["tyresonhighway"],
      },
      {
        name: "Redis",
        level: 86,
        experience: "In-memory data structures",
        related: ["Sorted Sets", "Caching", "TTL"],
        projects: ["token-asset-trading-platform"],
      },
    ],
  },
  {
    category: "AI/ML",
    glyph: "(*)",
    summary: "Vision pipelines and applied LLMs",
    skills: [
      {
        name: "TensorFlow",
        level: 82,
        experience: "Model training & deployment",
        related: ["Keras", "CNNs", "TF.js"],
        projects: ["medical-report-generator", "tyresonhighway"],
      },
      {
        name: "CNNs",
        level: 84,
        experience: "Image feature extraction",
        related: ["InceptionV3", "Computer Vision"],
        projects: ["medical-report-generator", "tyresonhighway"],
      },
      {
        name: "LSTMs",
        level: 80,
        experience: "Sequence decoding",
        related: ["Caption Generation", "RNN"],
        projects: ["medical-report-generator"],
      },
      {
        name: "LangChain",
        level: 76,
        experience: "LLM orchestration",
        related: ["OpenAI API", "Gemini", "RAG"],
        projects: [],
      },
      {
        name: "OpenAI API",
        level: 78,
        experience: "Generative integrations",
        related: ["LangChain", "Prompting"],
        projects: [],
      },
      {
        name: "Gemini",
        level: 74,
        experience: "Multimodal model access",
        related: ["LangChain", "Vision"],
        projects: [],
      },
    ],
  },
  {
    category: "Frontend & Tools",
    glyph: "{}",
    summary: "Interfaces, monorepos, and delivery",
    skills: [
      {
        name: "React",
        level: 85,
        experience: "Component-driven UIs",
        related: ["TypeScript", "Hooks", "Vite"],
        projects: ["medical-report-generator"],
      },
      {
        name: "Angular",
        level: 78,
        experience: "Enterprise SPA framework",
        related: ["TypeScript", "RxJS"],
        projects: [],
      },
      {
        name: "Nx Monorepo",
        level: 80,
        experience: "Build orchestration & caching",
        related: ["CI", "Workspaces", "Affected Graph"],
        projects: [],
      },
      {
        name: "TensorFlow.js",
        level: 76,
        experience: "Browser-side inference",
        related: ["CNNs", "WebGL"],
        projects: ["tyresonhighway"],
      },
    ],
  },
];

export const allCategories = skillGroups.map((g) => g.category);
