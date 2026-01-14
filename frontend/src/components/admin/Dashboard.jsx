// src/components/admin/Dashboard.jsx
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import '../../styles/admin/sidebar.css';

// Vistas internas
import PqrsView from '../admin/gestion-pqrs/Pqrs';
import TiposView from '../admin/tipos-pqrs/Tipos'; 
import EstadosView from '../admin/estados/Estados'; 
import AreasView from '../admin/areas/Areas';
import UsersView from '../admin/usuarios/Users';
import RolesView from '../admin/roles/Roles';

const Dashboard = () => {
  // Estados: null = Dashboard, 'pqrs' = Gestión PQRS, 'tipos' = Tipos de PQRS
  const [currentView, setCurrentView] = useState(null);

  return (
    <div className="admin-container">
      <Sidebar setCurrentView={setCurrentView} />

      <main className="admin-content">
        {currentView === 'pqrs' ? (
          <PqrsView />
        ) : currentView === 'tipos' ? (
          <TiposView />
        ) : currentView === 'estados' ? ( 
          <EstadosView />
        ) : currentView === 'areas' ? ( 
          <AreasView />
        ) : currentView === 'usuarios' ? ( 
          <UsersView />
        ) : currentView === 'roles' ? ( 
          <RolesView />
        ) : (
          
          <div className="dashboard">
            <h1 className="title">Dashboard</h1>
            <p className="subtitle">Resumen de actividad</p>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>12</h3>
                <p>PQRS Pendientes</p>
              </div>
              <div className="stat-card">
                <h3>8</h3>
                <p>PQRS Respondidas</p>
              </div>
              <div className="stat-card">
                <h3>4</h3>
                <p>PQRS Vencidas</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;