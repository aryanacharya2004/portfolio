export interface QualityPractice {
  id: string;
  title: string;
  category: string;
  detail: string;
}

export const qualityPractices: QualityPractice[] = [
  {
    id: 'agile-scrum',
    title: 'Agile / Scrum Sprint Delivery',
    category: 'Methodology',
    detail: 'Sprint testing, defect triage, release validation, and collaboration across cross-functional engineering teams.',
  },
  {
    id: 'sdlc-stlc',
    title: 'SDLC & STLC Discipline',
    category: 'Process',
    detail: 'End-to-end alignment from requirement analysis and test planning through execution, reporting, and sign-off.',
  },
  {
    id: 'jira-testrail',
    title: 'Jira & TestRail Workflows',
    category: 'Test Ops',
    detail: 'Structured defect logging, status tracking, severity tagging, and organized regression test suites.',
  },
  {
    id: 'api-sql',
    title: 'API & SQL Verification',
    category: 'Backend QA',
    detail: 'Validating REST API payloads via Postman and checking backend state consistency directly with SQL queries.',
  },
];
