export interface ProfileLink {
  id: 'github' | 'linkedin' | 'orcid' | 'scholar' | 'researchgate' | 'figshare';
  label: string;
  url: string;
  description: string;
}

export interface CorePillar {
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  fullName: string;
  shortName: string;
  headline: string;
  subheadline: string;
  locationLabel: string;
  availability: {
    status: string;
    details: string;
    regions: string[];
    engagementTypes: string[];
  };
  cvPath: string;
  email: string;
  contactFormAction: string;
  privacyEthicsStatement: string;
  copyrightName: string;
  navItems: NavItem[];
  corePillars: CorePillar[];
  profiles: ProfileLink[];
  aboutNarrative: {
    lead: string;
    paragraphs: string[];
    values: { title: string; detail: string }[];
  };
}

export const siteConfig: SiteConfig = {
  fullName: '[PLACEHOLDER: Your Full Name]',
  shortName: '[PLACEHOLDER: Initials / Short Name]',
  headline:
    'Public Health & Clinical Data Analyst | Biostatistics, Epidemiology & Clinical SAS',
  subheadline:
    '[PLACEHOLDER: 2-sentence positioning statement uniting UP Biology, statistical/psychometric modeling, Clinical SAS/medical coding standards, and public health advocacy.]',
  locationLabel: '[PLACEHOLDER: City, Philippines · Remote International]',
  availability: {
    status: 'Open to Opportunities',
    details:
      'Full-time roles (Philippines & Remote International), Paid Graduate Internships, and Freelance Biostatistics / Health Informatics Projects',
    regions: [
      'Philippines (Nationwide / Hybrid / Remote)',
      'Remote Worldwide (Async & Overlap-Friendly)',
      'International Opportunities',
    ],
    engagementTypes: [
      'Full-Time Public Health / Clinical Data Analyst Roles',
      'Paid Graduate Internships (Biostatistics, Epidemiology, Health Informatics)',
      'Freelance Biostatistics, Survey Analysis & Clinical Analytics Projects',
    ],
  },
  cvPath: '/cv/CV.pdf',
  email: '[PLACEHOLDER: your.email@example.com]',
  contactFormAction: '[PLACEHOLDER: Formspree or Web3Forms endpoint]',
  privacyEthicsStatement:
    'All portfolio case studies strictly adhere to HIPAA de-identification principles and the Philippine Data Privacy Act of 2012 (RA 10173). No Protected Health Information (PHI) or personally identifiable patient records are stored or published on this site.',
  copyrightName: '[PLACEHOLDER: Your Full Name]',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Credentials', href: '/credentials' },
    { label: 'Advocacy', href: '/advocacy' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  corePillars: [
    {
      title: 'Epidemiology & Infectious Disease',
      summary:
        'Compartmental SIR modeling, HIV epidemiological surveillance, parameter sensitivity analysis, and plain-language public health translation.',
      href: '/projects?domain=Epidemiology',
      linkLabel: 'View epidemiology studies',
    },
    {
      title: 'Biostatistics & Psychometrics',
      summary:
        'IRT/Rasch psychometric validation, healthcare survey modeling, interactive R Shiny & Streamlit BI dashboards, and reproducible pipelines.',
      href: '/projects?domain=Biostatistics',
      linkLabel: 'View biostatistics work',
    },
    {
      title: 'Clinical SAS & Health Data Standards',
      summary:
        'CDISC SDTM/ADaM-aligned workflows, clinical TLF generation, ICD medical coding, and HIPAA / RA 10173 privacy-by-design data handling.',
      href: '/projects?domain=Clinical+SAS',
      linkLabel: 'View clinical SAS work',
    },
    {
      title: 'Public Health Advocacy & Education',
      summary:
        'PWD council leadership for disability inclusion, UNESCO Clubs mental health initiatives, AMR & IPC awareness, and science communication.',
      href: '/advocacy',
      linkLabel: 'Explore advocacy impact',
    },
  ],
  profiles: [
    {
      id: 'github',
      label: 'GitHub',
      url: '[PLACEHOLDER: https://github.com/your-username]',
      description: 'Reproducible R, Python, SAS, and dashboard repositories',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '[PLACEHOLDER: https://www.linkedin.com/in/your-profile]',
      description: 'Professional experience, credentials, and network',
    },
    {
      id: 'orcid',
      label: 'ORCID',
      url: '[PLACEHOLDER: https://orcid.org/0000-0000-0000-0000]',
      description: 'Persistent researcher identifier and academic works',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      url: '[PLACEHOLDER: https://scholar.google.com/citations?user=YOUR_ID]',
      description: 'Publications, preprints, and citation index',
    },
    {
      id: 'researchgate',
      label: 'ResearchGate',
      url: '[PLACEHOLDER: https://www.researchgate.net/profile/Your-Name]',
      description: 'Research outputs, posters, and technical reports',
    },
    {
      id: 'figshare',
      label: 'Figshare',
      url: '[PLACEHOLDER: https://figshare.com/authors/Your_Name/YOUR_ID]',
      description: 'FAIR-compliant datasets, codebooks, and supplementary files',
    },
  ],
  aboutNarrative: {
    lead: '[PLACEHOLDER: Opening 2-sentence narrative summary connecting your BSc. MST – Biology foundation at the University of the Philippines with biostatistics, Clinical SAS, and public health equity.]',
    paragraphs: [
      '[PLACEHOLDER: Paragraph 1 — Life Sciences & Quantitative Bridge: Describe how your biology training at the University of the Philippines evolved into rigorous quantitative analysis, accredited prior learning (ACE and ECTS/FIBAA), and graduate-level quantitative modeling (MScFE coursework).]',
      '[PLACEHOLDER: Paragraph 2 — Clinical Data Standards & Reproducibility: Detail your work across Clinical SAS TLF programming (CDISC SDTM/ADaM concepts), ICD/medical coding, hospital survey analytics, IRT/Rasch psychometrics, and FAIR-compliant reproducible research pipelines.]',
      '[PLACEHOLDER: Paragraph 3 — Public Health Advocacy & Accessibility: Highlight how volunteer leadership as a PWD council officer, UNESCO Clubs mental health initiatives, and AMR/IPC awareness shape your commitment to ethical, accessible, plain-language health data communication.]',
    ],
    values: [
      {
        title: 'Privacy & Ethics by Design',
        detail:
          'Strict adherence to HIPAA de-identification standards, the Philippine Data Privacy Act (RA 10173), and small-cell suppression in every healthcare workflow.',
      },
      {
        title: 'Reproducible & FAIR Science',
        detail:
          'Version-controlled scripts, structured data dictionaries, Statistical Analysis Plans (SAPs), and transparent LaTeX/Quarto documentation.',
      },
      {
        title: 'Accessible Communication',
        detail:
          'Translating complex epidemiological and psychometric outputs into WCAG-accessible dashboards and plain-language briefs for non-technical stakeholders.',
      },
    ],
  },
};
