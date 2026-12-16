import fileIcon from '../assets/black-file-3.svg';
import close from '../assets/black-close-4.svg';
import { useNavigate } from 'react-router';
import { locationMap } from '../functions/location';
import { monthMap } from '../functions/month';
import { useContext } from 'react';
import { Context } from '../context/context';
import { getFromLocalStorage } from '../functions/save';
import { Select } from './Select';

export function FilePreview(props: any) {
  const { setFile, filename } = useContext(Context);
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
            <p style={{ fontSize: '34px', fontWeight: 'var(--semi-bold-weight)' }}>{filename}</p>
          </div>

          <button
            onClick={() => {
              setFile(null);
            }}
          >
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
