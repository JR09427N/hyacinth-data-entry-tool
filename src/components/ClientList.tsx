import { IonAccordion, IonAccordionGroup, IonItem, IonLabel, IonToast } from '@ionic/react';
import { AppliedRow } from '../functions/rules';
import { DataList } from './DataList';
import copy from '../assets/white-copy-2.svg';
import { copyToClipboard } from '../functions/copy';
import { useContext, useEffect, useRef, useState } from 'react';
import { locationMap } from '../functions/location';
import { monthMap } from '../functions/month';
import { Context } from '../context/context';

interface Props {
  location: string | null;
  month: string | null;
  data: Map<string, AppliedRow[]>;
  setSelected: any;
  selected: any;
}

export function ClientList(props: Props) {
  const { setToastMessage, toastMessage } = useContext(Context);

  function areAllElementsPresent(target: Iterable<string>, source: Iterable<string>): boolean {
    const t = Array.from(target);
    const s = new Set(source);
    if (t.length === 0 || s.size === 0) return false;
    return t.every((el) => s.has(el));
  }

  if (!props.data) return null;

  function CopyButton({ text, onCopy }: { text: string; onCopy: (t: string) => void }) {
    const ref = useRef<HTMLButtonElement>(null);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const handler = (e: Event) => {
        e.stopPropagation();
        onCopy(text);
        setToastMessage('Client Id copied to clipboard');
      };
      el.addEventListener('click', handler);
      return () => el.removeEventListener('click', handler);
    }, [text, onCopy]);

    return (
      <button ref={ref}>
        <img src={copy} />
      </button>
    );
  }

  return (
    <>
      <p>{'Location: ' + locationMap.get(props.location ?? '')}</p>
      <p>{'Month: ' + monthMap.get(props.month ?? '')}</p>
      <IonAccordionGroup>
        {Array.from(props.data.entries()).map(([key, value]) => {
          const allSelected = areAllElementsPresent(
            value.map((v) => v.row_id),
            props.selected ?? new Set<string>(),
          );

          return (
            <IonAccordion key={key} value={key}>
              <IonItem slot="header" color={allSelected ? 'primary' : 'medium'}>
                <IonLabel>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CopyButton text={key} onCopy={copyToClipboard} />
                    {key + ' (' + value.length + ')'}
                  </div>
                </IonLabel>
              </IonItem>
              <div slot="content">
                <DataList
                  data={value}
                  setSelected={props.setSelected}
                  selected={props.selected}
                  location={props.location}
                  month={props.month}
                />
              </div>
            </IonAccordion>
          );
        })}
        <IonToast isOpen={toastMessage !== ''} message={toastMessage} duration={3000}></IonToast>
      </IonAccordionGroup>
    </>
  );
}
