import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {theme}
    </button>
  );
}

describe('ThemeContext', () => {
  it('toggles theme and syncs documentElement dataset.theme', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    const btn = screen.getByRole('button');
    expect(btn).toHaveTextContent('light');
    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(btn);
    expect(btn).toHaveTextContent('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('throws when useTheme is called outside ThemeProvider', () => {
    expect(() => render(<ThemeConsumer />)).toThrow(
      /useTheme must be used within a ThemeProvider/iu,
    );
  });
});
