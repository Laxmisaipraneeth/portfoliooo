export interface FocusItem {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  altRole: string;
  location: string;
  tagline: string;
  bio: string[];
  currentFocus: string;
  specializations: FocusItem[];
  metadata: FocusItem[];
}

export const profile: Profile = {
  name: "Bairi Laxmi Sai Praneeth",
  handle: "Laxmisaipraneeth",
  role: "Software Developer",
  altRole: "Software Developer Intern",
  location: "Hyderabad, India",
  tagline:
    "Backend engineer building low-latency, distributed systems — with a working knowledge of applied AI/ML and computer vision.",
  bio: [
    "I design and ship backend services where correctness, latency, and operability are first-class concerns — multi-tenant SaaS platforms, distributed coordination, and data-access paths tuned for production load.",
    "My work spans order-matching engines on Redis sorted sets, gRPC service migrations, and MongoDB query optimization across million-document collections, alongside CNN/LSTM pipelines for medical imaging and computer-vision inspection.",
    "I care about the unglamorous parts: p99 tails, cache coherence, schema design, and build/test ergonomics that keep a team fast.",
  ],
  currentFocus:
    "Production engineering on multi-tenant backend systems — gRPC services, data-layer optimization, and AWS-backed pipelines.",
  specializations: [
    { label: "Backend", value: "Java / Spring Boot, NestJS, Node.js" },
    { label: "Distributed Systems", value: "gRPC, Redis coordination, caching" },
    { label: "Data", value: "PostgreSQL, MongoDB, query optimization" },
    { label: "AI / CV", value: "TensorFlow, CNNs, LSTMs, LangChain" },
  ],
  metadata: [
    { label: "UID", value: "BLSP-0xA17" },
    { label: "CLEARANCE", value: "ENGINEER" },
    { label: "STATUS", value: "OPERATIONAL" },
    { label: "TZ", value: "IST / UTC+5:30" },
  ],
};
