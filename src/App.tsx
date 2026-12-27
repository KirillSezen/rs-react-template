import { useRef } from 'react';
import Header from './components/Header';
import { useTheme } from './context/ThemeContext';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const { dark } = useTheme();

  const bagHeading = useRef<HTMLHeadingElement>(null);

  return (
    <div
      id="top"
      data-theme={dark ? 'dark' : 'light'}
      className="min-h-screen bg-page font-body text-ink"
    >
      <Header bagHeading={bagHeading} />
    </div>
  );
}
