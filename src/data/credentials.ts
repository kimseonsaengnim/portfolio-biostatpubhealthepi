export interface CredentialItem {
  title: string;
  issuer: string;
  dateOrStatus: string;
  creditType: string;
  verificationUrl: string;
  highlights: string[];
}

export interface CredentialTier {
  id: string;
  tierLabel: string;
  title: string;
  description: string;
  defaultOpen?: boolean;
  items: CredentialItem[];
}

export interface CpeCpdEntry {
  topic: string;
  provider: string;
  date: string;
  creditHours: string;
  verificationUrl: string;
}

export const credentialTiers: CredentialTier[] = [
  {
    id: 'academic-foundation',
    tierLabel: 'Tier 01',
    title: 'Academic Foundation & Accredited Prior Learning',
    description:
      'University degree training in the life sciences combined with accredited prior learning (ACE & ECTS/FIBAA) and graduate quantitative coursework.',
    defaultOpen: true,
    items: [
      {
        title: 'BSc. MST – Biology',
        issuer: 'University of the Philippines',
        dateOrStatus: '[PLACEHOLDER: Graduation Year / Inclusive Years]',
        creditType: 'Bachelor of Science Degree',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          'Rigorous foundation in biological sciences, experimental design, microbiology, ecology, and science education.',
          '[PLACEHOLDER: Thesis title, academic honors, or relevant quantitative/laboratory electives.]',
        ],
      },
      {
        title: 'Accredited Programming & Quantitative Prior Learning',
        issuer: '[PLACEHOLDER: Accredited Credit-Granting Institutions / Platforms]',
        dateOrStatus: '[PLACEHOLDER: Date Range / Completed]',
        creditType: 'Accredited Prior Learning (ACE & ECTS / FIBAA Credits)',
        verificationUrl: '[PLACEHOLDER: Verification URL — Credly / ACE Transcript / ECTS Certificate]',
        highlights: [
          'Explicitly documented accredited prior learning comprising ACE-recommended and ECTS/FIBAA-credited undergraduate-equivalent coursework.',
          'Covers structured programming, statistical inference, database querying (SQL), and applied quantitative methods.',
          '[PLACEHOLDER: Add exact credit totals, e.g., XX ACE credits / XX ECTS credits.]',
        ],
      },
      {
        title: 'Graduate Quantitative Coursework (MScFE)',
        issuer: '[PLACEHOLDER: WorldQuant University — MSc in Financial Engineering Coursework]',
        dateOrStatus: '[PLACEHOLDER: Date Range / Status]',
        creditType: 'Graduate Quantitative Coursework',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          'Applied time-series modeling, Principal Component Analysis (PCA), NLP sentiment analysis, geospatial data workflows, and statistical computing.',
          'Directly transferable quantitative rigor for epidemiological forecasting, clinical signal detection, and high-dimensional biostatistics.',
        ],
      },
    ],
  },
  {
    id: 'clinical-compliance',
    tierLabel: 'Tier 02',
    title: 'Clinical, Medical Coding & Regulatory Compliance',
    description:
      'Specialized coursework and compliance training governing clinical data standards, medical classification systems, and healthcare privacy law.',
    defaultOpen: true,
    items: [
      {
        title: 'ICD & Medical Coding Coursework',
        issuer: '[PLACEHOLDER: Training Provider / Institution]',
        dateOrStatus: '[PLACEHOLDER: Completion Date / Status]',
        creditType: 'Clinical Coding Training',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          'Structured application of ICD-10-CM / ICD-11 diagnostic classification standards for hospital analytics and clinical research.',
          '[PLACEHOLDER: Specify coding modules, clinical documentation standards, or audit exercises completed.]',
        ],
      },
      {
        title: 'HIPAA Privacy & Security Awareness',
        issuer: '[PLACEHOLDER: Compliance Training Provider]',
        dateOrStatus: '[PLACEHOLDER: Completion Date / Renewal Cycle]',
        creditType: 'Regulatory Compliance Certificate',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          'Safe Harbor de-identification (18 identifiers), minimum-necessary data access, and Protected Health Information (PHI) safeguards.',
          'Applied directly to healthcare survey pipelines, synthetic data generation, and anonymized hospital reporting.',
        ],
      },
      {
        title:
          'Philippine Data Privacy Act (RA 10173) & Good Clinical Practice (GCP)',
        issuer: '[PLACEHOLDER: National Privacy Commission / ICH-GCP Training Provider]',
        dateOrStatus: '[PLACEHOLDER: Completion Date / In Progress]',
        creditType: 'Data Privacy & Clinical Research Ethics',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          'Compliance with RA 10173 principles of transparency, legitimate purpose, and proportionality for sensitive personal health information.',
          '[PLACEHOLDER: Add ICH-GCP E6(R2)/E6(R3) or institutional ethics review board (IRB/ERC) training details.]',
        ],
      },
    ],
  },
  {
    id: 'university-extension',
    tierLabel: 'Tier 03',
    title: 'University Extension Courses (Credit & Non-Credit)',
    description:
      'Targeted post-baccalaureate and university extension coursework across biostatistics, epidemiology, clinical SAS, and health informatics.',
    defaultOpen: false,
    items: [
      {
        title: '[PLACEHOLDER: Biostatistics Extension Course Title]',
        issuer: '[PLACEHOLDER: University / Extension School Name]',
        dateOrStatus: '[PLACEHOLDER: Date Completed]',
        creditType: '[PLACEHOLDER: Credit / Non-Credit Extension]',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          '[PLACEHOLDER: Key topics — e.g., survival analysis, generalized linear models, power & sample size estimation.]',
        ],
      },
      {
        title: '[PLACEHOLDER: Epidemiology & Infectious Disease Surveillance Course]',
        issuer: '[PLACEHOLDER: University / Public Health School Name]',
        dateOrStatus: '[PLACEHOLDER: Date Completed]',
        creditType: '[PLACEHOLDER: Credit / Non-Credit Extension]',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          '[PLACEHOLDER: Key topics — e.g., outbreak investigation, study design, bias/confounding control, compartmental modeling.]',
        ],
      },
      {
        title: '[PLACEHOLDER: Clinical Data Analysis & SAS Programming Course]',
        issuer: '[PLACEHOLDER: University / Accredited SAS Partner]',
        dateOrStatus: '[PLACEHOLDER: Date Completed]',
        creditType: '[PLACEHOLDER: Credit / Non-Credit Extension]',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          '[PLACEHOLDER: Key topics — e.g., CDISC SDTM/ADaM standards, clinical TLF generation, PROC SQL/REPORT/LIFETEST.]',
        ],
      },
      {
        title: '[PLACEHOLDER: Health Informatics & Psychometric Assessment Course]',
        issuer: '[PLACEHOLDER: University / Extension Program]',
        dateOrStatus: '[PLACEHOLDER: Date Completed]',
        creditType: '[PLACEHOLDER: Credit / Non-Credit Extension]',
        verificationUrl: '[PLACEHOLDER: Verification URL]',
        highlights: [
          '[PLACEHOLDER: Key topics — e.g., EHR interoperability, healthcare BI dashboards, IRT/Rasch scale validation.]',
        ],
      },
    ],
  },
];

