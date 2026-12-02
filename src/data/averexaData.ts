export interface JurisdictionEntity {
  id: string;
  code: string;
  tickerCode: string;
  countryLabel: string;
  city: string;
  entityName: string;
  regionSubtitle: string;
  practices: string;
  timeZone: string;
  utcOffsetLabel: string;
  featured?: boolean;
  registrationNote: string;
  formOption: string;
  deskHoursStart: number;
  deskHoursEnd: number;
}

export interface PracticeItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailDescription: string;
  deliverables: string[];
  primaryDesks: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  duration: string;
  title: string;
  description: string;
}

export interface ClientNote {
  id: string;
  quote: string;
  role: string;
  organization: string;
  portrait: string;
  portraitAlt: string;
  scopeTag: string;
}

export const ASSETS = {
  heroDubaiTower: '/images/hero_dubai_tower_1795195320258.jpg',
  groupBoardroom: '/images/group_boardroom_meeting_1795195318471.jpg',
  practiceContract: '/images/practice_contract_signing_1795195318781.jpg',
  clientPortrait: '/images/client_executive_portrait_1795195320777.jpg',
} as const;

export const JURISDICTIONS: JurisdictionEntity[] = [
  {
    id: 'usa',
    code: 'US',
    tickerCode: 'NYC',
    countryLabel: 'UNITED STATES',
    city: 'New York',
    entityName: 'Averexa Global LLC',
    regionSubtitle: 'United States',
    practices: 'E-Commerce · Cyber Risk · Immigration',
    timeZone: 'America/New_York',
    utcOffsetLabel: 'UTC−5',
    registrationNote: 'Registered Limited Liability Company · Delaware & New York operating desk.',
    formOption: 'USA',
    deskHoursStart: 8,
    deskHoursEnd: 18,
  },
  {
    id: 'uk',
    code: 'UK',
    tickerCode: 'LON',
    countryLabel: 'UNITED KINGDOM',
    city: 'London',
    entityName: 'Averexa Global Ltd',
    regionSubtitle: 'England & Wales',
    practices: 'Banking Consultancy · Immigration · Brokerage',
    timeZone: 'Europe/London',
    utcOffsetLabel: 'UTC+0',
    registrationNote: 'Private Company Limited by Shares · Registered in England & Wales.',
    formOption: 'United Kingdom',
    deskHoursStart: 8,
    deskHoursEnd: 18,
  },
  {
    id: 'uae',
    code: 'UAE',
    tickerCode: 'DXB',
    countryLabel: 'UAE · HEAD DESK',
    city: 'Dubai',
    entityName: 'Averexa Global FZ-LLC',
    regionSubtitle: 'Dubai, UAE',
    practices: 'General Trading · Brokerage · Sports Facilities',
    timeZone: 'Asia/Dubai',
    utcOffsetLabel: 'UTC+4',
    featured: true,
    registrationNote: 'Free Zone Limited Liability Company · Dubai, United Arab Emirates (Group Head Desk).',
    formOption: 'Dubai, UAE',
    deskHoursStart: 9,
    deskHoursEnd: 19,
  },
  {
    id: 'sri-lanka',
    code: 'LK',
    tickerCode: 'CMB',
    countryLabel: 'SRI LANKA',
    city: 'Colombo',
    entityName: 'Averexa Global (Pvt) Ltd',
    regionSubtitle: 'Colombo, Sri Lanka',
    practices: 'Trading · Sourcing · Sports Facilities',
    timeZone: 'Asia/Colombo',
    utcOffsetLabel: 'UTC+5:30',
    registrationNote: 'Private Limited Company · Registered in Colombo, Democratic Socialist Republic of Sri Lanka.',
    formOption: 'Sri Lanka',
    deskHoursStart: 9,
    deskHoursEnd: 18,
  },
];

