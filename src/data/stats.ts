export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  context: string;
  accent: "matrix" | "cyan" | "warn";
}

/** Real, provided metrics — used sparingly across the experience. */
export const stats: Stat[] = [
  {
    id: "tenants",
    label: "Enterprise Tenants",
    value: 50,
    suffix: "+",
    context: "served on a multi-tenant SaaS platform",
    accent: "matrix",
  },
  {
    id: "p99",
    label: "P99 Latency Reduction",
    value: 30,
    suffix: "%",
    context: "after data-layer and service tuning",
    accent: "cyan",
  },
  {
    id: "query",
    label: "Query Optimization",
    value: 40,
    suffix: "%",
    context: "improvement on hot read paths",
    accent: "matrix",
  },
  {
    id: "matching",
    label: "Order Matching P99",
    value: 5,
    suffix: "ms",
    context: "on the token trading engine",
    accent: "cyan",
  },
];

/** Secondary counters surfaced in system panels. */
export const systemCounters: Stat[] = [
  {
    id: "docs",
    label: "Documents Optimized",
    value: 2,
    suffix: "M+",
    context: "across MongoDB collections",
    accent: "matrix",
  },
  {
    id: "nodes",
    label: "Org-Tree Nodes",
    value: 10000,
    suffix: "+",
    context: "modeled via nested set",
    accent: "cyan",
  },
  {
    id: "accuracy",
    label: "Model Accuracy",
    value: 93,
    suffix: "%+",
    context: "on the TyreGuard CV model",
    accent: "matrix",
  },
  {
    id: "inference",
    label: "Inference Latency",
    value: 500,
    prefix: "<",
    suffix: "ms",
    context: "report-generation pipeline",
    accent: "warn",
  },
];
