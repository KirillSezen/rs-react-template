import { App } from './App';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from './context/ThemeContext';
import { useProductsStore } from './store/useProductsStore';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).

describe('App integration coverage', () => {
  it('renders layout, toggles theme, adds items, updates bag, and manages summary dialog', async () => {
    const user = userEvent.setup();
    render(<App />, { wrapper: ThemeProvider });

    expect(screen.getByLabelText('Go to your bag, 2 items')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dark theme' }));

    await user.click(screen.getByRole('button', { name: 'Add Stillwater Throw to bag' }));
    expect(screen.getByLabelText('Go to your bag, 3 items')).toBeInTheDocument();

    const bag = screen.getByRole('complementary', { name: 'Your bag' });
    await user.click(within(bag).getByRole('button', { name: 'Increase Sunday Mug quantity' }));
    await user.click(within(bag).getByRole('button', { name: 'Decrease Sunday Mug quantity' }));

    await user.click(within(bag).getByRole('button', { name: 'Review bag' }));
    expect(screen.getByRole('dialog', { name: 'Bag summary' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(within(bag).getByRole('button', { name: 'Review bag' }));
    const closeButtons = screen.getAllByRole('button', { name: 'Close bag summary' });
    await user.click(closeButtons[0]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(within(bag).getByRole('button', { name: 'Review bag' }));
    const dialog = screen.getByRole('dialog', { name: 'Bag summary' });
    await user.click(within(dialog).getByRole('button', { name: 'Close bag summary' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(within(bag).getByRole('button', { name: 'Remove Stillwater Throw' }));
    await user.click(within(bag).getByRole('button', { name: 'Remove Sunday Mug' }));
    expect(screen.getByLabelText('Go to your bag, 1 item')).toBeInTheDocument();

    await user.click(within(bag).getByRole('button', { name: 'Remove Golden Hour Candle' }));
    expect(
      screen.getByText('Your bag is empty. Add a little something from the collection.'),
    ).toBeInTheDocument();
    expect(within(bag).getByRole('button', { name: 'Review bag' })).toBeDisabled();
  });

  it('triggers image load and error handlers in Photo', () => {
    useProductsStore.setState({ quantities: { 0: 1 } });
    const { container } = render(<App />, { wrapper: ThemeProvider });

    for (const img of container.querySelectorAll('img')) {
      fireEvent.load(img);
      fireEvent.error(img);
    }
  });
});