export const PRACTICES: PracticeItem[] = [
  {
    id: 'commercial-brokers',
    number: '01',
    title: 'Commercial Brokers',
    shortTitle: 'Commercial Brokers',
    summary: 'Deal origination and intermediation between vetted buyers, sellers and financiers.',
    detailDescription:
      'Origination and intermediation between vetted counterparties — commodities, assets and commercial contracts, with KYC done before the first introduction.',
    deliverables: ['Counterparty KYC & Mandate Structuring', 'Trade Finance & Escrow Coordination', 'Cross-Border Settlement Oversight'],
    primaryDesks: 'Dubai · London · Colombo',
    image: ASSETS.practiceContract,
    imageAlt: 'Executives reviewing and signing a formal commercial brokerage agreement',
  },
  {
    id: 'e-commerce',
    number: '02',
    title: 'E-Commerce',
    shortTitle: 'E-Commerce',
    summary: 'Marketplaces, storefronts, payments and fulfilment across regions.',
    detailDescription:
      'Multi-currency storefront architecture, regional payment gateway onboarding, VAT/tax registration and local third-party fulfilment across US, UK and GCC corridors.',
    deliverables: ['Merchant Acquiring & Multi-Currency Settlement', 'Cross-Border Fulfilment & Customs Setup', 'Marketplace Compliance & Entity Alignment'],
    primaryDesks: 'New York · London · Dubai',
    image: ASSETS.groupBoardroom,
    imageAlt: 'Advisory leads structuring cross-border e-commerce payment and fulfilment channels',
  },
  {
    id: 'banking-consultancy',
    number: '03',
    title: 'Banking Services Consultancy',
    shortTitle: 'Banking Consultancy',
    summary: 'Account opening, banking relationships and compliance readiness.',
    detailDescription:
      'Corporate account preparation, source-of-funds documentation, AML/KYC file readiness and warm introductions to tier-one regional and EMI banking partners.',
    deliverables: ['Corporate KYC & Compliance Dossier', 'Multi-Currency Treasury Account Opening', 'Correspondent Relationship Management'],
    primaryDesks: 'London · Dubai · New York',
    image: ASSETS.practiceContract,
    imageAlt: 'Senior directors completing banking compliance and onboarding documentation',
  },
  {
    id: 'cyber-risk',
    number: '04',
    title: 'Cyber Risk Management',
    shortTitle: 'Cyber Risk Management',
    summary: 'Assessments, frameworks, third-party risk and incident readiness.',
    detailDescription:
      'Board-level security posture reviews, ISO 27001 and SOC 2 readiness, vendor risk audits and practical incident response playbooks tailored to multi-jurisdiction groups.',
    deliverables: ['ISO 27001 / SOC 2 Gap Readiness', 'Third-Party Vendor Security Audits', 'Executive Incident Response Retainers'],
    primaryDesks: 'New York · London',
    image: ASSETS.heroDubaiTower,
    imageAlt: 'Modern glass commercial towers representing enterprise security and governance',
  },
  {
    id: 'immigration',
    number: '05',
    title: 'Immigration Consultancy',
    shortTitle: 'Immigration',
    summary: 'Business visas, investor residency and talent relocation.',
    detailDescription:
      'Founder visas, UAE Golden Visas, UK sponsor licences and US business mobility — coordinated directly alongside entity incorporation and local banking milestones.',
    deliverables: ['UAE Golden Visa & Partner Residency', 'UK Sponsor Licence & Skilled Mobility', 'US Executive & Investor Transfers'],
    primaryDesks: 'London · Dubai · New York',
    image: ASSETS.groupBoardroom,
    imageAlt: 'Consultants planning executive mobility and investor residency filings',
  },
  {
    id: 'sports-facilities',
    number: '06',
    title: 'Sports Clubs & Facilities',
    shortTitle: 'Sports Facilities',
    summary: 'Operations, memberships, maintenance and events for venues.',
    detailDescription:
      'Turnkey operational management, commercial sponsorship structuring, membership systems and international tournament logistics for private clubs and multi-sport venues.',
    deliverables: ['Venue Operations & Facility Standards', 'Membership Revenue & Access Systems', 'Commercial Events & League Hosting'],
    primaryDesks: 'Dubai · Colombo',
    image: ASSETS.heroDubaiTower,
    imageAlt: 'Architectural skyline view where Averexa operates venue and facility advisory desks',
  },
  {
    id: 'general-trading',
    number: '07',
    title: 'General Trading',
    shortTitle: 'General Trading',
    summary: 'Import, export, sourcing and distribution via Dubai and Colombo.',
    detailDescription:
      'Direct import/export execution, vetted supplier procurement, customs clearance and bonded warehousing connecting South Asian producers with GCC and European buyers.',
    deliverables: ['Direct Procurement & Quality Inspection', 'Dubai & Colombo Customs Clearance', 'Regional Wholesale Distribution'],
    primaryDesks: 'Dubai · Colombo',
    image: ASSETS.practiceContract,
    imageAlt: 'Trade specialists finalizing regional import and export supply contracts',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 01',
    duration: '~ 2 days',
    title: 'Brief',
    description:
      "A call with the lead who'll run your work. We confirm scope, jurisdiction and what success looks like.",
  },
  {
    step: 'Step 02',
    duration: '~ 1 week',
    title: 'Structure',
    description:
      'We choose the right Averexa entity to contract through and set fixed fees per milestone.',
  },
  {
    step: 'Step 03',
    duration: 'Ongoing',
    title: 'Execute',
    description:
      'Local desks deliver on the ground. You get one channel, not a group chat with four offices.',
  },
  {
    step: 'Step 04',
    duration: 'Every gate',
    title: 'Report',
    description:
      "Written status at each milestone — what's done, what it cost, and what's next.",
  },
];

