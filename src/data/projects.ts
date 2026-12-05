export type ProjectDomain =
  | 'Epidemiology'
  | 'Biostatistics'
  | 'Clinical SAS'
  | 'Psychometrics'
  | 'Health Informatics'
  | 'Research & Quant';

export type ProjectTool =
  | 'SAS'
  | 'R'
  | 'Python'
  | 'SQL'
  | 'SPSS'
  | 'jamovi'
  | 'R Shiny'
  | 'Streamlit'
  | 'LaTeX';

export interface DataPrivacyNote {
  dataType: 'Synthetic' | 'Public' | 'Anonymized/Aggregated';
  standards: string[];
  statement: string;
}

export interface ProjectLinks {
  github?: string;
  liveDemo?: string;
  codebookOrSap?: string;
  plainLanguageBrief?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  featured: boolean;
  domains: ProjectDomain[];
  tools: ProjectTool[];
  thumbnail: string;
  thumbnailAlt: string;
  dataPrivacyNote: DataPrivacyNote;
  question: string;
  dataAndEthics: string;
  methodsAndStack: string;
  visualAndCode: {
    summary: string;
    embedOrDemoNote: string;
    codeSnippetLanguage: string;
    codeSnippet: string;
  };
  impact: string;
  links: ProjectLinks;
}

export const ALL_DOMAINS: ProjectDomain[] = [
  'Epidemiology',
  'Biostatistics',
  'Clinical SAS',
  'Psychometrics',
  'Health Informatics',
  'Research & Quant',
];

