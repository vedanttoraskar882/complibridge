export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Platform', href: '#platform' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Market Pricing', href: '#market-pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const PROTOTYPE_URL = 'https://complibridge-ai-prototype.vercel.app';

export interface Founder {
  name: string;
  role: string;
  bio: string;
}

export const FOUNDERS: Founder[] = [
  {
    name: 'Patrick Mozie',
    role: 'Founder and CEO',
    bio: 'Patrick leads commercial strategy, employer engagement, and sponsor-duty rule specification. He holds an MSc in Management with Human Resources from Bournemouth University and an MSc in Public Policy, and has worked in UK care settings.',
  },
  {
    name: 'Sneha N Kamble',
    role: 'Co-founder and COO, Compliance Product',
    bio: 'Sneha leads customer operations, onboarding, and data protection, and specifies right-to-work, reportable-event, and record-keeping workflows. She holds an MSc in Management with Human Resources from Bournemouth University and brings UK right-to-work verification and hotel HR experience.',
  },
  {
    name: 'Victor Adesuyi',
    role: 'Co-founder and CTO',
    bio: 'Victor built the prototype and leads engineering across the data model, field mapping, rules, reconciliation, and infrastructure. He holds an MSc in Information Technology with Distinction from Bournemouth University and has worked on data pipelines and validation at Acas and Nationwide Building Society.',
  },
];

export interface PlatformModule {
  number: number;
  title: string;
  description: string;
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    number: 1,
    title: 'Sponsored Worker Profiles',
    description:
      'Record CoS assignment and start dates, occupation code, salary, contracted hours, normal work location, and permission expiry. Review worker history by pay period.',
  },
  {
    number: 2,
    title: 'Data Import and AI-Assisted Mapping',
    description:
      'Use payroll and rota or attendance exports from existing systems. AI suggests mappings for fields such as basic pay, overtime, and hours. Staff confirm uncertain mappings and reuse approved mappings in later periods.',
  },
  {
    number: 3,
    title: 'Effective-Dated Rule Engine',
    description:
      'Determine which rule version applies to a worker and pay period based on sponsorship dates, occupation details, and relevant transitional provisions. Adviser review and sign-off are part of the planned commercial rule library.',
  },
  {
    number: 4,
    title: 'CoS Reconciliation Engine',
    description:
      'Compare actual pay, hours, role, and work location with the worker’s sponsorship records and applicable rules. Flag potential discrepancies, absence patterns, and delayed starts for staff review.',
  },
  {
    number: 5,
    title: 'Alerts and Reporting Tracker',
    description:
      'Show what triggered a finding. Assign a team member, track the deadline where a potential reporting duty is flagged, and record actions and completion dates.',
  },
  {
    number: 6,
    title: 'Visa and Right-to-Work Follow-Up',
    description:
      'Track permission expiry and schedule reminders for employer-led rechecks.',
  },
  {
    number: 7,
    title: 'Health Score, Dashboard and Evidence',
    description:
      'Show open findings, actions, and deadlines. The score reflects clean pay periods, reporting timeliness, finding severity, recheck status, and record completeness. Includes the evidence register, audit log, and printable Sponsor Licence Health Report. Site-level reporting is planned for the Multi-site plan.',
  },
];

export interface WorkflowStep {
  number: number;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: WorkflowStep[] = [
  {
    number: 1,
    title: 'Set up sponsorship records',
    description:
      'Add each worker’s CoS terms, assignment date, permission details, and relevant HR records.',
  },
  {
    number: 2,
    title: 'Import payroll and rota exports',
    description:
      'Confirm suggested field mappings at setup and reuse them for later pay periods. Capture updates to roles, locations, and working hours.',
  },
  {
    number: 3,
    title: 'Run the pay-period checks',
    description:
      'Resolve the applicable rule version and compare source records with sponsorship terms. Present the expected value, observed value, and supporting evidence.',
  },
  {
    number: 4,
    title: 'Review and follow up',
    description:
      'Assign an action, track the relevant deadline where a potential reporting duty is flagged, and refer case-specific questions to a regulated adviser.',
  },
  {
    number: 5,
    title: 'Keep an evidence trail',
    description:
      'Record the response and review worker history, source records, rule versions, and completed actions through the dashboard or Health Report.',
  },
];

export interface PricingPlan {
  name: string;
  workerBand: string;
  monthlyExclVat: string;
  monthlyInclVat: string;
  annualEquivalentExclVat: string;
  extraNote?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Essential',
    workerBand: 'Up to 15 sponsored workers',
    monthlyExclVat: '£99',
    monthlyInclVat: '£118.80 per month incl. VAT',
    annualEquivalentExclVat: '£1,188 annual equivalent excl. VAT',
  },
  {
    name: 'Professional',
    workerBand: '16–50 sponsored workers',
    monthlyExclVat: '£199',
    monthlyInclVat: '£238.80 per month incl. VAT',
    annualEquivalentExclVat: '£2,388 annual equivalent excl. VAT',
  },
  {
    name: 'Multi-site',
    workerBand: '51–150 sponsored workers',
    monthlyExclVat: '£399',
    monthlyInclVat: '£478.80 per month incl. VAT',
    annualEquivalentExclVat: '£4,788 annual equivalent excl. VAT',
    extraNote: 'Adds site-level reporting',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is CompliBridge AI for?',
    answer:
      'UK employers with a sponsor licence and an existing sponsored workforce. The initial focus is on small and medium employers in social care and hospitality.',
  },
  {
    question: 'Do we need to change payroll or rota systems?',
    answer:
      'The planned launch workflow uses exports from systems you already use. Direct integrations for supported systems are planned to follow.',
  },
  {
    question: 'Which checks does it run?',
    answer:
      'The platform is designed to check pay, hours, role, work location, absence, start dates, and permission expiry. Findings show the source record and applicable rule version.',
  },
  {
    question: 'Does CompliBridge AI submit reports to the Home Office?',
    answer:
      'The platform flags potential reporting duties and helps track actions and deadlines. Your team reviews the findings and handles any submission.',
  },
  {
    question: 'Can the platform carry out a right-to-work check?',
    answer:
      'Your team carries out the check. CompliBridge AI is designed to record the outcome and schedule any follow-up recheck.',
  },
  {
    question: 'How is employer data handled?',
    answer:
      'The planned commercial release includes UK cloud hosting, encryption in transit and at rest, role-based access, and multi-factor authentication. The plan schedules a data protection impact assessment and independent security testing before employer pilot data is accepted.',
  },
  {
    question: 'Can I see the platform now?',
    answer:
      'Use the prototype link to explore simulated care and hospitality examples. Pilot onboarding is planned for eligible employers once the required arrangements are in place.',
  },
  {
    question: 'Can I get advice on a specific worker’s case?',
    answer:
      'The employer reviews each finding and retains responsibility for its sponsor duties. Case-specific immigration questions can be referred to a regulated adviser.',
  },
];
