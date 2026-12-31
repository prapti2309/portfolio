export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ResumeProject {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  subtitle: string;
  browserDomain?: string;
  status?: 'Under Development' | 'Live Demo';
  liveUrl?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  visualType: 'nova-architecture' | 'phishlens-browser' | 'solace-screens' | 'advocate-browser';
  screenshots?: ProjectScreenshot[];
  accentHue: string;
}

export interface ResumeSkillCategory {
  id: string;
  code: string;
  label: string;
  items: string[];
  accent: string;
}

export interface ResumeCertification {
  id: string;
  code: string;
  issuer: string;
  title: string;
  platform: string;
  verifyUrl: string;
}

export const RESUME_ABOUT = {
  name: 'PRAPTI GANDHI',
  discipline: 'AI / ML Engineering',
  location: 'Mumbai, Maharashtra',
  status: 'Third-year B.Tech Computer Science and Engineering (AI & ML)',
  summary:
    'Third-year Computer Science and Engineering student (AI & ML specialization) with hands-on experience building full-stack web applications and data-driven projects. Skilled in React, Next.js, Node.js, Python, and SQL databases, with a strong interest in UI/UX, research, and problem-solving.',
  identityNote:
    'Exploring how machine learning, natural language processing, and thoughtful interface engineering turn complex ideas into clear, usable software.',
  pillars: [
    {
      code: '01',
      title: 'Technical Interests',
      body: 'Focused across Machine Learning, Natural Language Processing (NLP), Generative AI, Retrieval-Augmented Generation (RAG), full-stack web engineering, and clean UI/UX systems.',
    },
    {
      code: '02',
      title: 'Problem-Solving Approach',
      body: 'Starts from clear requirements, breaks complex workflows into modular components, and validates ideas by shipping working end-to-end prototypes and live demonstrations.',
    },
    {
      code: '03',
      title: 'Development & Research',
      body: 'Combines practical software architecture (React, Next.js, FastAPI, SQL) with active experimentation in transformer architectures, explainable ML classification, and data engineering.',
    },
  ],
};

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    id: 'nova',
    number: '01',
    title: 'NOVA',
    shortTitle: 'NOVA',
    category: 'Conversational AI / LLM Systems',
    subtitle: 'Conversational AI and Model Experimentation Platform',
    status: 'Under Development',
    description:
      'Building a hybrid small-scale language-model platform combining a custom Transformer implementation with compact pretrained open-weight models.',
    highlights: [
      'Custom Transformer implementation paired with compact pretrained open-weight models.',
      'Explores conversational AI and document-based knowledge retrieval (RAG).',
      'Designed for model experimentation, evaluation, and architecture behavior analysis.',
    ],
    technologies: ['Python', 'PyTorch', 'FastAPI', 'React', 'TypeScript', 'RAG'],
    visualType: 'nova-architecture',
    accentHue: '#a78bfa',
  },
  {
    id: 'phishlens',
    number: '02',
    title: 'PhishLens',
    shortTitle: 'PHISHLENS',
    category: 'AI / Machine Learning / Cybersecurity',
    subtitle: 'Explainable AI-Powered Threat Detection',
    browserDomain: 'phishlens-staging.pages.dev',
    status: 'Live Demo',
    liveUrl: 'https://phishlens-staging.pages.dev/',
    description:
      'An explainable AI-powered threat detection application designed to identify suspicious and spam messages using text processing and machine-learning classification.',
    highlights: [
      'Identifies suspicious and spam messages using NLP text processing.',
      'Applies TF-IDF feature extraction with Logistic Regression classification.',
      'Delivers explainable detection outputs through a Streamlit web interface backed by SQLite.',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'Pandas',
      'Streamlit',
      'SQLite',
    ],
    visualType: 'phishlens-browser',
    screenshots: [
      {
        src: '/images/projects/phishlens/phishlens-analysis.png',
        alt: 'PhishLens Analysis Centre interface showing suspicious message input',
        label: 'Analysis Centre',
        caption: 'Primary threat-analysis workspace for inspecting messages, .eml files, and QR payloads.',
        width: 1911,
        height: 1013,
      },
      {
        src: '/images/projects/phishlens/phishlens-login.png',
        alt: 'PhishLens authentication and demo mode sign-in screen',
        label: 'Authentication',
        caption: 'Sign-in screen featuring Demo Mode access and model version indicator.',
        width: 1872,
        height: 1008,
      },
      {
        src: '/images/projects/phishlens/phishlens-settings.png',
        alt: 'PhishLens settings dashboard for theme and preferences',
        label: 'Settings Dashboard',
        caption: 'Appearance controls, profile details, and default analysis preferences.',
        width: 1898,
        height: 973,
      },
    ],
    accentHue: '#8b5cf6',
  },
  {
    id: 'solace-plus',
    number: '03',
    title: 'Solace+',
    shortTitle: 'SOLACE+',
    category: 'Web Development / UI/UX',
    subtitle: 'Mood Tracker and Wellness Companion',
    browserDomain: 'solace-android-rho.vercel.app',
    status: 'Live Demo',
    liveUrl: 'https://solace-android-rho.vercel.app/',
    description:
      'An application designed for tracking emotions, exploring personalized themes, and discovering uplifting activities through a calm, accessible user experience.',
    highlights: [
      'Emotion and mood tracking designed around gentle, low-friction check-ins.',
      'Personalized visual themes and uplifting wellness activities.',
      'Focus on Web Development and calm, accessible UI/UX.',
    ],
    technologies: ['Web Development', 'UI/UX'],
    visualType: 'solace-screens',
    screenshots: [
      {
        src: '/images/projects/solace-plus/solace-home.png',
        alt: 'Solace+ Home Dashboard screen',
        label: 'Home Dashboard',
        caption: 'Daily reflection sanctuary with mood check-in prompt and gentle rhythm.',
        width: 430,
        height: 1550,
      },
      {
        src: '/images/projects/solace-plus/solace-mood-checkin.png',
        alt: 'Solace+ Mood Check-In screen',
        label: 'Mood Check-In',
        caption: 'Emotion selection, intensity slider, and private journal space.',
        width: 430,
        height: 1530,
      },
      {
        src: '/images/projects/solace-plus/solace-companion.png',
        alt: 'Solace+ AI Companion screen',
        label: 'AI Companion',
        caption: 'Supportive conversational reflection interface.',
        width: 445,
        height: 1550,
      },
    ],
    accentHue: '#e9d5ff',
  },
  {
    id: 'advocate-portfolio-template',
    number: '04',
    title: 'Advocate Portfolio Template',
    shortTitle: 'ADVOCATE',
    category: 'Web Development / UI/UX',
    subtitle: 'Responsive Portfolio Template for Legal Practitioners',
    browserDomain: 'temp-lawyer1.vercel.app',
    status: 'Live Demo',
    liveUrl: 'https://temp-lawyer1.vercel.app/',
    description:
      'A responsive portfolio website template for legal practitioners, presenting advocate profiles, practice areas, professional experience and contact pathways.',
    highlights: [
      'Structured sections for advocate profiles, practice areas, and professional experience.',
      'Clear, accessible contact pathways for prospective clients.',
      'Focus on Web Development and responsive UI/UX across screen sizes.',
    ],
    technologies: ['Web Development', 'Responsive UI/UX'],
    visualType: 'advocate-browser',
    screenshots: [
      {
        src: '/images/projects/advocate-portfolio/advocate-home.png',
        alt: 'Advocate Portfolio Template main landing page in ivory, navy and gold',
        label: 'Landing Page',
        caption: 'Editorial chambers hero with ivory, deep navy, and gold visual hierarchy.',
        width: 1917,
        height: 1018,
      },
      {
        src: '/images/projects/advocate-portfolio/advocate-experience.png',
        alt: 'Advocate Portfolio Template experience, appointments and credentials section',
        label: 'Experience & Credentials',
        caption: 'Standing, appointments, bar enrolment, and certifications layout.',
        width: 1907,
        height: 970,
      },
      {
        src: '/images/projects/advocate-portfolio/advocate-practice.png',
        alt: 'Advocate Portfolio Template practice areas six-card grid',
        label: 'Practice Areas',
        caption: 'Numbered practice-area directory spanning litigation, writs, arbitration, and advisory.',
        width: 1853,
        height: 919,
      },
    ],
    accentHue: '#c9a96e',
  },
];

