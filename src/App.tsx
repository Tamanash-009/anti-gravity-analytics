import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { RoutesPage } from './pages/RoutesPage';
import { FleetPage } from './pages/FleetPage';
import { SafetyPage } from './pages/SafetyPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="routes" element={<RoutesPage />} />
          <Route path="fleet" element={<FleetPage />} />
          <Route path="safety" element={<SafetyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
