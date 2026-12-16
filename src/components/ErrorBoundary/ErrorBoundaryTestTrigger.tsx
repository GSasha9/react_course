import { useState } from 'react';

export default function ErrorBoundaryTestTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error for the Error Boundary');
  }

  return (
    <button
      className="error-boundary__test-trigger"
      onClick={() => setShouldThrow(true)}
      type="button"
    >
      Test Error Boundary
    </button>
  );
}
