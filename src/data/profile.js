export const personal = {
  name: 'Ayman Abdullatif',
  location: 'Chiba, Japan',
  email: 'it.eng.ayman@gmail.com',
  phone: '+81 70-2272-4707',
  linkedin:
    'https://www.linkedin.com/in/ayman-abdullatif-271ba7309?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  github: 'https://github.com/AYMANABULLATIF',
  certificate:
    'https://drive.google.com/file/d/1_a1C9IxYbk2Amu5E5Vz9eMps4CQeexGd/view',
  resumePath: '/resume-ayman-abdullatif.pdf',
};

export const copy = {
  en: {
    nav: ['About', 'Projects', 'Skills', 'Experience', 'Contact'],
    heroTitle: 'Field Service & Automation Engineer',
    heroTagline:
      'I support AGV commissioning and on-site troubleshooting in Japan, working directly with customer teams and international engineering teams. My background spans electrical installation, industrial maintenance, and IT support.',
    heroBullets: [
      'AGV commissioning',
      'Electrical troubleshooting',
      'Customer site support',
    ],
    viewProjects: 'View Projects',
    fieldWork: 'See Field Experience',
    viewGithub: 'View GitHub',
    contactMe: 'Contact Me',
    downloadResume: 'Download Resume',
    aboutTitle: 'About',
    aboutSubtitle: '自己紹介',
    about:
      'I am an Information Technology Engineering graduate based in Chiba. At Jaten, I support AGV commissioning and service at customer sites. Earlier roles gave me hands-on experience with electrical installation, industrial maintenance, production support, and Windows/Linux troubleshooting.',
    projectsTitle: 'Featured Projects',
    projectsSubtitle: '実務に近いITサポートプロジェクト',
    whyTitle: 'Why These Projects Matter',
    whySubtitle: 'ヘルプデスク実務への理解',
    skillsTitle: 'Skills',
    skillsSubtitle: 'ITサポートに必要な基礎力',
    experienceTitle: 'Experience',
    experienceSubtitle: '技術業務と現場経験',
    educationTitle: 'Education',
    educationSubtitle: '学歴',
    certificationsTitle: 'Certifications',
    certificationsSubtitle: '安全教育・資格',
    contactTitle: 'Contact',
    contactSubtitle: '連絡先',
    liveDemo: 'Live Demo',
    sourceCode: 'GitHub',
    technologies: 'Technologies',
    openTo: 'Open to',
    footer:
      'Field service, industrial automation, and technical support in Japan.',
  },
  ja: {
    nav: ['概要', 'プロジェクト', 'スキル', '職務経験', '連絡先'],
    heroTitle: 'フィールドサービス・自動化エンジニア',
    heroTagline:
      '日本の顧客現場でAGVの立ち上げ支援と不具合対応を担当し、顧客担当者や海外の技術チームと連携しています。電気工事、設備保全、ITサポートの経験があります。',
    heroBullets: [
      'AGV立ち上げ支援',
      '電気系統の不具合調査',
      '顧客現場での技術支援',
    ],
    viewProjects: 'プロジェクトを見る',
    fieldWork: '現場経験を見る',
    viewGithub: 'GitHubを見る',
    contactMe: '連絡する',
    downloadResume: '履歴書PDF',
    aboutTitle: 'About',
    aboutSubtitle: '自己紹介',
    about:
      '千葉県在住で、大学ではIT工学を学びました。現在はJatenで顧客現場のAGV立ち上げと保守対応を支援しています。これまでに電気工事、設備保全、生産支援、Windows/Linuxの不具合対応を経験しました。',
    projectsTitle: 'Featured Projects',
    projectsSubtitle: '実務に近いITサポートプロジェクト',
    whyTitle: 'Why These Projects Matter',
    whySubtitle: 'ヘルプデスク実務への理解',
    skillsTitle: 'Skills',
    skillsSubtitle: 'ITサポートに必要な基礎力',
    experienceTitle: 'Experience',
    experienceSubtitle: '技術業務と現場経験',
    educationTitle: 'Education',
    educationSubtitle: '学歴',
    certificationsTitle: 'Certifications',
    certificationsSubtitle: '安全教育・資格',
    contactTitle: 'Contact',
    contactSubtitle: '連絡先',
    liveDemo: 'デモ',
    sourceCode: 'GitHub',
    technologies: '使用技術',
    openTo: '希望職種',
    footer:
      '日本でのフィールドサービス、産業自動化、技術支援。',
  },
};

