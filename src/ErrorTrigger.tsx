import { useState } from 'react';

export function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Intentional test error');
  }

  return <button onClick={() => setShouldThrow(true)}>Test Error Boundary</button>;
}
