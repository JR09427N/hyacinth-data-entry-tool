import { AppliedRow } from './rules';

export const getFromLocalStorage = (
  month: string,
  location: string,
): { completed: Set<string>; data: Map<string, AppliedRow[]> } | null => {
  const raw = localStorage.getItem(month + ':' + location);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    return {
      completed: new Set<string>(parsed.completed ?? []),
      data: new Map<string, AppliedRow[]>(parsed.data ?? []),
    };
  } catch {
    return null;
  }
};

export const setToLocalStorage = (
  month: string,
  location: string,
  progress: { completed: string[]; data: Array<any> },
) => {
  const toStore = JSON.stringify(progress);

  localStorage.setItem(month + ':' + location, toStore);

  // console.log('saved key:', month + ':' + location);
  // console.log('saved value:', toStore);
};

export const removeFromLocalStorage = (month: string, location: string) => {
  localStorage.removeItem(month + ':' + location);
};
