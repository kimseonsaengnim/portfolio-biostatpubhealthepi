export interface SkillCategory {
  id: string;
  workflowStage: string;
  title: string;
  summary: string;
  items: string[];
  isFootnote?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'statistical-clinical-programming',
    workflowStage: '01 · Analysis & Modeling',
    title: 'Statistical & Clinical Programming',
    summary:
      'Core languages and statistical environments for epidemiological modeling, clinical trial TLFs, and psychometric validation.',
    items: ['SAS', 'R', 'Python', 'SPSS', 'jamovi'],
  },
  {
    id: 'data-management-querying',
    workflowStage: '02 · Standards & Governance',
    title: 'Data Management & Querying',
    summary:
      'Relational cohort construction, clinical trial standardization, medical classification, and privacy-compliant data curation.',
    items: [
      'SQL',
      'Data Dictionaries',
      'CDISC Concepts (SDTM / ADaM)',
      'ICD Medical Coding',
      'HIPAA & RA 10173 De-Identification',
    ],
  },
  {
    id: 'interactive-dashboards-bi',
    workflowStage: '03 · Visualization & BI',
    title: 'Interactive Dashboards & BI',
    summary:
      'Accessible, decision-ready analytics applications and open-source migrations from proprietary BI suites.',
    items: [
      'R Shiny (bslib, Plotly)',
      'Python (Streamlit, Plotly)',
      'SciPy & Statsmodels',
      'SAS Viya to Python Migration',
    ],
  },
  {
    id: 'research-typesetting-reproducibility',
    workflowStage: '04 · Scientific Publishing',
    title: 'Research, Typesetting & Reproducibility',
    summary:
      'Audit-ready technical documentation, systematic literature synthesis, and persistent open-science dataset packaging.',
    items: [
      'LaTeX (Overleaf)',
      'Quarto / R Markdown',
      'Git & GitHub',
      'FAIR Data Packaging',
      'Systematic Literature Synthesis',
    ],
  },
  {
    id: 'workflow-utilities',
    workflowStage: 'Utility Note',
    title: 'Workflow Utilities',
    summary:
      'Lightweight browser-based automation built to streamline repetitive form entry and research metadata collection.',
    items: ['Browser Automation', 'Chromium Manifest V3 Extensions'],
    isFootnote: true,
  },
];
