// Work history. Consumed by ExperienceSection (portfolio) and the
// console/terminal modes, which project each role as a Deployment.
export const jobs = [
  {
    id: 'altimetrik-bny',
    clouds: ['AWS', 'Azure', 'GCP'],
    role: 'Group Engineering Manager',
    company: 'Altimetrik (Client: BNY Mellon)',
    period: 'Dec 2019 – Present',
    metrics: [
      { value: '54', label: 'Engineers Led' },
      { value: '6', label: 'Global Teams' },
      { value: '5+', label: 'Enterprise Platforms' },
    ],
    groups: [
      {
        title: 'Enterprise Cybersecurity & Vulnerability Management',
        points: [
          'Lead engineering architecture and delivery for an enterprise cybersecurity analytics platform consolidating Vulnerability Management (VM), Identity and Access Management (IAM), security risk indicators, and remediation governance across CIO portfolios.',
          'Integrated enterprise security telemetry from Qualys, ServiceNow, Archer, and reporting platforms to track vulnerability severity, aging, remediation backlog, SLA compliance, and overdue findings.',
          'Extended security analytics with GenAI, LLMs, RAG, MCP, and AI agent workflows for contextual retrieval, metric interpretation, trend analysis, and executive risk prioritization.',
          'Supported IAM analytics covering access governance, security exceptions, and toxic access combinations, replacing fragmented manual reporting with consolidated role-based dashboards.',
        ],
      },
      {
        title: 'Engineering Leadership & Global Delivery',
        points: [
          'Lead 6 globally distributed cross-functional engineering teams of up to 54 professionals across India, the US, Canada, Uruguay, and Poland spanning frontend, backend, architecture, DevOps, and QA.',
          'Own hiring, onboarding, performance management, mentoring, capacity planning, and SAFe/PI planning — improving team efficiency by 30% and delivery productivity by 25%.',
          'Championed AI-assisted SDLC adoption (Claude Code, GitHub Copilot, Gemini, GenAI engineering practices) and delivered client sessions on practical enterprise AI integration.',
          'Recognized with the Client Best Team Award (2026) while maintaining continuous delivery ownership at BNY Mellon since joining Altimetrik.',
        ],
      },
      {
        title: 'Enterprise Banking & Cloud Platforms',
        points: [
          'Led the modernization of GENIE v1 to GENIE v2 — an enterprise VM provisioning, ordering, and layered product platform built with Angular, TypeScript, RxJS, Java Spring Boot, MySQL, AWS Lambda, and micro-frontends.',
          'Architected and delivered an Enterprise Portfolio Management platform with real-time analytics dashboards, exposure tracking, risk monitoring, and regulatory reporting across AWS and Azure.',
          'Delivered Employee Space (MySource 3.0) intranet supporting multi-region content publishing, events, and RBAC using React, Redux, TypeScript, Java Spring Boot, MongoDB, and Azure.',
          'Built the Capacity & Demand Management Dashboard visualizing real-time infrastructure capacity against planned demand across Neighborhood, Functions, Infrastructure, and Administration modules.',
        ],
      },
    ],
  },
  {
    id: 'alten-calsoft',
    clouds: ['Azure'],
    role: 'Lead Software Development Engineer',
    company: 'Alten Calsoft Labs (Client: Paul Hartmann)',
    period: 'Sep 2017 – Dec 2019',
    metrics: [
      { value: '5+', label: 'Engineers Managed' },
      { value: '3', label: 'Enterprise Clients' },
      { value: '100%', label: 'On-Time Delivery' },
    ],
    groups: [
      {
        title: 'Healthcare & Hospital Workflow Systems',
        points: [
          'Led frontend engineering and technical delivery for patient management, pharmacy, ePrescription, eAuditing, and hospital workflow applications for Paul Hartmann and US community hospitals (Healthland).',
          'Architected modular enterprise applications using React, Redux, Angular, TypeScript, .NET/C#, Web API, MongoDB, and microservices.',
        ],
      },
      {
        title: 'Team Leadership & Retail Delivery',
        points: [
          'Managed a 5-member engineering team, owning task allocation, architecture reviews, code reviews, sprint planning, and client stakeholder alignment.',
          'Delivered Walmart India store and order management capabilities featuring real-time logistics tracking using Angular and Java Spring Boot.',
        ],
      },
    ],
  },
  {
    id: 'newtglobal-verizon',
    clouds: ['AWS'],
    role: 'Senior Software Engineer / Team Lead',
    company: 'Newtglobal (Client: Verizon)',
    period: 'Oct 2016 – Sep 2017',
    metrics: [
      { value: 'Telecom', label: 'Enterprise Scale' },
      { value: 'Team Lead', label: 'Delivery Ownership' },
      { value: 'Full-Stack', label: 'Frontend & APIs' },
    ],
    groups: [
      {
        title: 'Enterprise Telecommunications Platforms',
        points: [
          'Led frontend engineering and technical delivery for enterprise telecommunications applications for Verizon.',
          'Owned application design, REST API integration, component architecture, and cross-team release coordination.',
        ],
      },
    ],
  },
  {
    id: 'gcaa-uae',
    clouds: ['Azure'],
    role: 'Senior Software Engineer',
    company: 'General Civil Aviation Authority (GCAA), UAE',
    period: 'Jun 2014 – Oct 2016',
    metrics: [
      { value: 'Aviation', label: 'Gov. Operations' },
      { value: '2+ yrs', label: 'UAE On-Site' },
      { value: 'Critical', label: 'Workflow Systems' },
    ],
    groups: [
      {
        title: 'Aviation Operations & Regulatory Systems',
        points: [
          'Developed and supported mission-critical enterprise aviation applications and internal operational workflow systems for the UAE General Civil Aviation Authority.',
          'Delivered enterprise frontend modules, business process workflows, and backend service integrations.',
        ],
      },
    ],
  },
  {
    id: 'early-career',
    clouds: ['AWS'],
    role: 'Senior Software Engineer & UI Developer',
    company: 'Clarion · Aptara · Chetu · Dart Innovations',
    period: 'Jun 2009 – Jun 2014',
    metrics: [
      { value: '5 yrs', label: 'Engineering Foundation' },
      { value: '4', label: 'Organizations' },
      { value: 'Web & UI', label: 'Full-Stack Growth' },
    ],
    groups: [
      {
        title: 'Enterprise Web, Digital Learning & Rich Internet Applications',
        points: [
          'Built web applications, interactive UI platforms, digital learning products, and gaming interfaces across Clarion Technologies (Pune), Aptara New Media (Pune), Chetu (Noida), and Dart Innovations (Chennai).',
          'Established deep foundations in JavaScript, UI architecture, cross-browser performance, and agile product engineering.',
        ],
      },
    ],
  },
]
