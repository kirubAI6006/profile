// Skill pools, self-assessed proficiency, and verified credentials.
export const skillCategories = [
  {
    title: 'GenAI & Agentic AI',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    items: [
      {
        name: 'Claude & Claude Code',
        href: 'https://www.anthropic.com/',
        img: 'https://cdn.simpleicons.org/anthropic/D97757',
      },
      {
        name: 'MCP (Model Context Protocol)',
        href: 'https://modelcontextprotocol.io/',
        img: 'https://cdn.simpleicons.org/modelcontextprotocol/0284c7',
      },
      {
        name: 'LangGraph & AI Agents',
        href: 'https://www.langchain.com/langgraph',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Ccircle cx=%226%22 cy=%226%22 r=%222.5%22/%3E%3Ccircle cx=%2218%22 cy=%226%22 r=%222.5%22/%3E%3Ccircle cx=%2212%22 cy=%2218%22 r=%222.5%22/%3E%3Cpath d=%22M8.2%207.2l3%208.5M15.8%207.2l-3%208.5M8.5%206h7%22/%3E%3C/svg%3E',
      },
      {
        name: 'RAG & Vector Search',
        href: 'https://www.anthropic.com/engineering',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203l9%204.5-9%204.5-9-4.5L12%203z%22/%3E%3Cpath d=%22M3%2012l9%204.5%209-4.5%22/%3E%3Cpath d=%22M3%2016.5L12%2021l9-4.5%22/%3E%3C/svg%3E',
      },
      {
        name: 'Gemini & GitHub Copilot',
        href: 'https://ai.google.dev/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
      },
      {
        name: 'AI Governance & Policy',
        href: 'https://www.nist.gov/itl/ai-risk-management-framework',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%202l8%204v6c0%205-3.4%208.9-8%2010-4.6-1.1-8-5-8-10V6l8-4z%22/%3E%3Cpath d=%22M9%2012l2%202%204-4%22/%3E%3C/svg%3E',
      },
    ],
  },
  {
    title: 'Languages',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    items: [
      {
        name: 'Python',
        href: 'https://www.python.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      },
      {
        name: 'TypeScript',
        href: 'https://www.typescriptlang.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      },
      {
        name: 'JavaScript',
        href: 'https://www.javascript.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'Java',
        href: 'https://www.java.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      },
    ],
  },
  {
    title: 'Frontend & Micro-Frontends',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    items: [
      {
        name: 'React & Redux',
        href: 'https://react.dev/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      },
      {
        name: 'Angular & RxJS',
        href: 'https://angular.dev/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
      },
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
      },
      {
        name: 'Vue.js',
        href: 'https://vuejs.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
      },
    ],
  },
  {
    title: 'Backend & Architecture',
    icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z',
    items: [
      {
        name: 'Java Spring Boot',
        href: 'https://spring.io/projects/spring-boot',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
      },
      {
        name: 'FastAPI',
        href: 'https://fastapi.tiangolo.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
      },
      {
        name: 'Node.js & NestJS',
        href: 'https://nodejs.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      },
      {
        name: 'GraphQL & REST APIs',
        href: 'https://graphql.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg',
      },
    ],
  },
  {
    title: 'Cloud Platforms',
    icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
    items: [
      {
        name: 'AWS (Lambda, EKS, S3, IAM)',
        href: 'https://aws.amazon.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      },
      {
        name: 'Microsoft Azure',
        href: 'https://azure.microsoft.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
      },
      {
        name: 'Google Cloud (GCP)',
        href: 'https://cloud.google.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
      },
    ],
  },
  {
    title: 'Cybersecurity & Analytics',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    items: [
      {
        name: 'Vulnerability Management',
        href: 'https://www.qualys.com/',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203l7%203v5.5c0%204.2-2.9%207.6-7%208.5-4.1-.9-7-4.3-7-8.5V6z%22/%3E%3Cpath d=%22M9.6%2011.5h4.8v4H9.6z%22/%3E%3Cpath d=%22M10.6%2011.5v-1.4a1.4%201.4%200%20012.8%200v1.4%22/%3E%3C/svg%3E',
      },
      {
        name: 'IAM & Access Governance',
        href: 'https://aws.amazon.com/iam/',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Ccircle cx=%2216%22 cy=%228%22 r=%223.4%22/%3E%3Cpath d=%22M13.6%2010.4L4%2020v0h3.4v-2.6H10v-2.6h2.2%22/%3E%3C/svg%3E',
      },
      {
        name: 'ServiceNow & Archer',
        href: 'https://www.servicenow.com/',
        img: 'https://www.vectorlogo.zone/logos/servicenow/servicenow-icon.svg',
      },
      {
        name: 'SLA & Risk Dashboards',
        href: 'https://www.nist.gov/cyberframework',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M9%203h6v3H9z%22/%3E%3Cpath d=%22M15%204.5h2.5A1.5%201.5%200%200119%206v13.5A1.5%201.5%200%200117.5%2021h-11A1.5%201.5%200%20015%2019.5V6a1.5%201.5%200%20011.5-1.5H9%22/%3E%3Cpath d=%22M8.5%2013.5l2.2%202.2%204.3-4.3%22/%3E%3C/svg%3E',
      },
    ],
  },
  {
    title: 'DevOps & Containers',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    items: [
      {
        name: 'Docker',
        href: 'https://www.docker.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'Kubernetes',
        href: 'https://kubernetes.io/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg',
      },
      {
        name: 'GitHub Actions',
        href: 'https://github.com/features/actions',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      },
      {
        name: 'GitLab CI/CD',
        href: 'https://about.gitlab.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg',
      },
    ],
  },
  {
    title: 'Databases & Data',
    icon: 'M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3M4 7c0-1.66 3.58-3 8-3s8 1.34 8 3',
    items: [
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'MySQL',
        href: 'https://www.mysql.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      },
      {
        name: 'MongoDB',
        href: 'https://www.mongodb.com/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      },
      {
        name: 'Oracle & VectorDB',
        href: 'https://www.oracle.com/database/',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg',
      },
    ],
  },
  {
    title: 'Leadership & Delivery',
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
    items: [
      {
        name: 'SAFe 6 & PI Planning',
        href: 'https://scaledagileframework.com/',
        img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M4%206h10%22/%3E%3Cpath d=%22M4%2012h10%22/%3E%3Cpath d=%22M4%2018h7%22/%3E%3Cpath d=%22M16.5%2016.5l1.8%201.8%203.2-3.6%22/%3E%3C/svg%3E',
      },
      {
        name: 'Jira & Confluence',
        href: 'https://www.atlassian.com/software/jira',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
      },
    ],
  },
]

export const proficiency = [
  { name: 'Enterprise Architecture & Full-Stack Engineering', level: 96 },
  { name: 'Engineering Management & Global Delivery', level: 95 },
  { name: 'GenAI, LLMs, RAG, Agentic AI & MCP', level: 92 },
  { name: 'Cybersecurity Analytics (VM / IAM) & Governance', level: 90 },
  { name: 'Multi-Cloud & DevOps (AWS / Azure / GCP)', level: 90 },
]

export const certifications = [
  {
    title: 'Certified SAFe® 6 Advanced Scrum Master (SASM)',
    alt: 'Scaled Agile',
    href: 'https://scaledagile.com/',
    img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%202l8%204v6c0%205-3.4%208.9-8%2010-4.6-1.1-8-5-8-10V6l8-4z%22/%3E%3Cpath d=%22M9%2012l2%202%204-4%22/%3E%3C/svg%3E',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    alt: 'AWS',
    href: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  },
  {
    title: 'Google Cloud Digital Leader',
    alt: 'Google Cloud',
    href: 'https://cloud.google.com/learn/certification/cloud-digital-leader',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
  },
  {
    title: 'Google AI Essentials',
    alt: 'Google AI',
    href: 'https://grow.google/ai-essentials/',
    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
  },
  {
    title: 'M.Sc. Artificial Intelligence & Machine Learning — Christ University (2025–2027)',
    alt: 'Christ University',
    href: 'https://christuniversity.in/',
    img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203L2%208l10%205%2010-5-10-5z%22/%3E%3Cpath d=%22M6%2010.5v5.5c0%201.7%202.7%203%206%203s6-1.3%206-3v-5.5%22/%3E%3C/svg%3E',
  },
  {
    title: 'LL.M. Corporate & Commercial Law — Christ University (2026)',
    alt: 'Christ University',
    href: 'https://christuniversity.in/',
    img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203v18M5%207h14M7%207l-3%206h6l-3-6zM17%207l-3%206h6l-3-6zM8%2021h8%22/%3E%3C/svg%3E',
  },
  {
    title: 'LL.B. & AIBE Qualified — Enrolled with Tamil Nadu Bar Council',
    alt: 'Bar Council',
    href: 'https://www.linkedin.com/in/kirubakaran-srinivasan/',
    img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203v18M5%207h14M7%207l-3%206h6l-3-6zM17%207l-3%206h6l-3-6zM8%2021h8%22/%3E%3C/svg%3E',
  },
  {
    title: 'B.E. Computer Science & Engineering (86%) · MBA (HR & Marketing)',
    alt: 'Annamalai University',
    href: 'https://www.linkedin.com/in/kirubakaran-srinivasan/',
    img: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a0b12%22 stroke-width=%221.7%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12%203L2%208l10%205%2010-5-10-5z%22/%3E%3Cpath d=%22M6%2010.5v5.5c0%201.7%202.7%203%206%203s6-1.3%206-3v-5.5%22/%3E%3C/svg%3E',
  },
]
