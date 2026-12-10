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
    value: 'Annual pay of at least 1.5 times the national average gross annual salary, or 3 times the IAS',
    unit: '',
    sourceUrl: 'https://www.gov.pt/servicos/pedir-um-visto-de-residencia-para-o-exercicio-de-atividade-de-investigacao-ou-altamente-qualificada',
    sourceName: 'gov.pt',
    retrievedOn: '2026-12-10',
    appliesTo: 'Employed (subordinate) HQA files only, not research or teaching',
  },
  {
    id: 'consular-visa-fee',
    label: 'Consular residence visa fee',
    value: '0',
    unit: 'EUR. gov.pt lists this residence visa as free of charge',
    sourceUrl: 'https://www.gov.pt/servicos/pedir-um-visto-de-residencia-para-o-exercicio-de-atividade-de-investigacao-ou-altamente-qualificada',
    sourceName: 'gov.pt',
    retrievedOn: '2026-12-10',
    appliesTo: 'Residence visa lodged at a Portuguese consulate abroad',
  },
  {
    id: 'residence-permit-fee',
    label: 'Residence permit application and card fee',
    value: '247.30',
    unit: 'EUR: 133.00 to analyse the application plus 114.30 to grant the permit (185.60 when filed through an AIMA digital channel)',
    sourceUrl: 'https://aima.gov.pt/documents/tabela-de-taxas-e-demais-encargos-a-cobrar-pelos-procedimentos-administrativos.pdf',
    sourceName: 'AIMA fee table (Portaria 307/2023)',
    retrievedOn: '2026-12-10',
    appliesTo: 'Residence permit issued by AIMA after arrival in Portugal',
  },
  {
    id: 'visa-decision-period',
    label: 'Legal decision period for the residence visa',
    value: '30',
    unit: 'days',
    sourceUrl: 'https://www.gov.pt/servicos/pedir-um-visto-de-residencia-para-o-exercicio-de-atividade-de-investigacao-ou-altamente-qualificada',
    sourceName: 'gov.pt',
    retrievedOn: '2026-12-10',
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
