import type { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'testing',
    title: 'Testing & Automation',
    description: 'Core SDET toolkit applied across two enterprise HP client projects at Wipro.',
    items: [
      { name: 'Selenium WebDriver', stage: 'Production', note: 'UI automation in both Python and Java frameworks' },
      { name: 'Pytest', stage: 'Production', note: 'Test organization, execution, and fixtures for HP Project 2' },
      { name: 'TestNG', stage: 'Production', note: 'Suite execution, assertions, and reporting for HP Project 1' },
      { name: 'Cucumber (BDD)', stage: 'Production', note: 'BDD workflows and structured automation scenarios' },
      { name: 'Playwright', stage: 'Project', note: 'Hands-on modern web automation across current testing work' },
      { name: 'Page Object Model (POM)', stage: 'Production', note: 'Reusable, maintainable page and locator abstractions' },
      { name: 'Functional, Smoke & Regression', stage: 'Production', note: 'End-to-end validation of critical enterprise workflows' },
      { name: 'REST API & Postman', stage: 'Production', note: 'API response validation, payloads, and defect verification' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Languages used across test automation, backend systems, and web development.',
    items: [
      { name: 'Python', stage: 'Production', note: 'Active automation language with Pytest and Selenium at Wipro' },
      { name: 'Java', stage: 'Production', note: 'Enterprise UI automation with Selenium, TestNG, and Cucumber' },
      { name: 'PHP', stage: 'Production', note: 'Primary backend language across OIMS IT and BCS web apps' },
      { name: 'JavaScript', stage: 'Production', note: 'Interactive UIs, Ajax workflows, and browser utilities' },
      { name: 'SQL', stage: 'Production', note: 'Database queries, schema work, and backend data validation' },
      { name: 'TypeScript', stage: 'Project', note: 'Typed React frontend architecture (including this portfolio)' },
      { name: 'HTML5 & CSS3', stage: 'Production', note: 'Semantic markup and responsive layouts' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive interface engineering focused on clarity, usability, and fast rendering.',
    items: [
      { name: 'HTML5', stage: 'Production', note: 'Semantic markup and accessible document structure' },
      { name: 'CSS3', stage: 'Production', note: 'Responsive layouts, Grid, Flexbox, and smooth transitions' },
      { name: 'Bootstrap', stage: 'Production', note: 'Institutional, hospital, and management portal interfaces' },
      { name: 'Ajax / Fetch', stage: 'Production', note: 'Asynchronous form submissions and dynamic content updates' },
      { name: 'jQuery', stage: 'Production', note: 'DOM interactivity and DataTables integration' },
      { name: 'React', stage: 'Project', note: 'Component-driven SPA development' },
      { name: 'Tailwind CSS', stage: 'Project', note: 'Token-based design system styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Server-side frameworks and API patterns for healthcare and institutional platforms.',
    items: [
      { name: 'CodeIgniter', stage: 'Production', note: 'MVC apps, CRUD workflows, custom libraries, and helpers' },
      { name: 'REST APIs', stage: 'Production', note: 'Building, integrating, and validating structured endpoints' },
      { name: 'Dynamic Workflows & Reports', stage: 'Production', note: 'Barcode generation, ID cards, issue/return tracking, reports' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational storage, queries, and backend verification.',
    items: [
      { name: 'SQL', stage: 'Production', note: 'Data validation, joins, pagination, and CRUD queries' },
      { name: 'MySQL', stage: 'Production', note: 'Primary relational database for HMS, LMS, and web portals' },
      { name: 'Multi-Database Configs', stage: 'Project', note: 'Managing multiple database connections inside CodeIgniter' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools, QA & CI',
    description: 'Everyday tooling for version control, defect tracking, test management, and delivery.',
    items: [
      { name: 'Jira', stage: 'Production', note: 'Defect tracking, triage, and Agile sprint collaboration' },
      { name: 'TestRail', stage: 'Production', note: 'Test case organization and run tracking' },
      { name: 'Postman', stage: 'Production', note: 'REST API testing and response validation' },
      { name: 'Git & GitHub', stage: 'Production', note: 'Version control, repositories, and deployment workflows' },
      { name: 'Jenkins (basic)', stage: 'Practicing', note: 'Foundational CI pipeline execution familiarity' },
      { name: 'Netlify', stage: 'Production', note: 'Static hosting and continuous deployment' },
      { name: 'VS Code', stage: 'Production', note: 'Primary development environment' },
    ],
  },
];

export const testingHighlights = {
  workflowNote:
    'Built around real Agile/Scrum workflows practiced across two enterprise HP client projects at Wipro and full-stack application testing at OIMS IT.',
  capabilities: [
    'Functional Testing',
    'UI Testing',
    'Smoke Testing',
    'Regression Testing',
    'End-to-End Testing',
    'REST API Testing',
    'Selenium WebDriver',
    'Python & Pytest',
    'Java & TestNG',
    'Cucumber (BDD)',
    'Page Object Model',
    'Playwright',
    'Postman',
    'SQL Validation',
    'Jira Defect Tracking',
    'TestRail',
    'Agile / Scrum',
    'SDLC & STLC',
  ],
};
