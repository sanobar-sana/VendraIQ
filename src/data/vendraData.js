export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Platform', href: '#platform' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Technology', href: '#technology' },
  { label: 'About', href: '#about' },
]

export const PROBLEM_SPEC = {
  rfqRef: 'RFQ-RL-2027-04 · Illustrative Spec',
  component: 'Machined Rail Fastening Plate',
  requiredMin: 9.8,
  requiredMax: 10.2,
  unit: 'mm',
  scaleMin: 8.6,
  scaleMax: 10.6,
  vendorC: {
    name: 'Vendor C',
    label: 'Lowest Quoted Price',
    price: '₹270 lakh',
    thickness: 9.0,
    status: 'Technically Ineligible',
    deviation: '-0.8 mm below minimum',
    riskSummary:
      'Passes a spreadsheet price sort, but misses the lower engineering tolerance limit (9.8 mm). Selecting it creates structural compliance risk.',
  },
  verifiedBand: {
    label: 'Engineering Compliance Band',
    range: '9.8 – 10.2 mm',
    note: 'Mandatory dimensional tolerance enforced before any vendor enters scoring.',
  },
}

export const FEATURES = [
  {
    id: 'extraction',
    index: '01',
    icon: 'FileSearch',
    title: 'AI-Powered Quote Extraction',
    subtitle: 'Unstructured quotes to structured records',
    description:
      'Reads supplier PDFs, tables, and correspondence to extract unit prices, technical dimensions, delivery schedules, and commercial terms into a consistent schema.',
    detail: 'Flags missing or ambiguous fields instead of silently guessing.',
  },
  {
    id: 'validation',
    index: '02',
    icon: 'ShieldCheck',
    title: 'Engineering Rule Validation',
    subtitle: 'Hard specs checked deterministically',
    description:
      'Validates extracted values against mandatory engineering tolerances and compliance requirements using deterministic Python rules before ranking begins.',
    detail: 'Non-compliant quotes are gated out with exact rule citations.',
  },
  {
    id: 'ranking',
    index: '03',
    icon: 'BarChart3',
    title: 'Intelligent Supplier Ranking',
    subtitle: 'Beyond lowest-bid selection',
    description:
      'Evaluates eligible suppliers across cost, delivery timeline, quality, and reliability to produce transparent, weighted composite scores.',
    detail: 'Every point difference is traceable to underlying quote data.',
  },
  {
    id: 'traceability',
    index: '04',
    icon: 'GitCompareArrows',
    title: 'Evidence Traceability',
    subtitle: 'Source-linked procurement reasoning',
    description:
      'Connects every extracted spec, pass/fail check, and score back to the exact supplier quotation snippet and evaluation rule that produced it.',
    detail: 'Audit-ready lineage from buyer request to final recommendation.',
  },
  {
    id: 'approval',
    index: '05',
    icon: 'UserCheck',
    title: 'Human-in-the-Loop Approval',
    subtitle: 'Accountable decision governance',
    description:
      'Positions procurement and engineering managers firmly in command to review flagged gaps, challenge assumptions, and formally approve the final award.',
    detail: 'AI surfaces clarity; humans carry authority and sign-off.',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Create RFQ',
    shortLabel: 'Define Scope',
    duration: 'Stage 01 · Input',
    summary:
      'Translate buyer intent into a structured Request for Quotation with explicit technical tolerances, delivery milestones, and mandatory compliance rules.',
    outputs: ['Structured RFQ spec sheet', 'Tolerance bounds (e.g. 9.8–10.2 mm)', 'Evaluation criteria weights'],
    note: 'Sets unambiguous criteria before quotes arrive.',
  },
  {
    step: '02',
    title: 'Read Supplier Quotes',
    shortLabel: 'AI Extraction',
    duration: 'Stage 02 · Parse',
    summary:
      'AI reads incoming supplier quotations and normalizes prices, dimensions, lead times, and commercial clauses—explicitly surfacing missing values.',
    outputs: ['Normalized vendor fields', 'Quoted cost & lead times', 'Missing-info warnings'],
    note: 'Preserves references to source quote text.',
  },
  {
    step: '03',
    title: 'Validate Engineering Rules',
    shortLabel: 'Rule Gate',
    duration: 'Stage 03 · Verify',
    summary:
      'A deterministic Python rule engine checks every mandatory specification. Suppliers failing hard thresholds are automatically marked ineligible.',
    outputs: ['Pass / fail rule matrix', 'Vendor C flagged at 9.0 mm', 'Exact tolerance variance log'],
    note: 'Separates eligibility from price competition.',
  },
  {
    step: '04',
    title: 'Rank Eligible Suppliers',
    shortLabel: 'Explainable Score',
    duration: 'Stage 04 · Score',
    summary:
      'Only technically eligible vendors proceed to multi-factor scoring across cost, delivery, quality, and reliability with full rationale.',
    outputs: ['Illustrative composite scores', 'Factor-by-factor breakdown', 'Side-by-side comparison'],
    note: 'Shows why a vendor ranks ahead—never a black box.',
  },
  {
    step: '05',
    title: 'Human Review',
    shortLabel: 'Final Sign-Off',
    duration: 'Stage 05 · Approve',
    summary:
      'Procurement leaders inspect evidence links, review any open clarifications, confirm compliance, and issue the recorded final decision.',
    outputs: ['Evidence-linked dossier', 'Manager sign-off record', 'Audit-ready decision report'],
    note: 'Managers retain final authority over awards.',
  },
]

