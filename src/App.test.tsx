import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });
});