export const quickFit = [
  {
    label: 'Target roles',
    value: 'Field Service Engineering, Industrial Automation, Technical Support',
  },
  {
    label: 'Support strengths',
    value: 'Commissioning support, fault diagnosis, recovery checks, customer updates',
  },
  {
    label: 'Technical base',
    value: 'Windows/Linux, networking basics, monitoring, SQL, Python, Git',
  },
  {
    label: 'Workplace readiness',
    value: 'Japan-based experience, safety mindset, reporting, procedure follow-through',
  },
];

export const recruiterHighlights = [
  'Received a 25% salary increase after two months of on-site work at Jaten.',
  'Received a salary increase within the first three months in each of my three most recent roles.',
];

export const fieldExperience = [{
  company: 'Jaten',
  role: 'AGV Field Service & Commissioning',
  location: 'Japan | Unilever Japan customer site',
  period: 'Current role',
  bullets: [
    'Supported automated guided vehicle (AGV) commissioning across Jaten’s China-based engineering team, where English use was limited, and a primarily Japanese customer team, with project engineering support from Thailand and China.',
    'Communicated directly with Unilever Japan staff using Japanese only for on-site conversations. My Japanese is conversational, and I use it for practical customer communication.',
    'Handled on-site fault investigation and recovery checks while keeping customer staff and engineers informed about equipment status and next steps.',
  ],
}];

export const projects = [
  {
    title: 'AI Helpdesk Support Assistant',
    subtitle: 'Ticket Triage & Knowledge Base Search',
    recruiterValue: 'Shows Tier-1 intake thinking: classify the issue, search documentation, and suggest first steps clearly.',
    liveDemo: 'https://ai-itdesk-assistant.streamlit.app',
    github: 'https://github.com/AYMANABULLATIF/-AI-helpdesk-assistant',
    description:
      'A bilingual English/Japanese Streamlit app that simulates Tier-1 helpdesk ticket intake and knowledge base support for common user issues.',
    bullets: [
      'AI-assisted ticket classification by category, priority, sentiment, resolver team, and first troubleshooting steps',
      'Local IT knowledge base search for VPN, printer, email, account lockout, slow Windows PC, and network troubleshooting',
      'English/Japanese UI and response support',
      'Safe local fallback logic when no API key is configured',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'Gemini API',
      'Markdown knowledge base',
      'python-dotenv',
      'Git/GitHub',
    ],
  },
  {
    title: 'IT Operations Center',
    subtitle: 'User, Asset, Incident & Audit Management Simulator',
    recruiterValue: 'Shows understanding of internal IT operations: users, devices, incidents, technician notes, and audit records.',
    liveDemo: 'https://it-operations-center-example.streamlit.app',
    github: 'https://github.com/AYMANABULLATIF/it-operations-center',
    description:
      'A bilingual internal IT operations portal that simulates helpdesk and desktop support workflows for a small company IT team.',
    bullets: [
      'User account support workflows: lookup, unlock simulation, password reset simulation, MFA reset, enable/disable account, and group membership changes',
      'Asset management: device assignment, return to storage, repair status, warranty tracking, and device history',
      'Incident tracking: ticket creation, priority/status updates, technician notes, and linking users/assets',
      'Audit logging for technician actions',
      'Optional Gemini checklist generation with local fallback',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'SQLite',
      'Pandas',
      'Gemini API',
      'python-dotenv',
      'Git/GitHub',
    ],
  },
];

export const projectValue = [
  'Receiving and clarifying user issues',
  'Classifying priority and resolver team',
  'Searching support documentation',
  'Supporting account and device workflows',
  'Recording incidents and technician notes',
  'Maintaining audit logs',
  'Communicating clearly with users',
];

