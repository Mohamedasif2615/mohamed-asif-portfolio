/**
 * Single source of truth for all portfolio content.
 * Update text, links and project URLs here — components read from this file.
 */

export const profile = {
  name: 'Mohamed Asif A',
  firstName: 'Mohamed Asif',
  title: 'Full-Stack Software Developer',
  stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
  headline: 'Building Scalable Digital Experiences.',
  intro:
    "I'm a Full-Stack Software Developer specializing in building responsive web applications, REST APIs and secure database-driven solutions using React.js, Node.js, Express.js and PostgreSQL.",
  location: 'Sharjah, UAE',
  visa: 'Visit Visa',
  availability: 'Immediate',
  nationality: 'Indian',
  email: 'mohamedasif.a2615@gmail.com',
  phone: '+971 52 479 0603',
  phoneHref: 'tel:+971524790603',
  linkedin: 'https://linkedin.com/in/amohamed-asif/',
  linkedinLabel: 'linkedin.com/in/amohamed-asif',
  github: 'https://github.com/Mohamedasif2615',
  githubLabel: 'github.com/Mohamedasif2615',
  resume: '/Mohamed_Asif_A_Resume.pdf',
  resumeFileName: 'Mohamed_Asif_A_Resume.pdf',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    'I am a Full-Stack Software Developer with a B.Tech in Artificial Intelligence and Data Science, building production-style web applications end to end — from responsive React interfaces to RESTful Node.js and Express.js services backed by PostgreSQL.',
    'My work spans the full Software Development Life Cycle: gathering requirements, designing data models, implementing secure APIs with JWT authentication and Role-Based Access Control (RBAC), and deploying to the cloud on Vercel, Render and Neon. Through a front-end internship on a Chennai Smart City government initiative, I have shipped WCAG-accessible interfaces alongside Agile, cross-functional teams.',
    'I am now based in Sharjah and available to join immediately, bringing clean, scalable code and a structured, analytical approach to problem-solving to an engineering team in Dubai or anywhere in the UAE.',
  ],
  highlights: [
    { icon: 'GraduationCap', title: 'B.Tech, AI & Data Science', text: 'Anna University · 2022–2026' },
    { icon: 'Layers', title: 'Full-Stack Development', text: 'React · Node · Express · PostgreSQL' },
    { icon: 'ShieldCheck', title: 'Secure by Design', text: 'JWT authentication & RBAC' },
    { icon: 'Workflow', title: 'Complete SDLC', text: 'Plan → build → test → deploy' },
    { icon: 'Server', title: 'REST APIs & Databases', text: 'CRUD services, relational modeling' },
    { icon: 'Users', title: 'Agile Collaboration', text: 'Cross-functional, stakeholder-facing' },
  ],
};

