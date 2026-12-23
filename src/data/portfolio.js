export const personal = {
  name: 'Kaviarasan K',
  role: 'Full Stack Developer',
  tagline: 'React.js · TypeScript · Node.js · Real-Time Dashboards',
  headline: 'Full Stack Developer building scalable web apps & real-time dashboards.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'kavistc07@gmail.com',
  phone: '+91 86674 94136',
  phoneHref: '+918667494136',
  linkedin: 'https://linkedin.com/in/kaviarasanccbp',
  github: 'https://github.com/kaviarasan231799',
  website: 'https://kaviarasan.is-a.dev',
  availability: 'Open to Full Stack Developer opportunities · Coimbatore / Remote',
  summary:
    'Full Stack Developer with 2.5+ years of experience building scalable production web applications using React.js, TypeScript, JavaScript, Node.js, Express.js, Python, and MS SQL Server. Specialized in real-time industrial IoT dashboards, WebSocket data streaming, RESTful API architecture, and reusable UI component libraries. Delivered monitoring systems that reduced equipment downtime by 20% for manufacturing and foundry clients, alongside full-stack ERP modules for manufacturing operations.',
  shortSummary:
    '2.5+ years of experience building production web applications, real-time industrial IoT dashboards, and manufacturing ERP systems with React.js, TypeScript, Node.js, and MS SQL Server.',
};

export const highlights = [
  { value: '2.5+', label: 'Years Experience' },
  { value: '20%', label: 'Downtime Reduced' },
  { value: '7', label: 'ERP Modules Built' },
  { value: '2', label: 'Live Production Apps' },
];

export const skills = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Three.js',
      'WebSocket',
      'Responsive Design',
    ],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Python', 'RESTful APIs'],
  },
  {
    category: 'Databases',
    items: ['MS SQL Server', 'MySQL', 'SQL'],
  },
  {
    category: 'Tools & Cloud',
    items: ['Git', 'GitHub', 'Postman', 'AWS EC2', 'Nginx', 'Cloudinary', 'Vercel'],
  },
];

export const experience = [
  {
    id: 1,
    company: 'Dyna4cast Technologies',
    role: 'Junior Full Stack Developer',
    period: 'Jun 2024 – Present',
    location: 'Coimbatore, India',
    type: 'Full-time',
    bullets: [
      'Built real-time IoT monitoring dashboards in React.js and TypeScript streaming live voltage, current, and temperature telemetry from industrial machines over WebSocket.',
      'Implemented automated alert and threshold-breach notification logic, giving operators early warnings and helping reduce equipment downtime by 20%.',
      'Developed and integrated RESTful APIs (Node.js, Express.js, Python, MS SQL Server) with the React.js frontend for reliable real-time data flow.',
      'Deployed and maintained production apps on AWS EC2 with Nginx reverse proxy while participating in Agile sprint planning, code reviews, and technical documentation.',
    ],
  },
  {
    id: 2,
    company: 'Dyna4cast Technologies',
    role: 'Web Development Intern',
    period: 'Feb 2024 – May 2024',
    location: 'Coimbatore, India',
    type: 'Internship',
    bullets: [
      'Developed interactive React.js dashboard components for real-time industrial sensor data visualization.',
      'Applied responsive UI patterns and modular component architecture to improve usability across desktop and tablet screens.',
      'Integrated RESTful APIs and wrote MS SQL Server queries to support live dashboard reporting.',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Rapid3D',
    subtitle: '3D Printing Quotation Platform',
    type: 'Production Web App',
    liveUrl: 'https://quote.rapid3d.co.in',
    liveLabel: 'quote.rapid3d.co.in',
    githubUrl: 'https://github.com/kaviarasan231799',
    description:
      'Full-stack quotation platform for 3D printing services with an interactive Three.js 3D model viewer and automated parameter-based pricing.',
    highlights: [
      'Built an interactive Three.js 3D model viewer with automated parameter-based pricing calculations.',
      'Designed Node.js and Express.js RESTful APIs to process quotation logic, manage technology/material workflows, and store records in MySQL.',
      'Integrated Cloudinary 3D file storage and automated PDF quotation generation for instant customer download and sharing.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'Three.js', 'MySQL', 'Cloudinary'],
  },
  {
    id: 2,
    title: 'Barani DRP',
    subtitle: 'Manufacturing ERP System',
    type: 'Production ERP App',
    liveUrl: 'https://baranierp.vercel.app',
    liveLabel: 'baranierp.vercel.app',
    githubUrl: 'https://github.com/kaviarasan231799/Bharani',
    demoCredentials: { username: 'admin', password: 'admin' },
    description:
      'Full-stack manufacturing ERP system covering core operations across inventory, production planning, stores, purchase, quality, accounts, and reporting.',
    highlights: [
      'Developed 7 core ERP modules (Inventory, Production Planning, Stores, Purchase, Quality, Accounts, and Reports) with responsive React.js interfaces.',
      'Implemented Node.js/Express.js RESTful APIs and MS SQL Server queries for stock tracking, purchase orders, goods receipt, and production operations.',
      'Standardized reusable UI components and client/server data validation to improve operational visibility and reduce input errors.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MS SQL Server', 'RESTful APIs'],
  },
  {
    id: 3,
    title: "PSG & Sons' Charities",
    subtitle: 'Metallurgy & Foundry Monitoring Dashboard',
    type: 'Client Project',
    liveUrl: null,
    liveLabel: null,
    githubUrl: null,
    description:
      'Real-time monitoring dashboard developed for a metallurgy and foundry division to track spectrometer readings, temperature analysis, and raw material consumption.',
    highlights: [
      'Built real-time React.js monitoring views connected to live industrial sensor feeds for temperature and material tracking.',
      'Integrated Node.js APIs and MS SQL Server queries to surface actionable operational data for production teams.',
    ],
    tech: ['React.js', 'Node.js', 'MS SQL Server', 'IoT Sensors'],
  },
];

export const education = [
  {
    year: '2017 – 2019',
    degree: 'Master of Social Work (MSW)',
    institution: 'NGM College, Pollachi',
  },
  {
    year: '2014 – 2017',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'STC College, Pollachi',
  },
];

export const certifications = [
  {
    year: '2022 – 2023',
    title: 'Industry Ready Certification in Full Stack Development',
    issuer: 'NxtWave Disruptive Technologies',
  },
];