export const skillGroups = [
  {
    title: 'Field Service & Automation',
    subtitle: '現場対応・自動化',
    items: ['AGV commissioning support', 'Electrical fault isolation', 'Sensor and cable checks', 'Return-to-service verification', 'Customer updates'],
  },
  {
    title: 'Helpdesk & IT Support',
    subtitle: 'ヘルプデスク',
    items: [
      'Ticket triage',
      'Troubleshooting',
      'Escalation awareness',
      'User support',
      'First-response communication',
      'Documentation',
      'Knowledge base search',
    ],
  },
  {
    title: 'Operating Systems',
    subtitle: 'OS',
    items: [
      'Windows',
      'Linux',
      'Desktop setup',
      'Basic system administration',
    ],
  },
  {
    title: 'Networking',
    subtitle: 'ネットワーク',
    items: [
      'TCP/IP',
      'DHCP',
      'VPN concepts',
      'Firewall basics',
      'Routing/switching fundamentals',
      'Wireshark basics',
    ],
  },
  {
    title: 'Systems & Monitoring',
    subtitle: '監視',
    items: [
      'Zabbix',
      'Nagios',
      'System performance monitoring',
      'Technical investigation',
    ],
  },
  {
    title: 'Databases',
    subtitle: 'データベース',
    items: [
      'MySQL',
      'PostgreSQL',
      'SQLite',
      'Basic database maintenance',
      'Data handling',
    ],
  },
  {
    title: 'Programming & Tools',
    subtitle: 'ツール',
    items: [
      'Python',
      'PowerShell basics',
      'Bash basics',
      'JavaScript',
      'SQL',
      'Git',
      'GitHub',
      'Streamlit',
    ],
  },
  {
    title: 'Cloud & Platforms',
    subtitle: 'クラウド',
    items: ['AWS basics', 'Google Cloud basics', 'Docker basics'],
  },
  {
    title: 'Languages',
    subtitle: '言語',
    items: ['Arabic native', 'English fluent', 'Japanese daily conversation'],
  },
];

export const experience = [
  {
    company: 'Kotobuki Co., Ltd.',
    role: 'Electrical Technician',
    location: 'Japan',
    period: 'From May 2026',
    relevance: 'Transferable to IT support: technical troubleshooting, safety, accuracy, reporting, Japanese workplace communication',
    bullets: [
      'Technical installation and maintenance work in industrial/construction environments',
      'Electrical wiring, cable routing, equipment setup, and on-site troubleshooting',
      'Daily communication with Japanese coworkers and supervisors',
      'Built habits in safety, accuracy, documentation, and step-by-step problem solving that transfer well to IT support work',
    ],
  },
  {
    company: 'Tamaki Co., Ltd.',
    role: 'Insulation Technician',
    location: 'Ichihara, Japan',
    period: 'Feb 2025 - May 2026',
    relevance: 'Transferable to IT operations: procedure-following, quality standards, team coordination, workplace discipline',
    bullets: [
      'Supported industrial maintenance and installation work around equipment, pipes, tanks, and boilers',
      'Followed strict procedures, quality standards, and safety rules',
      'Participated in daily workplace coordination and reporting in Japanese environments',
      'Developed reliability, operational discipline, and technical teamwork useful for support and operations environments',
    ],
  },
  {
    company: 'Krispy Kreme Japan',
    role: 'Production Support Staff',
    location: 'Japan',
    period: 'Mar 2024 - Jan 2025',
    relevance: 'Transferable to helpdesk: operational checks, troubleshooting mindset, process accuracy, multicultural communication',
    bullets: [
      'Supported production operations, equipment condition checks, process flow, and quality standards',
      'Assisted with basic operational troubleshooting',
      'Helped maintain inventory-related accuracy and followed internal procedures',
      'Worked in a multicultural and Japanese workplace environment with attention to communication and procedure',
    ],
  },
  {
    company: 'Bohlac Construction',
    role: 'IT Support Specialist',
    location: 'Syria',
    period: 'Apr 2022 - Apr 2024',
    relevance: 'Direct IT support experience: user support, Windows/Linux troubleshooting, monitoring, database and network basics',
    bullets: [
      'Provided on-site technical support for Windows and Linux environments',
      'Supported users with workstation, software, access, and connectivity issues',
      'Monitored system performance and supported stable operation of internal systems',
      'Assisted with MySQL maintenance, backup-related tasks, and basic performance checks',
      'Supported network/security tasks including firewall, VPN, and VLAN-related environments',
      'Documented technical problems and followed up on support issues',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Science in Information Technology Engineering',
  focus: 'Software Engineering',
  school: 'WADI International University, Syria',
  year: '2024',
};

export const certifications = [
  'Certified Electrical Handling Worker Safety Training - Japan',
  'Oxygen Deficiency & Hydrogen Sulfide Hazard Worker Safety Training - Japan',
  'Full-Harness Fall Protection Safety Training - Japan',
  'Asbestos Special Education - Japan',
];
