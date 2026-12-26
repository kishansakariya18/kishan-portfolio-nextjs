export type ArchitectureStep = {
  title: string;
  technology: string;
  detail: string;
  kind: "input" | "service" | "queue" | "data" | "output" | "ai";
};

export type Architecture = {
  title: string;
  summary: string;
  steps: ArchitectureStep[];
  decisions: { title: string; detail: string }[];
};

export const architectures: Record<string, Architecture> = {
  "betchief": {
    title: "Real-time transaction handling",
    summary: "A high-level view of the documented backend responsibilities, including concurrent requests, transaction consistency, caching, and background workflows.",
    steps: [
      {title:"Real-time traffic",technology:"Socket.IO · REST",kind:"input",detail:"Handle high-concurrency real-time interactions and API traffic."},
      {title:"Transaction services",technology:"Node.js · Express.js",kind:"service",detail:"Apply concurrency controls to protect financial data against race conditions."},
      {title:"Data access",technology:"Redis · MySQL",kind:"data",detail:"Optimize query paths and caching, with database fallbacks when cached data is unavailable."},
      {title:"Async workflows",technology:"RabbitMQ",kind:"queue",detail:"Offload asynchronous processing for settlements and notifications."},
    ],
    decisions: [
      {title:"Concurrency control",detail:"Protect financial transactions from race conditions when users act concurrently."},
      {title:"Read-path performance",detail:"Combine Redis caching, SQL query optimization and fallback strategies."},
      {title:"Decoupled workflows",detail:"Use RabbitMQ for asynchronous processing and contribute to the microservices transition."}
    ],
  },
  "magicianbet": {
    title:"Service-oriented platform backend",
    summary:"Conceptual view of the platform modules and data stores described in the project.",
    steps:[
      {title:"Application",technology:"React.js",kind:"input",detail:"Frontend application interacts with secure platform APIs."},
      {title:"Core APIs",technology:"Node.js · Express.js",kind:"service",detail:"Authentication, game logic, wallet, leaderboard and analytics APIs."},
      {title:"Modular services",technology:"Microservices",kind:"service",detail:"Contributed to the migration from a monolithic application toward independently organized services."},
      {title:"Data access",technology:"MySQL · MongoDB",kind:"data",detail:"Optimized storage access and queries for performance."}
    ],
    decisions:[
      {title:"Service boundaries",detail:"Contributed to a microservices migration to improve scalability and deployment efficiency."},
      {title:"Secure interfaces",detail:"Designed secure REST APIs for core platform modules."}
    ]
  },
  "valuepay-global":{
    title:"Asynchronous payment orchestration",
    summary:"A conceptual workflow showing merchant requests, gateway integration, transaction status reconciliation and storage.",
    steps:[
      {title:"Merchant request",technology:"Pay-in · payout",kind:"input",detail:"Support merchant deposit and payout workflows."},
      {title:"Gateway integration",technology:"Node.js · Express.js",kind:"service",detail:"Integrate API, wallet, QR code and redirect payment gateways."},
      {title:"Status handling",technology:"Webhooks · BullMQ",kind:"queue",detail:"Schedule polling, retries and timeout-aware status handling."},
      {title:"Transaction data",technology:"PostgreSQL · Redis",kind:"data",detail:"Use relational storage and Redis in the payment platform."}
    ],
    decisions:[
      {title:"Gateway diversity",detail:"Support multiple provider interaction patterns within the cashier platform."},
      {title:"Eventual status updates",detail:"Handle webhooks and asynchronous polling, including retries and timeouts."}
    ]
  },
  "ai-sales-agent":{
    title:"Automated prospect research",
    summary:"The documented workflow combines lead enrichment, LLM orchestration and automated website verification to produce structured prospect data.",
    steps:[
      {title:"Prospect discovery",technology:"Apollo.io · SerpAPI",kind:"input",detail:"Collect company and contact data and enrich research with search results."},
      {title:"LLM orchestration",technology:"OpenRouter · Node.js",kind:"ai",detail:"Orchestrate models to extract and structure contact records."},
      {title:"Browser verification",technology:"Chromium",kind:"service",detail:"Automate website navigation and prospect validation."},
      {title:"Structured leads",technology:"Verified contact records",kind:"output",detail:"Produce enriched records for the B2B research workflow."}
    ],
    decisions:[
      {title:"Model orchestration",detail:"Combine multiple LLMs and structured extraction through OpenRouter."},
      {title:"Verification with tools",detail:"Enrich research through search and prospect APIs, then validate using Chromium."}
    ]
  },
  "protoai":{
    title:"From transcript to client-ready mockup",
    summary:"The personal project's documented user-facing workflow. Implementation internals are not disclosed.",
    steps:[
      {title:"Meeting transcript",technology:"Client requirements",kind:"input",detail:"Use meeting transcripts as the starting point for discovering proposed screens."},
      {title:"AI prototyping",technology:"Generative AI",kind:"ai",detail:"Convert the transcript into UI mockups representing proposed project requirements."},
      {title:"Visual review",technology:"UI mockups",kind:"output",detail:"Show proposed screens to clients before engineering implementation."},
      {title:"Requirements feedback",technology:"Client review",kind:"output",detail:"Identify missing or unclear requirements before development begins."}
    ],
    decisions:[
      {title:"Earlier alignment",detail:"Give clients a visual artifact to review before committing to development."},
      {title:"Requirements discovery",detail:"Help surface missing requirements during the review stage."}
    ]
  },
  "gamifai":{
    title:"Event-triggered rewards engine",
    summary:"A conceptual overview of the documented reward workflows and administration interface.",
    steps:[
      {title:"User events",technology:"API · frontend widget",kind:"input",detail:"Receive user events through API and frontend integrations."},
      {title:"Reward engine",technology:"Node.js",kind:"service",detail:"Calculate virtual and real rewards based on event-triggered workflows."},
      {title:"Data and events",technology:"MongoDB · Redis · RabbitMQ",kind:"queue",detail:"Use data storage, cache and messaging technologies in the system."},
      {title:"Administration",technology:"React.js",kind:"output",detail:"Provide a React admin panel to manage the integrated reward experience."}
    ],
    decisions:[
      {title:"Event-driven engagement",detail:"Connect user events to virtual and real reward workflows."},
      {title:"Integration surfaces",detail:"Support API, frontend widget and administrative interfaces."}
    ]
  },
  "twelfthman":{
    title:"Scalable fantasy sports services",
    summary:"Conceptual overview of the documented backend optimization and asynchronous processing work.",
    steps:[
      {title:"Platform traffic",technology:"Fantasy sports",kind:"input",detail:"Support core platform modules and user interactions."},
      {title:"Backend services",technology:"Node.js · Express.js",kind:"service",detail:"Implement microservices for large-scale backend workloads."},
      {title:"Fast data retrieval",technology:"Redis · MySQL",kind:"data",detail:"Tune SQL queries and cache frequently accessed data."},
      {title:"Background work",technology:"RabbitMQ",kind:"queue",detail:"Offload asynchronous tasks through background jobs."}
    ],
    decisions:[
      {title:"Performance optimization",detail:"Improve read performance through caching and query optimization."},
      {title:"Asynchronous processing",detail:"Use RabbitMQ background jobs to move work out of synchronous request paths."}
    ]
  }
};
