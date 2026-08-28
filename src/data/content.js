export const identity = {
  name: "Anush Chinnasamy",
  initials: "AC",
  role: "Java Backend Developer / GenAI Engineer",
  tagline: "Building Scalable Systems. Powering AI Solutions.",
  sub: "Java Backend Developer with 1.7+ years of experience building distributed systems, microservices and AI-powered applications.",
  location: "Chennai, India",
  timezone: "IST (UTC+5:30)",
  experience: "1.7+ years",
  availability: "Open to work",
  certifications: ["AZ-900", "AZ-204"],
  email: "anushchinnasamy@gmail.com",
  github: "https://github.com/Anushchinnasamy",
  githubHandle: "github.com/Anushchinnasamy",
  linkedin: "https://linkedin.com/in/anushchinnasamy",
  linkedinHandle: "linkedin.com/in/anushchinnasamy",
  leetcode: "https://leetcode.com/u/anushchinnasamy/",
  leetcodeHandle: "leetcode.com/u/anushchinnasamy",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const infoPanel = [
  { label: "WHO_AM_I", value: identity.role },
  { label: "ROLE", value: "Backend / GenAI Engineer" },
  { label: "LOCATION", value: identity.location },
  { label: "EXPERIENCE", value: identity.experience },
  { label: "AVAILABILITY", value: identity.availability },
  { label: "TIMEZONE", value: identity.timezone },
];

export const bootLines = [
  "$ whoami",
  "> anush_chinnasamy",
  "$ status --check",
  "> systems nominal. all services online.",
  "$ init portfolio.exe",
];

export const projects = [
  {
    tag: "Backend",
    name: "Ticket Booking System",
    description:
      "Distributed ticketing platform: Redis + Redisson distributed locking, Kafka, Resilience4j circuit breakers, JWT, ZXing/PDFBox tickets. 5 Spring Boot microservices.",
    tech: ["Java", "Spring Boot", "Redis", "Redisson", "Kafka", "Resilience4j", "JWT"],
    url: "https://github.com/Anushchinnasamy/ticket-booking-system",
    image: "/projects/ticket-booking-system.png",
  },
  {
    tag: "Backend",
    name: "Spicyeat",
    description:
      "9 Spring Boot microservices (gateway, auth, user, menu, cart, order, payment, delivery, notifications), database-per-service PostgreSQL with Flyway, Redis caching and gateway rate limiting, Kafka transactional outbox for order/payment events, Stripe payments. React + TypeScript + Vite frontend on Vercel.",
    tech: ["Spring Boot", "Kafka", "Redis", "PostgreSQL", "Stripe", "React", "TypeScript"],
    url: "https://github.com/Anushchinnasamy/SpicyEat",
    image: "/projects/spicyeat.png",
  },
  {
    tag: "GenAI",
    name: "RecruitFlow AI",
    description:
      "8 Spring Boot microservices, RAG pipeline over local LLMs with vector embeddings, pgvector, full Spring Cloud stack (Eureka, Config Server, Gateway, Zipkin, Resilience4j), JWT auth.",
    tech: ["Spring Boot", "RAG", "LLM", "pgvector", "Eureka", "Zipkin"],
    url: "https://github.com/Anushchinnasamy/RecruitFlowAI",
    image: null,
  },
  {
    tag: "Backend",
    name: "Baaki (TripMeter)",
    description:
      "Earnings-truth API for Indian gig riders — real take-home after fuel/EMI/insurance. Modular monolith, Spring Boot, PostgreSQL/Neon, Redis, transactional outbox pattern.",
    tech: ["Spring Boot", "PostgreSQL", "Neon", "Redis", "Outbox Pattern"],
    url: "https://github.com/Anushchinnasamy/TripMeterBackend",
    image: "/projects/tripmeter.png",
  },
  {
    tag: "Backend",
    name: "InternFlow AI",
    description:
      "17-step state machine for the unpaid-internship lifecycle, Node.js/Express/TypeScript/Prisma/PostgreSQL, LLM-powered, 9 AI-assisted actions, NDA hard gate, full audit trail.",
    tech: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "LLM"],
    url: "https://github.com/Anushchinnasamy/InternFlow-AI",
    image: "/projects/internflow-ai.png",
  },
];

export const caseStudies = [
  {
    name: "Ticket Booking System",
    description:
      "Flash-sale load test at 300,998 requests / 5,000 req/sec across 50 seats with zero overselling. Chaos test confirms circuit breaker opens correctly under failure.",
    results: [
      { value: "5,000 req/s", label: "Peak load, zero overselling" },
      { value: "1 of 20", label: "Concurrent redemptions resolve correctly" },
    ],
  },
  {
    name: "Spicyeat",
    description:
      "9-microservice food ordering platform with strict database-per-service ownership, Redis caching at the gateway and menu layer, and a Kafka transactional outbox so order and payment events survive service crashes without distributed transactions.",
    results: [
      { value: "9", label: "Spring Boot microservices" },
      { value: "Kafka", label: "Outbox pattern for order & payment events" },
    ],
  },
  {
    name: "RecruitFlow AI",
    description:
      "Full RAG pipeline with vector embeddings for resume-to-role matching, backed by a complete Spring Cloud microservice stack.",
    results: [
      { value: "8", label: "Spring Boot microservices" },
      { value: "RAG", label: "Vector embeddings pipeline" },
    ],
  },
  {
    name: "Baaki (TripMeter)",
    description:
      "Earnings-truth API for Indian gig riders — real take-home after fuel/EMI/insurance, built as a modular monolith with a transactional outbox pattern.",
    results: [
      { value: "Modular Monolith", label: "Architecture" },
      { value: "Outbox Pattern", label: "Reliable event delivery" },
    ],
  },
  {
    name: "InternFlow AI",
    description:
      "17-step state machine governing the unpaid-internship lifecycle, with an LLM-powered assistant handling AI-assisted actions and a hard NDA gate.",
    results: [
      { value: "17", label: "State machine stages" },
      { value: "9", label: "AI-assisted actions" },
    ],
  },
];

export const skillGroups = [
  { label: "Core Backend", skills: ["Java 17", "Spring Boot", "FastAPI", "REST APIs", "SQL", "Microservices"] },
  { label: "Cloud / DevOps", skills: ["Azure (AZ-900, AZ-204)", "Docker", "GitHub Actions", "Harness CI/CD", "Render", "Vercel"] },
  { label: "Databases", skills: ["PostgreSQL", "Neon", "Cassandra", "Redis", "pgvector"] },
  { label: "Messaging / Real-time", skills: ["Kafka", "WebSocket", "WebRTC", "Redis Pub/Sub"] },
  { label: "Resilience", skills: ["Redisson", "SAGA", "Idempotency Keys", "Resilience4j", "Caching"] },
  { label: "GenAI", skills: ["RAG", "Vector Embeddings", "LLM Integration", "Prompt Engineering", "AI Agents / Function Calling"] },
  { label: "Frontend", skills: ["React", "Framer Motion"] },
];

export const services = [
  "Backend System Architecture",
  "Microservices Development",
  "Database Design & Optimization",
  "AI Integration & RAG Systems",
  "Performance Tuning & Scaling",
];

export const tools = [
  "IntelliJ IDEA",
  "Git & GitHub",
  "Docker",
  "Postman",
  "Redis Insight",
  "DBeaver",
  "Kafka UI",
  "VS Code",
];

export const techStack = [
  "Java",
  "Spring Boot",
  "React",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Docker",
  "Azure",
  "LLM",
];
