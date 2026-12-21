import { useEffect, useRef } from 'react';
import styles from './ErrorComponent.module.scss';

interface ErrorComponentProps {
  errorMessage: string;
  setErrorMessage: (string: string) => void;
}

function ErrorComponent({ errorMessage, setErrorMessage }: ErrorComponentProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (errorMessage && !dialog.open) {
      dialog.showModal();
    } else if (!errorMessage && dialog.open) {
      dialog.close();
    }
  }, [errorMessage]);

  function closeDialog() {
    setErrorMessage('');
    dialogRef.current?.close();
  }

  return (
    <dialog className={styles.dialog} ref={dialogRef}>
      <span className={styles.message}>{errorMessage}</span>
      <button className={styles.closeButton} type="button" onClick={closeDialog}>
        Close
      </button>
    </dialog>
  );
}

export default ErrorComponent;