export const RESUME_SKILLS: ResumeSkillCategory[] = [
  {
    id: 'programming',
    code: 'SYS.01',
    label: 'Programming',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript'],
    accent: '#a78bfa',
  },
  {
    id: 'ai-ml',
    code: 'SYS.02',
    label: 'AI / ML',
    items: [
      'PyTorch',
      'Scikit-learn',
      'NLP',
      'Generative AI',
      'RAG',
      'TF-IDF',
      'Logistic Regression',
      'Pandas',
      'NumPy',
    ],
    accent: '#c084fc',
  },
  {
    id: 'web',
    code: 'SYS.03',
    label: 'Web',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Streamlit'],
    accent: '#e879f9',
  },
  {
    id: 'databases',
    code: 'SYS.04',
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'SQLite'],
    accent: '#818cf8',
  },
  {
    id: 'tools',
    code: 'SYS.05',
    label: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Figma', 'Vercel'],
    accent: '#a5b4fc',
  },
];

export const RESUME_CORE_AREAS = [
  'Machine Learning',
  'NLP',
  'Generative AI',
  'Data Engineering',
  'Big Data Systems',
  'Cloud Computing',
  'UI/UX',
];

export const RESUME_SOFT_SKILLS = [
  'Problem-Solving',
  'Analytical Thinking',
  'Team Collaboration',
  'Adaptability',
  'Communication',
  'Self-Learning',
];

