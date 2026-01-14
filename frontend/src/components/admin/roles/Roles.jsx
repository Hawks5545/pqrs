// src/components/admin/gestion-pqrs/Roles.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiPencil, BiShow, BiTrash } from 'react-icons/bi';
import "../../../styles/admin/roles/roles.css";

// Modal
import NewRoleModal from "./NewRoleModal";

const Roles = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const roles = [
    { id: 1, name: 'Administrador', description: 'Acceso total al sistema', users: 1, permissions: '24/24', status: 'Activo' },
    { id: 2, name: 'Supervisor', description: 'Supervisa áreas asignadas', users: 3, permissions: '16/24', status: 'Activo' },
    { id: 3, name: 'Analista', description: 'Atiende PQRS asignados', users: 12, permissions: '10/24', status: 'Activo' },
  ];

  // 👇 Mostrar paginación solo si hay más de 20 roles
  const showPagination = roles.length > 20;

  return (
    <div className="roles-container">
      <header className="roles-header">
        <h1>Roles y Permisos</h1>
        <div className="roles-actions">
          <button className="neon-btn" onClick={() => setIsModalOpen(true)}>
            + Nuevo Rol
          </button>
          <div className="search-box">
            <input type="text" placeholder="Buscar..." className="search-input" />
            <button className="search-btn">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="roles-content">
        <div className="roles-table-container">
          <table className="roles-table">
            <thead>
              <tr>
                <th>Rol</th>
                <th>Descripción</th>
                <th>Usuarios</th>
                <th>Permisos</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.id}>
                  <td>{role.name}</td>
                  <td>{role.description}</td>
                  <td>{role.users} usuarios</td>
                  <td>{role.permissions}</td>
                  <td>
                    <span className={`status-badge ${role.status.toLowerCase()}`}>
                      {role.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/roles/${role.id}/editar`} className="action-link">
                        <BiPencil size={14} style={{ marginRight: '4px' }} />
                        Editar
                      </Link>
                      <Link to={`/admin/roles/${role.id}/permisos`} className="action-link">
                        <BiShow size={14} style={{ marginRight: '4px' }} />
                        Ver permisos
                      </Link>
                      <Link to={`/admin/roles/${role.id}/eliminar`} className="action-link">
                        <BiTrash size={14} style={{ marginRight: '4px' }} />
                        Eliminar
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 👇 PAGINACIÓN SOLO SI HAY +20 ROLES */}
      {showPagination && (
        <footer className="roles-footer">
          <div className="pagination-info">
            Mostrando 1-3 de 142
          </div>
          <div className="pagination-controls">
            <button className="pagination-btn">Anterior</button>
            <button className="pagination-btn">Siguiente</button>
          </div>
        </footer>
      )}

      {/* MODAL */}
      <NewRoleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Roles;