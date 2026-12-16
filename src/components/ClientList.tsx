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
  const [totalEncounters, setTotalEncounters] = useState<number>(0);
  const [totalClients, setTotalClients] = useState<number>(0);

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

    useEffect(() => {
      if (props.data.size === 0) return;

      let total_encounters = 0;
      props.data.forEach((value, key) => {
        total_encounters += value.length;
      });

      setTotalEncounters(total_encounters);
      setTotalClients(props.data.size);
    }, [props.data]);

    return (
      <button ref={ref} className="copy-btn">
        <img src={copy} />
      </button>
    );
  }

  return (
    <>
      <table style={{ margin: '0 0 20px 0' }}>
        <tbody>
          <tr>
            <th>Location</th>
            <th>Month</th>
            <th># of Clients</th>
            <th># of Encounters</th>
          </tr>
          <tr>
            <td>{locationMap.get(props.location ?? '')}</td>
            <td>{monthMap.get(props.month ?? '')}</td>
            <td>{totalClients}</td>
            <td>{totalEncounters}</td>
          </tr>
        </tbody>
      </table>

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
