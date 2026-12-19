import NavBar from './components/NavBar';
import Hero from './components/Hero';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <Hero title="Character Catalog" label="Archive">
        Meet the pirates, dreamers, and outlaws of the Grand Line. Every legend starts on the open
        sea.
      </Hero>
    </div>
  );
}
