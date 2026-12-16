import { useState, ReactNode, useEffect } from 'react';
import { Context } from './context';
import { AppliedRow } from '../functions/rules';

type Props = { children: ReactNode };

export default function ContextProvider({ children }: Props) {
  const [clientData, setClientData] = useState<Map<string, AppliedRow[]>>(new Map());
  const [file, setFile] = useState<File | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [filename, setFilename] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    if (!toastMessage) return;

    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  }, [toastMessage]);

  useEffect(() => {
    if (file) {
      setFilename(file.name);
    } else {
      setFilename('');
    }
  }, [file]);

  return (
    <Context.Provider
      value={{
        clientData,
        setClientData,
        file,
        setFile,
        selected,
        setSelected,
        filename,
        setFilename,
        toastMessage,
        setToastMessage,
      }}
    >
      {children}
    </Context.Provider>
  );
}
