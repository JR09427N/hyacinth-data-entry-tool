import { ServiceSection, UnbilledRow } from './parse';

export interface AppliedRow {
  row_id: string;
  client_id: string;
  date: string;
  contract: string;
  service_category: string;
  service_name: string;
  units: string;
  price: string;
  total: string;
  row: UnbilledRow;
}

export function applyRules(parsed: ServiceSection[]): Map<string, AppliedRow[]> {
  let appliedRows: AppliedRow[] = [];

  parsed.map((section: ServiceSection) => {
    const appliedSections: AppliedRow[] | null = directSectionToRule(section);
    if (!appliedSections) return;

    appliedSections.map((s) => {
      appliedRows.push(s);
    });
  });

  const client_rows = new Map<string, AppliedRow[]>();

  for (const row of appliedRows) {
    let rows: AppliedRow[] = client_rows.get(row.client_id) ?? [];
    rows.push(row);
    client_rows.set(row.client_id, rows);
  }

  for (const list of client_rows.values()) {
    list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  const sortedClients = new Map([...client_rows.entries()].sort(([a], [b]) => a.localeCompare(b)));

  console.log('client rows:', sortedClients);

  return sortedClients;
}

export function directSectionToRule(section: ServiceSection): AppliedRow[] {
  if (section.service.includes('(EFA) Emergency Financial Assistance')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return efaRules(row, section.service);
    });

    return appliedRows;
  } else if (section.service.includes('Psychosocial Counseling')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return psyRules(row);
    });

    return appliedRows;
  } else if (section.service.includes('Medical Transportation')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return medRules(row);
    });

    return appliedRows;
  } else if (section.service.includes('Wellness Outreach')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return outRules(row);
    });

    return appliedRows;
  } else if (section.service.includes('Mental Health Counseling')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return menRules(row);
    });

    return appliedRows;
  } else if (section.service.includes('Housing Services')) {
    const appliedRows: AppliedRow[] = section.rows.map((row: UnbilledRow) => {
      return houRules(row);
    });

    return appliedRows;
  } else {
    return [];
  }
}

export function efaRules(row: UnbilledRow, service: string) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Emergency Financial Assistance';
  const units = '1';
  const price = row.totalCost;
  const total = row.totalCost;
  const service_name = service.toLowerCase().includes('food')
    ? 'EFA Food- State'
    : service.toLowerCase().includes('rent')
      ? 'EFA Rental- State'
      : service.toLowerCase().includes('utility')
        ? 'EFA Utilities- State'
        : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}

export function psyRules(row: UnbilledRow) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Psychosocial Support';
  const units = '1';
  const price = '0.00';
  const total = '0.00';
  const service_name = row.subtype.includes('Skills Building Groups')
    ? 'PSS Skills-Building Group- State'
    : row.subtype.includes('Skills Building Groups')
      ? 'PSS Skills-Building Group- State'
      : row.subtype === 'Group'
        ? 'No Matches.'
        : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}

export function medRules(row: UnbilledRow) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Medical Transportation Services';
  const units = '1';
  const price = row.totalCost;
  const total = row.totalCost;
  const service_name = row.subtype.toLowerCase().includes('medical')
    ? 'Medical Transportation Services'
    : row.subtype.toLowerCase().includes('support')
      ? 'Transportation Support Service- State'
      : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}

export function outRules(row: UnbilledRow) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Psychosocial Support';
  const units = '1';
  const price = '0.00';
  const total = '0.00';
  const service_name = row.subtype.toLowerCase().includes('adjunctive group')
    ? 'PSS Support Group- State'
    : row.subtype.toLowerCase().includes('reminder call')
      ? 'PSS Other (Reminder Calls)- State'
      : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}

export function menRules(row: UnbilledRow) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Mental Health Services';
  const units = '1';
  const price = '0.00';
  const total = '0.00';
  const service_name = row.subtype.toLowerCase().includes('individual') ? 'MH Individual- State' : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}

export function houRules(row: UnbilledRow) {
  const row_id = crypto.randomUUID();
  const client_id = row.clientId;
  const date = row.serviceDate;
  const contract = 'State of NJ- Care and Treatment';
  const service_category = 'Housing Services';
  const units = '1';
  const price = '0.00';
  const total = '0.00';
  const service_name =
    row.subtype.toLowerCase().includes('phone contact') ||
    row.subtype.toLowerCase().includes('letter') ||
    row.subtype.toLowerCase().includes('escort') ||
    row.subtype.toLowerCase().includes('referral')
      ? 'Housing Other- State'
      : row.subtype.toLowerCase().includes('reassessment') ||
          row.subtype.toLowerCase().includes('service plan') ||
          row.subtype.toLowerCase().includes('apartment viewing')
        ? 'Housing Face to Face- State'
        : 'No Matches.';

  const applied: AppliedRow = {
    row_id,
    client_id,
    date,
    contract,
    service_category,
    service_name,
    units,
    price,
    total,
    row,
  };

  return applied;
}
