'use client';

import { useState } from 'react';
import { UploadOutlined, CheckCircleFilled } from '@ant-design/icons';
import { Upload } from 'antd';
import styles from './EcopyUpload.module.css';

interface EcopyUploadProps {
  onSuccess: (fileName: string) => void;
  onError: () => void;
}

export function EcopyUpload({ onSuccess, onError }: EcopyUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const [fileName, setFileName] = useState('');

  const fakeUpload = (file: File) => {
    setUploading(true);
    setDone(false);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUploading(false);
        setDone(true);
        setFileName(file.name);
        onSuccess(file.name);
        resolve();
      }, 900);
    });
  };

  return (
    <Upload
      customRequest={({ file, onSuccess: ok, onError: fail }) => {
        fakeUpload(file as File)
          .then(() => ok?.({}))
          .catch(() => {
            fail?.(new Error('Upload failed'));
            onError();
          });
      }}
      showUploadList={false}
      accept=".pdf,.png,.jpg,.jpeg"
      disabled={uploading}
    >
      {done ? (
        <span className={styles.uploaded}>
          <CheckCircleFilled className={styles.uploadedIcon} />
          <span className={styles.uploadedText}>{fileName}</span>
        </span>
      ) : (
        <button
          type="button"
          className={`${styles.uploadButton} ${uploading ? styles.uploading : ''}`}
          disabled={uploading}
          aria-label={uploading ? 'Uploading…' : 'Upload e-copy document'}
        >
          <UploadOutlined spin={uploading} />
          <span>{uploading ? 'Uploading…' : 'Upload'}</span>
        </button>
      )}
    </Upload>
  );
}
