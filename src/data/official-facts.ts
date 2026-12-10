/**
 * Only fill a value from the linked official page. Replace sourceUrl with the
 * exact page read, set retrievedOn, and never copy figures from blogs or competitors.
 */

export type OfficialFactId =
  | 'hqa-salary-floor'
  | 'consular-visa-fee'
  | 'residence-permit-fee'
  | 'visa-decision-period';

export interface OfficialFact {
  id: OfficialFactId;
  label: string;
  value: string | null;
  unit: string;
  sourceUrl: string;
  sourceName: string;
  retrievedOn: string | null;
  appliesTo: string;
}

export const officialFacts: OfficialFact[] = [
  {
    id: 'hqa-salary-floor',
    label: 'Highly qualified activity salary floor',
    value: null,
    unit: 'EUR gross per year',
    sourceUrl: 'https://diariodarepublica.pt/',
    sourceName: 'Diário da República',
    retrievedOn: null,
    appliesTo: 'Employed HQA files assessed by AIMA, in the year of filing',
  },
  {
    id: 'consular-visa-fee',
    label: 'Consular residence visa fee',
    value: null,
    unit: 'EUR',
    sourceUrl: 'https://vistos.mne.gov.pt/',
    sourceName: 'Portuguese consular visa portal (MNE)',
    retrievedOn: null,
    appliesTo: 'Residence visa lodged at a Portuguese consulate abroad',
  },
  {
    id: 'residence-permit-fee',
    label: 'Residence permit application and card fee',
    value: null,
    unit: 'EUR',
    sourceUrl: 'https://aima.gov.pt/',
    sourceName: 'AIMA',
    retrievedOn: null,
    appliesTo: 'Residence permit issued by AIMA after arrival in Portugal',
  },
  {
    id: 'visa-decision-period',
    label: 'Legal decision period for the residence visa',
    value: null,
    unit: 'days',
    sourceUrl: 'https://diariodarepublica.pt/',
    sourceName: 'Diário da República',
    retrievedOn: null,
    appliesTo: 'Consular decision on the residence visa. A legal period, not an observed wait time',
  },
];

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

function assertRetrievedOn(retrievedOn: string, id?: OfficialFactId): void {
  const label = id ? `Official fact "${id}" retrievedOn` : 'retrievedOn';
  const match = ISO_DATE.exec(retrievedOn);
  if (!match) {
    throw new Error(`${label} must be YYYY-MM-DD.`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const time = Date.UTC(year, month - 1, day);
  const check = new Date(time);
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new Error(`${label} must be YYYY-MM-DD.`);
  }
}

for (const fact of officialFacts) {
  if (fact.value !== null && fact.retrievedOn === null) {
    throw new Error(`Official fact "${fact.id}" has a value but no retrievedOn date.`);
  }
  if (fact.retrievedOn !== null) {
    assertRetrievedOn(fact.retrievedOn, fact.id);
  }
  let source: URL;
  try {
    source = new URL(fact.sourceUrl);
  } catch {
    throw new Error(`Official fact "${fact.id}" sourceUrl must use https.`);
  }
  if (source.protocol !== 'https:') {
    throw new Error(`Official fact "${fact.id}" sourceUrl must use https.`);
  }
}

const factsById = new Map(officialFacts.map((fact) => [fact.id, fact]));

export function getFacts(ids: OfficialFactId[]): OfficialFact[] {
  return ids.map((id) => {
    const fact = factsById.get(id);
    if (!fact) {
      throw new Error(`Official fact "${id}" is not defined.`);
    }
    return fact;
  });
}

export function formatRetrievedOn(date: string): string {
  assertRetrievedOn(date);
  const match = ISO_DATE.exec(date);
  if (!match) {
    throw new Error('retrievedOn must be YYYY-MM-DD.');
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
