// Repositories and the language palette used to render their composition.
export const langColors: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  SQL: '#e38c00',
  Vue: '#41b883',
}

export const projectCategories = [
  'All',
  'AI & GovTech',
  'Healthcare & Legal AI',
  'Enterprise Platforms',
]

export const highlights = [
  {
    title: 'Cybersecurity & VM Analytics',
    badge: 'Enterprise Security',
    description:
      'BNY Mellon · Vulnerability Management & IAM · Qualys, ServiceNow & Archer · GenAI & RAG',
  },
  {
    title: 'Agentic AI & MCP Architecture',
    badge: 'GenAI Engineering',
    description:
      'LangGraph · CrewAI · Model Context Protocol (MCP) · RAG Pipelines · AI-Assisted SDLC',
  },
  {
    title: 'Global Engineering Leadership',
    badge: 'Leadership & Delivery',
    description: '6 Distributed Teams · Up to 54 Engineers · India, US, Canada, Uruguay & Poland',
  },
  {
    title: 'Technology, Law & AI Policy',
    badge: 'Tech + Governance',
    description:
      'M.Sc. AI & ML · LL.M. Corporate & Commercial Law · AI Governance & Technology Risk',
  },
]

export interface Project {
  name: string
  /** Ordering weight; not displayed. */
  stars: number
  category: string
  icon: string
  description: string
  githubUrl: string
  liveUrl?: string
  private?: boolean
  languages: { name: string; percentage: number }[]
}

export const projects: Project[] = [
  {
    name: 'Tamil Nadu Highways Digital OS (TN-HDOS)',
    stars: 100,
    category: 'AI & GovTech',
    icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7',
    description:
      'Governance intelligence proof of concept for highways infrastructure projects, contractor accountability, milestone tracking, financial risk indicators, legal dependencies, and AI-assisted information retrieval with role-based dashboards for executives and engineers.',
    githubUrl: 'https://github.com/kirubAI6006/govt-highways',
    languages: [
      { name: 'TypeScript', percentage: 62 },
      { name: 'Python', percentage: 30 },
      { name: 'CSS', percentage: 8 },
    ],
  },
  {
    name: 'Tamil Nadu AI Governance Intelligence',
    stars: 95,
    category: 'AI & GovTech',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    description:
      'Cross-department executive governance intelligence prototype for monitoring departmental risks, financial exceptions, and administrative accountability with AI-assisted risk identification and workflow recommendations.',
    githubUrl: 'https://github.com/kirubAI6006/govt-cmoffice',
    languages: [
      { name: 'TypeScript', percentage: 64 },
      { name: 'Python', percentage: 28 },
      { name: 'CSS', percentage: 8 },
    ],
  },
  {
    name: 'AI Cardiology Discharge Summary',
    stars: 90,
    category: 'Healthcare & Legal AI',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    description:
      'AI-assisted clinical document processing application using LangGraph, FastAPI, and specialized extraction agents for document classification, medication reconciliation, clinical validation, and evidence-linked discharge summaries with human-in-the-loop review.',
    githubUrl: 'https://github.com/kirubAI6006/medical-discharge-summary',
    languages: [
      { name: 'Python', percentage: 58 },
      { name: 'TypeScript', percentage: 36 },
      { name: 'CSS', percentage: 6 },
    ],
  },
  {
    name: 'Legal Tech & Litigation Intelligence',
    stars: 85,
    category: 'Healthcare & Legal AI',
    icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
    description:
      'Legal intelligence prototype supporting litigation tracking, court judgment search, AI-assisted legal document analysis, case-based decision support, and executive legal reporting.',
    githubUrl: 'https://github.com/kirubAI6006/legal-professionals-network',
    languages: [
      { name: 'TypeScript', percentage: 60 },
      { name: 'Python', percentage: 32 },
      { name: 'CSS', percentage: 8 },
    ],
  },
  {
    name: 'Digital Bar Council Enrolment Platform',
    stars: 80,
    category: 'Healthcare & Legal AI',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    description:
      'End-to-end digital enrolment workflow covering application submission, AI-assisted document verification, approvals, scheduling, and administrative review with role-based views.',
    githubUrl: 'https://github.com/kirubAI6006/legal-digital-enrolment',
    languages: [
      { name: 'TypeScript', percentage: 68 },
      { name: 'Python', percentage: 24 },
      { name: 'CSS', percentage: 8 },
    ],
  },
  {
    name: 'AI HR Issues Classifier Agent',
    stars: 75,
    category: 'AI & GovTech',
    icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
    description:
      'Enterprise AI workflow agent for classifying HR issues, organizing employee requests, automating routing and assignment, and generating operational reporting.',
    githubUrl: 'https://github.com/kirubAI6006/hr-issues-classifier-agent',
    languages: [
      { name: 'Python', percentage: 55 },
      { name: 'TypeScript', percentage: 38 },
      { name: 'CSS', percentage: 7 },
    ],
  },
  {
    name: 'AI University & Learning Management',
    stars: 70,
    category: 'AI & GovTech',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    description:
      'AI-enabled education management and examination preparation platform featuring modular learning workflows, structured question banks, and progress-oriented dashboards.',
    githubUrl: 'https://github.com/kirubAI6006/university-management-agent',
    languages: [
      { name: 'TypeScript', percentage: 66 },
      { name: 'Python', percentage: 26 },
      { name: 'CSS', percentage: 8 },
    ],
  },
  {
    name: 'Enterprise Cybersecurity & VM Analytics',
    stars: 60,
    category: 'Enterprise Platforms',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    description:
      'Enterprise vulnerability management and IAM security analytics platform at BNY Mellon integrating Qualys, ServiceNow, and Archer with GenAI, RAG, and MCP for contextual security posture insights across AWS and Azure.',
    githubUrl: 'https://github.com/kirubAI6006/enterprise-cybersecurity-vm',
    private: true,
    languages: [
      { name: 'Python', percentage: 40 },
      { name: 'TypeScript', percentage: 35 },
      { name: 'Java', percentage: 25 },
    ],
  },
  {
    name: 'GENIE v2 — VM Provisioning & Ordering',
    stars: 55,
    category: 'Enterprise Platforms',
    icon: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
    description:
      'Modernized enterprise infrastructure VM provisioning, ordering, and layered product platform at BNY Mellon using Angular micro-frontends, Java Spring Boot microservices, AWS Lambda, and MySQL.',
    githubUrl: 'https://github.com/kirubAI6006/genie-v2-provisioning',
    private: true,
    languages: [
      { name: 'TypeScript', percentage: 55 },
      { name: 'Java', percentage: 35 },
      { name: 'SQL', percentage: 10 },
    ],
  },
  {
    name: 'Banking Portfolio Management Platform',
    stars: 50,
    category: 'Enterprise Platforms',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    description:
      'Scalable banking portfolio management application delivering real-time analytics dashboards, exposure tracking, risk monitoring, and regulatory reporting built on micro-frontends, Java Spring Boot, Python, and AWS/Azure cloud services.',
    githubUrl: 'https://github.com/kirubAI6006/banking-portfolio-platform',
    private: true,
    languages: [
      { name: 'TypeScript', percentage: 45 },
      { name: 'Java', percentage: 35 },
      { name: 'Python', percentage: 20 },
    ],
  },
]
