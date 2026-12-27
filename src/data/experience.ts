import type { ExperienceItem } from '@/types';

export const experience: ExperienceItem[] = [
  {
    id: 'wipro-sdet',
    organization: 'Wipro',
    role: 'Software Development Engineer in Test (SDET)',
    kind: 'Employment',
    period: 'Sept 2025 – Present',
    summary:
      'Working on two enterprise testing projects for the HP client, performing functional, UI, smoke, regression, API, automation, and end-to-end testing in an Agile/Scrum environment.',
    responsibilities: [
      'Developed and maintained automation test scripts using Java, Selenium WebDriver, TestNG, and Cucumber during the initial six months.',
      'Currently building and executing Python, Pytest, and Selenium WebDriver automation suites to improve test coverage and execution efficiency.',
      'Applied the Page Object Model (POM) framework and automated critical enterprise application workflows.',
      'Performed UI, smoke, regression, REST API (Postman), SQL validation, and end-to-end testing across releases.',
      'Logged, tracked, and verified defects in Jira while collaborating closely with cross-functional teams during sprints and defect triage.',
      'Gained hands-on experience with Playwright for modern web test automation.',
    ],
    technologies: [
      'Python',
      'Pytest',
      'Java',
      'Selenium WebDriver',
      'TestNG',
      'Cucumber',
      'Playwright',
      'Page Object Model',
      'Postman',
      'REST API',
      'Jira',
      'TestRail',
      'SQL',
      'Agile/Scrum',
    ],
    projectsOrContributions: [
      'HP Enterprise Application Testing — Project 1 (Java, Selenium, TestNG, Cucumber)',
      'HP Enterprise Application Testing — Project 2 (Python, Pytest, Selenium, Playwright)',
    ],
    learnings: [
      'Designing reusable, maintainable automation frameworks across both Java and Python ecosystems.',
      'Driving sprint quality through clear defect reproduction steps, API/SQL verification, and risk-based regression suites.',
    ],
  },
  {
    id: 'oims-it',
    organization: 'OIMS IT',
    role: 'Trainee Developer (Work from Home)',
    kind: 'Employment',
    period: 'Mar 2024 – Jun 2025',
    location: 'Remote (Work from Home)',
    summary:
      'Developed and maintained full-stack web applications for healthcare and educational institutions using PHP, CodeIgniter, SQL, JavaScript, Ajax, and Bootstrap.',
    responsibilities: [
      'Built modules for Learning Management Systems (LMS), Library Management Systems, and Hospital Management Systems.',
      'On KMC Medical College Library Management System, delivered book issue/return management, barcode generation, report generation, and ID card management modules.',
      'Implemented CRUD operations, REST APIs, database functionality, and dynamic frontend features using CodeIgniter, SQL, Ajax, and Bootstrap.',
      'Contributed to live institutional and healthcare websites including KMC Medical College, KMC Nursing College, VRIMS, Shifa Healthcare, and the OIMS telemedicine suite.',
      'Performed application testing, database validation, debugging, and issue resolution prior to release.',
    ],
    technologies: ['PHP', 'CodeIgniter', 'MySQL', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Ajax', 'REST API'],
    projectsOrContributions: [
      'KMC Medical College Website & Library Management System',
      'HealthCart SaaS — Telemedicine & Healthcare Platform (tele.oimsdoc.com)',
      'Learning Management System (lms.oimsdoc.com)',
      'Shifa Healthcare (shifahealth.in)',
      'VRIMS Medical College (vrims.oims.co.in)',
      'KMC College of Nursing (nursing.kmcmedicalcollege.in)',
    ],
    learnings: [
      'Structuring multi-role web applications using MVC architecture and relational databases.',
      'Delivering reliable, production-facing websites for medical colleges, hospitals, and healthcare organizations.',
    ],
  },
  {
    id: 'bcs-intern',
    organization: 'BCS',
    role: 'Web Development Intern',
    kind: 'Internship',
    period: 'Jan 2024 – Feb 2024',
    summary:
      'Completed a focused development internship building and maintaining full-stack PHP and CodeIgniter applications alongside an engineering team.',
    responsibilities: [
      'Developed and maintained web application modules using CodeIgniter, PHP, SQL, HTML, CSS, JavaScript, Bootstrap, Ajax, and REST APIs.',
      'Collaborated with team members on a Multi-Business Website and a Hospital Management System (HMS).',
    ],
    technologies: ['PHP', 'CodeIgniter', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Ajax', 'REST API'],
    projectsOrContributions: [
      'Hospital Management System (HMS)',
      'Multi-Business Website',
    ],
    learnings: [
      'Translating real-world operational requirements into database-backed forms and admin workflows.',
      'Working effectively inside a collaborative team codebase on tight schedules.',
    ],
  },
  {
    id: 'independent-projects',
    organization: 'Independent Builds & Writing',
    role: 'Solo Developer & Technical Writer',
    kind: 'Independent',
    period: '2023 – Present',
    summary:
      'Built standalone browser utilities, responsive websites, and technical articles documenting CodeIgniter patterns and JavaScript tools.',
    responsibilities: [
      'Created Yatra — a responsive tour and travel website using HTML, CSS, and JavaScript.',
      'Built four browser-based developer utilities: Live HTML/CSS/JS Code Editor, Image Converter, Image Resizer, and Complexity Estimator.',
      'Published eight technical guides covering CodeIgniter architecture, helpers, pagination, multiple databases, dynamic billing, and browser tools.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Canvas API', 'CodeIgniter', 'PHP', 'Git', 'GitHub'],
    projectsOrContributions: [
      'Yatra — Tour & Travel Website',
      '4 Browser Developer Tools',
      '8 Technical Blog Posts',
    ],
    learnings: [
      'Designing lightweight zero-backend tools with HTML5 Canvas and client-side JavaScript.',
      'Communicating technical concepts clearly through step-by-step documentation.',
    ],
  },
];
