// src/AppRoutes.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import App from './App';
import Login from './components/login/Login';
import Register from './components/login/Register';
import Dashboard from './components/admin/Dashboard';
import Pqrs from './components/admin/gestion-pqrs/Pqrs';

// ✅ Componente que renderiza App solo si NO es login/register
const PublicRoute = ({ children }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return isAuthPage ? null : children;
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas — envueltas para ocultar App en login/register */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <App />
            </PublicRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/pqrs" element={<Pqrs />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;