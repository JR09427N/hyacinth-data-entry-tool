import { IonItem, IonList, IonSelect, IonSelectOption } from '@ionic/react';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  label: string;
  setValue: Dispatch<SetStateAction<string | null>>;
  value: string | null;
  options: Map<string, string>;
}

export function Select(props: Props) {
  return (
    <>
      <IonList>
        <IonItem lines="none" style={{ width: 'fit-content' }}>
          <IonSelect
            aria-label={props.label}
            placeholder={props.label}
            value={props.value}
            onIonChange={(e) => props.setValue(e.detail.value)}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: 'fit-content',
              height: '40px',
              padding: '10px 20px',
              border: '3px solid rgba(0, 0, 0, 0.7)',
              borderRadius: '10px',
            }}
          >
            {Array.from(props.options.entries()).map(([key, value]) => {
              return (
                <IonSelectOption key={key} value={key}>
                  {value}
                </IonSelectOption>
              );
            })}
          </IonSelect>
        </IonItem>
      </IonList>
    </>
  );
}
