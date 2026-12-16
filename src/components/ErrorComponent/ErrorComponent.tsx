import { useEffect, useRef } from 'react';
import './ErrorComponent.scss';

interface ErrorComponentProps {
  errorMessage: string;
}

function ErrorComponent({ errorMessage }: ErrorComponentProps) {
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
    dialogRef.current?.close();
  }

  return (
    <dialog className="error-dialog" ref={dialogRef}>
      {errorMessage}
      <button onClick={closeDialog}>Close</button>
    </dialog>
  );
}

export default ErrorComponent;
