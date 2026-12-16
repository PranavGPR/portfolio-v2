export interface ExperienceItem {
  designation: string;
  company: string;
  period: string;
  location?: string;
  description?: string;
  highlights?: string[];
  link: string;
  skills?: string[];
}

export interface EducationItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  type: string;
  stack: string[];
  link?: string;
  repo?: string;
  image?: string;
  description: string;
}

export interface ExpertiseGroup {
  category: string;
  primary: string[];
  supporting: string[];
}

export const profile = {
  name: 'Pranav G',
  role: 'Member Technical Staff @ Zoho',
  headline: 'Distributed Systems · Event-Driven Architecture · AI Integrations',
  subheadline:
    'Over four years of experience building scalable backend systems, Apache Kafka workflows, high-scale integrations, and AI-powered enterprise SaaS features.',
  location: 'Chennai, India',
  email: 'pranav.gnanasekar23@gmail.com',
  github: 'https://github.com/PranavGPR',
  linkedin: 'https://www.linkedin.com/in/pranavgpr/',
  twitter: 'https://x.com/PranavG95593451',
  instagram: 'https://www.instagram.com/i_m_mystrix/',
  resume: 'https://drive.google.com/file/d/1t5eq798tXWKJacddPnFXsRkPLq4OePOo/view',
  website: 'https://realgpr.vercel.app/',
};

export const about = {
  title: 'Designing resilient systems from the inside out.',
  paragraphs: [
    'Over the past four years at Zoho, I have focused on the backend systems behind Zoho CRM—designing, optimizing, and operating core email and integration capabilities in production.',
    'What drives me most is untangling complex engineering bottlenecks—turning high-throughput data flows and reliability challenges into clean, maintainable architecture built to last.',
  ],
};

export const expertiseGroups: ExpertiseGroup[] = [
  {
    category: 'Backend & Systems',
    primary: ['Java', 'Apache Kafka', 'Node.js', 'Spring Boot'],
    supporting: ['Express', 'Apache Struts', 'Docker', 'Jest'],
  },
  {
    category: 'Frontend',
    primary: ['TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'],
    supporting: ['JavaScript', 'Redux', 'Sass', 'Styled Components', 'Figma'],
  },
  {
    category: 'Data & Querying',
    primary: ['PostgreSQL', 'MySQL', 'MongoDB', 'GraphQL'],
    supporting: ['Apollo GraphQL', 'Firebase', 'Sequelize'],
  },
];

