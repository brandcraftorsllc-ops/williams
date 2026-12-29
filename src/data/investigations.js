export const AREAS = [
  {
    id: 'criminal-defense',
    file: 'File 01-A',
    short: 'Criminal Defense',
    title: 'Criminal Defense Investigations',
    intro:
      'Defense counsel deserves an investigator who knows how cases are built, because he has built them. We provide independent fact-finding that tests the evidence and fills the gaps.',
    bullets: [
      'Witness location and interviews',
      'Scene review and documentation',
      'Records and background research',
      'Timeline reconstruction',
      'Review of discovery and police reports',
    ],
    who: 'Criminal defense attorneys and their clients.',
    image: 'criminal-defense',
    alt: 'Stack of case binders and legal pads on a dark wooden table',
  },
  {
    id: 'fraud-theft',
    file: 'File 01-B',
    short: 'Fraud & Theft',
    title: 'Fraud & Theft Investigations',
    intro:
      'Internal theft and financial fraud call for discretion and documentation that holds up. We establish what happened, who was involved and what can be proven.',
    bullets: [
      'Employee and internal theft',
      'Financial and insurance fraud review',
      'Asset and money-trail research',
      'Subject and witness interviews',
      'Findings prepared for decision-makers or counsel',
    ],
    who: 'Business owners, executives, boards and attorneys.',
    image: 'fraud-theft',
    alt: 'Hands reviewing printed financial statements under a desk lamp',
  },
  {
    id: 'due-diligence',
    file: 'File 01-C',
    short: 'Due Diligence',
    title: 'Business Due Diligence',
    intro:
      "Before you sign, invest or hire, know who you're dealing with. We verify backgrounds, reputations and red flags quietly.",
    bullets: [
      'Background checks on partners, executives and key hires',
      'Pre-acquisition and investment research',
      'Vendor and counterparty verification',
      'Litigation, lien and public-record history',
      'Reputation and integrity inquiries',
    ],
    who: 'Corporations, investors and high-net-worth individuals.',
    image: 'due-diligence',
    alt: 'Modern boardroom at dusk with documents and a laptop',
  },
  {
    id: 'missing-persons',
    file: 'File 01-D',
    short: 'Missing Persons',
    title: 'Missing Persons',
    intro:
      'When someone needs to be found, experience and persistence matter. We locate people using lawful, ethical methods and handle every case with care.',
    bullets: [
      'Locating family members and lost contacts',
      'Heir and beneficiary searches',
      'Locating witnesses for legal matters',
      'Skip tracing',
      'Discreet contact and reporting',
    ],
    who: 'Families, attorneys and estates.',
    image: 'missing-persons',
    alt: 'An empty Southern California coastal road at dawn',
  },
];

// Homepage cards. File numbers differ from the Investigations page on the original site; kept as is.
export const FEATURED_CARD = {
  file: 'File 01-D',
  title: 'Criminal Defense Investigations',
  body: 'Independent fact-finding for defense counsel: witness interviews, scene review, records and timeline reconstruction.',
  image: 'case-binders',
  hash: 'criminal-defense',
};

export const CARDS = [
  {
    file: 'File 01-A',
    title: 'Fraud & Theft',
    body: 'Internal theft, financial fraud and asset questions, documented for decisions or court.',
    image: 'fraud-desk',
    hash: 'fraud-theft',
  },
  {
    file: 'File 01-B',
    title: 'Business Due Diligence',
    body: 'Background and integrity checks on partners, acquisitions, key hires and vendors before you commit.',
    image: 'city-boardroom',
    hash: 'due-diligence',
  },
  {
    file: 'File 01-C',
    title: 'Missing Persons',
    body: 'Locating family members, lost contacts, heirs and witnesses using lawful, ethical methods.',
    image: 'coast-dusk',
    hash: 'missing-persons',
  },
];
