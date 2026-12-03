export type NavItem = {
  id: string;
  label: string;
};

export interface HighlightCard {
  label: string;
  value: string;
  sublabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  year: string;
  shortDescription: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  imageAlt: string;
  /** Configure real URLs when hosted; leave empty string if not yet published */
  githubUrl: string;
  liveDemoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  responsibilities: string[];
  tools?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  statusOrYear: string;
  score?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  /** Configure certificate verification URL if available */
  credentialUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Sharan N',
  wordmark: 'SHARAN N',
  eyebrow: 'DATA ANALYTICS | BUSINESS INTELLIGENCE',
  heroGreeting: "Hi, I'm Sharan N.",
  heroTitle: 'Turning Data Into Meaningful Decisions.',
  heroDescription:
    "I'm an aspiring Data Analyst with a background in Statistics and a passion for Python, SQL, Business Intelligence, and Machine Learning. I enjoy transforming complex datasets into clear insights and actionable business solutions.",
  footerTagline:
    'Data Analyst, Python Developer & Data Scientist — transforming structured data into clear business intelligence.',
  resumePath: `${import.meta.env.BASE_URL}Sharan_N_Resume.pdf`,
  resumeFileName: 'Sharan_N_Resume.pdf',
  email: 'sharan.natarjan2004@gmail.com',
  phoneDisplay: '+91-824 816 0129',
  phoneHref: 'tel:+918248160129',
  location: 'Tiruchirappalli, Tamil Nadu, India',
  social: {
    linkedin: 'https://www.linkedin.com/in/sharan-n-b555892b7',
    github: 'https://github.com/sharan0204',
  },
  /** Optional form endpoint (e.g. Formspree). Leave empty to use validated mailto + copy fallback. */
  contactFormEndpoint: '',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm an aspiring Data Analyst currently pursuing my Master of Computer Applications (MCA), with a Bachelor's degree in Statistics. My academic background helps me approach data problems with analytical and statistical thinking.",
  'I have hands-on experience in data cleaning, exploratory data analysis, dashboard development, and machine learning through academic projects and internship experience.',
  'I am passionate about using data analytics and visualization to discover patterns, communicate insights, and support better business decisions.',
];

export const ABOUT_CARDS: HighlightCard[] = [
  {
    label: 'Postgraduate',
    value: 'MCA – Pursuing, Expected 2027',
  },
  {
    label: 'Undergraduate',
    value: 'B.Sc. Statistics – 81.8%',
  },
  {
    label: 'Internship',
    value: 'Data Analytics Intern – BIG LEARN',
  },
  {
    label: 'Base',
    value: 'Location – Tiruchirappalli, India',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core scripting and analytical programming.',
    items: ['Python'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Querying, data modeling, and interactive BI reporting.',
    items: [
      'SQL',
      'Microsoft Excel',
      'Power BI',
      'Tableau',
      'Power Query',
      'DAX',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    description: 'Statistical analysis, preparation, and predictive modeling.',
    items: [
      'Pandas',
      'NumPy',
      'Machine Learning',
      'Data Cleaning',
      'Exploratory Data Analysis',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, development environments, and databases.',
    items: ['Git', 'GitHub', 'Visual Studio', 'SQL Server'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'starbucks-sales-insights',
    title: 'Starbucks Sales & Customer Insights Dashboard',
    year: '2026',
    shortDescription:
      'Developed an interactive Starbucks Sales Analytics Dashboard using Power BI. Used Power Query and Excel for data cleaning, transformation, and exploratory data analysis to analyze sales trends, customer behavior, and product performance.',
    highlights: [
      'Cleaned, shaped, and transformed raw sales and store datasets in Power Query and Microsoft Excel.',
      'Built multi-page Power BI views covering Executive Overview, Product Performance, and Customer & Store Insights.',
      'Structured KPIs and interactive slicers to surface sales trends, product category contribution, and customer purchasing behavior.',
    ],
    technologies: ['Power BI', 'Power Query', 'Excel', 'Data Analytics'],
    imageAlt:
      'Starbucks Sales and Customer Insights multi-page Power BI dashboard preview',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    number: '02',
    id: 'marketing-campaign-performance',
    title: 'Marketing Campaign Performance Analysis',
    year: '2026',
    shortDescription:
      'Analyzed marketing campaign performance, customer engagement, and conversion trends using Power BI. Created interactive dashboards and KPIs to track campaign effectiveness and support business decisions.',
    highlights: [
      'Evaluated campaign performance metrics, customer engagement, and conversion trends across marketing initiatives.',
      'Designed clear KPI cards and comparative visuals in Power BI to measure campaign effectiveness.',
      'Organized insights for stakeholders to identify high-performing segments and guide data-backed decisions.',
    ],
    technologies: ['Power BI', 'Data Analytics'],
    imageAlt:
      'Marketing Campaign Performance Analysis dashboard layout illustration',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'big-learn',
    role: 'Data Analytics Intern',
    organization: 'BIG LEARN',
    location: 'Tiruchirappalli',
    period: 'May 2026 – June 2026',
    type: 'Internship',
    responsibilities: [
      'Data cleaning and transformation.',
      'Exploratory data analysis.',
      'Interactive dashboard development.',
      'Machine learning model building.',
      'Worked with Python, Excel, Power BI, and DAX.',
    ],
  },
  {
    id: 'deloitte-simulation',
    role: 'Data Analytics Job Simulation',
    organization: 'Deloitte',
    location: 'Virtual',
    period: 'March 2026',
    type: 'Virtual Simulation',
    responsibilities: [
      'Performed end-to-end data analytics activities.',
      'Applied data cleaning, analysis, and visualization.',
      'Practiced consulting methodologies.',
      'Derived actionable business insights.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Bishop Heber College, Tiruchirappalli',
    statusOrYear: 'Currently Pursuing | Expected 2027',
  },
  {
    id: 'bsc-statistics',
    degree: 'Bachelor of Science in Statistics',
    institution: 'National College, Tiruchirappalli',
    statusOrYear: '2025 | 81.8%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-dbms',
    title: 'Database Management System',
    issuer: 'NPTEL Online Certification',
    credentialUrl: '',
  },
  {
    id: 'infosys-python',
    title: 'Python Programming for Data Analytics',
    issuer: 'Infosys Springboard',
    credentialUrl: '',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'class-representative',
    title: 'Undergraduate Class Representative',
    description:
      'Served as Undergraduate Class Representative, fostering communication between students and faculty.',
  },
  {
    id: 'hackathon',
    title: 'Hackathon Participant',
    description:
      'Participated in a Hackathon, contributing to team problem-solving, ideation, and solution implementation.',
  },
];
