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
import { Select } from './Select';

export function SearchSaved(props: any) {
  const navigate = useNavigate();
  const [searchMonth, setSearchMonth] = useState<string | null>(null);
  const [searchLocation, setSearchLocation] = useState<string | null>(null);
  const [hasStored, setHasStored] = useState<boolean | null>(null);
  const { setClientData, setSelected, toastMessage, setToastMessage, setFilename, filename } = useContext(Context);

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

      const name: string | null = stored.filename;
      setFilename(name);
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
    if (searchLocation && searchMonth) {
      handleSearchClicked();
    } else {
      setHasStored(null);
    }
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
            <Select label={'Location'} setValue={setSearchLocation} value={searchLocation} options={locationMap} />

            <Select label={'Month'} setValue={setSearchMonth} value={searchMonth} options={monthMap} />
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

      {hasStored ? (
        <>
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'start',
              gap: '9.3vw',
              padding: '20px',
              border: '2px solid rgba(0, 0, 0, 0.4)',
              borderRadius: '20px',
              width: 'fit-content',
              margin: '0 0 30px 0',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <p style={{ fontSize: '24px', fontWeight: 'var(--semi-bold-weight)' }}>{filename}</p>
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
            </div>

            <div
              style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px', margin: '4px 0 0 0' }}
            >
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
      ) : hasStored === false && searchLocation && searchMonth ? (
        <p style={{ margin: '0 0 30px 0', fontWeight: 'var(--semi-bold-weight)', color: 'rgba(0, 0, 0, 0.6)' }}>
          No saved progress for:{' '}
          <span style={{ color: 'rgba(0, 0, 0, 0.8)' }}>
            {locationMap.get(searchLocation) + ' ' + monthMap.get(searchMonth)}
          </span>
        </p>
      ) : null}

      <IonToast isOpen={toastMessage !== ''} message={toastMessage} duration={3000}></IonToast>
    </>
  );
}
