// Waiting-list pages. Each entry becomes /waitlist/<slug>/.
// These products aren't finished. Don't add customers, testimonials or results that don't exist.

/** Monthly prices in US dollars, by link code: /waitlist/accounting/?p=a shows the first one. */
export type PriceCode = 'a' | 'b' | 'c';

/** The price shown when a link has no code, or an unknown one. */
export const DEFAULT_PRICE: PriceCode = 'b';

export interface Waitlist {
  slug: string;
  product: string;
  audience: string;
  headline: string;
  intro: string;
  problem: { title: string; body: string[] };
  steps: { title: string; body: string }[];
  /** Made-up rows that illustrate the planned product. */
  example: { title: string; rows: { label: string; detail: string; status: string; done: boolean }[] };
  sellingPoints: { title: string; body: string }[];
  prices: Record<PriceCode, number>;
  companyLabel: string;
}

export const WAITLISTS: Waitlist[] = [
  {
    slug: 'accounting',
    product: 'Month-end document chaser',
    audience: 'For accounting firms that do monthly bookkeeping',
    headline: 'Stop chasing clients for month-end documents',
    intro:
      "I'm building an app that asks your clients for missing documents, sorts what comes back and shows your team what's still holding up the close.",
    problem: {
      title: "The close can't finish until the documents arrive",
      body: [
        'Every month, someone on your team works out which bank statements, receipts and bills are missing, emails each client, then emails them again.',
        'Files come back in different places with unhelpful names. Until they are sorted and checked, it is hard to say which clients are ready to close.',
      ],
    },
    steps: [
      { title: 'Requests what is missing', body: 'It drafts a request to each client listing the documents you still need for the month.' },
      { title: 'Sorts what comes in', body: 'It matches each file to the right client, month and document type.' },
      { title: 'Flags the gaps', body: 'It shows which clients are complete and exactly what the others still owe you.' },
    ],
    example: {
      title: 'November close',
      rows: [
        { label: 'Client A', detail: 'All 6 documents received', status: 'Ready', done: true },
        { label: 'Client B', detail: 'Missing: credit card statement', status: 'Waiting', done: false },
        { label: 'Client C', detail: 'Missing: 2 supplier bills', status: 'Waiting', done: false },
      ],
    },
    sellingPoints: [
      { title: 'No more chasing by hand', body: 'Requests and reminders are drafted for you, client by client.' },
      { title: "See who's holding up the close", body: 'One list shows every client and what is still missing.' },
      { title: 'Your staff approve everything', body: 'Nothing goes to a client until someone on your team says yes.' },
    ],
    prices: { a: 199, b: 399, c: 699 },
    companyLabel: 'Firm name',
  },
  {
    slug: 'insurance',
    product: 'Renewal and policy checker',
    audience: 'For independent insurance agencies',
    headline: 'See what changed in a policy before your client asks',
    intro:
      "I'm building an app that compares the old policy with the renewal, highlights what changed and drafts the summary for your client.",
    problem: {
      title: 'Policy changes are easy to miss',
      body: [
        'At renewal, someone has to read two long documents side by side to find a new exclusion, a lower limit or a higher deductible.',
        'Then they have to explain it to the client in plain English. When renewals pile up, that checking gets squeezed into the last few days.',
      ],
    },
    steps: [
      { title: 'Compares both policies', body: 'It reads the expiring policy and the renewal, and lines up the matching sections.' },
      { title: 'Highlights the differences', body: 'It lists changes to limits, deductibles, exclusions and premium, with the page each one came from.' },
      { title: 'Drafts the renewal summary', body: 'It writes a plain-English summary for your staff to check, edit and send.' },
    ],
    example: {
      title: 'Commercial property renewal',
      rows: [
        { label: 'Building limit', detail: '$1,000,000 in both policies', status: 'Same', done: true },
        { label: 'Wind and hail deductible', detail: '$2,500, now $10,000', status: 'Changed', done: false },
        { label: 'Water backup cover', detail: 'Included, now excluded', status: 'Changed', done: false },
      ],
    },
    sellingPoints: [
      { title: 'Changes are highlighted', body: 'Your staff start from a list of differences instead of two full documents.' },
      { title: 'Start renewals earlier', body: 'With a first draft ready, the client conversation can begin sooner.' },
      { title: 'More time with clients', body: 'The app is meant to take on the comparing, so your staff can do the advising.' },
    ],
    prices: { a: 299, b: 499, c: 899 },
    companyLabel: 'Agency name',
  },
];