export const CLIENT_NOTES: ClientNote[] = [
  {
    id: 'food-import-group',
    quote:
      "We needed a UAE trading entity, a UK bank account and visas for two directors — in the same quarter. Averexa ran it as one project with one person accountable. That's rarer than it should be.",
    role: 'Managing Director',
    organization: 'Food import group · Dubai & Colombo',
    portrait: ASSETS.clientPortrait,
    portraitAlt: 'Managing Director of a cross-border food import group seated in a sunlit office',
    scopeTag: 'Entity · Banking · Immigration',
  },
  {
    id: 'merchant-retail',
    quote:
      'Expanding our storefronts into the UK and GCC used to mean four separate retainers and weeks of contradictory compliance advice. Our Averexa lead sequenced the entity, payment acquiring and fulfilment in six weeks.',
    role: 'Chief Operating Officer',
    organization: 'Direct-to-consumer retail group · London & New York',
    portrait: ASSETS.groupBoardroom,
    portraitAlt: 'Operations leadership reviewing regional market entry timelines',
    scopeTag: 'E-Commerce · Banking · Cyber Risk',
  },
  {
    id: 'commodity-desk',
    quote:
      'Before a single counterparty call took place, Averexa had completed KYC verification and lined up settlement terms through Dubai. Zero wasted cycles, fixed milestone fees, and clear weekly reporting.',
    role: 'Head of Commercial Trade',
    organization: 'Agricultural commodities exporter · Colombo & Dubai',
    portrait: ASSETS.practiceContract,
    portraitAlt: 'Trade executives executing vetted commercial counterparty contracts',
    scopeTag: 'Commercial Brokers · General Trading',
  },
];

export const FORM_JURISDICTION_OPTIONS = [
  'USA',
  'United Kingdom',
  'Dubai, UAE',
  'Sri Lanka',
] as const;

export const GROUP_METRICS = [
  { value: '04', label: 'Registered jurisdictions' },
  { value: '07', label: 'Practice areas under one roof' },
  { value: '03', label: 'Continents with a local desk' },
  { value: '24', suffix: 'h', label: 'Follow-the-sun coverage' },
] as const;
