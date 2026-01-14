// src/components/admin/usuarios/Users.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BiPencil, BiShow } from 'react-icons/bi';
import "../../../styles/admin/usuarios/users.css";

// Modal
import NewUserModal from "./NewUserModal";

const Users = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const users = [
    { id: 1, name: 'Admin Nokbre', email: 'admin@gmail.com', role: 'Admin', areas: 'ATC', pqrs: 5, status: 'Activo', createdAt: '2025-11-01', docType: 'CC', docNumber: '123456789' },
    { id: 2, name: 'Carlos Díaz', email: 'carlos.diaz@entidad.gov.co', role: 'Supervisor', areas: 'FIN', pqrs: 3, status: 'Activo', createdAt: '2025-11-02', docType: 'CC', docNumber: '987654321' },
    { id: 3, name: 'María López', email: 'maria.lopez@entidad.gov.co', role: 'Analista', areas: 'FIN', pqrs: 4, status: 'Activo', createdAt: '2025-11-03', docType: 'CE', docNumber: '112233445' },
    { id: 4, name: 'Luis Rojas', email: 'luis.rojas@entidad.gov.co', role: 'Analista', areas: 'EDU', pqrs: 0, status: 'Inactivo', createdAt: '2025-11-04', docType: 'CC', docNumber: '556677889' },
  ];

  const showPagination = users.length > 15;

  return (
    <div className="users-container">
      <header className="users-header">
        <h1>Gestión de Usuarios</h1>

        <div className="users-actions">

          {/* IZQUIERDA → Nuevo + Buscador */}
          <div className="left-actions">
            <button className="neon-btn" onClick={() => setIsModalOpen(true)}>
              + Nuevo
            </button>

            <div className="search-box">
              <input type="text" placeholder="Buscar..." className="search-input" />
              <button className="search-btn">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>

          {/* DERECHA → Filtros */}
          <div className="users-filters">
            <button className="users-filter-btn active">Todos</button>
            <button className="users-filter-btn">Admins</button>
            <button className="users-filter-btn">Supervisores</button>
            <button className="users-filter-btn">Analistas</button>
            <button className="users-filter-btn">Inactivos</button>
          </div>

        </div>
      </header>

      <div className="users-content">
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Áreas</th>
                <th>PQRS</th>
                <th>Estado</th>
                <th>Tipo de documento</th>        {/* ✅ NUEVA COLUMNA */}
                <th>Número de documento</th>      {/* ✅ NUEVA COLUMNA */}
                <th>Fecha de creación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.areas}</td>
                  <td>{user.pqrs}</td>
                  <td>
                    <span className={`status-badge ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>

                  {/* ✅ NUEVOS CAMPOS */}
                  <td>{user.docType}</td>
                  <td>{user.docNumber}</td>

                  <td>{user.createdAt}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/usuarios/${user.id}/editar`} className="action-link">
                        <BiPencil size={14} style={{ marginRight: '4px' }} />
                        Editar
                      </Link>
                      <Link to={`/admin/usuarios/${user.id}/ver`} className="action-link">
                        <BiShow size={14} style={{ marginRight: '4px' }} />
                        Ver
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showPagination && (
        <footer className="users-footer">
          <div className="pagination-info">
            Mostrando 1-5 de 142
          </div>
          <div className="pagination-controls">
            <button className="pagination-btn">Anterior</button>
            <button className="pagination-btn">Siguiente</button>
          </div>
        </footer>
      )}

      <NewUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Users;
