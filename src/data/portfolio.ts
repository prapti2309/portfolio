export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  highlights: string[];
  technologies: string[];
  repoUrl: string;
  coverImage?: string;
  coverAlt?: string;
  isTypographicCover?: boolean;
  gallery: {
    src: string;
    alt: string;
    caption: string;
    isMockup?: boolean;
  }[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface JourneyItem {
  type: 'Education' | 'Certification' | 'Hackathon';
  title: string;
  subtitle: string;
  period: string;
  detail?: string;
}

export const PROFILE = {
  name: 'Prapti Gandhi',
  wordmark: 'PRAPTI GANDHI',
  firstName: 'PRAPTI',
  lastName: 'GANDHI',
  editionLabel: 'PORTFOLIO / 2026',
  identityLine: 'Developer · Designer · Technology Enthusiast',
  eyebrow: 'COMPUTER SCIENCE · AI/ML · SOFTWARE DEVELOPMENT',
  headline: 'Building digital experiences that feel different.',
  headlineLines: [
    { text: 'Building digital', variant: 'solid' as const },
    { text: 'experiences that', variant: 'solid' as const },
    { text: 'feel different.', variant: 'outline' as const },
  ],
  subheadline:
    'I turn ideas into thoughtful digital experiences through engineering, design and experimentation.',
  about:
    "I'm Prapti Gandhi, currently in my third year of B.Tech in Computer Science and Engineering (AI & ML). I learn best by building systems end-to-end—figuring out how the pieces fit together rather than just studying them in isolation. Building PartyHub pushed me into real-time synchronisation, WebRTC signalling, and backend architecture, while Solace+ introduced me to privacy-conscious local storage, Kotlin and Jetpack Compose, and adaptive reflection with Google Gemini. Right now, I'm focused on deepening my work across machine learning, full-stack development, cloud computing, and data engineering.",
  location: 'Mumbai, India',
  shortLocation: 'MUMBAI · IN',
  academicStatus: 'Third Year · Expected 2028',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  cgpa: '7.29',
  institution: 'SVKM’s Shri Bhagubhai Mafatlal Polytechnic and College of Engineering',
  portraitUrl: '/images/profile/prapti-portrait.jpg',
  avatarUrl: '/images/profile/prapti-portrait-about.jpg',
  contact: {
    email: 'praptigandhi12@gmail.com',
    github: 'https://github.com/prapti2309',
    linkedin: 'https://www.linkedin.com/in/prapti-gandhi',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solace-plus',
    number: '01',
    title: 'Solace+',
    category: 'AI-Assisted Wellbeing · Mobile & Web',
    shortDescription:
      'A gentle emotional reflection companion designed around mood check-ins, personal journaling, adaptive supportive dialogue, and calming activities.',
    highlights: [
      'Mood check-ins across a defined set of emotional states.',
      'Personal journal and reflection prompts with user-controlled local memory.',
      'Gemini-powered conversational companion when configured, plus offline adaptive reflection.',
      'Guided breathing, grounding, and self-compassion regulation activities.',
      'Built with both a native Android (Kotlin/Jetpack Compose) app and a React/Vite web client.',
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'React',
      'Vite',
      'TypeScript',
      'Room / SQLite',
      'Google Gemini API',
    ],
    repoUrl: 'https://github.com/prapti2309/solace-plus',
    coverImage: '/images/projects/solace-plus/solace-home.png',
    coverAlt: 'Solace+ Home Sanctuary interface screenshot',
    gallery: [
      {
        src: '/images/projects/solace-plus/solace-home.png',
        alt: 'Solace+ Home Sanctuary screen',
        caption: 'Home Sanctuary',
      },
      {
        src: '/images/projects/solace-plus/solace-mood-checkin.png',
        alt: 'Solace+ Mood Check-in screen',
        caption: 'Mood Check-in',
      },
      {
        src: '/images/projects/solace-plus/solace-companion.png',
        alt: 'Solace+ AI Companion dialogue screen',
        caption: 'AI Companion',
      },
      {
        src: '/images/projects/solace-plus/solace-regulation.png',
        alt: 'Solace+ Regulation and breathing activities screen',
        caption: 'Regulation Activities',
      },
      {
        src: '/images/projects/solace-plus/solace-onboarding.png',
        alt: 'Solace+ Onboarding screen',
        caption: 'Onboarding Flow',
      },
      {
        src: '/images/projects/solace-plus/solace-screen-1.png',
        alt: 'Solace+ application interface view 1',
        caption: 'Journal & Reflection',
      },
      {
        src: '/images/projects/solace-plus/solace-overview.png',
        alt: 'Solace+ application overview mockup',
        caption: 'System Overview (Mockup)',
        isMockup: true,
      },
    ],
  },
  {
    id: 'partyhub',
    number: '02',
    title: 'PartyHub',
    category: 'Full-Stack Web · Real-Time Systems',
    shortDescription:
      'A watch-party and social streaming platform designed to bring people together around synchronised video, live conversation, and shared viewing sessions.',
    highlights: [
      'Real-time room and playback synchronisation using Socket.IO.',
      'Room creation, joining, leaving, and moderation flows.',
      'Live chat, message interactions, and WebRTC voice participation signalling.',
      'Backend architecture documented around Node.js, Express, PostgreSQL/Prisma, and Redis.',
      'Frontend built with Next.js, React, TypeScript, and Tailwind CSS.',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'Socket.IO',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Docker',
    ],
    repoUrl: 'https://github.com/prapti2309/partyhub',
    coverImage: '/images/projects/partyhub/partyhub-home.png',
    coverAlt: 'PartyHub watch-party landing interface',
    gallery: [
      {
        src: '/images/projects/partyhub/partyhub-home.png',
        alt: 'PartyHub landing and watch-party experience',
        caption: 'Watch-Party Home',
      },
      {
        src: '/images/projects/partyhub/partyhub-features.png',
        alt: 'PartyHub real-time features overview',
        caption: 'Real-Time Features',
      },
      {
        src: '/images/projects/partyhub/partyhub-overview.png',
        alt: 'PartyHub platform overview',
        caption: 'Platform Overview',
      },
      {
        src: '/images/projects/partyhub/partyhub-room-create.png',
        alt: 'PartyHub room creation interface',
        caption: 'Create Watch Room',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    label: 'Frameworks & Runtimes',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js'],
  },
  {
    label: 'AI / ML',
    items: ['Scikit-learn', 'TensorFlow', 'PyTorch'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    label: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Docker', 'Vercel'],
  },
];

export const EXPOSURE_AREAS = [
  'Machine Learning',
  'Web Development',
  'Cloud Computing',
  'Data Engineering',
  'Big Data Systems',
  'UI/UX Design Basics',
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    type: 'Education',
    title: 'B.Tech in Computer Science & Engineering (AI & ML)',
    subtitle: 'SVKM’s Shri Bhagubhai Mafatlal Polytechnic and College of Engineering',
    period: 'Third Year · Expected 2028',
    detail: 'CGPA: 7.29',
  },
  {
    type: 'Certification',
    title: 'IBM Introduction to Cloud Computing',
    subtitle: 'Coursera',
    period: '2026',
  },
  {
    type: 'Hackathon',
    title: 'MonArcade',
    subtitle: 'Hackathon Participant',
    period: '2026',
  },
  {
    type: 'Hackathon',
    title: '3+ College-Level Hackathons',
    subtitle: 'Project Showcase & Innovation Track',
    period: 'Ongoing',
  },
];
