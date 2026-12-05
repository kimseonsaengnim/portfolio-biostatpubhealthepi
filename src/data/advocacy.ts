export interface AdvocacyDeliverable {
  label: string;
  url: string;
}

export interface AdvocacyEntry {
  id: string;
  focusArea: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  deliverablesOrArtifacts: AdvocacyDeliverable[];
  visualPlaceholder: string;
  visualAlt: string;
}

export const advocacyEntries: AdvocacyEntry[] = [
  {
    id: 'disability-rights-inclusion',
    focusArea: 'Disability Rights & Inclusion',
    role: 'Volunteer Officer — PWD Council',
    organization: '[PLACEHOLDER: Local / Institutional Persons with Disabilities (PWD) Council]',
    period: '[PLACEHOLDER: Year – Present]',
    summary:
      '[PLACEHOLDER: Describe your volunteer leadership advancing disability inclusion, accessible community health services, and WCAG-aligned digital/informational accessibility for persons with disabilities.]',
    deliverablesOrArtifacts: [
      {
        label: 'Accessibility & Inclusion Policy Brief',
        url: '[PLACEHOLDER: https://link-to-policy-brief.example.com]',
      },
      {
        label: 'Community Disability Rights Resource Guide',
        url: '[PLACEHOLDER: https://link-to-resource-guide.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing disability rights advocacy and accessible health systems.',
  },
  {
    id: 'mental-health-awareness',
    focusArea: 'Mental Health Awareness',
    role: 'Student Organization Leader & Mental Health Advocate',
    organization: 'UNESCO Clubs ([PLACEHOLDER: Chapter / University Name])',
    period: '[PLACEHOLDER: Year – Year]',
    summary:
      '[PLACEHOLDER: Highlight student-led mental health literacy campaigns, peer support forums, stigma-reduction initiatives, and evidence-informed wellness programming organized through UNESCO Clubs.]',
    deliverablesOrArtifacts: [
      {
        label: 'Youth Mental Health Campaign Infographic',
        url: '[PLACEHOLDER: https://link-to-infographic.example.com]',
      },
      {
        label: 'Workshop Deck & Facilitator Summary',
        url: '[PLACEHOLDER: https://link-to-workshop-deck.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing youth mental health awareness campaigns with UNESCO Clubs.',
  },
  {
    id: 'hiv-awareness-advocacy',
    focusArea: 'HIV Awareness & Epidemiological Advocacy',
    role: '[PLACEHOLDER: Public Health Advocate / Data Communicator]',
    organization: '[PLACEHOLDER: Community Health Initiative / Coalition]',
    period: '[PLACEHOLDER: Year – Present]',
    summary:
      '[PLACEHOLDER: Detail efforts translating HIV epidemiological surveillance trends into stigma-free prevention messaging, testing literacy, and accessible community health briefs.]',
    deliverablesOrArtifacts: [
      {
        label: 'Plain-Language HIV Surveillance Brief',
        url: '[PLACEHOLDER: https://link-to-hiv-brief.example.com]',
      },
      {
        label: 'Testing & Care Cascade Infographic',
        url: '[PLACEHOLDER: https://link-to-hiv-infographic.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing HIV epidemiological literacy and stigma-free outreach.',
  },
  {
    id: 'amr-awareness-advocacy',
    focusArea: 'Antimicrobial Resistance (AMR) Awareness & Advocacy',
    role: '[PLACEHOLDER: AMR Awareness Advocate / Science Communicator]',
    organization: '[PLACEHOLDER: Campaign / Academic / Public Health Group]',
    period: '[PLACEHOLDER: Year – Present]',
    summary:
      '[PLACEHOLDER: Describe initiatives raising public and student awareness on responsible antimicrobial stewardship, One Health drivers of AMR, and evidence-based prescribing literacy.]',
    deliverablesOrArtifacts: [
      {
        label: 'AMR Stewardship Public Explainer',
        url: '[PLACEHOLDER: https://link-to-amr-explainer.example.com]',
      },
      {
        label: 'World AMR Awareness Week Campaign Kit',
        url: '[PLACEHOLDER: https://link-to-amr-campaign.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing antimicrobial resistance awareness and stewardship advocacy.',
  },
  {
    id: 'ipc-awareness',
    focusArea: 'Infection Prevention & Control (IPC) Awareness',
    role: '[PLACEHOLDER: Public Health Volunteer / Health Communicator]',
    organization: '[PLACEHOLDER: Community / Campus Health Program]',
    period: '[PLACEHOLDER: Year – Present]',
    summary:
      '[PLACEHOLDER: Outline work promoting practical infection prevention and control (IPC) habits—hand hygiene, respiratory etiquette, and outbreak preparedness—grounded in epidemiological evidence.]',
    deliverablesOrArtifacts: [
      {
        label: 'Community IPC Visual Checklist',
        url: '[PLACEHOLDER: https://link-to-ipc-checklist.example.com]',
      },
      {
        label: 'Outbreak Preparedness Infographic',
        url: '[PLACEHOLDER: https://link-to-ipc-infographic.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing infection prevention and control awareness materials.',
  },
  {
    id: 'health-education-science-comm',
    focusArea: 'Health Education Analysis & Plain-Language Science Communication',
    role: '[PLACEHOLDER: Science & Health Education Researcher]',
    organization: '[PLACEHOLDER: Research Group / Independent Initiative]',
    period: '[PLACEHOLDER: Year – Present]',
    summary:
      '[PLACEHOLDER: Connect your BSc. MST – Biology and psychometric education research to analyzing misconceptions in health and evolutionary biology, producing plain-language briefs for educators and the public.]',
    deliverablesOrArtifacts: [
      {
        label: 'Health Literacy & Science Education Brief',
        url: '[PLACEHOLDER: https://link-to-health-ed-brief.example.com]',
      },
      {
        label: 'Plain-Language Research Translation Series',
        url: '[PLACEHOLDER: https://link-to-science-comm.example.com]',
      },
    ],
    visualPlaceholder: '/images/placeholders/advocacy-impact-placeholder.svg',
    visualAlt:
      'Visual schematic representing health education analysis and plain-language science communication.',
  },
];
