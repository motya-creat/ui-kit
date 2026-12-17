import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './app/layout';
import { MapPage } from './pages/MapPage';

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/map" element={<MapPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);