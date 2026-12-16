import { AppliedRow } from './rules';

export const getFromLocalStorage = (
  month: string,
  location: string,
): { completed: Set<string>; data: Map<string, AppliedRow[]>; filename: string } | null => {
  const raw = localStorage.getItem(month + ':' + location);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    return {
      completed: new Set<string>(parsed.completed ?? []),
      data: new Map<string, AppliedRow[]>(parsed.data ?? []),
      filename: parsed.filename,
    };
  } catch {
    return null;
  }
};

export const setToLocalStorage = (
  month: string,
  location: string,
  progress: { completed: string[]; data: Array<any>; filename: string },
) => {
  let name = progress.filename;
  if (!name) {
    name = getFromLocalStorage(month, location)?.filename ?? 'file.pdf';
  }
  progress.filename = name;

  const toStore = JSON.stringify(progress);

  localStorage.setItem(month + ':' + location, toStore);
};

export const removeFromLocalStorage = (month: string, location: string) => {
  localStorage.removeItem(month + ':' + location);
};
