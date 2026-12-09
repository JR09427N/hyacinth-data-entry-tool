import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import { useContext, useEffect, useState } from 'react';
import { Upload } from '../components/Upload';
import { FilePreview } from '../components/FilePreview';
import { SearchSaved } from '../components/SearchSaved';
import { Context } from '../context/context';

const Home: React.FC = () => {
  const { setFile, file } = useContext(Context);
  const [month, setMonth] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;

    console.log('file:', file);
  }, [file]);

  useEffect(() => {
    setMonth(null);
    setLocation(null);
  }, [file]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{file ? 'Select Location and Month' : 'Continue Working or Upload New'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '50px 100px 0' }}>
          {!file && (
            <>
              <SearchSaved setLocation={setLocation} location={location} setMonth={setMonth} month={month} />
              <Upload onFile={setFile} />
            </>
          )}

          {file && (
            <>
              <FilePreview setMonth={setMonth} month={month} setLocation={setLocation} location={location} />
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
