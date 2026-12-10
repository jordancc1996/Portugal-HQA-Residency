import type { OfficialFactId } from './official-facts';

export interface CompareRow {
  aspect: string;
  hqa: string;
  other: string;
}

export interface Comparison {
  otherLabel: string;
  rows: CompareRow[];
  factIds: OfficialFactId[];
}

export const comparisons: Record<string, Comparison> = {
  "/portugal-hqa-visa-vs-d2": {
    otherLabel: "D2",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "Basis",
        hqa: "Highly qualified activity, usually employed or hosted.",
        other: "Entrepreneurship or independent professional activity under the D2 heading.",
      },
      {
        aspect: "What the file has to prove",
        hqa: "The role, the host, and the applicant tests on eligibility.",
        other: "A viable activity in Portugal: company, service, or independent practice as the D2 list requires.",
      },
      {
        aspect: "Capital",
        hqa: "No Golden Visa-style ticket.",
        other: "May involve company formation and operating funds. That is not an HQA subscription.",
      },
      {
        aspect: "If there is already a qualifying employer",
        hqa: "Usually the shorter legal story.",
        other: "Often the wrong heading unless the person is actually founding or practising independently.",
      },
    ],
  },
  "/portugal-hqa-visa-vs-d7": {
    otherLabel: "D7",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "Basis",
        hqa: "Highly qualified activity for a Portuguese host.",
        other: "Passive income or similar means that meet the D7 tests, without that host role.",
      },
      {
        aspect: "Where the work sits",
        hqa: "The activity is in Portugal, through the host.",
        other: "Income is typically earned outside Portuguese employment, subject to D7 rules in force.",
      },
      {
        aspect: "Who must qualify",
        hqa: "The worker or hosted professional, under HQA eligibility.",
        other: "The person who can show the D7 means and stay pattern.",
      },
      {
        aspect: "If there is no Portuguese host",
        hqa: "Usually the wrong heading.",
        other: "May still be the live analysis.",
      },
    ],
  },
  "/portugal-hqa-visa-vs-digital-nomad-visa": {
    otherLabel: "Digital nomad",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "Basis",
        hqa: "Highly qualified activity with a Portuguese host.",
        other: "Remote work for a foreign employer or clients, under the digital nomad heading in force (often searched as D8).",
      },
      {
        aspect: "Where the employer sits",
        hqa: "A Portuguese entity that can host the file.",
        other: "Typically outside Portugal. A Portuguese employment contract is not the core of that heading.",
      },
      {
        aspect: "Long-term residence",
        hqa: "Legal stay on HQA can later support a permanent-residence analysis.",
        other: "Clocks and eligibility for permanent residence follow that heading’s own 2026 rules. Do not assume they match HQA.",
      },
      {
        aspect: "If the work is for a Lisbon company",
        hqa: "Often the live heading, if the activity is highly qualified.",
        other: "Usually the wrong heading.",
      },
    ],
  },
  "/portugal-hqa-visa-vs-eu-blue-card": {
    otherLabel: "EU Blue Card",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "Legal family",
        hqa: "National Portuguese residence for highly qualified activity.",
        other: "The EU Blue Card, an EU highly qualified employment permit implemented in Portuguese law.",
      },
      {
        aspect: "Typical host",
        hqa: "Portuguese company, university, or research host meeting HQA tests.",
        other: "A qualifying employment relationship that meets Blue Card contract and salary tests.",
      },
      {
        aspect: "Mobility",
        hqa: "Portuguese residence, with Schengen travel on the card under ordinary rules.",
        other: "EU rules on Blue Card mobility between member states, as implemented in 2026. Those are not HQA rights.",
      },
      {
        aspect: "University and research posts",
        hqa: "Often an HQA analysis, including the university pathway.",
        other: "May also fit Blue Card if the employment tests are met. The two headings are not interchangeable.",
      },
    ],
  },
  "/portugal-hqa-visa-vs-golden-visa": {
    otherLabel: "Golden Visa",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "Basis",
        hqa: "Highly qualified professional activity with a Portuguese host.",
        other: "A published capital subscription, such as a fund or other qualifying investment.",
      },
      {
        aspect: "What you pay the state for the heading",
        hqa: "Filing and card fees, plus a salary floor where the contract type requires one.",
        other: "The capital ticket in force for 2026, plus filing fees. That ticket is not an HQA fee.",
      },
      {
        aspect: "Work in Portugal",
        hqa: "The permit is built around the role.",
        other: "Work rights follow Golden Visa rules, not an HQA host contract.",
      },
      {
        aspect: "If the plan is only capital",
        hqa: "The wrong heading.",
        other: "The comparison that belongs on this page.",
      },
    ],
  },
  "/portugal-hqa-visa-vs-tech-visa": {
    otherLabel: "Tech Visa",
    factIds: ['hqa-salary-floor', 'consular-visa-fee', 'residence-permit-fee'],
    rows: [
      {
        aspect: "What the name refers to",
        hqa: "A residence heading for highly qualified activity.",
        other: "In Portuguese practice, “Tech Visa” has been used for a company-certification and hiring facilitation aimed at tech talent. Confirm whether a separate 2026 window is open.",
      },
      {
        aspect: "What the worker still needs",
        hqa: "The HQA permit itself.",
        other: "A residence heading. Facilitation is not a card. Many tech hires still sit on highly qualified activity residence.",
      },
      {
        aspect: "Who is certified",
        hqa: "The person’s activity and host are tested.",
        other: "Where a Tech Visa company list exists, the employer’s certification is a hiring path, not the worker’s eligibility on its own.",
      },
      {
        aspect: "If the role is highly qualified tech work for a Portuguese host",
        hqa: "The HQA eligibility tests. That is the permit test.",
        other: "May describe the employer’s recruitment channel. It does not replace the permit heading.",
      },
    ],
  },
};
