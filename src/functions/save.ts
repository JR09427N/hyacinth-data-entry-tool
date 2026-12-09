import { AppliedRow } from './rules';

export const getFromLocalStorage = (
  month: string,
  location: string,
): { completed: Set<string>; data: Map<string, AppliedRow[]> } => {
  const stored = JSON.parse(localStorage.getItem(month + ':' + location) ?? '');

  return stored;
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
