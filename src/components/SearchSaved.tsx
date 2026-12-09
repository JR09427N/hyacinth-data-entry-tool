import { IonAlert, IonItem, IonList, IonSelect, IonSelectOption, IonToast } from '@ionic/react';
import { locationMap } from '../functions/location';
import { monthMap } from '../functions/month';
import { useContext, useEffect, useState } from 'react';
import { getFromLocalStorage, removeFromLocalStorage } from '../functions/save';
import trash from '../assets/black-trash-4.svg';
import triangle from '../assets/black-triangle.svg';
import { useNavigate } from 'react-router';
import { Context } from '../context/context';
import { AppliedRow } from '../functions/rules';

export function SearchSaved(props: any) {
  const navigate = useNavigate();
  const [searchMonth, setSearchMonth] = useState<string | null>(null);
  const [searchLocation, setSearchLocation] = useState<string | null>(null);
  const [hasStored, setHasStored] = useState(false);
  const { setClientData, setSelected, toastMessage, setToastMessage } = useContext(Context);

  const handleSearchClicked = () => {
    if (!searchLocation || !searchMonth) return;

    setHasStored(false);
    setClientData(new Map());

    const stored = getFromLocalStorage(searchMonth, searchLocation);

    if (stored) {
      setHasStored(true);

      const clientDataMap: Map<string, AppliedRow[]> = new Map(stored.data);
      setClientData(clientDataMap);

      const completedSet: Set<string> = new Set(stored.completed);
      setSelected(completedSet);
    } else {
      setClientData(new Map());
      setSelected(new Set<string>());
    }

    console.log('stored:', stored);
  };

  const handleContinueClicked = () => {
    navigate('/data', {
      state: { location: searchLocation, month: searchMonth },
    });
  };

  const handleRemoveClicked = () => {
    if (!searchMonth || !searchLocation) return;

    removeFromLocalStorage(searchMonth, searchLocation);

    setToastMessage(locationMap.get(searchLocation) + ' ' + monthMap.get(searchMonth) + ' progress deleted.');
    setHasStored(false);
  };

  useEffect(() => {
    setHasStored(false);
  }, [searchLocation, searchMonth]);

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '24px',
          margin: '0 0 40px 0',
          border: '1px solid rgba(0, 0, 0, 0.2)',
          padding: '15px 30px',
          borderRadius: '20px',
        }}
      >
        <h1
          style={{
            fontSize: '18px',
            fontWeight: 'var(--semi-bold-weight)',
          }}
        >
          Search Saved Progress
        </h1>
        <div>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <IonList>
              <IonItem lines="none" style={{ width: 'fit-content' }}>
                <IonSelect
                  aria-label="Location"
                  placeholder="Location"
                  value={searchLocation}
                  onIonChange={(e) => setSearchLocation(e.detail.value)}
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
                  <IonSelectOption value="jc">{locationMap.get('jc')}</IonSelectOption>
                  <IonSelectOption value="nb">{locationMap.get('nb')}</IonSelectOption>
                  <IonSelectOption value="nw">{locationMap.get('nw')}</IonSelectOption>
                  <IonSelectOption value="np">{locationMap.get('np')}</IonSelectOption>
                  <IonSelectOption value="pa">{locationMap.get('pa')}</IonSelectOption>
                  <IonSelectOption value="tr">{locationMap.get('tr')}</IonSelectOption>
                </IonSelect>
              </IonItem>
            </IonList>

            <IonList>
              <IonItem lines="none" style={{ width: 'fit-content' }}>
                <IonSelect
                  aria-label="Month"
                  placeholder="Month"
                  value={searchMonth}
                  onIonChange={(e) => setSearchMonth(e.detail.value)}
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
                  <IonSelectOption value="jan">{monthMap.get('jan')}</IonSelectOption>
                  <IonSelectOption value="feb">{monthMap.get('feb')}</IonSelectOption>
                  <IonSelectOption value="mar">{monthMap.get('mar')}</IonSelectOption>
                  <IonSelectOption value="apr">{monthMap.get('apr')}</IonSelectOption>
                  <IonSelectOption value="may">{monthMap.get('may')}</IonSelectOption>
                  <IonSelectOption value="jun">{monthMap.get('jun')}</IonSelectOption>
                  <IonSelectOption value="jul">{monthMap.get('jul')}</IonSelectOption>
                  <IonSelectOption value="aug">{monthMap.get('aug')}</IonSelectOption>
                  <IonSelectOption value="sep">{monthMap.get('sep')}</IonSelectOption>
                  <IonSelectOption value="oct">{monthMap.get('oct')}</IonSelectOption>
                  <IonSelectOption value="nov">{monthMap.get('nov')}</IonSelectOption>
                  <IonSelectOption value="dec">{monthMap.get('dec')}</IonSelectOption>
                </IonSelect>
              </IonItem>
            </IonList>
          </div>
        </div>
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: 'var(--semi-bold-weight)',
            color: 'var(--btn-blue)',
          }}
          disabled={!searchLocation || !searchMonth}
          onClick={() => {
            handleSearchClicked();
          }}
        >
          Search
        </button>
      </div>

      {hasStored && (
        <>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '9.3vw',
              padding: '20px',
              border: '2px solid rgba(0, 0, 0, 0.4)',
              borderRadius: '20px',
              width: 'fit-content',
              margin: '0 0 30px 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: '16px',
                fontWeight: 'var(--medium-weight)',
                opacity: 0.4,
              }}
            >
              <p>{'Location: ' + locationMap.get(searchLocation ?? '')}</p>
              <p>{'Month: ' + monthMap.get(searchMonth ?? '')}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px' }}>
              <button id="present-alert">
                <img src={trash} style={{ width: '20px' }} />
              </button>
              <button
                onClick={() => {
                  handleContinueClicked();
                }}
              >
                <img src={triangle} style={{ width: '20px' }} />
              </button>
            </div>
          </div>

          <IonAlert
            header="Delete saved progress for this location and month?"
            trigger="present-alert"
            buttons={[
              {
                text: 'Cancel',
                role: 'cancel',
                handler: () => {
                  console.log('Alert canceled');
                },
              },
              {
                text: 'Delete',
                role: 'confirm',
                handler: () => {
                  handleRemoveClicked();
                },
              },
            ]}
            onDidDismiss={({ detail }) => console.log(`Dismissed with role: ${detail.role}`)}
          ></IonAlert>
        </>
      )}

      <IonToast isOpen={toastMessage !== ''} message={toastMessage} duration={3000}></IonToast>
    </>
  );
}