export const SCORING_FACTORS = [
  { id: 'overall', label: 'Overall Score' },
  { id: 'cost', label: 'Cost' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'quality', label: 'Quality' },
  { id: 'reliability', label: 'Reliability' },
]

export const SUPPLIER_SCORES = [
  {
    id: 'vendor-b',
    rank: '01',
    name: 'Vendor B',
    status: 'Recommended · Illustrative',
    eligible: true,
    overall: 97.71,
    factors: {
      cost: 96,
      delivery: 99,
      quality: 98,
      reliability: 98,
    },
    highlights: [
      'Passes mandatory 9.8–10.2 mm specification tolerance',
      'Strongest balance across delivery timeline and reliability',
      'Complete quotation documentation with traceable evidence',
    ],
    summary:
      'Highest illustrative composite score based on balanced performance across cost, delivery, quality, and reliability.',
  },
  {
    id: 'vendor-a',
    rank: '02',
    name: 'Vendor A',
    status: 'Eligible Alternative · Illustrative',
    eligible: true,
    overall: 85.9,
    factors: {
      cost: 88,
      delivery: 84,
      quality: 86,
      reliability: 85,
    },
    highlights: [
      'Passes mandatory engineering specification checks',
      'Competitive commercial standing with slightly longer lead profile',
      'Viable secondary supplier for contingency planning',
    ],
    summary:
      'Technically eligible alternative achieving a solid composite score while trailing Vendor B on overall multi-factor balance.',
  },
]

export const DISQUALIFIED_VENDOR = {
  name: 'Vendor C',
  price: '₹270 lakh',
  measured: '9.0 mm',
  required: '9.8–10.2 mm',
  reason: 'Excluded before ranking — fails mandatory thickness specification.',
}

export const HUMAN_PILLARS = [
  {
    icon: 'FileCheck2',
    title: 'Evidence-Backed Recommendations',
    description:
      'Every ranking insight points directly to extracted quote fields and rule evaluations so reviewers verify facts instead of trusting blind outputs.',
  },
  {
    icon: 'AlertCircle',
    title: 'Review of Missing Information',
    description:
      'Incomplete clauses, unstated certifications, or ambiguous dimensions are surfaced prominently for human follow-up before any award proceeds.',
  },
  {
    icon: 'History',
    title: 'Audit Records',
    description:
      'Preserves a structured trail of RFQ criteria, rule checks, comparative scores, and manager sign-off rationale for transparent governance.',
  },
  {
    icon: 'Stamp',
    title: 'Human Approval',
    description:
      'Procurement managers keep ultimate authority to approve, request clarifications, or override with documented justification.',
  },
]

export const ARCHITECTURE_STAGES = [
  {
    id: 'buyer',
    index: '01',
    title: 'Buyer Request',
    role: 'Procurement Intake',
    icon: 'ClipboardList',
    description: 'Captures component need, quantity, target timeline, and critical railway safety constraints.',
    type: 'Input',
  },
  {
    id: 'rfq',
    index: '02',
    title: 'RFQ Builder',
    role: 'Structured Spec',
    icon: 'FileSpreadsheet',
    description: 'Converts buyer requirements into standardized RFQ fields and testable tolerance boundaries.',
    type: 'Structuring',
  },
  {
    id: 'reader',
    index: '03',
    title: 'AI Quote Reader',
    role: 'Extraction Layer',
    icon: 'ScanText',
    description: 'Parses supplier quotations into structured parameters while flagging missing or uncertain entries.',
    type: 'AI Layer',
  },
  {
    id: 'checker',
    index: '04',
    title: 'Python Rule Checker',
    role: 'Deterministic Gate',
    icon: 'TerminalSquare',
    description: 'Executes repeatable engineering rule validation to separate eligible bids from non-compliant quotes.',
    type: 'Deterministic',
  },
  {
    id: 'scorer',
    index: '05',
    title: 'Vendor Scorer',
    role: 'Explainable Ranking',
    icon: 'SlidersHorizontal',
    description: 'Scores eligible suppliers across cost, delivery, quality, and reliability with transparent weights.',
    type: 'Scoring',
  },
  {
    id: 'review',
    index: '06',
    title: 'Human Review',
    role: 'Manager Control',
    icon: 'UserCheck',
    description: 'Presents evidence, gaps, and rationale for engineering and procurement leaders to sign off.',
    type: 'Governance',
  },
  {
    id: 'report',
    index: '07',
    title: 'Decision Report',
    role: 'Audit Output',
    icon: 'FileBadge',
    description: 'Generates a traceable summary recording criteria, validations, comparisons, and approval.',
    type: 'Output',
  },
]