export const RESUME_EDUCATION = {
  degree: 'B.Tech Computer Science and Engineering (AI & ML)',
  institution: "SVKM's Shri Bhagubhai Mafatlal Polytechnic and College of Engineering",
  location: 'Mumbai, Maharashtra',
  year: 'Third Year',
  cgpa: '7.29/10',
  expectedGraduation: '2028',
};

export const RESUME_EXPERIENCE = {
  title: 'Personal Projects & Hackathons',
  mode: 'Self-Directed',
  location: 'Mumbai, Maharashtra',
  highlights: [
    'Built four projects across machine learning, NLP and full-stack development (NOVA, PhishLens, Solace+, Advocate Portfolio Template).',
    'Deployed live web project demonstrations and applied React, Next.js, Python, FastAPI, and SQL databases across them.',
    'Participated in 3+ college-level hackathons.',
    'MonArcade Hackathon, March 2026.',
  ],
};

export const RESUME_CERTIFICATIONS: ResumeCertification[] = [
  {
    id: 'microsoft-genai',
    code: 'CERT.01',
    issuer: 'Microsoft',
    title: 'Introduction to Generative AI for Data Analysis',
    platform: 'Coursera',
    verifyUrl: 'https://coursera.org/verify/CRWWK1VA2AXP',
  },
  {
    id: 'ibm-cloud',
    code: 'CERT.02',
    issuer: 'IBM',
    title: 'Introduction to Cloud Computing',
    platform: 'Coursera',
    verifyUrl: 'https://coursera.org/verify/RHAYNRBE567N',
  },
];

export const RESUME_LANGUAGES = [
  { language: 'English', level: 'Professional' },
  { language: 'Hindi', level: 'Fluent' },
  { language: 'Gujarati', level: 'Fluent' },
  { language: 'Marathi', level: 'Conversational' },
];
