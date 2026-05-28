export type ProjectCategory =
  | "Backend"
  | "AI/ML"
  | "Systems"
  | "Full Stack"
  | "Open Source";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  caseId: string;
  command: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  classification: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  tech: string[];
  github: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "token-asset-trading-platform",
    caseId: "CASE-001",
    command: "token-asset-trading-platform",
    title: "Token Asset Trading Platform",
    subtitle: "Low-latency order matching engine",
    categories: ["Backend", "Systems"],
    classification: "DISTRIBUTED // LATENCY-CRITICAL",
    problem:
      "Match buy/sell orders for tokenized assets with deterministic ordering and minimal tail latency, while coordinating wallet balances safely across concurrent requests.",
    architecture: [
      "Order book backed by Redis Sorted Sets for O(log n) price-time priority",
      "Redlock distributed locking to serialize balance mutations across nodes",
      "Hot-wallet caching layer to avoid hitting Postgres on the critical path",
      "Spring Boot services with PostgreSQL as the durable source of truth",
    ],
    highlights: [
      "Low-latency order matching via Redis Sorted Sets",
      "Redlock distributed locking for safe concurrent settlement",
      "Hot-wallet caching to keep reads off the hot path",
      "5ms p99 order-matching latency under load",
    ],
    metrics: [
      { label: "P99 Matching", value: "5ms" },
      { label: "Coordination", value: "Redlock" },
      { label: "Order Book", value: "Redis ZSET" },
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Redis"],
    github:
      "https://github.com/Laxmisaipraneeth/Token-Asset-Trading-Platform",
  },
  {
    id: "medical-report-generator",
    caseId: "CASE-002",
    command: "medical-report-generator",
    title: "Medical Report Generator",
    subtitle: "CNN encoder + LSTM decoder imaging pipeline",
    categories: ["AI/ML", "Full Stack"],
    classification: "VISION // CLINICAL-ASSIST",
    problem:
      "Generate descriptive findings from medical images by encoding visual features and decoding them into structured natural-language report text.",
    architecture: [
      "InceptionV3 CNN encoder extracts dense visual feature vectors",
      "LSTM decoder generates report text conditioned on image features",
      "Flask inference service exposing the model over a REST endpoint",
      "React frontend for upload, preview, and generated-report review",
    ],
    highlights: [
      "CNN encoder + LSTM decoder architecture",
      "End-to-end medical AI pipeline from image to report",
      "Trained on 8,000+ annotated images",
      "<500ms inference latency per report",
    ],
    metrics: [
      { label: "Dataset", value: "8,000+ imgs" },
      { label: "Inference", value: "<500ms" },
      { label: "Encoder", value: "InceptionV3" },
    ],
    tech: ["InceptionV3", "LSTM", "TensorFlow", "Flask", "React"],
    github: "https://github.com/Laxmisaipraneeth/Medical-Report-Generator",
  },
  {
    id: "tyresonhighway",
    caseId: "CASE-003",
    command: "tyresonhighway",
    title: "TyresOnHighway / TyreGuard",
    subtitle: "Computer-vision tyre condition inspection",
    categories: ["AI/ML", "Full Stack", "Open Source"],
    classification: "VISION // EDGE-INFERENCE",
    problem:
      "Detect tyre condition from imagery to flag wear, with inference that can run both in the browser and on the server depending on deployment constraints.",
    architecture: [
      "CNN classifier trained in TensorFlow for tyre-condition labels",
      "TensorFlow.js port for low-friction in-browser inference",
      "Express.js + MongoDB backend for server-side inference and records",
      "Unified inference contract across browser and server runtimes",
    ],
    highlights: [
      "93%+ classification accuracy",
      "Browser and server inference integration",
      "Full computer-vision deployment pipeline",
      "MongoDB-backed inspection records",
    ],
    metrics: [
      { label: "Accuracy", value: "93%+" },
      { label: "Runtimes", value: "Browser + Server" },
      { label: "Store", value: "MongoDB" },
    ],
    tech: ["CNN", "TensorFlow", "TensorFlow.js", "Express.js", "MongoDB"],
    github: "https://github.com/Laxmisaipraneeth/TyresOnHighway",
  },
];

export const projectCategories: ProjectCategory[] = [
  "Backend",
  "AI/ML",
  "Systems",
  "Full Stack",
  "Open Source",
];

export const getProject = (id: string) =>
  projects.find((p) => p.id === id || p.command === id);
