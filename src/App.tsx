import Bag from './components/Bag';
import DialogWindow from './components/DialogWindow';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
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

  return (
    <div
      id="top"
      data-theme={dark ? 'dark' : 'light'}
      className="min-h-screen bg-page font-body text-ink"
    >
      <Header />
      <main className="mx-auto grid max-w-7xl items-start gap-7 px-5 pt-8 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_322px] lg:px-12 lg:pt-10 xl:grid-cols-[minmax(0,1fr)_336px]">
        <Hero />
        <Bag />
      </main>

      <Footer />
      <DialogWindow />
    </div>
  );
}