export const cpeCpdEntries: CpeCpdEntry[] = [
  {
    topic: '[PLACEHOLDER: Applied Biostatistics & Clinical Trial Reporting Seminar]',
    provider: '[PLACEHOLDER: Professional Association / Academic Host]',
    date: '[PLACEHOLDER: Month YYYY]',
    creditHours: '[PLACEHOLDER: X.X CPE/CPD Hours]',
    verificationUrl: '[PLACEHOLDER: Verification URL]',
  },
  {
    topic: '[PLACEHOLDER: Antimicrobial Resistance (AMR) & IPC Public Health Workshop]',
    provider: '[PLACEHOLDER: WHO OpenWHO / Public Health Society]',
    date: '[PLACEHOLDER: Month YYYY]',
    creditHours: '[PLACEHOLDER: X.X CPE/CPD Hours]',
    verificationUrl: '[PLACEHOLDER: Verification URL]',
  },
  {
    topic: '[PLACEHOLDER: Healthcare Data Privacy, Ethics & De-Identification Briefing]',
    provider: '[PLACEHOLDER: Health Informatics / Privacy Organization]',
    date: '[PLACEHOLDER: Month YYYY]',
    creditHours: '[PLACEHOLDER: X.X CPE/CPD Hours]',
    verificationUrl: '[PLACEHOLDER: Verification URL]',
  },
  {
    topic: '[PLACEHOLDER: Reproducible Research, FAIR Data & Open Science Training]',
    provider: '[PLACEHOLDER: Research Network / University Library]',
    date: '[PLACEHOLDER: Month YYYY]',
    creditHours: '[PLACEHOLDER: X.X CPE/CPD Hours]',
    verificationUrl: '[PLACEHOLDER: Verification URL]',
  },
];
