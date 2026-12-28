import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

function Consumer() {
  const { dark, toggle } = useTheme();
  return (
    <button type="button" onClick={toggle}>
      {dark ? 'dark' : 'light'}
    </button>
  );
}

describe('ThemeContext', () => {
  it('starts in light mode and toggles dark state', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button', { name: 'light' });
    await user.click(button);
    expect(button).toHaveTextContent('dark');

    await user.click(button);
    expect(button).toHaveTextContent('light');
  });

  it('throws when useTheme is called outside ThemeProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Consumer />)).toThrow('useTheme must be used inside ThemeProvider');
    spy.mockRestore();
  });
});
