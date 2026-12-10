import fileIcon from '../assets/black-file-3.svg';
import close from '../assets/black-close-4.svg';
import { IonItem, IonList, IonSelect, IonSelectOption } from '@ionic/react';
import { useNavigate } from 'react-router';
import { locationMap } from '../functions/location';
import { monthMap } from '../functions/month';
import { useContext } from 'react';
import { Context } from '../context/context';
import { getFromLocalStorage } from '../functions/save';
import { Select } from './Select';

export function FilePreview(props: any) {
  const { setFile, file } = useContext(Context);
  const navigate = useNavigate();

  const handleContinueClicked = () => {
    const stored = getFromLocalStorage(props.month, props.location);

    if (stored) {
      alert('You have progress saved for this location and month!');
      setFile(null);
    } else {
      navigate('/data', {
        state: { location: props.location, month: props.month }, // pass via state
      });
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '30px',
          width: '100%',
          padding: '30px 60px',
          border: '3px solid rgba(0, 0, 0, 0.8)',
          borderRadius: '20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '25px' }}>
            <img src={fileIcon} />
            <p style={{ fontSize: '34px', fontWeight: 'var(--semi-bold-weight)' }}>{file?.name}</p>
          </div>

          <button onClick={() => setFile(null)}>
            <img src={close} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {/* <IonList>
              <IonItem lines="none" style={{ width: 'fit-content' }}>
                <IonSelect
                  aria-label="Location"
                  placeholder="Location"
                  value={props.location}
                  onIonChange={(e) => props.setLocation(e.detail.value)}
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
            </IonList> */}

            {/* <IonList>
              <IonItem lines="none" style={{ width: 'fit-content' }}>
                <IonSelect
                  aria-label="Month"
                  placeholder="Month"
                  value={props.month}
                  onIonChange={(e) => props.setMonth(e.detail.value)}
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
            </IonList> */}

            <Select label={'Location'} setValue={props.setLocation} value={props.location} options={locationMap} />

            <Select label={'Month'} setValue={props.setMonth} value={props.month} options={monthMap} />
          </div>

          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'fit-content',
              height: '40px',
              padding: '0 30px',
              borderRadius: '10px',
              backgroundColor: 'var(--upload-red)',
              fontSize: '20px',
              fontWeight: 'var(--semi-bold-weight)',
              color: 'white',
            }}
            disabled={!props.month || !props.location}
            onClick={() => {
              handleContinueClicked();
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
}
