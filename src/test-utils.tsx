import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';

export function renderWithRouter(component: ReactElement, route = '/') {
  return render(<MemoryRouter initialEntries={[route]}>{component}</MemoryRouter>);
}
