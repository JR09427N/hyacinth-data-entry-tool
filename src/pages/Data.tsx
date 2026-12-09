import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { readPdfLines } from '../functions/read';
import { parseUnbilled } from '../functions/parse';
import { applyRules } from '../functions/rules';
import { ClientList } from '../components/ClientList';
import { Context } from '../context/context';

const Data: React.FC = () => {
  const l = useLocation();

  const [location, setLocation] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(null);

  const { file, setClientData, clientData, selected, setSelected } = useContext(Context);

  useEffect(() => {
    const lo = l.state?.location;
    const mon = l.state?.month;

    console.log('location key:', lo);
    console.log('month key:', mon);

    setLocation(lo);
    setMonth(mon);
  }, [l.state?.location, l.state?.month]);

  useEffect(() => {
    const handleFile = async () => {
      if (!file) return;

      const lines = await readPdfLines(file);
      const parsed = parseUnbilled(lines);
      const data = applyRules(parsed);

      setClientData(data);
    };

    handleFile();
  }, [file]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Enter Details</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '50px 100px 0',
            minWidth: '738px',
            width: '51vw',
          }}
        >
          <ClientList
            data={clientData || new Map()}
            setSelected={setSelected}
            selected={selected}
            location={location}
            month={month}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Data;
