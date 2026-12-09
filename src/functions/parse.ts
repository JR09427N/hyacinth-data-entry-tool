// src/lib/parseUnbilled.ts

import { PdfLine } from './read';

export interface UnbilledRow {
  clientId: string;
  serviceDate: string;
  subtype: string;
  billable: string;
  units: string;
  totalCost: string;
}

export interface ServiceSection {
  service: string;
  rows: UnbilledRow[];
}

const SERVICE_RE = /^Service:\s*(.+)$/i;
const CLIENT_ID_RE = /^[A-Z]{2,4}\d{5,7}$/;
const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;

export function parseUnbilled(lines: PdfLine[]): ServiceSection[] {
  const sections = new Map<string, ServiceSection>();
  let current: ServiceSection | null = null;

  for (const line of lines) {
    const cells = line.map((c) => c.text.trim()).filter(Boolean);
    if (cells.length === 0) continue;

    const serviceMatch = cells.join(' ').match(SERVICE_RE);
    if (serviceMatch) {
      const service = serviceMatch[1].trim().replace(/\s+/g, ' ');
      let section = sections.get(service);
      if (!section) {
        section = { service, rows: [] };
        sections.set(service, section);
      }
      current = section;
      continue;
    }

    const isDataRow = current && cells.length >= 6 && CLIENT_ID_RE.test(cells[0]) && DATE_RE.test(cells[1]);

    if (isDataRow && current) {
      current.rows.push({
        clientId: cells[0],
        serviceDate: cells[1],
        subtype: cells.slice(2, -3).join(' '),
        billable: cells[cells.length - 3],
        units: cells[cells.length - 2],
        totalCost: cells[cells.length - 1],
      });
    }
  }

  return [...sections.values()];
}
