import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import Catalog from './pages/Catalog';
import NotFound from './pages/NotFound';
import About from './pages/About';
import CharacterDetail from './pages/CharacterDetail';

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
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Catalog />}>
          <Route
            index
            element={<p className="mt-4 text-slate-600">Choose a character from the list</p>}
          />
          <Route path="characters/:id" element={<CharacterDetail />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
