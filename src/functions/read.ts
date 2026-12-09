import * as pdfjsLib from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

export type PdfLine = { x: number; text: string }[];

export async function readPdfLines(file: File): Promise<PdfLine[]> {
  const data = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const allLines: PdfLine[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const rows = new Map<number, { x: number; text: string }[]>();
    for (const item of content.items as any[]) {
      const text = item.str.trim();
      if (!text) continue;
      const y = Math.round(item.transform[5] / 3) * 3;
      const list = rows.get(y) ?? [];
      list.push({ x: item.transform[4], text });
      rows.set(y, list);
    }

    const lines = [...rows.entries()].sort((a, b) => b[0] - a[0]).map(([, items]) => items.sort((a, b) => a.x - b.x));

    allLines.push(...lines);
  }

  return allLines;
}
