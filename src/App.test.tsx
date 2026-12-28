import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { store } from './store';

describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );

    expect(screen.getByText('Mini-Shop')).toBeInTheDocument();
  });
});
