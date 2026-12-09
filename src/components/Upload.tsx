import { ChangeEvent, useRef, useState } from 'react';
import upload from '../assets/upload.svg';
import { type DragEvent } from 'react';

export function Upload(props: any) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file?: File) => {
    if (file && file.type === 'application/pdf') props.onFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer?.files[0]);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  return (
    <>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          display: 'flex',
          padding: '100px 0 130px',
          border: '2px dashed rgba(0, 0, 0, 0.4)',
          borderRadius: '20px',
        }}
      >
        <input ref={inputRef} type="file" accept="application/pdf" onChange={handleChange} hidden />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '41px',
            width: '100%',
          }}
        >
          <img src={upload} />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
            }}
          >
            <h1
              style={{
                fontSize: '34px',
                fontWeight: 'var(--semi-bold-weight)',
              }}
            >
              Drag and Drop or{' '}
              <span
                style={{
                  color: 'var(--upload-red)',
                }}
              >
                Browse
              </span>{' '}
              to Upload
            </h1>
            <p style={{ fontSize: '26px', fontWeight: 'var(--medium-weight)', opacity: 0.4 }}>
              Upload the PDF containing unbilled client data
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