export const ALL_TOOLS: ProjectTool[] = [
  'SAS',
  'R',
  'Python',
  'SQL',
  'SPSS',
  'jamovi',
  'R Shiny',
  'Streamlit',
  'LaTeX',
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'sir-infectious-disease-modeling',
    title: 'SIR Compartmental Infectious Disease Modeling',
    subtitle:
      'Parameter sensitivity analysis for basic reproduction number (R0), transmission rate (β), and recovery rate (γ) with a plain-language outbreak brief.',
    featured: true,
    domains: ['Epidemiology', 'Biostatistics'],
    tools: ['R', 'Python', 'LaTeX'],
    thumbnail: '/images/placeholders/epi-sir-placeholder.svg',
    thumbnailAlt:
      'Schematic of Susceptible, Infected, and Recovered epidemic trajectory curves over time.',
    dataPrivacyNote: {
      dataType: 'Synthetic',
      standards: ['Open Epidemiological Modeling', 'Reproducible Simulation'],
      statement:
        'This study uses purely synthetic compartmental ODE simulations and publicly parameterized literature baselines. Zero patient-level or identifiable records are used.',
    },
    question:
      '[PLACEHOLDER: Define the core epidemiological question — e.g., How do incremental reductions in transmission rate (β) through non-pharmaceutical interventions shift peak infection timing, healthcare surge capacity, and final epidemic size across R0 scenarios?]',
    dataAndEthics:
      '[PLACEHOLDER: Document the synthetic population parameters (N, S0, I0, R0), literature-derived parameter ranges for β and γ, and reproducibility controls (fixed random seeds, open parameter tables) ensuring transparent public health communication.]',
    methodsAndStack:
      '[PLACEHOLDER: Detail numerical ODE integration in R (deSolve) and Python (SciPy solve_ivp), Latin Hypercube / grid sensitivity sweeps over R0 = β/γ, herd immunity threshold derivation (1 - 1/R0), and publication-grade LaTeX reporting.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Describe key visual outputs — multi-scenario epidemic curves, R0 phase-plane heatmaps, and peak-burden sensitivity plots.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Embed interactive Plotly HTML chart or link to reproducible simulation notebook / animated scenario GIF.]',
      codeSnippetLanguage: 'python',
      codeSnippet: `# Synthetic SIR ODE system (SciPy)
def sir_derivatives(t, y, beta, gamma, population):
    s, i, r = y
    ds_dt = -beta * s * i / population
    di_dt = (beta * s * i / population) - gamma * i
    dr_dt = gamma * i
    return [ds_dt, di_dt, dr_dt]`,
    },
    impact:
      '[PLACEHOLDER: Summarize the plain-language public health takeaway — translating R0 sensitivity thresholds into actionable timing windows for community health education and surge preparedness.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/sir-modeling]',
      liveDemo: '[PLACEHOLDER: https://your-demo-url.example.com/sir-model]',
      codebookOrSap:
        '[PLACEHOLDER: https://github.com/your-username/sir-modeling/blob/main/SAP.md]',
      plainLanguageBrief:
        '[PLACEHOLDER: https://github.com/your-username/sir-modeling/blob/main/plain-language-brief.pdf]',
    },
  },
  {
    slug: 'hiv-epidemiological-modeling',
    title: 'HIV Data Modeling & Epidemiological Surveillance',
    subtitle:
      'Longitudinal HIV incidence trend modeling, regional disparity mapping, and epidemiological surveillance synthesis using public health datasets.',
    featured: false,
    domains: ['Epidemiology', 'Health Informatics'],
    tools: ['R', 'Python', 'SQL'],
    thumbnail: '/images/placeholders/epi-sir-placeholder.svg',
    thumbnailAlt:
      'Epidemiological surveillance trajectory diagram representing HIV incidence and care cascade monitoring.',
    dataPrivacyNote: {
      dataType: 'Public',
      standards: ['RA 10173 (Philippine Data Privacy Act)', 'HIPAA Safe Harbor'],
      statement:
        'Built exclusively from publicly released, aggregated national/global HIV surveillance reports (e.g., UNAIDS / WHO / DOH regional aggregates). No individual-level HIV status data is accessed or exposed.',
    },
    question:
      '[PLACEHOLDER: State the surveillance question — e.g., Which demographic and regional strata exhibit diverging HIV diagnosis trends, and where are the widest gaps along the 95-95-95 testing-to-viral-suppression cascade?]',
    dataAndEthics:
      '[PLACEHOLDER: Describe public surveillance data sources, SQL extraction/cleaning pipeline, regional aggregation safeguards against stigmatizing small-area identification, and ethical framing aligned with HIV advocacy.]',
    methodsAndStack:
      '[PLACEHOLDER: Outline Poisson / Negative Binomial trend regression, age-standardized incidence rates, geospatial choropleth mapping in R/Python, and SQL staging tables for reproducible surveillance updates.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Describe surveillance outputs — regional geospatial incidence map, 95-95-95 care-cascade funnel chart, and forecast confidence intervals.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for geospatial choropleth map screenshot or interactive regional surveillance dashboard.]',
      codeSnippetLanguage: 'sql',
      codeSnippet: `-- Aggregated regional surveillance rate calculation (public summary table)
SELECT
  region_code,
  report_year,
  SUM(new_diagnoses) AS total_cases,
  ROUND((SUM(new_diagnoses) * 100000.0) / NULLIF(SUM(population_at_risk), 0), 2) AS rate_per_100k
FROM public_hiv_surveillance_agg
GROUP BY region_code, report_year
ORDER BY report_year DESC, rate_per_100k DESC;`,
    },
    impact:
      '[PLACEHOLDER: Explain how surveillance insights inform targeted, stigma-free community testing campaigns and plain-language HIV awareness briefs.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/hiv-surveillance]',
      codebookOrSap:
        '[PLACEHOLDER: https://github.com/your-username/hiv-surveillance/blob/main/metadata.md]',
      plainLanguageBrief:
        '[PLACEHOLDER: https://github.com/your-username/hiv-surveillance/blob/main/hiv-policy-brief.pdf]',
    },
  },
  {
    slug: 'clinical-sas-tlf-cdisc',
    title: 'Clinical SAS TLF & CDISC-Style Mock Study',
    subtitle:
      'End-to-end synthetic clinical trial programming covering SDTM/ADaM dataset concepts, Demographics Table 14.1, Adverse Events summaries, and Kaplan-Meier survival analysis.',
    featured: true,
    domains: ['Clinical SAS', 'Biostatistics'],
    tools: ['SAS', 'SQL', 'LaTeX'],
    thumbnail: '/images/placeholders/clinical-sas-placeholder.svg',
    thumbnailAlt:
      'Clinical SAS workflow diagram showing SDTM to ADaM derivation, Table 14.1 demographics summary, and Kaplan-Meier survival curve.',
    dataPrivacyNote: {
      dataType: 'Synthetic',
      standards: ['CDISC SDTM/ADaM Concepts', 'HIPAA De-Identification', 'ICH E9 Principles'],
      statement:
        'All subjects, treatment arms, adverse event records, and time-to-event endpoints are 100% synthetically generated for clinical programming demonstration. No real trial sponsor or patient data is included.',
    },
    question:
      '[PLACEHOLDER: Define the mock clinical trial objective — e.g., Evaluating baseline demographic balance, treatment-emergent adverse event (TEAE) incidence, and progression-free survival across synthetic Phase III study arms.]',
    dataAndEthics:
      '[PLACEHOLDER: Document synthetic SDTM domains (DM, AE, EX, VS), derived ADaM datasets (ADSL, ADAE, ADTTE), traceability metadata, and ICH/HIPAA privacy compliance for mock clinical outputs.]',
    methodsAndStack:
      '[PLACEHOLDER: Detail SAS Base, PROC SQL, PROC REPORT for Table 14.1 demographics and TEAE incidence summaries, PROC LIFETEST for Kaplan-Meier survival curves with log-rank p-values, and macro-driven QC validation.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Highlight generated TLF artifacts — Table 14.1.1 Demographics & Baseline Characteristics, Table 14.3.1 TEAE Summary by SOC/PT, and Figure 14.2.1 Kaplan-Meier Survival Curve.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for rendered RTF/PDF Table 14.1 preview and Kaplan-Meier figure export.]',
      codeSnippetLanguage: 'sas',
      codeSnippet: `/* Synthetic Clinical SAS — Kaplan-Meier Survival Analysis (ADTTE) */
proc lifetest data=adam.adtte plots=survival(atrisk=0 to 24 by 6 cl);
  time aval * cnsr(1);
  strata trt01p / test=logrank;
  title "Figure 14.2.1: Kaplan-Meier Survival Curve by Treatment Arm (Synthetic)";
run;`,
    },
    impact:
      '[PLACEHOLDER: Summarize clinical programming value — demonstrating audit-ready TLF formatting, reproducible SAS macro architecture, and regulatory-aligned documentation for biopharma and CRO teams.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/clinical-sas-tlf-mock]',
      codebookOrSap:
        '[PLACEHOLDER: https://github.com/your-username/clinical-sas-tlf-mock/blob/main/mock-sap.pdf]',
    },
  },
  {
    slug: 'healthcare-psychometrics-irt-rasch',
    title: 'Psychometrics in Healthcare: IRT & Rasch Modeling',
    subtitle:
      'Validation of health-related attitudes and patient/educator assessment scales using Item Characteristic Curves, Wright maps, and reliability/validity diagnostics.',
    featured: true,
    domains: ['Psychometrics', 'Biostatistics'],
    tools: ['R', 'SPSS', 'jamovi', 'LaTeX'],
    thumbnail: '/images/placeholders/psychometric-dashboard-placeholder.svg',
    thumbnailAlt:
      'Psychometric evaluation dashboard featuring 2PL Item Characteristic Curves, Wright person-item map, and reliability indices.',
    dataPrivacyNote: {
      dataType: 'Anonymized/Aggregated',
      standards: ['RA 10173 (Philippine Data Privacy Act)', 'Institutional Ethics & Informed Consent'],
      statement:
        'Survey responses are fully anonymized with zero direct or quasi-identifiers published. All displayed diagnostics represent aggregated item-level psychometric parameters.',
    },
    question:
      '[PLACEHOLDER: State the psychometric research question — e.g., Do items on a healthcare/science-perception survey exhibit unidimensionality, acceptable Rasch infit/outfit statistics, and invariance across respondent subgroups?]',
    dataAndEthics:
      '[PLACEHOLDER: Describe instrument structure (Likert / dichotomous items), de-identification protocol, missing-data handling, and institutional ethics/consent considerations.]',
    methodsAndStack:
      '[PLACEHOLDER: Outline Classical Test Theory diagnostics (Cronbach’s α, McDonald’s ω in jamovi/SPSS), Rasch Partial Credit / 2PL IRT modeling in R (mirt, TAM, eRm), Wright maps, Differential Item Functioning (DIF), and CFA.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Describe key visual outputs — Item Characteristic Curves (ICCs), Test Information Function (TIF), and Person-Item Wright Maps highlighting targeting gaps.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for high-resolution Wright map / ICC panel figure or downloadable psychometric report PDF.]',
      codeSnippetLanguage: 'r',
      codeSnippet: `# R (mirt) — Graded Response / 2PL IRT Calibration
library(mirt)
irt_model <- mirt(data = item_matrix, model = 1, itemtype = "graded", SE = TRUE)
item_params <- coef(irt_model, IRTpars = TRUE, simplify = TRUE)$items
plot(irt_model, type = "trace", main = "Item Characteristic Curves")`,
    },
    impact:
      '[PLACEHOLDER: Explain how item-level diagnostics improved instrument precision, shortened respondent burden, and supported evidence-based health and science education evaluation.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/healthcare-psychometrics-irt]',
      codebookOrSap:
        '[PLACEHOLDER: https://github.com/your-username/healthcare-psychometrics-irt/blob/main/instrument-codebook.md]',
      plainLanguageBrief:
        '[PLACEHOLDER: https://github.com/your-username/healthcare-psychometrics-irt/blob/main/executive-summary.pdf]',
    },
  },
  {
    slug: 'interactive-psychometric-bi-dashboards',
    title: 'Interactive Psychometric & Epistemic BI Dashboards',
    subtitle:
      'Dual-stack interactive decision dashboards built with R Shiny (bslib + Plotly) and Python (Streamlit + Plotly) for exploring latent traits, reliability, and subgroup trends.',
    featured: true,
    domains: ['Psychometrics', 'Health Informatics'],
    tools: ['R', 'R Shiny', 'Python', 'Streamlit'],
    thumbnail: '/images/placeholders/psychometric-dashboard-placeholder.svg',
    thumbnailAlt:
      'Interactive psychometric BI dashboard layout with KPI summary strip, item curves, and subgroup distribution controls.',
    dataPrivacyNote: {
      dataType: 'Anonymized/Aggregated',
      standards: ['RA 10173 (Philippine Data Privacy Act)', 'WCAG 2.1 AA Accessible Charts'],
      statement:
        'Dashboards operate exclusively on anonymized, pre-aggregated or synthetic demonstration datasets with small-cell suppression enforced on interactive subgroup filters.',
    },
    question:
      '[PLACEHOLDER: Define the stakeholder need — e.g., How can educators, researchers, and public health coordinators interactively inspect psychometric scores and epistemic perception subscales without writing statistical code?]',
    dataAndEthics:
      '[PLACEHOLDER: Explain data schema, respondent anonymity thresholds (e.g., suppressing subgroup filters with n < 5), colorblind-safe Plotly palettes, and keyboard-navigable dashboard layout.]',
    methodsAndStack:
      '[PLACEHOLDER: Detail dual implementations — R Shiny with bslib responsive cards and Plotly interactivity alongside Python Streamlit with cached data loaders, Plotly charts, and downloadable CSV/report summaries.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Describe live interactive modules — dynamic subscale filters, real-time reliability KPI cards, ICC/distribution overlays, and subgroup comparison tabs.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for live Shinyapps.io / Streamlit Community Cloud link or embedded walkthrough GIF.]',
      codeSnippetLanguage: 'r',
      codeSnippet: `# R Shiny + bslib + Plotly UI skeleton
ui <- bslib::page_sidebar(
  title = "Psychometric & Epistemic BI Explorer",
  sidebar = bslib::sidebar(
    selectInput("subscale", "Select Subscale", choices = subscale_choices)
  ),
  bslib::card(
    bslib::card_header("Latent Score Distribution"),
    plotly::plotlyOutput("score_plot")
  )
)`,
    },
    impact:
      '[PLACEHOLDER: Describe how interactive BI tooling reduced ad-hoc reporting turnaround and empowered non-technical partners to explore assessment validity directly.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/psychometric-bi-dashboards]',
      liveDemo: '[PLACEHOLDER: https://your-streamlit-or-shiny-demo.example.com]',
    },
  },
  {
    slug: 'sas-viya-to-python-migration',
    title: 'SAS Viya Visual Analytics to Python Dashboard Migration',
    subtitle:
      'Workflow modernization case study translating proprietary SAS Viya visual analytics reports into an open-source, version-controlled Python Streamlit + Plotly stack.',
    featured: false,
    domains: ['Clinical SAS', 'Health Informatics', 'Research & Quant'],
    tools: ['SAS', 'Python', 'Streamlit', 'SQL'],
    thumbnail: '/images/placeholders/clinical-sas-placeholder.svg',
    thumbnailAlt:
      'Analytics modernization schematic contrasting enterprise SAS workflows with Python Streamlit dashboards.',
    dataPrivacyNote: {
      dataType: 'Synthetic',
      standards: ['Reproducible Analytics', 'Zero Proprietary Data Exposure'],
      statement:
        'Migration benchmarks and visual parity tests are demonstrated on synthetic, non-proprietary operational datasets. No client or institutional production data is shared.',
    },
    question:
      '[PLACEHOLDER: State the modernization question — e.g., How can teams replicate enterprise SAS Viya Visual Analytics KPIs, drill-downs, and statistical summaries in Python Streamlit while preserving numerical parity and lowering licensing overhead?]',
    dataAndEthics:
      '[PLACEHOLDER: Document synthetic benchmark datasets, numerical reconciliation checks between SAS outputs and Python Pandas/Statsmodels calculations, and governance controls.]',
    methodsAndStack:
      '[PLACEHOLDER: Detail metric translation from SAS Viya calculated items to Python (Pandas, SciPy, Statsmodels, Plotly), Streamlit state management, automated unit parity tests, and Git-based CI deployment.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Summarize visual & numerical parity benchmarks — side-by-side KPI reconciliation table, interactive drill-down filters, and latency comparison.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for live Streamlit demo link or before/after workflow architecture diagram.]',
      codeSnippetLanguage: 'python',
      codeSnippet: `# Python Streamlit + Plotly parity module
import streamlit as st
import plotly.express as px

def render_kpi_trend(df, metric_col: str) -> None:
    fig = px.line(df, x="period", y=metric_col, color="cohort", markers=True)
    fig.update_layout(template="plotly_white", hovermode="x unified")
    st.plotly_chart(fig, use_container_width=True)`,
    },
    impact:
      '[PLACEHOLDER: Quantify or describe the operational benefit — transparent Git versioning, portable cloud deployment, and zero vendor lock-in for analytics teams.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/sas-viya-to-python]',
      liveDemo: '[PLACEHOLDER: https://your-migration-demo.example.com]',
    },
  },
  {
    slug: 'hospital-health-informatics-freelance',
    title: 'Hospital Data Analysis & Clinical Survey Insights',
    subtitle:
      'Anonymized freelance portfolio summary covering hospital utilization analytics, ICD-coded case-mix exploration, and clinical survey modeling under strict privacy safeguards.',
    featured: false,
    domains: ['Health Informatics', 'Biostatistics'],
    tools: ['R', 'Python', 'SQL', 'SPSS'],
    thumbnail: '/images/placeholders/hospital-analytics-placeholder.svg',
    thumbnailAlt:
      'Hospital operations and de-identified clinical survey analytics chart with HIPAA and RA 10173 compliance badge.',
    dataPrivacyNote: {
      dataType: 'Anonymized/Aggregated',
      standards: [
        'HIPAA Privacy & Security Rule',
        'RA 10173 (Philippine Data Privacy Act)',
        'Small-Cell Suppression (n < 5)',
      ],
      statement:
        'This summary presents only de-identified, aggregated methodology patterns and synthetic illustrative metrics. All client-specific hospital records, patient identifiers, and proprietary figures are strictly excluded under NDA, HIPAA, and RA 10173.',
    },
    question:
      '[PLACEHOLDER: Frame the healthcare operations question — e.g., What clinical and workflow factors drive length-of-stay variability, outpatient follow-up adherence, and patient-reported care quality across hospital service lines?]',
    dataAndEthics:
      '[PLACEHOLDER: Detail the privacy-first intake checklist — removing all 18 HIPAA identifiers, enforcing RA 10173 data minimization, ICD-10 grouping validation, and encrypted local analysis environments.]',
    methodsAndStack:
      '[PLACEHOLDER: Describe SQL cohort construction, generalized linear models (Gamma/log-link for length of stay, logistic regression for readmission), SPSS/R clinical survey weighting, and executive slide/brief delivery.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Outline anonymized visual deliverables — service-line length-of-stay comparisons, survey satisfaction drivers, and data quality audit scorecards.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for sanitized synthetic dashboard mockup or de-identification checklist PDF.]',
      codeSnippetLanguage: 'sql',
      codeSnippet: `-- Privacy-safe aggregation with small-cell suppression (n < 5)
SELECT
  service_line,
  icd10_chapter,
  CASE WHEN COUNT(*) < 5 THEN NULL ELSE COUNT(*) END AS suppressed_n,
  CASE WHEN COUNT(*) < 5 THEN NULL ELSE ROUND(AVG(los_days), 2) END AS mean_los
FROM deidentified_encounters
GROUP BY service_line, icd10_chapter;`,
    },
    impact:
      '[PLACEHOLDER: Describe decision-making impact for clinical administrators — clearer bottleneck visibility, validated survey metrics, and repeatable privacy-compliant reporting templates.]',
    links: {
      codebookOrSap:
        '[PLACEHOLDER: https://github.com/your-username/hospital-analytics-template/blob/main/deid-checklist.md]',
      plainLanguageBrief:
        '[PLACEHOLDER: https://github.com/your-username/hospital-analytics-template/blob/main/workflow-overview.pdf]',
    },
  },
  {
    slug: 'systematic-review-fair-reproducibility',
    title: 'Systematic Literature Synthesis & FAIR-Compliant Dataset Packaging',
    subtitle:
      'End-to-end reproducible research workflow combining PRISMA-aligned literature synthesis, FAIR metadata packaging, LaTeX typesetting, and quantitative time-series extensions.',
    featured: false,
    domains: ['Research & Quant', 'Biostatistics'],
    tools: ['R', 'Python', 'LaTeX'],
    thumbnail: '/images/placeholders/hospital-analytics-placeholder.svg',
    thumbnailAlt:
      'Diagram illustrating reproducible research pipeline, FAIR dataset metadata packaging, and structured synthesis outputs.',
    dataPrivacyNote: {
      dataType: 'Public',
      standards: ['FAIR Data Principles (Findable, Accessible, Interoperable, Reusable)', 'PRISMA 2020'],
      statement:
        'Built from published peer-reviewed literature, open metadata schemas, and publicly shareable codebooks deposited in persistent repositories (e.g., Figshare/OSF).',
    },
    question:
      '[PLACEHOLDER: Define the synthesis and reproducibility objective — e.g., How can multi-study evidence in health/science education and quantitative time-series modeling be synthesized and archived as FAIR, machine-readable research packages?]',
    dataAndEthics:
      '[PLACEHOLDER: Document PRISMA screening logs, open licensing (CC-BY / MIT), structured JSON/CSV codebooks, DOI-ready Figshare packaging, and transparent authorship/attribution standards.]',
    methodsAndStack:
      '[PLACEHOLDER: Detail systematic screening and coding protocols, meta-analytic / quantitative time-series and PCA/NLP extensions from graduate MScFE coursework, Quarto/R Markdown reproducible pipelines, and LaTeX manuscript typesetting.]',
    visualAndCode: {
      summary:
        '[PLACEHOLDER: Highlight key outputs — PRISMA flow diagram, evidence gap matrix, FAIR metadata checklist, and reproducible LaTeX/Quarto manuscript template.]',
      embedOrDemoNote:
        '[PLACEHOLDER: Slot for Figshare DOI package link or PRISMA flow figure preview.]',
      codeSnippetLanguage: 'python',
      codeSnippet: `# FAIR dataset checksum & schema manifest generator
import hashlib, json
from pathlib import Path

def build_manifest(csv_path: Path) -> dict:
    digest = hashlib.sha256(csv_path.read_bytes()).hexdigest()
    return {
        "file": csv_path.name,
        "sha256": digest,
        "license": "CC-BY-4.0",
        "standard": "FAIR-Compliant Codebook v1.0",
    }`,
    },
    impact:
      '[PLACEHOLDER: Summarize scholarly impact — enabling independent verification, accelerating secondary meta-analyses, and establishing reusable open-science standards.]',
    links: {
      github: '[PLACEHOLDER: https://github.com/your-username/fair-research-package]',
      codebookOrSap: '[PLACEHOLDER: https://figshare.com/articles/dataset/YOUR_DOI]',
      plainLanguageBrief:
        '[PLACEHOLDER: https://github.com/your-username/fair-research-package/blob/main/research-brief.pdf]',
    },
  },
];

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.featured).slice(0, 4);
}
