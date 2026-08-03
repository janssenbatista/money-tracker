import './App.css';

import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import HomePage from '@/pages/dashboard/HomePage';
import TransacoesPage from '@/pages/dashboard/TransacoesPage';
import ContasPage from '@/pages/dashboard/ContasPage';
import CartoesPage from '@/pages/dashboard/CartoesPage';
import CategoriasPage from '@/pages/dashboard/CategoriasPage';
import ConfiguracoesPage from '@/pages/dashboard/ConfiguracoesPage';
import { PrivateRoute } from '@/components/PrivateRoute';
import { PublicRoute } from '@/components/PublicRoute';

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<HomePage />} />
          <Route path="transacoes" element={<TransacoesPage />} />
          <Route path="contas" element={<ContasPage />} />
          <Route path="cartoes" element={<CartoesPage />} />
          <Route path="categorias" element={<CategoriasPage />} />
          <Route path="configuracoes" element={<ConfiguracoesPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
