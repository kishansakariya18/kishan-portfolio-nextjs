export type PortfolioProject = {
  title: string;
  category: string;
  year?: string;
  description: string;
  stack: string[];
  challenge?: string;
  approach?: string;
  outcome?: string;
  metric: string;
  kind: string;
  url?: string;
};

export const profile = {
  name: "Kishan Sakariya",
  headline: "Engineering systems that scale.",
  role: "Software Development Engineer · Full Stack Developer",
  introduction: "I build scalable backend systems, real-time platforms, secure payments, and AI-powered automation that deliver measurable impact.",
  email: "kishansakariya1233@gmail.com",
  linkedin: "https://www.linkedin.com/in/kishan-sakariya-00921a196/",
  github: "https://github.com/kishansakariya18",
  leetcode: "https://leetcode.com/u/kishansakariya18/",
  gfg: "https://www.geeksforgeeks.org/profile/kishansakariya1233",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Kishan-Sakariya-Resume.pdf",
  verified: true,
  about: "I'm a Software Development Engineer with 3+ years of experience building high-performance backend systems, real-time platforms, payment infrastructure, and AI-powered automation. I enjoy translating business requirements into resilient technical solutions, from event-driven microservices to low-latency Socket.IO services and LLM-driven agents.",
  experiences: [
    {company:"SourceCodeLab Pvt Ltd. · Ahmedabad, India",role:"Software Development Engineer",period:"May 2023 – Present",summary:"Building and scaling high-performance iGaming and sportsbook platforms with high-concurrency transactions and real-time user flows.",achievements:["Designed REST APIs and Socket.IO services supporting 300K+ daily active users with low latency.","Implemented secure payment gateways and wallet systems for deposits, withdrawals, and transactions.","Improved latency and reliability with Redis caching and database fallback strategies; built RabbitMQ workflows for settlements, notifications, and transactions.","Led stakeholder requirement gathering, defining scope, edge cases, and technical trade-offs.","Ensured high availability through performance tuning and production issue resolution."],technologies:["Node.js","TypeScript","Socket.IO","Redis","RabbitMQ","REST APIs"]},
    {company:"Nxgn Sports Interactive · Ahmedabad, India",role:"Backend Developer Intern",period:"Jan 2023 – Apr 2023",summary:"Gained hands-on experience in scalable server-side architecture and production-grade API development.",achievements:["Built production-grade REST APIs for a real-money game."],technologies:["REST APIs","Backend architecture"]},
  ],
  education: [{qualification:"B.E. · Electronics and Communication",institution:"Vishwakarma Government Engineering College, Gujarat, India",period:"Jul 2019 – May 2023 · CGPA 7.89"}],
  certifications: [{title:"JavaScript Algorithms and Data Structures",issuer:"freeCodeCamp"},{title:"Programming for Everybody",issuer:"University of Michigan · Coursera"}],
  skills: [
    {category:"Backend",items:["Node.js","TypeScript","JavaScript","Express.js","REST APIs","Microservices","Socket.IO","RabbitMQ","BullMQ","Sequelize","Mongoose"]},
    {category:"Frontend",items:["React.js","HTML","CSS","JavaScript","TypeScript"]},
    {category:"Data & storage",items:["MySQL","PostgreSQL","MongoDB","Redis"]},
    {category:"Cloud & tooling",items:["AWS EC2","AWS S3","AWS RDS","AWS SDK","Git","C++","Python"]},
    {category:"AI & automation",items:["OpenRouter","LLM integration","AI agents","Apollo.io","SerpAPI","Chromium browser automation","Claude","ChatGPT / Codex","Cursor"]},
    {category:"Engineering strengths",items:["System design","Problem solving","Critical thinking","Requirement gathering","Translating business requirements into technical solutions","Debugging","Code review"]},
  ],
  projects: [
    {title:"protoAI",category:"Personal projects",description:"A personal project for showcasing client-facing work. Explore the live protoAI project workspace.",stack:[],metric:"Client showcase",kind:"prototype",url:"https://transcripttomockup.onrender.com/projects"},
    {title:"AI-Powered Sales Agent",category:"AI & automation",year:"2026",description:"An AI-powered agent automating B2B prospect discovery, lead generation, research, and verification end to end.",stack:["Node.js","OpenRouter","Apollo.io","SerpAPI","Chromium"],challenge:"Automate time-intensive prospect research while improving lead data quality.",approach:"Orchestrated multiple LLMs with OpenRouter for research, analysis and decision-making. Integrated Apollo.io for company and contact data, SerpAPI for search, and Chromium for automated website navigation and validation.",outcome:"Delivered an end-to-end prospect discovery and automated verification workflow, improving lead data quality.",metric:"End-to-end AI automation",kind:"ai"},
    {title:"Betchief",url:"https://betchief.ng/",category:"Real-time platforms",year:"2026",description:"A high-concurrency real-time sportsbook backend supporting tens of thousands of concurrent users.",stack:["Node.js","Express.js","Socket.IO","MySQL","Redis","RabbitMQ"],challenge:"Keep low-latency real-time transactions reliable under heavy traffic and ensure financial data consistency.",approach:"Optimized queries and Redis caching with fallbacks, built concurrent transaction handling to prevent race conditions, and designed RabbitMQ asynchronous workflows; contributed to a microservices transition.",outcome:"Reduced system latency by 40%, improved uptime to 99.9%+, and supported tens of thousands of concurrent users.",metric:"40% lower latency",kind:"engineering"},
    {title:"Valuepay Global",category:"Payments",year:"2026",description:"A scalable payment cashier platform supporting pay-in and payout workflows for iGaming merchants.",stack:["Node.js","Express.js","PostgreSQL","Redis","BullMQ"],challenge:"Support multiple payment providers and reliable asynchronous transaction status handling.",approach:"Integrated API-based, wallet-based, QR and redirect payment gateways with webhook, polling, retries and timeout handling. Built asynchronous status polling and time-sensitive transaction workflows with BullMQ.",outcome:"Implemented a reliable, scalable cashier platform for multiple pay-in and payout workflows.",metric:"Multi-gateway payments",kind:"payments"},
    {title:"MagicianBet",url:"https://magicianbet.com/",category:"Real-time platforms",year:"2024–25",description:"Secure, scalable platform APIs for game logic, authentication, wallets, leaderboards and analytics.",stack:["Node.js","Express.js","React.js","MySQL","MongoDB"],challenge:"Scale core backend modules and data access under heavy traffic.",approach:"Designed secure REST APIs, optimized MySQL and MongoDB access, and contributed to migration from monolith to microservices.",outcome:"Improved scalability and deployment efficiency through microservices architecture.",metric:"Microservices migration",kind:"engineering"},
    {title:"Gamifai",category:"SaaS",year:"2024",description:"A reward-based SaaS engine and React admin panel integrating virtual and real rewards from user events.",stack:["Node.js","React.js","MongoDB","Redis","RabbitMQ"],challenge:"Enable reward-based engagement through API and frontend widget integration.",approach:"Engineered an event-triggered rewards engine for coins, trophies, cash and gifts, and built the React.js admin panel.",outcome:"Delivered integrated virtual and real reward workflows and an administration interface.",metric:"Event-driven rewards",kind:"product"},
    {title:"Twelfthman",category:"Real-time platforms",year:"2022",description:"High-performance backend services for a large-scale fantasy sports platform.",stack:["Node.js","Express.js","MySQL","Redis","RabbitMQ"],challenge:"Improve scalability, data retrieval, and product engagement across the platform's core modules.",approach:"Implemented microservices, optimized MySQL queries, added Redis caching, and offloaded asynchronous tasks with RabbitMQ.",outcome:"Achieved 50% faster data retrieval and delivered features that contributed to a 20% increase in user retention.",metric:"50% faster data retrieval",kind:"engineering"},
  ] as PortfolioProject[],
  achievements: [
    {value:"300+",title:"DSA problems solved",detail:"Across coding platforms"},
    {value:"30+",title:"Day GFG POTD streak",detail:"Consistent problem solving"},
    {value:"4-star",title:"HackerRank SQL",detail:"SQL problem solving"},
    {value:"2022",title:"College hackathon",detail:"Event coordinator"},
  ],
};
