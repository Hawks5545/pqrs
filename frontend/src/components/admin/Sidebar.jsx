// src/components/admin/Sidebar.jsx
import { Home, FileText, Folder, User, Lock, Inbox, Building } from "lucide-react";

import "../../styles/admin/sidebar.css";

export default function Sidebar({ setCurrentView }) {
  return (
    <aside className="sidebar">
      <ul className="menu-list">
        <li 
          className="menu-item" 
          onClick={() => setCurrentView(null)} // Dashboard
        >
          <Home className="icon" />
          <span className="label">Inicio</span>
        </li>

        <li 
          className="menu-item" 
          onClick={() => setCurrentView('pqrs')} // Gestión PQRS
        >
          <Inbox className="icon" />
          <span className="label">Gestión de PQRS</span>
        </li>

        <li 
          className="menu-item" 
          onClick={() => setCurrentView('tipos')} // Tipos de PQRS
        >
          <FileText className="icon" />
          <span className="label">Tipos de PQRS</span>
        </li>

        <li 
          className="menu-item" 
          onClick={() => setCurrentView('estados')} // Estados de PQRS
        >
          <Folder className="icon" />
          <span className="label">Estados de PQRS</span>
        </li>

        {/* 👉 NUEVA SECCIÓN: Áreas */}
        <li 
          className="menu-item" 
          onClick={() => setCurrentView('areas')} 
        >
          <Building className="icon" />
          <span className="label">Áreas</span>
        </li>

       <li 
        className="menu-item" 
        onClick={() => setCurrentView('usuarios')} 
      >
        <User className="icon" />
        <span className="label">Gestión de usuarios</span>
      </li>

        <li 
          className="menu-item" 
          onClick={() => setCurrentView('roles')} // ✅ NUEVO: abre la vista interna
        >
          <Lock className="icon" />
          <span className="label">Roles y permisos</span>
        </li>
      </ul>

      <ul className="bottom-list">
        <li className="menu-item">
          <User className="icon" />
          <span className="label">Perfil</span>
        </li>

        <li className="menu-item" onClick={() => window.location.href = '/login'}>
          <Lock className="icon" />
          <span className="label">Cerrar sesión</span>
        </li>
      </ul>
    </aside>
  );
}
