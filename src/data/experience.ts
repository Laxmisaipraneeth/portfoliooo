export type LogLevel = "INFO" | "OK" | "PERF" | "WARN";

export interface ExperienceEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  role: string;
  context: string;
  summary: string;
  details: string[];
  tags: string[];
}

/**
 * Experience presented as a system event log. Employer names are not
 * provided, so neutral role labels are used.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "evt-tenancy",
    timestamp: "T+00 // MULTI-TENANT SAAS",
    level: "OK",
    role: "Software Development Internship",
    context: "Production Engineering Work",
    summary:
      "Built and operated backend for a multi-tenant SaaS platform serving 50+ enterprise tenants.",
    details: [
      "Designed tenant-isolated data access paths across shared services.",
      "Owned reliability of hot read/write paths under concurrent tenant load.",
      "Coordinated rollout of changes with backward-compatible API contracts.",
    ],
    tags: ["Multi-Tenant", "SaaS", "Backend"],
  },
  {
    id: "evt-grpc",
    timestamp: "T+01 // SERVICE MIGRATION",
    level: "INFO",
    role: "Production Engineering Work",
    context: "Service Communication",
    summary:
      "Migrated inter-service communication to gRPC for typed, efficient transport.",
    details: [
      "Defined protobuf service contracts and generated typed clients.",
      "Replaced ad-hoc REST calls on internal paths with gRPC.",
      "Reduced serialization overhead on service-to-service calls.",
    ],
    tags: ["gRPC", "Protobuf", "Distributed Systems"],
  },
  {
    id: "evt-mongo",
    timestamp: "T+02 // DATA-LAYER OPTIMIZATION",
    level: "PERF",
    role: "Production Engineering Work",
    context: "MongoDB Performance",
    summary:
      "Optimized MongoDB access across 2M+ document collections, cutting p99 latency.",
    details: [
      "Profiled slow queries and redesigned indexes for hot access patterns.",
      "Achieved ~40% query optimization improvement on targeted paths.",
      "Reduced p99 latency by ~30% after combined data-layer tuning.",
    ],
    tags: ["MongoDB", "Indexing", "p99"],
  },
  {
    id: "evt-aws",
    timestamp: "T+03 // CLOUD INTEGRATION",
    level: "INFO",
    role: "Production Engineering Work",
    context: "AWS Lambda / S3",
    summary:
      "Integrated AWS Lambda and S3 for event-driven processing and artifact storage.",
    details: [
      "Built Lambda handlers for asynchronous, event-triggered workloads.",
      "Used S3 for durable artifact and object storage with scoped access.",
      "Kept compute serverless where elasticity mattered more than warm latency.",
    ],
    tags: ["AWS Lambda", "S3", "Serverless"],
  },
  {
    id: "evt-nested-set",
    timestamp: "T+04 // HIERARCHY MODELING",
    level: "OK",
    role: "Production Engineering Work",
    context: "Org-Tree Modeling",
    summary:
      "Modeled 10,000+ org-tree nodes using the nested set model for fast subtree reads.",
    details: [
      "Chose nested set model to make subtree queries cheap and predictable.",
      "Handled tree mutations while preserving read performance.",
      "Scaled cleanly to 10,000+ nodes in the hierarchy.",
    ],
    tags: ["Nested Set", "PostgreSQL", "Modeling"],
  },
  {
    id: "evt-ci",
    timestamp: "T+05 // BUILD & TEST",
    level: "PERF",
    role: "Production Engineering Work",
    context: "CI / Developer Velocity",
    summary:
      "Optimized CI builds and improved testing to keep the team's feedback loop fast.",
    details: [
      "Leveraged Nx affected-graph caching to cut redundant CI work.",
      "Raised test coverage and reliability on critical modules.",
      "Reduced build times and flaky-test noise in the pipeline.",
    ],
    tags: ["CI", "Nx Monorepo", "Testing"],
  },
];
