import { IonAccordion, IonAccordionGroup, IonCheckbox, IonItem, IonLabel } from '@ionic/react';
import { AppliedRow } from '../functions/rules';
import { useContext, useEffect, useRef, useState } from 'react';
import { setToLocalStorage } from '../functions/save';
import { Context } from '../context/context';

export function DataList(props: any) {
  const [openRowsFromPdf, setOpenRowsFromPdf] = useState<string[]>([]);
  const { clientData, filename } = useContext(Context);

  interface HeaderCheckboxProps {
    row: AppliedRow;
    checked: boolean;
    onChange: (checked: boolean) => void;
    slot?: string;
  }

  function HeaderCheckbox({ row, checked, onChange, slot }: HeaderCheckboxProps) {
    const ref = useRef<HTMLIonCheckboxElement>(null);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const stop = (e: Event) => e.stopPropagation();
      el.addEventListener('click', stop);
      return () => el.removeEventListener('click', stop);
    }, []);

    return (
      <IonCheckbox
        ref={ref}
        slot={slot}
        aria-label={`Select row ${row.row_id}`}
        checked={checked}
        onIonChange={(e) => {
          onChange(e.detail.checked);
        }}
      />
    );
  }

  const toggle = (row_id: string, isChecked: boolean) => {
    props.setSelected((prev: Set<string>) => {
      const next = new Set(prev);
      if (isChecked) next.add(row_id);
      else next.delete(row_id);
      return next;
    });
  };

  useEffect(() => {
    const savedObj = {
      data: [...clientData],
      completed: [...props.selected],
      filename: filename,
    };

    setToLocalStorage(props.month ?? '', props.location ?? '', savedObj);
  }, [props.selected]);

  return (
    <>
      <IonAccordionGroup>
        {props.data.map((row: AppliedRow, index: number) => (
          <IonAccordion key={row.row_id} value={index + ''}>
            <IonItem slot="header" color="light">
              <HeaderCheckbox
                slot="start"
                row={row}
                checked={props.selected.has(row.row_id)}
                onChange={(isChecked) => toggle(row.row_id, isChecked)}
              />
              <IonLabel>{index + 1 + ' of ' + props.data.length}</IonLabel>
            </IonItem>
            <div
              className="ion-padding"
              slot="content"
              style={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div className="element-of-data" style={{ backgroundColor: '#F2F2F2' }}>
                <p className="title">Date</p>
                <p className="value">{row.date}</p>
              </div>
              <div className="element-of-data">
                <p className="title">Contract</p>
                <p className="value">{row.contract}</p>
              </div>
              <div className="element-of-data" style={{ backgroundColor: '#F2F2F2' }}>
                <p className="title">Service Category</p>
                <p className="value">{row.service_category}</p>
              </div>
              <div className="element-of-data">
                <p className="title">Service Name</p>
                <p className="value" style={{ color: row.service_name === 'No Matches.' ? 'red' : 'black' }}>
                  {row.service_name}
                </p>
              </div>
              <div className="element-of-data" style={{ backgroundColor: '#F2F2F2' }}>
                <p className="title">Units</p>
                <p className="value" style={{ opacity: 0.2 }}>
                  {row.units}
                </p>
              </div>
              <div className="element-of-data">
                <p className="title">Price</p>
                <p
                  className="value"
                  style={{
                    opacity:
                      row.service_category.includes('Emergency Financial Assistance') ||
                      row.service_category.includes('Transportation')
                        ? 1
                        : 0.2,
                  }}
                >
                  {row.price}
                </p>
              </div>
              <div className="element-of-data" style={{ backgroundColor: '#F2F2F2' }}>
                <p className="title">Total</p>
                <p
                  className="value"
                  style={{
                    opacity:
                      row.service_category.includes('Emergency Financial Assistance') ||
                      row.service_category.includes('Transportation')
                        ? 1
                        : 0.2,
                  }}
                >
                  {row.total}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '100%',
                    padding: '10px 20px',
                  }}
                >
                  <button
                    style={{
                      fontSize: '13px',
                      fontWeight: 'var(--medium-weight)',
                      color: 'var(--btn-blue)',
                      marginLeft: 'auto',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (openRowsFromPdf.includes(row.row_id)) {
                        setOpenRowsFromPdf(openRowsFromPdf.filter((r) => r !== row.row_id));
                      } else {
                        setOpenRowsFromPdf([...openRowsFromPdf, row.row_id]);
                      }
                    }}
                  >
                    {openRowsFromPdf.includes(row.row_id) ? 'hide row from PDF' : 'read row from PDF'}
                  </button>
                </div>

                <div
                  style={{
                    display: openRowsFromPdf.includes(row.row_id) ? 'block' : 'none',
                    backgroundColor: '#00ac2e',
                  }}
                >
                  <div className="pdf-data">
                    <p className="title">Service</p>
                    <p className="value">{row.service_category}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title">Client ID</p>
                    <p className="value">{row.row.clientId}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title">Service Date</p>
                    <p className="value">{row.row.serviceDate}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title">Subtype</p>
                    <p className="value">{row.row.subtype}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title">Billable</p>
                    <p className="value">{row.row.billable}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title"># of Units</p>
                    <p className="value">{row.row.units}</p>
                  </div>

                  <div className="pdf-data">
                    <p className="title">Total Cost</p>
                    <p className="value">{row.row.totalCost}</p>
                  </div>
                </div>
              </div>
            </div>
          </IonAccordion>
        ))}
      </IonAccordionGroup>
    </>
  );
}
