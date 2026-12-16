export interface ExperienceItem {
  designation: string;
  company: string;
  period: string;
  location?: string;
  description?: string;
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
  link: string;
  repo?: string;
  image?: string;
  description: string;
}

export interface ExpertiseGroup {
  category: string;
  skills: string[];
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
  resume: 'https://drive.google.com/file/d/1t5eq798tXWKJacddPnFXsRkPLq4OePOo/view',
  website: 'https://realgpr.vercel.app/',
};

export const about = {
  title: 'Engineering scalable systems with clean design.',
  paragraphs: [
    'I am a Software Developer at Zoho with over four years of experience building scalable, high-performance solutions for enterprise SaaS applications. My work primarily focuses on backend engineering, where I design, develop, and optimize systems that power critical capabilities within Zoho CRM.',
    'I have hands-on experience building product integrations and developing event-driven workflows using Apache Kafka and queue-based consumer architectures. I have also contributed to AI-powered CRM features, delivering solutions that improve automation, performance, and user productivity while maintaining reliability at scale.',
    'Beyond implementation, I enjoy analyzing complex engineering problems, improving system performance, and building maintainable software that balances scalability, efficiency, and long-term sustainability.',
  ],
  highlights: [
    {
      label: 'Experience',
      value: '4+ Years',
      detail: 'Building enterprise SaaS & Zoho CRM backend systems',
    },
    {
      label: 'Architecture',
      value: 'Event-Driven',
      detail: 'Apache Kafka, queue-based consumers & high-scale integrations',
    },
    {
      label: 'Innovation',
      value: 'AI-Powered',
      detail: 'Delivering intelligent CRM automation & productivity features',
    },
  ],
};

export const expertiseGroups: ExpertiseGroup[] = [
  {
    category: 'Backend & Systems',
    skills: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'Node.js',
      'Express',
      'Distributed Systems',
      'Event-Driven',
      'Integrations',
    ],
  },
  {
    category: 'Frontend',
    skills: [
      'TypeScript',
      'React.js',
      'Next.js',
      'Redux',
      'Tailwind CSS',
      'Figma',
    ],
  },
  {
    category: 'Data & AI',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'GraphQL',
      'AI Features',
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    designation: 'Member Technical Staff',
    company: 'Zoho Corporation',
    period: 'May 2022 — Present',
    location: 'Chennai · Hybrid',
    description:
      'Building scalable, high-performance backend and full-stack solutions for Zoho CRM. Designing event-driven workflows with Apache Kafka, queue-based consumer architectures, high-scale product integrations, and AI-powered CRM features.',
    link: 'https://www.zoho.com',
    skills: ['Java', 'TypeScript', 'PostgreSQL', 'MySQL', 'Apache Kafka', 'Distributed Systems'],
  },
  {
    designation: 'Project Trainee (Intern)',
    company: 'Zoho Corporation',
    period: 'Mar 2022 — May 2022',
    location: 'Chennai, India',
    link: 'https://www.zoho.com',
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
    location: 'Madurai, India',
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
    stack: ['ReactJS', 'Styled Components', '@react-pdf/renderer'],
    link: 'https://bonafide-generator.netlify.app/',
    repo: 'https://github.com/sank2000/bonafide-generator',
    description:
      'Streamlines how college students request and obtain official bonafide certificates online. Replaces manual paperwork with a guided form workflow, instant document formatting, and one-click PDF download.',
  },
  {
    type: 'Featured Project',
    title: 'Savory API — Food Ordering API',
    image: '/projects/Savory-api.jpg',
    stack: ['Node.js', 'Express', 'MySQL', 'Swagger'],
    link: 'https://savory-api.herokuapp.com/',
    repo: 'https://github.com/PranavGPR/savory-api',
    description:
      'Backend service powering a food ordering platform, handling restaurant menus, order lifecycles, and customer accounts. Includes interactive API route documentation for easy frontend and mobile integration.',
  },
  {
    type: 'Featured Project',
    title: 'Infinite Loop Club Website',
    image: '/projects/infinite-loop-club.jpg',
    stack: ['ReactJS', 'Styled Components'],
    link: 'https://infinite-loop-club.netlify.app/',
    repo: 'https://github.com/Infinite-Loop-Club/club-site',
    description:
      'The official web portal for the student developer community at Anna University, Trichy. Built to highlight upcoming workshops, coding events, member spotlights, and club initiatives in one central hub.',
  },
  {
    type: 'Featured Project',
    title: 'FullyCart',
    image: '/projects/fullycart.jpg',
    stack: ['ReactJS', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://fullycart.herokuapp.com/',
    repo: 'https://github.com/PranavGPR/FullyCart',
    description:
      'A full-featured online clothing store offering category browsing, product detail views, a persistent shopping cart, and end-to-end order management.',
  },
  {
    type: 'Collaborated Project',
    title: '7Days - 50Projects',
    image: '/projects/7days50projects.jpg',
    stack: ['NextJS', 'ReactJS', 'Styled Components', 'TypeScript'],
    link: 'https://7days50projects.vercel.app/',
    repo: 'https://github.com/benxene/7days-50projects',
    description:
      'A collaborative 7-day sprint inspired by Brad Traversy and Florin Pop’s 50days50projects challenge. Designed and shipped 50 interactive UI mini-projects—ranging from micro-animations to utility widgets—within a single week.',
  },
];

export const otherProjects: ProjectItem[] = [
  {
    title: 'Bonafide Generator API',
    type: 'Featured Project',
    stack: ['NodeJS', 'Express', 'Mongoose', 'MongoDB'],
    repo: 'https://github.com/PranavGPR/bonafide-gen-api',
    link: 'https://bonafide-generator.netlify.app',
    description:
      'Dedicated backend service for Bonafide Generator that handles student request validation, certificate data storage, and secure record retrieval.',
  },
  {
    title: 'Nviktous',
    type: 'Contributed Project',
    stack: ['ReactJS', 'Sass', 'MaterialUI'],
    link: 'https://nviktous.herokuapp.com/',
    description:
      'A collaborative e-commerce storefront featuring a responsive product catalog, filtering, and a streamlined checkout flow.',
  },
  {
    title: 'Infinite Loop Club API',
    type: 'Contributed Project',
    stack: ['NodeJS', 'Express', 'Mongoose', 'MongoDB'],
    repo: 'https://github.com/Infinite-Loop-Club/club-site-api',
    link: 'https://infinite-loop-club.netlify.app/',
    description:
      'Powers the Infinite Loop Club portal by managing event schedules, announcements, and member records.',
  },
  {
    title: 'AUBIT - Unofficial Site',
    type: 'Contributed Project',
    stack: ['ReactJS', 'Sass'],
    link: 'https://aubit.netlify.app',
    description:
      'A modern, student-led campus portal for University College of Engineering, BIT Campus, Tiruchirappalli, organizing department details and campus resources.',
  },
  {
    title: 'class-scheduler',
    type: 'Featured Project',
    stack: ['TypeScript', 'JavaScript'],
    repo: 'https://github.com/benxene/class-scheduler',
    link: 'https://www.npmjs.com/package/class-scheduler',
    description:
      'A lightweight, zero-dependency timetable manager published on npm for organizing and querying class schedules programmatically.',
  },
  {
    title: "Rahul's Dairy Farm",
    type: 'Featured Project',
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/PranavGPR/Dairy-Farm-Project',
    link: 'https://rahuldairyfarm.netlify.app/',
    description:
      "A clean, mobile-friendly landing page crafted to showcase fresh dairy products, farm story, and contact details for Rahul's Dairy Farm.",
  },
];
