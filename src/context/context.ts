import { createContext, Dispatch, SetStateAction } from 'react';
import { AppliedRow } from '../functions/rules';

export type ContextType = {
  file: File | null;
  setFile: Dispatch<SetStateAction<File | null>>;
  filename: string;
  setFilename: Dispatch<SetStateAction<string>>;
  clientData: Map<string, AppliedRow[]>;
  setClientData: Dispatch<SetStateAction<Map<string, AppliedRow[]>>>;
  selected: Set<string>;
  setSelected: Dispatch<SetStateAction<Set<string>>>;
  toastMessage: string;
  setToastMessage: Dispatch<SetStateAction<string>>;
};

export const Context = createContext<ContextType>({} as ContextType);