export const experience: ExperienceItem[] = [
  {
    designation: 'Member Technical Staff',
    company: 'Zoho Corporation',
    period: 'May 2022 — Present',
    location: 'Chennai, India',
    highlights: [
      'Own backend and full-stack capabilities powering Zoho CRM email workflows at production scale.',
      'Built and tuned consumer processing across custom queuing systems and Apache Kafka pipelines for heavy-load traffic.',
      'Architected reusable integration frameworks and core modules supporting cross-product integrations and AI-powered CRM features.',
    ],
    link: 'https://www.zoho.com',
    skills: ['Java', 'TypeScript', 'PostgreSQL', 'MySQL', 'Apache Kafka'],
  },
  {
    designation: 'Project Trainee (Intern)',
    company: 'Zoho Corporation',
    period: 'Mar 2022 — May 2022',
    location: 'Chennai, India',
    description:
      'Worked on Zoho CRM backend modules and distributed databases (Apache HBase and Apache Cassandra), gaining hands-on experience with enterprise-scale data storage and query workflows.',
    link: 'https://www.zoho.com',
    skills: ['Java', 'Apache HBase', 'Apache Cassandra', 'Zoho CRM', 'SQL'],
  },
  {
    designation: 'Full Stack Engineer (Intern)',
    company: 'TealVue Software Solutions',
    period: 'Jan 2022 — Feb 2022',
    location: 'Remote',
    description:
      'Solved complex problems on trend-based representation of rapidly changing data. Co-led the frontend development team and built graphical data visualizations.',
    link: 'https://www.linkedin.com/company/75623224/',
    skills: ['React.js', 'Next.js', 'Redux.js', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    designation: 'Frontend Web Developer (Intern)',
    company: 'App Town Technologies',
    period: 'Jan 2021 — Feb 2021',
    location: 'Remote',
    description:
      'Built the admin panel and client-facing webpages for an event management web application. Designed UI in Figma and guided both development and product decisions.',
    link: 'https://apptown.in/',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Figma'],
  },
];

export const education: EducationItem[] = [
  {
    title: 'University College of Engineering, Trichy',
    description: 'B.E. Computer Science (2018 – 2022)',
  },
  {
    title: 'Thiagarajar Model Higher Secondary School',
    description: 'Higher Secondary Schooling (2018) — Madurai',
  },
  {
    title: 'Tagore Vidyalayam Matriculation Higher Secondary School',
    description: 'Primary & Secondary Schooling (2016) — Madurai',
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    type: 'Featured Project',
    title: 'Bonafide Generator',
    image: '/projects/bonafide-generator.jpg',
    stack: ['React.js', 'Styled Components', '@react-pdf/renderer'],
    link: 'https://bonafide-generator.netlify.app/',
    repo: 'https://github.com/sank2000/bonafide-generator',
    description:
      'Co-built the frontend workflow for college bonafide certificate requests, replacing manual paperwork with guided form validation, instant document formatting, and one-click PDF generation.',
  },
  {
    type: 'Backend API',
    title: 'Savory API — Food Ordering API',
    image: '/projects/Savory-api.jpg',
    stack: ['Node.js', 'Express', 'MySQL', 'Swagger'],
    repo: 'https://github.com/PranavGPR/savory-api',
    description:
      'Backend service powering a food ordering platform, handling restaurant menus, order lifecycles, and customer accounts. Includes interactive API route documentation for easy frontend and mobile integration.',
  },
  {
    type: 'Featured Project',
    title: 'Infinite Loop Club Website',
    image: '/projects/infinite-loop-club.jpg',
    stack: ['React.js', 'Styled Components'],
    link: 'https://infinite-loop-club.netlify.app/',
    repo: 'https://github.com/Infinite-Loop-Club/club-site',
    description:
      'The official web portal for the student developer community at Anna University, Trichy. Built to highlight upcoming workshops, coding events, member spotlights, and club initiatives in one central hub.',
  },
  {
    type: 'Full-Stack App',
    title: 'FullyCart',
    image: '/projects/fullycart.jpg',
    stack: ['React.js', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    repo: 'https://github.com/PranavGPR/FullyCart',
    description:
      'A full-featured online clothing store offering category browsing, product detail views, a persistent shopping cart, and end-to-end order management.',
  },
  {
    type: 'Collaborated Project',
    title: '7Days - 50Projects',
    image: '/projects/7days50projects.jpg',
    stack: ['Next.js', 'React.js', 'Styled Components', 'TypeScript'],
    link: 'https://7days50projects.vercel.app/',
    repo: 'https://github.com/benxene/7days-50projects',
    description:
      'Co-built interactive UI mini-projects in a 7-day collaborative sprint inspired by the 50days50projects challenge, shipping micro-animations and utility widgets in Next.js and TypeScript.',
  },
];

export const otherProjects: ProjectItem[] = [
  {
    title: 'Bonafide Generator API',
    type: 'Backend API',
    stack: ['Node.js', 'Express', 'Mongoose', 'MongoDB'],
    repo: 'https://github.com/PranavGPR/bonafide-gen-api',
    link: 'https://bonafide-generator.netlify.app',
    description:
      'Dedicated backend service for Bonafide Generator that handles student request validation, certificate data storage, and secure record retrieval.',
  },
  {
    title: 'Nviktous',
    type: 'Contributed Project',
    stack: ['React.js', 'Sass', 'MaterialUI'],
    description:
      'A collaborative e-commerce storefront featuring a responsive product catalog, filtering, and a streamlined checkout flow.',
  },
  {
    title: 'Infinite Loop Club API',
    type: 'Backend API',
    stack: ['Node.js', 'Express', 'Mongoose', 'MongoDB'],
    repo: 'https://github.com/Infinite-Loop-Club/club-site-api',
    link: 'https://infinite-loop-club.netlify.app/',
    description:
      'Powers the Infinite Loop Club portal by managing event schedules, announcements, and member records.',
  },
  {
    title: 'AUBIT - Unofficial Site',
    type: 'Contributed Project',
    stack: ['React.js', 'Sass'],
    link: 'https://aubit.netlify.app',
    description:
      'A modern, student-led campus portal for University College of Engineering, BIT Campus, Tiruchirappalli, organizing department details and campus resources.',
  },
  {
    title: 'class-scheduler',
    type: 'Open Source · npm',
    stack: ['TypeScript', 'JavaScript'],
    repo: 'https://github.com/benxene/class-scheduler',
    link: 'https://www.npmjs.com/package/class-scheduler',
    description:
      'A lightweight, zero-dependency timetable manager published on npm for organizing and querying class schedules programmatically.',
  },
  {
    title: "Rahul's Dairy Farm",
    type: 'Web Project',
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/PranavGPR/Dairy-Farm-Project',
    link: 'https://rahuldairyfarm.netlify.app/',
    description:
      "A clean, mobile-friendly landing page crafted to showcase fresh dairy products, farm story, and contact details for Rahul's Dairy Farm.",
  },
];