/* `icon` keys map to the registry in src/components/TechIcon.jsx */
export const skillGroups = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'CodeXml',
    blurb: 'Core languages I write daily and use across the stack.',
    items: [
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Monitor',
    blurb: 'Responsive, accessible interfaces that work on every screen.',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'WCAG Accessibility', icon: 'accessibility' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Responsive Web Design', icon: 'responsive' },
      { name: 'UI/UX Implementation', icon: 'uiux' },
      { name: 'Cross-Browser Compatibility', icon: 'browser' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    blurb: 'RESTful services with authentication and access control built in.',
    items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'CRUD Operations', icon: 'crud' },
      { name: 'JWT Authentication', icon: 'jwt' },
      { name: 'Role-Based Access Control', icon: 'rbac' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    blurb: 'Relational data modeling and serverless Postgres hosting.',
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'Neon', icon: 'neon' },
      { name: 'Relational Databases', icon: 'datamodel' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    icon: 'Brain',
    blurb: 'Grounded, retrieval-based answers built on Google Gemini.',
    items: [
      { name: 'RAG', icon: 'rag' },
      { name: 'ChromaDB', icon: 'vectordb' },
      { name: 'Semantic Search', icon: 'search' },
      { name: 'Google Gemini API', icon: 'gemini' },
      { name: 'Google GenAI SDK', icon: 'gemini' },
    ],
  },
  {
    id: 'dataviz',
    title: 'Data Visualization',
    icon: 'ChartColumn',
    blurb: 'Turning data into decisions with clear, interactive reporting.',
    items: [
      { name: 'Power BI', icon: 'powerbi' },
      { name: 'Tableau', icon: 'tableau' },
      { name: 'Data Modeling', icon: 'datamodel' },
      { name: 'Interactive Dashboards', icon: 'dashboard' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    icon: 'Wrench',
    blurb: 'Version control, API testing and cloud deployment pipelines.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'Cloudflare', icon: 'cloudflare' },
      { name: 'Version Control', icon: 'git' },
      { name: 'CI/CD', icon: 'cicd' },
      { name: 'Streamlit', icon: 'streamlit' },
    ],
  },
];

export const featuredProject = {
  name: 'MediReach',
  category: 'Full-Stack Application',
  subtitle: 'Secure Medical Report Management System',
  description:
    'MediReach is a secure healthcare platform designed for digital management of patient records, prescriptions and diagnostic reports.',
  stack: [
    { name: 'React.js', icon: 'react' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Node.js', icon: 'node' },
    { name: 'Express.js', icon: 'express' },
    { name: 'PostgreSQL', icon: 'postgres' },
    { name: 'JWT', icon: 'jwt' },
    { name: 'Vercel', icon: 'vercel' },
    { name: 'Render', icon: 'render' },
    { name: 'Neon', icon: 'neon' },
  ],
  highlights: [
    'Architected and developed a complete full-stack healthcare platform.',
    'Built RESTful backend services using Node.js and Express.js.',
    'Implemented CRUD operations with PostgreSQL database connectivity.',
    'Integrated JWT-based user authentication.',
    'Implemented Role-Based Access Control (RBAC) to safeguard sensitive medical records.',
    'Developed a responsive frontend using React.js and Vite.',
    'Deployed the application using Vercel, Render and Neon.',
    'Worked across the complete Software Development Life Cycle.',
  ],
  features: [
    { icon: 'FileText', title: 'Digital Medical Records', text: 'Patient records, prescriptions and diagnostic reports managed in one place.' },
    { icon: 'KeyRound', title: 'JWT Authentication', text: 'Stateless, token-based sign-in protecting every private route.' },
    { icon: 'ShieldCheck', title: 'Role-Based Access', text: 'RBAC ensures each user only reaches the data their role allows.' },
    { icon: 'Monitor', title: 'Responsive Interface', text: 'React + Vite frontend optimized for desktop and mobile devices.' },
  ],
  /* Architecture tiers — each stage of the request lifecycle */
  architecture: [
    { tier: 'Client', tech: 'React.js + Vite', host: 'Vercel', icon: 'react', detail: 'Responsive SPA, protected routes' },
    { tier: 'API', tech: 'Node.js + Express.js', host: 'Render', icon: 'node', detail: 'REST endpoints · JWT verify · RBAC middleware' },
    { tier: 'Database', tech: 'PostgreSQL', host: 'Neon', icon: 'postgres', detail: 'Relational schema, CRUD persistence' },
  ],
  /*
   * Replace `null` with real URLs once available — buttons switch from
   * "coming soon" to active links automatically.
   * Example: githubUrl: 'https://github.com/Mohamedasif2615/medireach'
   */
  githubUrl: 'https://github.com/kevinfannex/FinalYear_project-medireach',
  liveUrl: null,
  /*
   * Optional screenshot: drop an image into /public (e.g. /medireach-preview.webp)
   * and set the path here. Until then a clearly labelled placeholder is shown.
   */
  previewImage: null,
};

export const moreProjects = [
  {
    id: 'youtube-lecture-assistant',
    name: 'YouTube Lecture Assistant',
    category: 'AI Application',
    subtitle: 'Question answering over lecture transcripts',
    description:
      'A deployed Retrieval-Augmented Generation (RAG) app that indexes YouTube lectures and answers questions with timestamped citations.',
    stack: [
      { name: 'Python', icon: 'python' },
      { name: 'Streamlit', icon: 'streamlit' },
      { name: 'Google Gemini', icon: 'gemini' },
      { name: 'ChromaDB', icon: 'vectordb' },
    ],
    highlights: [
      'Splits transcripts into timestamped chunks of about 45 seconds.',
      'Stores Gemini embeddings in a local ChromaDB vector database.',
      'Answers from retrieved excerpts, with links to the cited moments.',
      'Searches the current video or all indexed videos.',
    ],
    githubUrl: 'https://github.com/Mohamedasif2615/YouTube-Lecture-Assistant',
    liveUrl: 'https://youtube-lecture-assistant-2.onrender.com',
  },
];

export const experience = [
  {
    type: 'software',
    role: 'Front-End Developer Intern',
    company: 'Ace Tech Machinery and Components',
    location: 'Chennai, India',
    badge: 'Software Development',
    project: 'Chennai Smart City Government Initiative',
    points: [
      'Developed responsive, WCAG-accessible web interfaces for a Smart City initiative under a Chennai Government project.',
      'Converted UI/UX wireframes into production-ready frontend code.',
      'Collaborated with project stakeholders to gather functional requirements.',
      'Worked within Agile, cross-functional engineering teams.',
      'Ensured consistent cross-browser compatibility across the delivered interfaces.',
    ],
    tags: ['Responsive UI', 'WCAG Accessibility', 'Agile', 'Cross-Browser'],
  },
  {
    type: 'hardware',
    role: 'Hardware Engineering Intern',
    company: 'Lenovo India Pvt. Ltd.',
    location: 'Pondicherry, India',
    badge: 'Industrial Internship',
    project: null,
    points: [
      'Gained practical exposure to enterprise laptop and desktop assembly workflows.',
      'Worked with hardware component diagnostics.',
      'Learned industrial Quality Assurance (QA) protocols.',
      'Followed ESD safety standards strictly.',
      'Participated in structured production verification processes in a large-scale manufacturing environment.',
    ],
    tags: ['QA Protocols', 'Diagnostics', 'ESD Safety'],
  },
];

export const education = [
  {
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    school: 'Mohamed Sathak A.J. College of Engineering (Anna University)',
    period: '2022 – 2026',
    icon: 'GraduationCap',
  },
  {
    degree: 'Higher Secondary Certificate (HSC) — Computer Science',
    school: 'John Dewey Matriculation Higher Secondary School',
    period: '2022',
    icon: 'BookOpen',
  },
];

export const certifications = [
  { title: 'Full Stack Web Development (MERN Stack)', issuer: 'Revamp Academy', icon: 'Layers' },
  { title: 'Java Full Stack', issuer: 'TNS India Foundation', icon: 'Coffee' },
  { title: 'Business Intelligence', issuer: 'IBM', icon: 'ChartColumn' },
  { title: 'Cybersecurity Foundation', issuer: 'Palo Alto Networks', icon: 'ShieldCheck' },
  { title: 'Data Analytics', issuer: 'Pan Tech Academy', icon: 'Database' },
];

export const languages = [
  { name: 'English', level: 'Fluent', value: 90 },
  { name: 'Tamil', level: 'Native', value: 100 },
];

export const strengths = [
  { name: 'Analytical Thinking', icon: 'Brain' },
  { name: 'Problem Solving', icon: 'Puzzle' },
  { name: 'Agile Collaboration', icon: 'Users' },
];

export const targetRoles = ['Full-Stack Developer', 'Software Developer', 'Frontend Developer'];
